import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg">
            ☕ Cafetería
          </Link>
          <div className="hidden sm:flex gap-5 text-sm text-zinc-300">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <Link href="/products" className="hover:text-white">Menú</Link>
          </div>
        </div>
        <Link
          href="/dashboard/products"
          className="bg-zinc-800 hover:bg-zinc-700 text-sm px-4 py-2 rounded-full"
        >
          Administrar
        </Link>
      </nav>
    </header>
  );
}