"use client";
import { useRouter } from "next/navigation";
import { deleteProduct } from "@/service/products-service";

export function DeleteButton({ id, nombre }: { id: number; nombre: string }) {
  const router = useRouter();

  const eliminar = async () => {
    if (!confirm(`¿Eliminar "${nombre}"?`)) return;
    try {
      await deleteProduct(id);
      router.refresh();
    } catch {
      alert("No se pudo eliminar el producto");
    }
  };

  return (
    <button onClick={eliminar} className="text-red-600 hover:underline">
      Eliminar
    </button>
  );
}