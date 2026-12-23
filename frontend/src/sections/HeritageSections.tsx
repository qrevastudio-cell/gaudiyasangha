import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Search, Clock } from "lucide-react";
import { imageAssets } from "@/constants/imageAssets";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SIX_GOSWAMIS_DATA } from "@/data/sanghaData";
import { fetchBranches, fetchSacredCentres } from "@/services/api";
import type { Branch, SacredCentre } from "@/types";

const REGIONS = [
  "All",
  "East India",
  "North India",
  "Pending Verification",
] as const;

export function HeritageSections() {
  const [centres, setCentres] = useState<SacredCentre[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] =
    useState<(typeof REGIONS)[number]>("All");
  const [selectedBranchId, setSelectedBranchId] = useState("mayapur");

  useEffect(() => {
    fetchSacredCentres().then((res) => setCentres(res.data));
    fetchBranches().then((res) => setBranches(res.data));
  }, []);

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return branches.filter((b) => {
      const regionOk = regionFilter === "All" || b.region === regionFilter;
      if (!regionOk) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.state.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q)
      );
    });
  }, [branches, searchQuery, regionFilter]);

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  const centreAssetMap: Record<string, string> = {
    mayapur: imageAssets.sacredCentres.mayapur,
    vrindavan: imageAssets.sacredCentres.vrindavan,
    bankura: imageAssets.sacredCentres.bankura,
    centreFour: imageAssets.sacredCentres.centreFour,
    centreFive: imageAssets.sacredCentres.centreFive,
    centreSix: imageAssets.sacredCentres.centreSix,
  };

  return (
    <>
      {/* SECTION 05 — SIX GOSWAMIS */}
      <section className="bg-[#FCF2D1] py-24 sm:py-32 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
            Section 05 · Six Goswamis
          </p>
          <h2 className="mt-4 font-editorial text-5xl sm:text-6xl font-normal leading-[0.98] text-[#010737]">
            The Six Goswamis
            <span className="block italic">of Vrindavan</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SIX_GOSWAMIS_DATA.map((goswami) => (
              <article
                key={goswami.id}
                className="border border-[#010737]/20 bg-[#FCF2D1] p-6 flex flex-col justify-between"
              >
                <div>
                  <ImagePlaceholder
                    src={goswami.imageKey}
                    alt={goswami.name}
                    label={`imageAssets.goswamis (${goswami.id})`}
                    aspectRatio="4/3"
                    variant="cream"
                  />
                  <h3 className="mt-5 font-editorial text-3xl font-normal text-[#010737]">
                    {goswami.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#22396E]">
                    {goswami.honorific}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0E1C42]/85">
                    {goswami.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — SACRED GEOGRAPHY */}
      <section className="bg-[#010737] py-24 sm:py-32 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
                Section 06 · Sacred Geography
              </p>
              <h2 className="mt-4 font-editorial text-5xl sm:text-6xl font-normal leading-[0.98]">
                Śrī Dhāma Māyāpur
                <span className="block italic">to Śrī Vṛndāvana Dhāma</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#FCF2D1]/80">
                Connecting the sacred birthplace of Sri Chaitanya Mahaprabhu in
                West Bengal with the eternal groves of Vrindavan in Uttar
                Pradesh.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ImagePlaceholder
                src={imageAssets.sacredCentres.sacredJourney}
                alt="Sacred Geography — Mayapur to Vrindavan"
                label="imageAssets.sacredCentres.sacredJourney"
                aspectRatio="16/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — SACRED CENTRES */}
      <section className="bg-[#0E1C42] py-24 sm:py-32 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#FCF2D1]/15">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
                Section 07 · Sacred Centres
              </p>
              <h2 className="mt-3 font-editorial text-5xl sm:text-6xl font-normal">
                Six Primary Holy Centres
              </h2>
            </div>
            <Link
              to="/sacred-centres"
              className="border border-[#FCF2D1]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
            >
              View All Centres
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {centres.map((centre) => (
              <article
                key={centre.id}
                className="border border-[#FCF2D1]/20 bg-[#010737] p-6 flex flex-col justify-between"
              >
                <div>
                  <ImagePlaceholder
                    src={centreAssetMap[centre.imageKey]}
                    alt={centre.name}
                    label={`imageAssets.sacredCentres.${centre.imageKey}`}
                    aspectRatio="16/10"
                  />
                  <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#FCF2D1]/60">
                    {centre.order} · {centre.location}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-[#FCF2D1]">
                    {centre.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FCF2D1]/75">
                    {centre.description}
                  </p>
                </div>

                <Link
                  to={`/sacred-centres/${centre.slug}`}
                  className="mt-6 inline-block border border-[#FCF2D1]/35 px-4 py-2 text-center text-[11px] uppercase tracking-[0.18em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
                >
                  Centre Details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — BRANCH DIRECTORY */}
      <section className="bg-[#FCF2D1] py-24 sm:py-32 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#010737]/15">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
                Section 08 · Branch Directory
              </p>
              <h2 className="mt-3 font-editorial text-5xl sm:text-6xl font-normal">
                22 Sacred Branches
              </h2>
            </div>
            <Link
              to="/branches"
              className="border border-[#010737] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#010737] hover:bg-[#010737] hover:text-[#FCF2D1] transition-colors"
            >
              Open Full Directory
            </Link>
          </div>

          {/* Search & Regional Filter */}
          <div className="mt-8 flex flex-col md:flex-row gap-4 border border-[#010737]/20 p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E1C42]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by branch name or location..."
                aria-label="Search branches"
                className="w-full border border-[#010737]/20 bg-transparent py-2.5 pl-9 pr-4 text-sm text-[#010737] focus:border-[#010737] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] cursor-pointer ${
                    regionFilter === region
                      ? "bg-[#010737] text-[#FCF2D1]"
                      : "border border-[#010737]/25 text-[#010737]"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {filteredBranches.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  className={`w-full border px-5 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer ${
                    selectedBranchId === branch.id
                      ? "border-[#010737] bg-[#010737] text-[#FCF2D1]"
                      : "border-[#010737]/20 text-[#010737] hover:border-[#010737]"
                  }`}
                >
                  <span className="font-editorial text-xl truncate">
                    {String(branch.number).padStart(2, "0")}. {branch.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] opacity-70 shrink-0">
                    {branch.isVerified ? branch.city : "Pending"}
                  </span>
                </button>
              ))}
            </div>

            {activeBranch && (
              <div className="lg:col-span-6 border border-[#010737]/20 bg-[#010737] p-7 text-[#FCF2D1]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#FCF2D1]/65">
                  Branch {String(activeBranch.number).padStart(2, "0")} of 22
                </p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-normal">
                  {activeBranch.name}
                </h3>
                <div className="mt-5 space-y-3 text-sm text-[#FCF2D1]/85">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{activeBranch.address}</span>
                  </p>
                  {activeBranch.phone && (
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>{activeBranch.phone}</span>
                    </p>
                  )}
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span>
                      Timings: {activeBranch.timings ?? "Pending verification"}
                    </span>
                  </p>
                </div>
                <Link
                  to={`/branches/${activeBranch.slug}`}
                  className="mt-7 inline-block border border-[#FCF2D1] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
                >
                  Inspect Branch Record
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
