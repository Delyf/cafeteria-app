import "server-only";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { Product } from "@/types";

export async function getAllProducts(): Promise<Product[]> {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("creado_en", { ascending: false });
  if (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
  return data as Product[];
}

export async function getProductById(id: number): Promise<Product | null> {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    console.error("Error en Supabase:", error);
    return null;
  }
  return data as Product | null;
}

export async function addProduct(productData: Omit<Product, "id" | "creado_en">) {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("products")
    .insert([productData])
    .select();
  if (error) throw new Error(error.message);
  return data;
}
export async function updateProduct(id: number, productData: Partial<Product>) {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("products")
    .update(productData)
    .eq("id", id)
    .select();
  if (error) throw new Error(error.message);
  if (!data || data.length === 0) {
    throw new Error("No se actualizó ningún producto (revisa las políticas RLS)");
  }
  return data;
}

export async function deleteProduct(id: number) {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select();
  if (error) throw new Error(error.message);
  if (!data || data.length === 0) {
    throw new Error("No se eliminó ningún producto (revisa las políticas RLS)");
  }
  return data;
}