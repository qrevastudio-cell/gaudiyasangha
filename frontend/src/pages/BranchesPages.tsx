import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Search, Clock } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { imageAssets } from "@/constants/imageAssets";
import { fetchBranchBySlug, fetchBranches } from "@/services/api";
import type { Branch } from "@/types";

export function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("All");

  useEffect(() => {
    fetchBranches().then((res) => setBranches(res.data));
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return branches.filter((b) => {
      const okRegion = region === "All" || b.region === region;
      if (!okRegion) return false;
      if (!query) return true;
      return (
        b.name.toLowerCase().includes(query) ||
        b.city.toLowerCase().includes(query) ||
        b.state.toLowerCase().includes(query)
      );
    });
  }, [branches, q, region]);

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-20 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Global &amp; Regional Directory
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            22 Sacred Branches
          </h1>

          <div className="mt-10">
            <ImagePlaceholder
              src={imageAssets.branches.branchDirectoryHero}
              alt="22 Sacred Branches Directory"
              label="imageAssets.branches.branchDirectoryHero"
              aspectRatio="21/7"
            />
          </div>

          <div className="mt-10 flex flex-col md:flex-row gap-4 border border-[#FCF2D1]/20 bg-[#0E1C42] p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FCF2D1]/50" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by branch name, city, or state..."
                className="w-full border border-[#FCF2D1]/20 bg-[#010737] py-2.5 pl-9 pr-4 text-sm text-[#FCF2D1] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "East India", "North India", "Pending Verification"].map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] cursor-pointer ${
                      region === r
                        ? "bg-[#FCF2D1] text-[#010737] font-semibold"
                        : "border border-[#FCF2D1]/25 text-[#FCF2D1]"
                    }`}
                  >
                    {r}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((branch) => (
              <Link
                key={branch.id}
                to={`/branches/${branch.slug}`}
                className="border border-[#FCF2D1]/20 bg-[#0E1C42] p-6 hover:border-[#FCF2D1] transition-colors"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FCF2D1]/60">
                  Branch {String(branch.number).padStart(2, "0")} ·{" "}
                  {branch.region}
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-normal">
                  {branch.name}
                </h2>
                <p className="mt-2 text-xs text-[#FCF2D1]/75">
                  {branch.address}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function BranchDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [branch, setBranch] = useState<Branch | undefined>();

  useEffect(() => {
    if (slug) {
      fetchBranchBySlug(slug).then(setBranch);
    }
  }, [slug]);

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1] min-h-[75vh]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <Link
            to="/branches"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FCF2D1]/70 hover:text-[#FCF2D1]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to 22 Branches</span>
          </Link>

          {!branch ? (
            <div className="mt-10 border border-[#FCF2D1]/20 p-8">
              <h1 className="font-editorial text-4xl">Branch Not Found</h1>
            </div>
          ) : (
            <div className="mt-10 border border-[#FCF2D1]/20 bg-[#0E1C42] p-8 sm:p-10 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#FCF2D1]/65">
                Branch {String(branch.number).padStart(2, "0")} · {branch.region}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
                {branch.name}
              </h1>
              <p className="text-sm sm:text-base text-[#FCF2D1]/85">
                {branch.description}
              </p>

              <div className="space-y-3 border-t border-[#FCF2D1]/15 pt-6 text-sm">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{branch.phone ?? "Pending official verification"}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{branch.timings ?? "Pending official verification"}</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
