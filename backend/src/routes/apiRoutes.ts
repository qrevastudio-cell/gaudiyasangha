import { Router } from "express";
import {
  createContactEnquiry,
  createDonationOrder,
  getBranchById,
  getCentreById,
  getDonationById,
  getFestivalById,
  handleRazorpayWebhook,
  listBranches,
  listCentres,
  listContactEnquiries,
  listFestivals,
  verifyDonationPayment,
} from "../controllers/apiController";
import { requireAdminAuth } from "../middleware/auth";

export const apiRouter = Router();

// Public read endpoints
apiRouter.get("/branches", listBranches);
apiRouter.get("/branches/:id", getBranchById);

apiRouter.get("/centres", listCentres);
apiRouter.get("/centres/:id", getCentreById);

apiRouter.get("/festivals", listFestivals);
apiRouter.get("/festivals/:id", getFestivalById);

// Contact enquiries (POST public, GET admin-protected)
apiRouter.post("/contact", createContactEnquiry);
apiRouter.get("/contact", requireAdminAuth, listContactEnquiries);

// Donations (Phase 2 preparation)
apiRouter.post("/donations/create-order", createDonationOrder);
apiRouter.post("/donations/verify", verifyDonationPayment);
apiRouter.post("/webhooks/razorpay", handleRazorpayWebhook);
apiRouter.get("/donations/:id", requireAdminAuth, getDonationById);
