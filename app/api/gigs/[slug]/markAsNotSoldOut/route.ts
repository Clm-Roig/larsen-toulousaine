import { authOptions } from "@/utils/authOptions";
import {
  mustBeAuthenticatedError,
  toResponse,
  unknownError,
} from "@/domain/apiErrors";
import prisma from "@/lib/prisma";
import { PrismaClientValidationError } from "@prisma/client/runtime/library";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { revalidateGigsCache } from "@/app/api/utils/gigs";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const { user } = (await getServerSession(authOptions)) ?? {};
  if (!user) {
    return toResponse(mustBeAuthenticatedError);
  }
  try {
    const updatedGig = await prisma.gig.update({
      where: {
        slug: slug,
      },
      data: {
        isSoldOut: false,
      },
    });
    revalidateGigsCache(updatedGig.date);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error(error);
    if (error instanceof PrismaClientValidationError) {
      return NextResponse.json(
        {
          message:
            "There was an error with your data when trying to mark a gig as not sold out.",
        },
        { status: 400 },
      );
    }
    return toResponse(unknownError);
  }
}
