import { RegisterHero } from '../components/RegisterHero';
import { RegisterBenefits } from '../components/RegisterBenefits';
import { RegisterForm } from '../components/RegisterForm';

import '../styles/register-page-style.css';

export function RegisterPage() {
  return (
    <main className="register-page">
      <RegisterHero />

      <section className="register-page__content">
        <RegisterBenefits />
        <RegisterForm />
      </section>
    </main>
  );
}