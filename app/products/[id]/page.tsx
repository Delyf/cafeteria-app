import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductByID } from "@/service/products-service";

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

  return (
    <main className="max-w-5xl mx-auto p-6">
      <Link href="/products" className="text-sm text-cafe/70 hover:text-cafe">
        ← Volver al menú
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 bg-arena rounded-3xl p-6">
        <div
          className={`h-80 rounded-xl flex items-center justify-center overflow-hidden ${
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

        <div className="flex flex-col justify-center">
          <span className="self-start text-xs bg-trigo text-cafe px-3 py-1 rounded-full">
            {product.categoria}
          </span>
          <h1 className="text-3xl font-bold text-cafe mt-3">{product.nombre}</h1>
          <p className="text-cafe/70 mt-2">{product.descripcion}</p>
          <p className="text-3xl font-semibold text-cafe mt-6">MXN {product.precio}</p>
          <p
            className={`text-sm mt-2 font-medium ${
              product.disponible ? "text-green-800" : "text-red-700"
            }`}
          >
            {product.disponible ? "Disponible" : "Agotado"}
          </p>
        </div>
      </div>
    </main>
  );
}