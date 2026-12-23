import { authOptions } from "@/utils/authOptions";
import { EditPlaceArgs } from "@/domain/Place/Place.webService";
import {
  missingBodyError,
  mustBeAuthenticatedError,
  toResponse,
  unknownError,
} from "@/domain/apiErrors";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { PrismaClientValidationError } from "@prisma/client/runtime/library";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function PUT(request: NextRequest) {
  let body: EditPlaceArgs;
  try {
    body = (await request.json()) as EditPlaceArgs;
  } catch {
    return toResponse(missingBodyError);
  }
  const { user } = (await getServerSession(authOptions)) ?? {};
  if (!user) {
    return toResponse(mustBeAuthenticatedError);
  }

  const {
    id,
    address,
    city,
    isClosed,
    isSafe,
    latitude,
    longitude,
    name,
    size,
    website,
  } = body;
  try {
    const updatedPlace = await prisma.place.update({
      where: { id: id },
      data: Prisma.validator<Prisma.PlaceUpdateInput>()({
        address: address,
        city: city,
        isClosed: isClosed,
        isSafe: isSafe,
        latitude: latitude,
        longitude: longitude,
        name: name,
        size: size,
        website: website,
      }),
    });
    revalidateTag("places", { expire: 0 });
    return NextResponse.json(updatedPlace);
  } catch (error) {
    console.error(error);
    if (error instanceof PrismaClientValidationError) {
      return NextResponse.json(
        {
          message:
            "There was an error with your data when trying to update a place.",
        },
        { status: 400 },
      );
    }
    return toResponse(unknownError);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = decodeURIComponent(rawId);
  const { user } = (await getServerSession(authOptions)) ?? {};
  if (!user) {
    return toResponse(mustBeAuthenticatedError);
  }
  try {
    await prisma.place.delete({
      where: {
        id: id,
      },
    });
    revalidateTag("places", { expire: 0 });
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error(error);

    if (error instanceof PrismaClientValidationError) {
      return NextResponse.json(
        {
          message:
            "There was an error with your data when trying to delete a place.",
        },
        { status: 400 },
      );
    }
    return toResponse(unknownError);
  }
}
