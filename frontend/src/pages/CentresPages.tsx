import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Clock } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { imageAssets } from "@/constants/imageAssets";
import { fetchSacredCentreBySlug, fetchSacredCentres } from "@/services/api";
import type { SacredCentre } from "@/types";

const centreAssetMap: Record<string, string> = {
  mayapur: imageAssets.sacredCentres.mayapur,
  vrindavan: imageAssets.sacredCentres.vrindavan,
  bankura: imageAssets.sacredCentres.bankura,
  centreFour: imageAssets.sacredCentres.centreFour,
  centreFive: imageAssets.sacredCentres.centreFive,
  centreSix: imageAssets.sacredCentres.centreSix,
};

export function SacredCentresPage() {
  const [centres, setCentres] = useState<SacredCentre[]>([]);

  useEffect(() => {
    fetchSacredCentres().then((res) => setCentres(res.data));
  }, []);

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-20 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Six Primary Holy Centres
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            Sacred Centres
          </h1>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {centres.map((centre) => (
              <article
                key={centre.id}
                className="border border-[#FCF2D1]/20 bg-[#0E1C42] p-6 flex flex-col justify-between"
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
                  <h2 className="mt-2 font-editorial text-3xl font-normal">
                    {centre.name}
                  </h2>
                  <p className="mt-3 text-sm text-[#FCF2D1]/80">
                    {centre.description}
                  </p>
                </div>
                <Link
                  to={`/sacred-centres/${centre.slug}`}
                  className="mt-6 inline-block border border-[#FCF2D1]/45 px-4 py-2.5 text-center text-[11px] uppercase tracking-[0.18em] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
                >
                  View Centre
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function SacredCentreDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [centre, setCentre] = useState<SacredCentre | undefined>();

  useEffect(() => {
    if (slug) {
      fetchSacredCentreBySlug(slug).then(setCentre);
    }
  }, [slug]);

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1] min-h-[75vh]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Link
            to="/sacred-centres"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FCF2D1]/70 hover:text-[#FCF2D1]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Sacred Centres</span>
          </Link>

          {!centre ? (
            <div className="mt-12 border border-[#FCF2D1]/20 p-10">
              <h1 className="font-editorial text-4xl">Centre Not Found</h1>
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#FCF2D1]/65">
                  {centre.order} · {centre.location}
                </p>
                <h1 className="mt-3 font-editorial text-5xl sm:text-6xl font-normal">
                  {centre.name}
                </h1>
              </div>

              <ImagePlaceholder
                src={centreAssetMap[centre.imageKey]}
                alt={centre.name}
                label={`imageAssets.sacredCentres.${centre.imageKey}`}
                aspectRatio="16/9"
              />

              <p className="text-base leading-relaxed text-[#FCF2D1]/85">
                {centre.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#FCF2D1]/15 pt-6 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{centre.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{centre.phone ?? "Pending verification"}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{centre.timings ?? "Pending verification"}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
