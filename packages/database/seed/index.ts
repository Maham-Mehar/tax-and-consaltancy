import { PrismaClient } from "@prisma/client";
import { ACCUTAX_SERVICE_CATALOG } from "@accutax/types";

const prisma = new PrismaClient();

async function main() {
  for (const service of ACCUTAX_SERVICE_CATALOG) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: {
        slug: service.slug,
        name: service.name,
        category: service.category,
        description: service.description,
      },
      update: {
        name: service.name,
        category: service.category,
        description: service.description,
        isActive: true,
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });