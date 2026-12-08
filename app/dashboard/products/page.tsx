import Link from "next/link";
import { getProducts } from "@/service/products-service";
import { DeleteButton } from "./components/DeleteButton";

export const dynamic = "force-dynamic";

export default async function DashboardProductos() {
  const productos = await getProducts();

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between py-8">
        <h1 className="text-2xl font-bold">Administrar productos</h1>
        <Link
          href="/dashboard/products/new"
          className="bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
        >
          Agregar producto
        </Link>
      </div>

      <div className="bg-zinc-900 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-800 text-zinc-300">
            <tr>
              <th className="p-3">Nombre</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-t border-zinc-800">
                <td className="p-3 font-medium">{p.nombre}</td>
                <td className="p-3 text-zinc-300">{p.categoria}</td>
                <td className="p-3">MXN {p.precio}</td>
                <td className="p-3 text-zinc-300">{p.disponible ? "Disponible" : "Agotado"}</td>
                <td className="p-3 flex gap-4">
                  <Link href={`/dashboard/products/${p.id}/edit`} className="text-blue-400 hover:underline">
                    Editar
                  </Link>
                  <DeleteButton id={p.id} nombre={p.nombre} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}