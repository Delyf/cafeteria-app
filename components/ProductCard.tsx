import Link from "next/link";
import { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-arena rounded-3xl p-5 flex flex-col">
      <div
        className={`h-64 w-full sm:w-3/4 mx-auto rounded-lg flex items-center justify-center overflow-hidden ${
          product.imagen_url ? "bg-crema" : "bg-trigo"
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
          <span className="text-sm text-cafe/60">Sin imagen</span>
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold text-cafe">{product.nombre}</h3>
      <p className="text-sm text-cafe/70 mt-1 line-clamp-2">{product.descripcion}</p>
      <p className="text-lg font-semibold text-cafe mt-3">MXN {product.precio}</p>

      <Link
        href={`/products/${product.id}`}
        className="mt-4 self-start bg-cafe hover:bg-moka text-white text-sm font-medium px-5 py-2 rounded-full"
      >
        Detalles del producto
      </Link>
    </div>
  );
}