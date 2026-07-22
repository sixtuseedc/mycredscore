import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// NOTE: MyCredScore Nigeria does not currently hold a credit bureau license.
// This endpoint produces an educational, illustrative score derived from the
// applicant's self-reported inputs. It is not a regulated credit bureau report
// and must not be treated as one until a licensed bureau integration is live.
function generateEducationalScore(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }

  const paymentHistory = 60 + (hash % 40); // 60-99
  const utilization = 50 + ((hash >> 2) % 45); // 50-94
  const creditAge = 40 + ((hash >> 4) % 55); // 40-94
  const inquiries = 55 + ((hash >> 6) % 40); // 55-94
  const creditMix = 45 + ((hash >> 8) % 50); // 45-94

  const weighted =
    paymentHistory * 0.35 +
    utilization * 0.3 +
    creditAge * 0.15 +
    inquiries * 0.1 +
    creditMix * 0.1;

  const score = Math.round(300 + (weighted / 100) * 550); // maps to 300-850

  let status = "Poor";
  if (score >= 800) status = "Exceptional";
  else if (score >= 740) status = "Very Good";
  else if (score >= 670) status = "Good";
  else if (score >= 580) status = "Fair";

  const limitNaira = Math.round((score / 850) * 800000 / 5000) * 5000;

  return {
    score,
    status,
    limitNaira,
    factors: {
      paymentHistory,
      utilization,
      creditAge,
      inquiries,
      creditMix,
    },
  };
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }

  const checks = await prisma.creditCheck.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    checks: checks.map((c: (typeof checks)[number]) => ({
      id: c.id,
      score: c.score,
      status: c.status,
      limitNaira: c.limitNaira,
      factors: JSON.parse(c.factors),
      createdAt: c.createdAt,
    })),
  });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Please log in to run a credit check." }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { fullName, dob, address, idLast4, source } = body as Record<string, string>;

    // The dashboard's "Connect Bank via Mono" button runs a quick check without
    // the full identity form; /check collects fullName/dob/address/idLast4 first.
    if (source !== "mono-connect" && (!fullName || !dob || !address || !idLast4)) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const seed = `${session.user.id}-${fullName || session.user.email}-${dob || ""}-${idLast4 || "mono"}`;
    const result = generateEducationalScore(seed);

    const saved = await prisma.creditCheck.create({
      data: {
        userId: session.user.id,
        score: result.score,
        status: result.status,
        limitNaira: result.limitNaira,
        factors: JSON.stringify(result.factors),
      },
    });

    return NextResponse.json({
      id: saved.id,
      score: result.score,
      status: result.status,
      limitNaira: result.limitNaira,
      factors: result.factors,
      createdAt: saved.createdAt,
    });
  } catch (err) {
    console.error("Check error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
