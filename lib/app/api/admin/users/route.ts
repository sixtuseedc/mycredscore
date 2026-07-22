import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized." }, { status: 403 });
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      createdAt: true,
      checks: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { score: true, status: true, createdAt: true },
      },
    },
  });

  const totalChecks = await prisma.creditCheck.count();

  return NextResponse.json({
    users: users.map((u: (typeof users)[number]) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      createdAt: u.createdAt,
      latestScore: u.checks[0]?.score ?? null,
      latestStatus: u.checks[0]?.status ?? null,
    })),
    totalUsers: users.length,
    totalChecks,
  });
}
