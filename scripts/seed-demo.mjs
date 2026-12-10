import { hashPassword } from "better-auth/crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const { DATABASE_URL, SMOKE_DEMO_EMAIL, SMOKE_DEMO_PASSWORD } = process.env;
if (!DATABASE_URL || !SMOKE_DEMO_EMAIL || (SMOKE_DEMO_PASSWORD?.length ?? 0) < 16) {
  throw new Error("Supply a database URL and independent demo credentials of at least 16 characters.");
}
const client = new PrismaClient({ adapter: new PrismaPg({ connectionString: DATABASE_URL }) });
try {
  const email = SMOKE_DEMO_EMAIL.trim().toLowerCase();
  const password = await hashPassword(SMOKE_DEMO_PASSWORD);
  await client.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: { email, name: "Cont demonstrativ", role: "USER" },
    });
    await tx.account.create({
      data: { providerId: "credential", accountId: user.id, userId: user.id, password },
    });
  });
} finally {
  await client.$disconnect();
}
