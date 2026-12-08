import Link from "next/link";
import { Product } from "@/types";
import { EMOJI_CATEGORIA } from "@/config/products";

export function ProductCard({ product }: { product: Product }) {
  const emoji = EMOJI_CATEGORIA[product.categoria ?? ""] ?? "🍽️";

  return (
    <div className="bg-zinc-900 rounded-3xl p-5 flex flex-col">
      <div
        className={`h-64 w-full sm:w-3/4 mx-auto rounded-lg flex items-center justify-center overflow-hidden text-7xl ${
          product.imagen_url ? "bg-white" : "bg-zinc-800"
        }`}
      >
        {product.imagen_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imagen_url}
            alt={product.nombre}
            className="w-full h-full object-contain"
          />
        ) : (
          emoji
        )}
      </div>

      <h3 className="mt-4 text-sm text-zinc-100">{product.nombre}</h3>
      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{product.descripcion}</p>
      <p className="text-lg mt-3">MXN {product.precio}</p>

      <Link
        href={`/products/${product.id}`}
        className="mt-4 self-start bg-[#0a84ff] hover:bg-blue-500 text-white text-sm font-medium px-5 py-2 rounded-full"
      >
        Detalles del producto
      </Link>
    </div>
  );
}