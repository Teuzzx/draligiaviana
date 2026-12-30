import { ADDRESS, HOURS, IG_URL, MAPS_URL, NAME, NAV, PHONE_DISPLAY, WA_GERAL } from '../data/site';
import { GoogleG, Instagram, MapPin, Phone, WhatsApp } from './icons';

export default function Footer() {
  return (
    <footer className="site-footer bg-ink text-ivory" aria-label="Rodapé">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="brand__mark brand__mark--dark" aria-hidden="true">
                LV
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-[1.45rem] font-bold leading-none tracking-[-0.04em]">
                  {NAME}
                </span>
                <span className="mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                  Estética avançada · Picos PI
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/78">
              {NAME} é biomédica especialista em estética avançada, com harmonização facial e
              procedimentos faciais e corporais.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram da ${NAME}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-ivory/85 transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <Instagram />
              </a>
              <a
                href={WA_GERAL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp da ${NAME}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-ivory/85 transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <WhatsApp className="h-5 w-5" />
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Perfil da ${NAME} no Google`}
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-ivory/85 transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <GoogleG />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-gold-soft">
              Navegação
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link nav-link--light">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-gold-soft">
              Onde estamos
            </h2>
            <div className="mt-6 space-y-4 text-sm text-ivory/78">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-gold-soft" />
                <span>
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}
                  <br />
                  {ADDRESS.cep}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="shrink-0 text-gold-soft" />
                <a
                  href={`tel:+55${PHONE_DISPLAY.replace(/\D/g, '')}`}
                  className="transition-colors hover:text-ivory"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-gold-soft" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3.5 2" />
                  </svg>
                </span>
                <span>
                  {HOURS.map((hour) => (
                    <span key={hour.days} className="block">
                      {hour.days}: {hour.time}
                    </span>
                  ))}
                </span>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-b border-gold-soft/50 pb-0.5 text-gold-soft transition-colors hover:border-gold-soft hover:text-ivory"
              >
                Como chegar no mapa
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line-dark pt-6 text-xs text-ivory/78 md:flex-row md:items-center">
          <p>© 2026 {NAME}. Todos os direitos reservados.</p>
          <p>Desenvolvido por SANTOS.</p>
        </div>
      </div>
    </footer>
  );
}
