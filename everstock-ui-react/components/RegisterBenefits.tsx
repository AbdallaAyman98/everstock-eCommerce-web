const BENEFITS = [
  {
    title: 'Save Your Favorites',
    description:
      'Quickly reorder products you buy regularly.',
  },
  {
    title: 'Track Orders',
    description:
      'Monitor your deliveries from checkout to doorstep.',
  },
  {
    title: 'Exclusive Discounts',
    description:
      'Access member-only promotions and seasonal offers.',
  },
  {
    title: 'Faster Checkout',
    description:
      'Store account information for a smoother shopping experience.',
  },
];

export function RegisterBenefits() {
  return (
    <aside className="register-benefits">
      <h2>Why Join Us?</h2>

      <div className="register-benefits__list">
        {BENEFITS.map((benefit) => (
          <article
            key={benefit.title}
            className="register-benefit-card"
          >
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </aside>
  );
}