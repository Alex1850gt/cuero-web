export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="text-[28px] font-semibold tracking-[0.18em] text-neutral-900">
          CUERO
        </div>

        <nav className="hidden items-center gap-10 md:flex">
          <a
            href="#"
            className="text-sm uppercase tracking-[0.14em] text-neutral-700 transition hover:text-black"
          >
            Catálogo
          </a>

          <a
            href="#"
            className="text-sm uppercase tracking-[0.14em] text-neutral-700 transition hover:text-black"
          >
            Contáctanos
          </a>
        </nav>

        <div className="hidden md:block">
          <input
            type="text"
            placeholder="Buscar"
            className="w-56 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
          />
        </div>

        <button className="text-sm uppercase tracking-[0.14em] text-neutral-700 md:hidden">
          Menú
        </button>
      </div>
    </header>
  );
}