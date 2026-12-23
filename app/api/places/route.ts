import { CreatePlaceArgs } from "@/domain/Place/Place.webService";
import {
  missingBodyError,
  mustBeAuthenticatedError,
  toResponse,
  unknownError,
} from "@/domain/apiErrors";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { PrismaClientValidationError } from "@prisma/client/runtime/library";
import { authOptions } from "@/utils/authOptions";
import { getPrismaOrderByFromRequest } from "@/app/api/utils/orderBy";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";

async function getCachedPlaces(
  // Pass a canonical sort signature (or normalized orderBy) so the cache key stays deterministic
  orderBy: Prisma.PlaceOrderByWithRelationInput[],
) {
  "use cache";
  cacheLife("days");
  cacheTag("places");
  const places = await prisma.place.findMany({
    orderBy: orderBy,
    include: {
      _count: {
        select: { gigs: true },
      },
    },
  });
  return places;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sortBy = searchParams.getAll("sortBy");
  const order = searchParams.getAll("order") as Prisma.SortOrder[];

  const orderBy = getPrismaOrderByFromRequest({
    validFields: ["name", "gigs._count"],
    order: order,
    sortBy: sortBy,
    defaultSort: { name: "asc" },
  }) as Prisma.PlaceOrderByWithRelationInput[];
  const places = await getCachedPlaces(orderBy);
  return NextResponse.json({
    places: places,
  });
}

export async function POST(request: NextRequest) {
  let body: CreatePlaceArgs;
  try {
    body = (await request.json()) as CreatePlaceArgs;
  } catch {
    return toResponse(missingBodyError);
  }

  const { user } = (await getServerSession(authOptions)) ?? {};
  if (!user) {
    return toResponse(mustBeAuthenticatedError);
  }

  try {
    const createdPlace = await prisma.place.create({
      data: Prisma.validator<Prisma.PlaceCreateInput>()({
        ...body,
      }),
      include: {
        _count: {
          select: { gigs: true },
        },
      },
    });
    revalidateTag("places", { expire: 0 });
    return NextResponse.json(createdPlace);
  } catch (error) {
    console.error(error);
    if (error instanceof PrismaClientValidationError) {
      return NextResponse.json(
        {
          message:
            "There was an error with your data when trying to create a place.",
        },
        { status: 400 },
      );
    }
    return toResponse(unknownError);
  }
}
