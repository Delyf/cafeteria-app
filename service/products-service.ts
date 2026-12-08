import { Product } from "@/types";

const BASE_URL =
  typeof window !== "undefined"
    ? ""
    : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

const apiUrl = (path: string) => `${BASE_URL.replace(/\/$/, "")}/api${path}`;

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(apiUrl("/products"), { cache: "no-store" });
  if (!res.ok) throw new Error(`Error al obtener productos: ${res.status}`);
  return res.json();
}

export async function getProductByID(id: number): Promise<Product | null> {
  const res = await fetch(apiUrl(`/products/${id}`), { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Error al obtener producto: ${res.status}`);
  return res.json();
}

export async function createProduct(product: Omit<Product, "id" | "creado_en">) {
  const res = await fetch(apiUrl("/products"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Error al crear producto");
  return res.json();
}

export async function updateProduct(id: number, product: Partial<Product>) {
  const res = await fetch(apiUrl(`/products/${id}`), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Error al actualizar producto");
  return res.json();
}

export async function deleteProduct(id: number) {
  const res = await fetch(apiUrl(`/products/${id}`), { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar producto");
  return res.json();
}