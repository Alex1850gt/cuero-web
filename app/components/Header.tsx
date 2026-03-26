export default function Header() {
  return (
    <header className="bg-[#f7f4ee] text-neutral-900">
      <div className="mx-auto max-w-[1720px] px-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-neutral-200 py-3">
          <button className="justify-self-start text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black">
            Buscar
          </button>

          <div className="text-center">
            <div className="text-[14px] font-semibold tracking-[0.34em] text-neutral-900">
              CUERO
            </div>
          </div>

          <div className="justify-self-end text-[9px] uppercase tracking-[0.22em] text-neutral-600">
            Cuenta
          </div>
        </div>

        <nav className="hidden items-center justify-center gap-6 py-2.5 md:flex">
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Carteras
          </a>
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Bolsos
          </a>
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Mochilas
          </a>
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Accesorios
          </a>
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            New In
          </a>
          <a
            href="#"
            className="text-[9px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black"
          >
            Personalización
          </a>
        </nav>
      </div>
    </header>
  );
}