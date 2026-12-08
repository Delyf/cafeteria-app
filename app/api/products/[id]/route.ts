import { NextResponse } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "../dataSource";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const id = Number((await params).id);
  const product = await getProductById(id);
  if (!product) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function PUT(request: Request, { params }: Ctx) {
  try {
    const id = Number((await params).id);
    const body = await request.json();
    const data = await updateProduct(id, body);
    return NextResponse.json({ message: "Producto actualizado", data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  try {
    const id = Number((await params).id);
    await deleteProduct(id);
    return NextResponse.json({ message: "Producto eliminado" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}