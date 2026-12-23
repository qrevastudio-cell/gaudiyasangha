import type {
  Branch,
  ContactEnquiryPayload,
  Festival,
  SacredCentre,
} from "@/types";
import {
  VERIFIED_BRANCHES,
  VERIFIED_CENTRES,
  VERIFIED_FESTIVALS,
} from "@/data/sanghaData";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export async function fetchBranches(params?: {
  region?: string;
  q?: string;
}): Promise<{ data: Branch[]; source: "api" | "fallback" }> {
  try {
    const search = new URLSearchParams();
    if (params?.region && params.region !== "All") {
      search.set("region", params.region);
    }
    if (params?.q) {
      search.set("q", params.q);
    }
    const qs = search.toString() ? `?${search.toString()}` : "";
    const json = await request<{ data: Branch[] }>(`/branches${qs}`);
    return { data: json.data, source: "api" };
  } catch {
    return { data: VERIFIED_BRANCHES, source: "fallback" };
  }
}

export async function fetchBranchBySlug(
  slug: string
): Promise<Branch | undefined> {
  try {
    const json = await request<{ data: Branch }>(`/branches/${slug}`);
    return json.data;
  } catch {
    return VERIFIED_BRANCHES.find((b) => b.slug === slug);
  }
}

export async function fetchSacredCentres(): Promise<{
  data: SacredCentre[];
  source: "api" | "fallback";
}> {
  try {
    const json = await request<{ data: SacredCentre[] }>("/centres");
    return { data: json.data, source: "api" };
  } catch {
    return { data: VERIFIED_CENTRES, source: "fallback" };
  }
}

export async function fetchSacredCentreBySlug(
  slug: string
): Promise<SacredCentre | undefined> {
  try {
    const json = await request<{ data: SacredCentre }>(`/centres/${slug}`);
    return json.data;
  } catch {
    return VERIFIED_CENTRES.find((c) => c.slug === slug);
  }
}

export async function fetchFestivals(): Promise<{
  data: Festival[];
  source: "api" | "fallback";
}> {
  try {
    const json = await request<{ data: Festival[] }>("/festivals");
    return { data: json.data, source: "api" };
  } catch {
    return { data: VERIFIED_FESTIVALS, source: "fallback" };
  }
}

export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<{ ok: boolean; message: string }> {
  return request<{ ok: boolean; message: string }>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
