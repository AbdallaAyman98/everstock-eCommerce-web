import { LighthouseIcon } from '../components/LightHouseLogo';
import '../styles/unavailable-page-style.css';

interface UnavailablePageProps {
  title?: string;
  message?: string;
  homeHref?: string;
}

export function UnavailablePage({
  title = 'Page unavailable',
  message =
  "This section is still under development. We're working hard to bring it online soon. In the meantime, the lighthouse will guide you safely back home.",
  homeHref = '/',
}: UnavailablePageProps) {
  return (
    <main className="unavailable__page">
      <div className="unavailable__glow" aria-hidden="true" />
      <div className="unavailable__content">


        <div className="unavailable__icon">
          <LighthouseIcon size={28} color="var(--color-accent)" />
        </div>

        <h1 className="unavailable__title">{title}</h1>
        <p className="unavailable__message">{message}</p>

        <a className="unavailable__home_link" href={homeHref}>
          Return home
        </a>
      </div>
    </main>
  );
}