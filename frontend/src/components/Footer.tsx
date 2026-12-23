import { Link } from "react-router-dom";
import { imageAssets } from "@/constants/imageAssets";

export function Footer() {
  return (
    <footer className="border-t border-[#FCF2D1]/15 bg-[#010737] py-16 text-[#FCF2D1]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[#FCF2D1]/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              {imageAssets.brand.emblem ? (
                <img
                  src={imageAssets.brand.emblem}
                  alt="International Gaudiya Sangha"
                  className="h-11 w-11 object-contain border border-[#FCF2D1]/30 bg-[#FCF2D1] p-1"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center border border-[#FCF2D1]/35 bg-[#0E1C42] font-editorial text-xl text-[#FCF2D1]">
                  IGS
                </div>
              )}
              <div>
                <p className="font-editorial text-2xl font-normal text-[#FCF2D1]">
                  International Gaudiya Sangha
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#FCF2D1]/60">
                  Śrī Śrī Rādhā Mādhava Vijayate
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FCF2D1]/70">
              Hare Kṛṣṇa — Where Eternal Devotion Flows in Unconditional Love.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCF2D1]/65">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FCF2D1]/80">
              <li>
                <Link to="/about" className="hover:text-[#FCF2D1]">
                  About &amp; Mission
                </Link>
              </li>
              <li>
                <Link to="/tradition" className="hover:text-[#FCF2D1]">
                  Living Tradition
                </Link>
              </li>
              <li>
                <Link to="/sacred-centres" className="hover:text-[#FCF2D1]">
                  Sacred Centres
                </Link>
              </li>
              <li>
                <Link to="/branches" className="hover:text-[#FCF2D1]">
                  22 Branches
                </Link>
              </li>
              <li>
                <Link to="/activities" className="hover:text-[#FCF2D1]">
                  Activities &amp; Seva
                </Link>
              </li>
              <li>
                <Link to="/festivals" className="hover:text-[#FCF2D1]">
                  Festivals
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCF2D1]/65">
              Headquarters &amp; Contact
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#FCF2D1]/80">
              Sri Chaitanya Math Road, Sri Dham Mayapur, Nadia, West Bengal
              741313
            </p>
            <p className="mt-2 text-sm text-[#FCF2D1]">+91 3472 245 218</p>
            <p className="mt-1 text-sm text-[#FCF2D1]/80">
              info@gaudiyasangha.org · seva@gaudiyasangha.org
            </p>
            <div className="mt-5 flex gap-4 text-xs text-[#FCF2D1]/60">
              <Link to="/privacy-policy" className="hover:text-[#FCF2D1]">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#FCF2D1]">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FCF2D1]/55">
          <p>International Gaudiya Sangha</p>
          <p>Unverified organisational records remain marked pending confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
