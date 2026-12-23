import { PrismaClient } from "@prisma/client";
import {
  VERIFIED_BRANCHES,
  VERIFIED_CENTRES,
  VERIFIED_FESTIVALS,
} from "./verifiedCatalog";

const prisma = new PrismaClient();

async function seed() {
  for (const branch of VERIFIED_BRANCHES) {
    await prisma.branch.upsert({
      where: { slug: branch.slug },
      update: branch,
      create: branch,
    });
  }

  for (const centre of VERIFIED_CENTRES) {
    await prisma.sacredCentre.upsert({
      where: { slug: centre.slug },
      update: centre,
      create: centre,
    });
  }

  for (const fest of VERIFIED_FESTIVALS) {
    await prisma.festival.upsert({
      where: { slug: fest.slug },
      update: fest,
      create: fest,
    });
  }

  console.info("Seeded verified branches, centres, and festivals.");
}

seed()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
