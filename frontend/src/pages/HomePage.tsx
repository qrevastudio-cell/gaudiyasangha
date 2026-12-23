import { MainLayout } from "@/layouts/MainLayout";
import { OpeningSections } from "@/sections/OpeningSections";
import { HeritageSections } from "@/sections/HeritageSections";
import { CommunityClosingSections } from "@/sections/CommunityClosingSections";

export function HomePage() {
  return (
    <MainLayout>
      <OpeningSections />
      <HeritageSections />
      <CommunityClosingSections />
    </MainLayout>
  );
}
