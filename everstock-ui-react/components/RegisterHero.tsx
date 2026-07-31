import { Logo } from '../components/Logo';

export function RegisterHero() {
  return (
    <section className="register-hero">
      <div className="register-hero__logo">
        <Logo
          height={80}
          color="#2e7d32"
        />
      </div>

   
      <p>
        Join thousands of customers and start shopping fresh groceries today.
      </p>
    </section>
  );
}