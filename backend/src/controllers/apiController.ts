import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "../database/prisma";
import {
  VERIFIED_BRANCHES,
  VERIFIED_CENTRES,
  VERIFIED_FESTIVALS,
} from "../database/verifiedCatalog";
import {
  contactEnquirySchema,
  createDonationOrderSchema,
  verifyDonationSchema,
} from "../validators/schemas";
import { AppError } from "../middleware/errorHandler";
import { env } from "../config/env";

// In-memory store when DATABASE_URL is unset during local development
const localEnquiries: Array<{
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}> = [];

export async function listBranches(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const region = typeof req.query.region === "string" ? req.query.region : "";
    const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";

    const rows = prisma
      ? await prisma.branch.findMany({ orderBy: { number: "asc" } })
      : VERIFIED_BRANCHES;

    const filtered = rows.filter((b) => {
      if (region && region !== "All" && b.region !== region) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.state.toLowerCase().includes(q)
      );
    });

    res.json({ ok: true, data: filtered });
  } catch (err) {
    next(err);
  }
}

export async function getBranchById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const idOrSlug = String(req.params.id);
    const branch = prisma
      ? await prisma.branch.findFirst({
          where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
        })
      : VERIFIED_BRANCHES.find(
          (b) => b.id === idOrSlug || b.slug === idOrSlug
        );

    if (!branch) {
      throw new AppError("Branch not found", 404);
    }
    res.json({ ok: true, data: branch });
  } catch (err) {
    next(err);
  }
}

export async function listCentres(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = prisma
      ? await prisma.sacredCentre.findMany()
      : VERIFIED_CENTRES;
    res.json({ ok: true, data: rows });
  } catch (err) {
    next(err);
  }
}

export async function getCentreById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const idOrSlug = String(req.params.id);
    const centre = prisma
      ? await prisma.sacredCentre.findFirst({
          where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
        })
      : VERIFIED_CENTRES.find(
          (c) => c.id === idOrSlug || c.slug === idOrSlug
        );

    if (!centre) {
      throw new AppError("Sacred centre not found", 404);
    }
    res.json({ ok: true, data: centre });
  } catch (err) {
    next(err);
  }
}

export async function listFestivals(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = prisma
      ? await prisma.festival.findMany({ where: { isPublished: true } })
      : VERIFIED_FESTIVALS;
    res.json({ ok: true, data: rows });
  } catch (err) {
    next(err);
  }
}

export async function getFestivalById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const idOrSlug = String(req.params.id);
    const fest = prisma
      ? await prisma.festival.findFirst({
          where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
        })
      : VERIFIED_FESTIVALS.find(
          (f) => f.id === idOrSlug || f.slug === idOrSlug
        );

    if (!fest) {
      throw new AppError("Festival not found", 404);
    }
    res.json({ ok: true, data: fest });
  } catch (err) {
    next(err);
  }
}

export async function createContactEnquiry(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = contactEnquirySchema.parse(req.body);

    if (prisma) {
      const created = await prisma.contactEnquiry.create({ data: parsed });
      res.status(201).json({
        ok: true,
        message: "Enquiry recorded successfully.",
        data: { id: created.id },
      });
      return;
    }

    const record = {
      id: `enq_${Date.now()}`,
      ...parsed,
      status: "NEW",
      createdAt: new Date().toISOString(),
    };
    localEnquiries.push(record);
    res.status(201).json({
      ok: true,
      message: "Enquiry validated and recorded (local mode).",
      data: { id: record.id },
    });
  } catch (err) {
    next(err);
  }
}

export async function listContactEnquiries(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const rows = prisma
      ? await prisma.contactEnquiry.findMany({ orderBy: { createdAt: "desc" } })
      : localEnquiries;
    res.json({ ok: true, data: rows });
  } catch (err) {
    next(err);
  }
}

// Phase 2 Razorpay-ready stubs (never activated without credentials)
export async function createDonationOrder(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    createDonationOrderSchema.parse(req.body);
    if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
      throw new AppError(
        "Online payment gateway is prepared for Phase 2 and is not activated yet.",
        503
      );
    }
    res.status(501).json({ ok: false, message: "Gateway activation pending." });
  } catch (err) {
    next(err);
  }
}

export async function verifyDonationPayment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = verifyDonationSchema.parse(req.body);
    if (!env.RAZORPAY_KEY_SECRET) {
      throw new AppError("Razorpay verification secret is not configured", 503);
    }
    const expected = crypto
      .createHmac("sha256", env.RAZORPAY_KEY_SECRET)
      .update(`${parsed.razorpay_order_id}|${parsed.razorpay_payment_id}`)
      .digest("hex");

    if (expected !== parsed.razorpay_signature) {
      throw new AppError("Invalid payment signature", 400);
    }
    res.json({ ok: true, verified: true });
  } catch (err) {
    next(err);
  }
}

export async function handleRazorpayWebhook(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!env.RAZORPAY_WEBHOOK_SECRET) {
      throw new AppError("Webhook secret is not configured", 503);
    }
    const signature = String(req.headers["x-razorpay-signature"] ?? "");
    const expected = crypto
      .createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (signature !== expected) {
      throw new AppError("Invalid webhook signature", 400);
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function getDonationById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!prisma) {
      throw new AppError("Database not configured", 503);
    }
    const donation = await prisma.donation.findUnique({
      where: { id: String(req.params.id) },
    });
    if (!donation) {
      throw new AppError("Donation record not found", 404);
    }
    res.json({ ok: true, data: donation });
  } catch (err) {
    next(err);
  }
}
