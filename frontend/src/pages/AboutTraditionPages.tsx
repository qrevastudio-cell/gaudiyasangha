import { MainLayout } from "@/layouts/MainLayout";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { imageAssets } from "@/constants/imageAssets";
import { SIX_GOSWAMIS_DATA } from "@/data/sanghaData";

export function AboutPage() {
  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-20 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            About International Gaudiya Sangha
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal leading-[0.96]">
            Mission, Heritage &amp;
            <span className="block italic">Spiritual Purpose</span>
          </h1>
          <div className="mt-12">
            <ImagePlaceholder
              src={imageAssets.mission.missionBackground}
              alt="International Gaudiya Sangha Mission"
              label="imageAssets.mission.missionBackground"
              aspectRatio="21/9"
            />
          </div>
        </div>
      </section>

      <section id="mission" className="bg-[#FCF2D1] py-20 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5 text-base leading-relaxed text-[#0E1C42]/90">
            <h2 className="font-editorial text-4xl font-normal text-[#010737]">
              Our Mission
            </h2>
            <p>
              International Gaudiya Sangha preserves and shares the devotional
              teachings of Sri Chaitanya Mahaprabhu through daily deity worship,
              Srimad Bhagavatam scholarship, Harinam Sankirtan, and Anna Daan
              across its 6 primary holy centres and 22 sacred branches.
            </p>
            <p id="history" className="border-l-2 border-[#22396E] pl-4 text-sm">
              <strong>Institutional History Note:</strong> Organisation-specific
              founding dates, charter records, and succession documentation are
              maintained as pending official verification from Sangha
              representatives.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ImagePlaceholder
              src={imageAssets.mission.communityImage}
              alt="Sangha Community"
              label="imageAssets.mission.communityImage"
              aspectRatio="4/3"
              variant="cream"
            />
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function TraditionPage() {
  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-20 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Gaudiya Vaishnava Tradition
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal leading-[0.96]">
            The Living Stream
            <span className="block italic">of Bhakti</span>
          </h1>
          <div className="mt-12">
            <ImagePlaceholder
              src={imageAssets.tradition.traditionHero}
              alt="Gaudiya Vaishnava Tradition"
              label="imageAssets.tradition.traditionHero"
              aspectRatio="21/9"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FCF2D1] py-20 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal mb-10">
            The Six Goswamis of Vrindavan
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SIX_GOSWAMIS_DATA.map((g) => (
              <div key={g.id} className="border border-[#010737]/20 p-6">
                <ImagePlaceholder
                  src={g.imageKey}
                  alt={g.name}
                  label={`imageAssets.goswamis (${g.id})`}
                  aspectRatio="4/3"
                  variant="cream"
                />
                <h3 className="mt-4 font-editorial text-2xl font-normal">
                  {g.name}
                </h3>
                <p className="mt-2 text-sm text-[#0E1C42]/85">{g.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
