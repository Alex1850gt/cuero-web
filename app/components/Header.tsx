export default function Header() {
  return (
    <header className="bg-[#f7f4ee] text-neutral-900">
      <div className="mx-auto max-w-[1720px] px-4 sm:px-5 md:px-6">
        {/* Mobile header */}
        <div className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-4 border-b border-neutral-200 py-4 md:hidden">
          <button
            aria-label="Menú"
            className="flex h-8 w-8 items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>

          <button
            aria-label="Buscar"
            className="flex h-8 w-8 items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="11" cy="11" r="6" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
          </button>

          <div className="justify-self-center text-[14px] font-semibold tracking-[0.32em]">
            CUERO
          </div>

          <button
            aria-label="Cuenta"
            className="flex h-8 w-8 items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c1.8-3.2 4.5-4.8 7-4.8S17.2 16.8 19 20" />
            </svg>
          </button>

          <button
            aria-label="Bolsa"
            className="flex h-8 w-8 items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M6 8h12l-1 11H7L6 8Z" />
              <path d="M9 9V7a3 3 0 0 1 6 0v2" />
            </svg>
          </button>
        </div>

        {/* Desktop header */}
        <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:border-b md:border-neutral-200 md:py-3">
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