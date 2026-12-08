import { notFound } from "next/navigation";
import { getProductByID } from "@/service/products-service";
import { ProductForm } from "../../components/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditarProducto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const productId = Number((await params).id);
  if (!productId || isNaN(productId)) return notFound();

  const product = await getProductByID(productId);
  if (!product) return notFound();

  return <ProductForm product={product} />;
}