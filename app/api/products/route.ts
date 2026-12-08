import { NextResponse } from "next/server";
import { getAllProducts, addProduct } from "./dataSource";

export async function GET() {
  try {
    return NextResponse.json(await getAllProducts());
  } catch {
    return NextResponse.json({ error: "Error al obtener los productos" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = await addProduct(body);
    return NextResponse.json({ message: "Producto guardado", data }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Error al guardar" }, { status: 500 });
  }
}