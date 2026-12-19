import { NextResponse } from "next/server";

import { getProductById } from "@/lib/getProduct";

export async function GET(
  request: Request,
  { params }: { params: { productId: string } },
) {
  const productData = getProductById(params.productId);

  if (!productData)
    return NextResponse.json({ error: "Product Not Found" }, { status: 404 });

  return Response.json(productData);
}
