"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { CATEGORIAS } from "@/config/products";
import { createProduct, updateProduct } from "@/service/products-service";

const input = "w-full border border-zinc-700 rounded-lg p-2 bg-zinc-800 text-white placeholder-zinc-500";

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [form, setForm] = useState({
    nombre: product?.nombre ?? "",
    descripcion: product?.descripcion ?? "",
    precio: String(product?.precio ?? ""),
    categoria: product?.categoria ?? CATEGORIAS[0],
    disponible: product?.disponible ?? true,
    imagen_url: product?.imagen_url ?? "",
  });
  const [msg, setMsg] = useState("");
  const [guardando, setGuardando] = useState(false);

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setMsg("");
    const datos = {
      ...form,
      precio: Number(form.precio),
      imagen_url: form.imagen_url.trim() || null,
    };
    try {
      if (product) await updateProduct(product.id, datos);
      else await createProduct(datos);
      router.push("/dashboard/products");
      router.refresh();
    } catch {
      setMsg("Ocurrió un error al guardar");
      setGuardando(false);
    }
  };

  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-6">
      <form onSubmit={guardar} className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg space-y-4">
        <h1 className="text-2xl font-bold text-amber-900">
          {product ? "Editar producto" : "Agregar producto"}
        </h1>

        <input required placeholder="Nombre" className={input}
          value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />

        <textarea placeholder="Descripción" className={input}
          value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />

        <input required type="number" step="0.01" min="0" placeholder="Precio" className={input}
          value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />

        <select className={input} value={form.categoria}
          onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
          {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
        </select>

        <input type="url" placeholder="Link de la imagen (opcional)" className={input}
          value={form.imagen_url} onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />

        {form.imagen_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.imagen_url} alt="Vista previa"
            className="h-32 w-full object-cover rounded-lg" />
        )}

        <label className="flex items-center gap-2 text-gray-800">
          <input type="checkbox" checked={form.disponible}
            onChange={(e) => setForm({ ...form, disponible: e.target.checked })} />
          Disponible en el menú
        </label>

        <button disabled={guardando}
          className="w-full bg-amber-700 text-white rounded-lg p-2 hover:bg-amber-800 disabled:opacity-60">
          {guardando ? "Guardando..." : "Guardar"}
        </button>

        {msg && <p className="text-sm text-center text-red-600">{msg}</p>}
      </form>
    </main>
  );
}