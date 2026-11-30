// Fills the database with the content from the CV.
// Safe to re-run: projects are upserted by slug; experiences and skills are replaced.
//   npm run db:seed
import { PrismaClient } from "@prisma/client";
import { projects, experiences, skillGroups } from "./seed-data";

const prisma = new PrismaClient();

async function main() {
  for (const p of projects) {
    const data = { ...p, gallery: JSON.stringify(p.gallery) };
    await prisma.project.upsert({ where: { slug: p.slug }, update: data, create: data });
  }

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({ data: experiences });

  await prisma.skillGroup.deleteMany();
  await prisma.skillGroup.createMany({ data: skillGroups });

  console.log(`Seeded ${projects.length} projects, ${experiences.length} experiences, ${skillGroups.length} skill groups.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
