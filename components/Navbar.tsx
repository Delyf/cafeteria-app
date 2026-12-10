import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cafe text-crema border-b border-moka/40">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg text-crema">
            Cafetería
          </Link>
          <div className="hidden sm:flex gap-5 text-sm text-crema/80">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <Link href="/products" className="hover:text-white">Menú</Link>
          </div>
        </div>
        <Link
          href="/dashboard/products"
          className="bg-moka hover:bg-trigo hover:text-cafe text-white text-sm px-4 py-2 rounded-full"
        >
          Administrar
        </Link>
      </nav>
    </header>
  );
}