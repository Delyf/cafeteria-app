import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-24 text-center">
      <p className="text-6xl"></p>
      <h1 className="text-5xl font-bold mt-4">Cafetería</h1>
      <p className="text-zinc-400 mt-3 max-w-md mx-auto">
        Café de especialidad, postres y bebidas frías preparados al momento.
      </p>
      <div className="flex gap-4 justify-center mt-8">
        <Link href="/products" className="bg-moka hover:bg-trigo text-white px-6 py-3 rounded-full font-medium">
          Ver menú
        </Link>
        <Link href="/dashboard/products" className="bg-moka hover:bg-trigo px-6 py-3 rounded-full  text-white px-6 py-3 rounded-full font-medium">
          Administrar
        </Link>
      </div>
    </main>
  );
}