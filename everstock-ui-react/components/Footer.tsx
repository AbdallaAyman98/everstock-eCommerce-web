import { Link } from 'react-router-dom';

import '../styles/footer-style.css';
import { Logo } from './Logo';

const footerColumns = [
  {
    heading: 'Shop',
    links: [
      { label: 'Categories', to: '/products' },
      { label: "Today's Deals", to: '/products?discountedOnly=true' },
      { label: 'New Arrivals', to: '/products?sort=newest' },
      { label: 'Recipes', to: '/recipes' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Track Order', to: '/orders' },
      { label: 'Returns', to: '/returns' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Store Locator', to: '/stores' },
      { label: 'Sustainability', to: '/sustainability' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="main__item"
      id="footer__container"
      data-testid="footer.root"
    >
      <div
        className="footer__edge"
        data-testid="footer.edge"
      />

      <div
        className="footer__content"
        data-testid="footer.content"
      >
        <div
          className="footer__top"
          data-testid="footer.top"
        >
          <div
            className="footer__brand"
            data-testid="footer.brand"
          >
            <Logo />

            <p
              className="footer__tagline"
              data-testid="footer.tagline"
            >
              Fresh, local groceries delivered to your door in under 60 minutes.
            </p>
          </div>

          <form
            className="footer__newsletter"
            onSubmit={(event) => event.preventDefault()}
            data-testid="footer.newsletter.form"
          >
            <p
              className="footer__newsletter-label"
              data-testid="footer.newsletter.label"
            >
              Get this week's deals in your inbox
            </p>

            <div
              className="footer__newsletter-row"
              data-testid="footer.newsletter.row"
            >
              <input
                type="email"
                required
                className="footer__newsletter-input"
                placeholder="you@email.com"
                aria-label="Email address"
                data-testid="footer.newsletter.email"
              />

              <button
                type="submit"
                className="footer__newsletter-button"
                data-testid="footer.newsletter.submit"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>

        <div
          className="footer__divider"
          data-testid="footer.divider.top"
        />

        <div
          className="footer__columns"
          data-testid="footer.columns"
        >
          {footerColumns.map((column) => (
            <div
              className="footer__column"
              key={column.heading}
              data-testid={`footer.column.${column.heading.toLowerCase()}`}
            >
              <h3
                className="footer__heading"
                data-testid={`footer.column.${column.heading.toLowerCase()}.heading`}
              >
                {column.heading}
              </h3>

              {column.links.map((link) => (
                <Link
                  className="footer__link"
                  to={link.to}
                  key={link.label}
                  data-testid={`footer.link.${link.label
                    .toLowerCase()
                    .replaceAll(' ', '-')
                    .replaceAll("'", '')}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div
          className="footer__divider"
          data-testid="footer.divider.bottom"
        />

        <div
          className="footer__bottom"
          data-testid="footer.bottom"
        >
          <p
            className="footer__legal"
            data-testid="footer.legal"
          >
            © {year} · All rights reserved ·{' '}
            <Link
              to="/privacy"
              data-testid="footer.link.privacy"
            >
              Privacy
            </Link>{' '}
            ·{' '}
            <Link
              to="/terms"
              data-testid="footer.link.terms"
            >
              Terms
            </Link>
          </p>

          <p
            className="footer__payments"
            data-testid="footer.payments"
          >
            We accept Visa · Mastercard · Apple Pay
          </p>
        </div>
      </div>
    </footer>
  );
}