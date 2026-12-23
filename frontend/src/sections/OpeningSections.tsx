import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { imageAssets } from "@/constants/imageAssets";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function OpeningSections() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION 01 — SACRED BEGINNING */}
      <section className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#010737] text-[#FCF2D1]">
        <ImagePlaceholder
          src={imageAssets.homepage.heroBackground}
          alt="International Gaudiya Sangha — Sacred Beginning"
          label="imageAssets.homepage.heroBackground"
          asBackground
          className="absolute inset-0 h-full w-full"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1,7,55,0.5) 0%, rgba(1,7,55,0.25) 45%, rgba(1,7,55,0.88) 88%, rgba(1,7,55,1) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-32">
          <p className="hero-stagger text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#FCF2D1]/80">
            Śrī Śrī Rādhā Mādhava Vijayate
          </p>

          <h1 className="hero-stagger mt-4 font-editorial text-5xl sm:text-7xl lg:text-[5.5rem] font-normal leading-[0.95] tracking-tight text-[#FCF2D1]">
            International
            <span className="block italic">Gaudiya Sangha</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl font-editorial text-2xl sm:text-3xl italic text-[#FCF2D1]/90">
            &ldquo;Hare Kṛṣṇa — Where Eternal Devotion Flows in Unconditional
            Love.&rdquo;
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#FCF2D1]/20 pt-6">
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="border border-[#FCF2D1] bg-[#FCF2D1] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#010737] transition-colors hover:bg-transparent hover:text-[#FCF2D1]"
              >
                Our Mission
              </Link>
              <Link
                to="/branches"
                className="border border-[#FCF2D1]/45 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1] transition-colors hover:border-[#FCF2D1]"
              >
                22 Sacred Branches
              </Link>
            </div>
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#FCF2D1]/70">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              Scroll to Continue
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTRODUCTION */}
      <section className="bg-[#FCF2D1] py-24 sm:py-32 text-[#010737]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="section-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
                Section 02 · Introduction
              </p>
              <h2 className="mt-4 font-editorial text-5xl sm:text-6xl font-normal leading-[0.98] text-[#010737]">
                A Living Sanctuary
                <span className="block italic">of Devotion &amp; Service.</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#0E1C42]/90">
                Headquartered in Sri Dham Mayapur and extending to Sri
                Vrindavan Dham and 22 sacred branches, International Gaudiya
                Sangha preserves daily deity worship, scriptural scholarship,
                and compassionate Anna Daan.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-block border border-[#010737] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#010737] hover:bg-[#010737] hover:text-[#FCF2D1] transition-colors"
              >
                Read About the Sangha
              </Link>
            </div>

            <div className="lg:col-span-6">
              <ImagePlaceholder
                src={imageAssets.homepage.introductionFeature}
                alt="International Gaudiya Sangha Sanctuary"
                label="imageAssets.homepage.introductionFeature"
                aspectRatio="4/3"
                variant="cream"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — LIVING TRADITION */}
      <section className="bg-[#0E1C42] py-24 sm:py-32 text-[#FCF2D1]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="section-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ImagePlaceholder
                src={imageAssets.tradition.traditionHero}
                alt="Gaudiya Vaishnava Spiritual Heritage"
                label="imageAssets.tradition.traditionHero"
                aspectRatio="4/5"
              />
              <div className="sm:mt-12">
                <ImagePlaceholder
                  src={imageAssets.tradition.historicalLegacy}
                  alt="Historical Tradition Archive"
                  label="imageAssets.tradition.historicalLegacy"
                  aspectRatio="4/5"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
                Section 03 · Living Tradition
              </p>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal leading-[1.02] text-[#FCF2D1]">
                Rooted in the Gaudiya
                <span className="block italic">Vaishnava Heritage.</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#FCF2D1]/80">
                The Sangha identifies its spiritual foundation with Sri Chaitanya
                Mahaprabhu and the classical Gaudiya Vaishnava tradition. Wider
                historical context is clearly distinguished from
                organisation-specific institutional records awaiting official
                verification.
              </p>
              <Link
                to="/tradition"
                className="mt-8 inline-block border border-[#FCF2D1]/50 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#FCF2D1] hover:text-[#010737] transition-colors"
              >
                Explore the Tradition
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — PHILOSOPHY */}
      <section className="relative bg-[#010737] py-24 sm:py-36 text-[#FCF2D1]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 text-center">
          <div className="section-reveal">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCF2D1]/65">
              Section 04 · Philosophy
            </p>
            <h2 className="mt-4 font-editorial text-4xl sm:text-5xl font-normal text-[#FCF2D1]">
              Scriptural Foundation
            </h2>

            <div className="mt-10 border-t border-b border-[#FCF2D1]/20 py-12">
              <p className="font-devanagari text-2xl sm:text-4xl leading-[1.8] text-[#FCF2D1]">
                तृणादपि सुनीचेन तरोरपि सहिष्णुना ।
                <br />
                अमानिना मानदेन कीर्तनीयः सदा हरिः ॥
              </p>
              <p className="mt-6 font-editorial text-xl sm:text-2xl italic leading-relaxed text-[#FCF2D1]/90">
                &ldquo;One who is humbler than a blade of grass, more tolerant
                than a tree, offering all respect to others without desiring it
                for oneself, can always chant the Holy Name.&rdquo;
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#FCF2D1]/60">
                Śrī Śikṣāṣṭakam · Verse 3 (Sri Chaitanya Mahaprabhu)
              </p>
            </div>

            <div className="mt-10 mx-auto max-w-2xl">
              <ImagePlaceholder
                src={imageAssets.philosophy.scriptureVisual}
                alt="Sacred Gaudiya Vaishnava Scripture"
                label="imageAssets.philosophy.scriptureVisual"
                aspectRatio="21/9"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
