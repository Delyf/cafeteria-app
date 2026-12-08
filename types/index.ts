export type Product = {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  categoria: string | null;
  disponible: boolean;
  imagen_url: string | null;
  creado_en: string;
};