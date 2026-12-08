import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductByID } from "@/service/products-service";
import { EMOJI_CATEGORIA } from "@/config/products";

export const dynamic = "force-dynamic";

export default async function DetalleProducto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = Number(id);
  if (!productId || isNaN(productId)) return notFound();

  const product = await getProductByID(productId);
  if (!product) return notFound();

  const emoji = EMOJI_CATEGORIA[product.categoria ?? ""] ?? "🍽️";

  return (
    <main className="max-w-5xl mx-auto p-6">
      <Link href="/products" className="text-sm text-zinc-400 hover:text-white">
        ← Volver al menú
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 bg-zinc-900 rounded-3xl p-6">
        <div
          className={`h-80 rounded-xl flex items-center justify-center overflow-hidden text-8xl ${
            product.imagen_url ? "bg-white" : "bg-zinc-800"
          }`}
        >
          {product.imagen_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.imagen_url} alt={product.nombre} className="w-full h-full object-contain" />
          ) : (
            emoji
          )}
        </div>

        <div className="flex flex-col justify-center">
          <span className="self-start text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">
            {product.categoria}
          </span>
          <h1 className="text-3xl font-bold mt-3">{product.nombre}</h1>
          <p className="text-zinc-400 mt-2">{product.descripcion}</p>
          <p className="text-3xl mt-6">MXN {product.precio}</p>
          <p className={`text-sm mt-2 font-medium ${product.disponible ? "text-green-400" : "text-red-400"}`}>
            {product.disponible ? "Disponible" : "Agotado"}
          </p>
        </div>
      </div>
    </main>
  );
}