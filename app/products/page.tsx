import Link from "next/link";
import { getProducts } from "@/service/products-service";
import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/types";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const productos = (await getProducts()).filter((p) => p.disponible);

  const grupos = productos.reduce<Record<string, Product[]>>((acc, p) => {
    const cat = p.categoria ?? "Otros";
    (acc[cat] ||= []).push(p);
    return acc;
  }, {});

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between py-8">
        <h1 className="text-2xl font-bold">Nuestro menú</h1>
        <Link
          href="/dashboard/products"
          className="bg-moka hover:bg-trigo hover:text-cafe text-white text-sm font-semibold px-5 py-2.5 rounded-full"
        >
          Administrar productos
        </Link>
      </div>

      <div className="space-y-12">
        {Object.keys(grupos).length === 0 && (
          <p className="text-zinc-400">Aún no hay productos disponibles.</p>
        )}
        {Object.entries(grupos).map(([categoria, items]) => (
          <section key={categoria}>
            <h2 className="text-xl font-semibold mb-4 text-cafe">{categoria}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}