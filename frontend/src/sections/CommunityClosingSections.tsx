import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { imageAssets } from "@/constants/imageAssets";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SEVA_CATEGORIES } from "@/data/sanghaData";
import { fetchFestivals } from "@/services/api";
import type { Festival } from "@/types";

const ACTIVITIES = [
  {
    title: "Daily Deity Worship",
    description:
      "Morning and evening Arati, bhoga offerings, and devotional chanting anchoring sanctuary life.",
    image: imageAssets.activities.dailyWorship,
    label: "imageAssets.activities.dailyWorship",
  },
  {
    title: "Srimad Bhagavatam Scholarship",
    description:
      "Regular discourses, Bhagavad-gita study, and preservation of Gaudiya Vaishnava literature.",
    image: imageAssets.activities.scriptureStudy,
    label: "imageAssets.activities.scriptureStudy",
  },
  {
    title: "Anna Daan & Prasadam Distribution",
    description:
      "Sanctified vegetarian meals offered first to the Deities and shared with pilgrims and neighbours.",
    image: imageAssets.activities.prasadamDistribution,
    label: "imageAssets.activities.prasadamDistribution",
  },
  {
    title: "Community Service",
    description:
      "Hospitality, festival coordination, and compassionate outreach across Sangha centres.",
    image: imageAssets.activities.communityService,
    label: "imageAssets.activities.communityService",
  },
];

export function CommunityClosingSections() {
  const [festivals, setFestivals] = useState<Festival[]>([]);

  useEffect(() => {
    fetchFestivals().then((res) => setFestivals(res.data));
  }, []);

  const festivalAssetMap: Record<string, string> = {
    janmashtami: imageAssets.festivals.janmashtami,
    gauraPurnima: imageAssets.festivals.gauraPurnima,
    kartik: imageAssets.festivals.kartik,
  };

  return (
    <>
      {/* SECTION 09 — ACTIVITIES */}
      <section className="bg-[#010737] py-24 sm:py-32 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#FCF2D1]/15">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
                Section 09 · Activities
              </p>
              <h2 className="mt-3 font-editorial text-5xl sm:text-6xl font-normal">
                Worship, Study &amp; Service
              </h2>
            </div>
            <Link
              to="/activities"
              className="border border-[#FCF2D1]/45 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
            >
              All Activities
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ACTIVITIES.map((act) => (
              <article
                key={act.title}
                className="border border-[#FCF2D1]/15 bg-[#0E1C42] p-6"
              >
                <ImagePlaceholder
                  src={act.image}
                  alt={act.title}
                  label={act.label}
                  aspectRatio="16/9"
                />
                <h3 className="mt-5 font-editorial text-3xl font-normal text-[#FCF2D1]">
                  {act.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FCF2D1]/75">
                  {act.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FESTIVALS */}
      <section className="bg-[#FCF2D1] py-24 sm:py-32 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#010737]/15">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
                Section 10 · Festivals
              </p>
              <h2 className="mt-3 font-editorial text-5xl sm:text-6xl font-normal">
                Sacred Annual Observances
              </h2>
            </div>
            <Link
              to="/festivals"
              className="border border-[#010737] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#010737] hover:bg-[#010737] hover:text-[#FCF2D1] transition-colors"
            >
              Festival Calendar
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {festivals.map((fest) => (
              <article
                key={fest.id}
                className="border border-[#010737]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <ImagePlaceholder
                    src={festivalAssetMap[fest.imageKey]}
                    alt={fest.name}
                    label={`imageAssets.festivals.${fest.imageKey}`}
                    aspectRatio="4/3"
                    variant="cream"
                  />
                  <h3 className="mt-5 font-editorial text-3xl font-normal text-[#010737]">
                    {fest.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#22396E]">
                    {fest.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0E1C42]/85">
                    {fest.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#010737]/15 pt-3 text-[10px] uppercase tracking-[0.16em] text-[#22396E]">
                  {fest.eventDate ?? "Schedule pending verification"}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — SEVA */}
      <section className="bg-[#0E1C42] py-24 sm:py-32 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
                Section 11 · Seva
              </p>
              <h2 className="mt-4 font-editorial text-5xl sm:text-6xl font-normal leading-[0.98]">
                Devotional Service
                <span className="block italic">&amp; Stewardship</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#FCF2D1]/80">
                Participate in Nitya Seva, Anna Daan, and temple preservation
                initiatives across the Sangha.
              </p>
              <Link
                to="/seva"
                className="mt-7 inline-block border border-[#FCF2D1] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
              >
                Explore Seva Initiatives
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SEVA_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="border border-[#FCF2D1]/20 bg-[#010737] p-6"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FCF2D1]/60">
                    {cat.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-normal text-[#FCF2D1]">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FCF2D1]/75">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — CLOSING */}
      <section className="relative overflow-hidden bg-[#010737] py-28 sm:py-36 text-[#FCF2D1]">
        <ImagePlaceholder
          src={imageAssets.homepage.closingSection}
          alt="International Gaudiya Sangha — Closing"
          label="imageAssets.homepage.closingSection"
          asBackground
          className="absolute inset-0 h-full w-full opacity-40"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1,7,55,0.85) 0%, rgba(1,7,55,0.75) 50%, rgba(1,7,55,0.98) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/70">
            Section 12 · Continue the Journey
          </p>
          <h2 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal leading-[0.96]">
            A Sacred Home
            <span className="block italic">Awaits Every Seeker.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FCF2D1]/85">
            Visit a sacred centre, join daily kirtan, or support Anna Daan and
            temple service.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/branches"
              className="border border-[#FCF2D1] bg-[#FCF2D1] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#010737] hover:bg-transparent hover:text-[#FCF2D1] transition-colors"
            >
              Explore 22 Branches
            </Link>
            <Link
              to="/donate"
              className="border border-[#FCF2D1]/50 bg-[#22396E]/60 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
            >
              Offer Seva
            </Link>
            <Link
              to="/contact"
              className="border border-[#FCF2D1]/45 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1] hover:border-[#FCF2D1]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
