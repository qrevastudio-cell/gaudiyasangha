import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { AboutPage, TraditionPage } from "@/pages/AboutTraditionPages";
import {
  SacredCentreDetailPage,
  SacredCentresPage,
} from "@/pages/CentresPages";
import { BranchDetailPage, BranchesPage } from "@/pages/BranchesPages";
import {
  ActivitiesPage,
  FestivalsPage,
  SevaPage,
} from "@/pages/ActivitiesFestivalsPages";
import {
  ContactPage,
  DonatePage,
  PrivacyPolicyPage,
  TermsPage,
} from "@/pages/DonateContactLegalPages";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/tradition" element={<TraditionPage />} />
        <Route path="/sacred-centres" element={<SacredCentresPage />} />
        <Route
          path="/sacred-centres/:slug"
          element={<SacredCentreDetailPage />}
        />
        <Route path="/branches" element={<BranchesPage />} />
        <Route path="/branches/:slug" element={<BranchDetailPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/festivals" element={<FestivalsPage />} />
        <Route path="/seva" element={<SevaPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
