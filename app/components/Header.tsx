export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-[#f7f4ee] text-neutral-900">
      <div className="border-b border-neutral-200/80">
        <div className="mx-auto max-w-[1600px] px-6 py-2 text-center text-[10px] tracking-[0.08em] text-neutral-500">
          Delivery local · Atención personalizada · Calidad hecha a detalle
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center py-4">
          <button className="justify-self-start text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black">
            Buscar
          </button>

          <div className="text-[16px] font-semibold tracking-[0.3em] text-neutral-900">
            CUERO
          </div>

          <div className="justify-self-end text-[10px] uppercase tracking-[0.22em] text-neutral-600">
            Cuenta
          </div>
        </div>

        <nav className="hidden items-center justify-center gap-8 border-t border-neutral-200 py-3 md:flex">
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Carteras
          </a>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Bolsos
          </a>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Mochilas
          </a>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Accesorios
          </a>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            New In
          </a>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Personalización
          </a>
        </nav>
      </div>
    </header>
  );
}