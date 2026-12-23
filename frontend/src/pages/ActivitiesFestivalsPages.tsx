import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { imageAssets } from "@/constants/imageAssets";
import { SEVA_CATEGORIES } from "@/data/sanghaData";
import { fetchFestivals } from "@/services/api";
import type { Festival } from "@/types";

export function ActivitiesPage() {
  const items = [
    {
      title: "Daily Deity Worship",
      description:
        "Morning and evening Arati, bhoga offerings, and congregational kirtan.",
      src: imageAssets.activities.dailyWorship,
      label: "imageAssets.activities.dailyWorship",
    },
    {
      title: "Srimad Bhagavatam Scholarship",
      description:
        "Bhagavad-gita and Srimad Bhagavatam study, discourses, and publications.",
      src: imageAssets.activities.scriptureStudy,
      label: "imageAssets.activities.scriptureStudy",
    },
    {
      title: "Anna Daan & Prasadam Distribution",
      description:
        "Daily sanctified meals served to pilgrims, students, and local communities.",
      src: imageAssets.activities.prasadamDistribution,
      label: "imageAssets.activities.prasadamDistribution",
    },
    {
      title: "Community Service",
      description:
        "Volunteer participation, pilgrim hospitality, and regional temple support.",
      src: imageAssets.activities.communityService,
      label: "imageAssets.activities.communityService",
    },
  ];

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Devotional Life
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            Activities &amp; Scholarship
          </h1>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.title}
                className="border border-[#FCF2D1]/20 bg-[#0E1C42] p-6"
              >
                <ImagePlaceholder
                  src={item.src}
                  alt={item.title}
                  label={item.label}
                  aspectRatio="16/9"
                />
                <h2 className="mt-5 font-editorial text-3xl font-normal">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#FCF2D1]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function FestivalsPage() {
  const [festivals, setFestivals] = useState<Festival[]>([]);

  useEffect(() => {
    fetchFestivals().then((res) => setFestivals(res.data));
  }, []);

  const assetMap: Record<string, string> = {
    janmashtami: imageAssets.festivals.janmashtami,
    gauraPurnima: imageAssets.festivals.gauraPurnima,
    kartik: imageAssets.festivals.kartik,
  };

  return (
    <MainLayout>
      <section className="bg-[#FCF2D1] pt-36 pb-24 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
            Annual Observances
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            Festivals
          </h1>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {festivals.map((fest) => (
              <article
                key={fest.id}
                className="border border-[#010737]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <ImagePlaceholder
                    src={assetMap[fest.imageKey]}
                    alt={fest.name}
                    label={`imageAssets.festivals.${fest.imageKey}`}
                    aspectRatio="4/3"
                    variant="cream"
                  />
                  <h2 className="mt-5 font-editorial text-3xl font-normal">
                    {fest.name}
                  </h2>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#22396E]">
                    {fest.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[#0E1C42]/85">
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
    </MainLayout>
  );
}

export function SevaPage() {
  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Selfless Service
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            Seva &amp; Community
          </h1>

          <div className="mt-12">
            <ImagePlaceholder
              src={imageAssets.seva.sevaBackground}
              alt="Seva and Community Service"
              label="imageAssets.seva.sevaBackground"
              aspectRatio="21/8"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SEVA_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="border border-[#FCF2D1]/20 bg-[#0E1C42] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FCF2D1]/60">
                    {cat.subtitle}
                  </p>
                  <h2 className="mt-2 font-editorial text-2xl font-normal">
                    {cat.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#FCF2D1]/75">
                    {cat.description}
                  </p>
                </div>
                <Link
                  to="/donate"
                  className="mt-6 inline-block border border-[#FCF2D1]/45 px-4 py-2 text-center text-[11px] uppercase tracking-[0.18em] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
                >
                  Learn About Offerings
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
