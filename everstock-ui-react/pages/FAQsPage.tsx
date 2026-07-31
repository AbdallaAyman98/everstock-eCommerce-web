import '../styles/faqs-page-style.css';

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';
import { Link } from 'react-router-dom';


type ApiDoc = {
  title: string;
  method: HttpMethod;
  endpoint: string;
  purpose: string;
  authRequired: boolean;
  request?: object | null;
  response: object;
  validation?: string[];
  tests: string[];
};

const testCards = [
  {
    title: 'Unlimited Success Card',
    value: '4242424242424242',
    description: 'Successful card payment with no amount limit.',
  },
  {
    title: '500 EGP Limit Card',
    value: '4000000000000500',
    description: 'Fails when the order amount exceeds 500 EGP.',
  },
  {
    title: '1000 EGP Limit Card',
    value: '4000000000001000',
    description: 'Fails when the order amount exceeds 1000 EGP.',
  },
  {
    title: 'Invalid Card',
    value: '4000000000000000',
    description: 'Used to validate declined payment behavior.',
  },
  {
    title: 'Expired Card',
    value: '4000000000009999',
    description: 'Used to validate expired card handling.',
  },
];

const authCards = [
  {
    title: 'Which token is sent?',
    description:
      'Protected APIs use the access token in Authorization: Bearer <token>.',
  },
  {
    title: 'How is the token received?',
    description:
      'The access token is returned from POST /auth/login and stored locally by the frontend.',
  },
  {
    title: 'How does refresh work?',
    description:
      'When a request returns 401 or 403, the app calls POST /auth/refresh, stores the new access token, and retries the request.',
  },
  {
    title: 'What if refresh fails?',
    description:
      'The access token is removed, the session expires, and the user is redirected to login.',
  },
];

const apiDocs: ApiDoc[] = [
  {
    title: 'Register User',
    method: 'POST',
    endpoint: '/auth/register',
    purpose: 'Create a new user account.',
    authRequired: false,
    request: {
        "firstName": "Foo",
        "lastName": "Bar",
        "username": "foobar123",
        "email": "foo.bar@example.com",
        "phoneNumber": "01000000000",
        "password": "Password123!",
        "confirmPassword": "Password123!",
        "birthDate": "2000-01-15",
        "termsAccepted": true,
        "privacyPolicyAccepted": true
        },
    response: {
      status: 201,
      code: 'REGISTRATION_SUCCESS',
      message: 'Registration successful',
      data: null,
    },
    validation: [
      'firstName: required, 2-50 chars',
      'lastName: required, 2-50 chars',
      'username: required, 3-50 chars, letters/numbers/._- only',
      'email: required, valid email, max 254 chars',
      'phoneNumber: max 20 chars',
      'password: required, 8-128 chars',
      'confirmPassword: required',
      'birthDate: required',
      'termsAccepted: must be true',
      'privacyPolicyAccepted: must be true',
    ],
    tests: [
      'Valid registration',
      'Duplicate username',
      'Duplicate email',
      'Invalid email',
      'Password mismatch',
      'Terms not accepted',
    ],
  },
  {
    title: 'Login',
    method: 'POST',
    endpoint: '/auth/login',
    purpose: 'Authenticate user and return access token.',
    authRequired: false,
    request: {
      identifier: 'foo_qa',
      password: 'Password123!',
    },
    response: {
      status: 200,
      code: 'LOGIN_SUCCESS',
      message: 'Login successful',
      data: {
        accessToken: 'eyJhbGciOiJIUzI1NiJ9...',
      },
    },
    tests: [
      'Valid login',
      'Wrong password',
      'Unknown username/email',
      'Access token is returned',
      'Protected request succeeds after login',
    ],
  },
  {
    title: 'Refresh Token',
    method: 'POST',
    endpoint: '/auth/refresh',
    purpose: 'Issue a new access token.',
    authRequired: false,
    request: {
      refreshToken: 'refresh-token-value',
    },
    response: {
      status: 200,
      code: 'TOKEN_REFRESHED',
      message: 'Token refreshed successfully',
      data: 'new-access-token',
    },
    validation: ['refreshToken: required'],
    tests: [
      'Expired access token triggers refresh',
      'New access token is stored',
      'Original request is retried',
      'Invalid refresh token redirects to login',
    ],
  },
  {
    title: 'Current User',
    method: 'GET',
    endpoint: '/auth/me',
    purpose: 'Get current authenticated user.',
    authRequired: true,
    response: {
      status: 200,
      code: 'CURRENT_USER_RETRIEVED',
      message: 'Current user retrieved',
      data: {
        id: '4e0a8a64-4ef1-42c3-a8f3-123456789abc',
        username: 'tester_qa',
      },
    },
    tests: [
      'Valid access token',
      'Missing token',
      'Expired token',
      'Refresh then retry',
    ],
  },
  {
    title: 'Check Username Availability',
    method: 'GET',
    endpoint: '/profiles/exists/username/{username}',
    purpose: 'Check if username is available.',
    authRequired: false,
    response: {
      status: 200,
      code: 'USERNAME_AVAILABILITY_CHECKED',
      message: 'Username availability checked',
      data: {
        available: true,
      },
    },
    tests: [
      'Available username',
      'Taken username',
      'Invalid username format',
      'Debounced UI check',
    ],
  },
  {
    title: 'Check Email Availability',
    method: 'GET',
    endpoint: '/profiles/exists/email/{email}',
    purpose: 'Check if email is available.',
    authRequired: false,
    response: {
      status: 200,
      code: 'EMAIL_AVAILABILITY_CHECKED',
      message: 'Email availability checked',
      data: {
        available: false,
      },
    },
    tests: [
      'Available email',
      'Registered email',
      'Invalid email format',
      'Debounced UI check',
    ],
  },
  {
    title: 'Get Products',
    method: 'GET',
    endpoint:
      '/products?page=0&size=12&minPrice=0&maxPrice=800&categoryIds=1&rating=4&discountedOnly=false',
    purpose: 'Load filtered and paginated products.',
    authRequired: false,
    response: {
      status: 200,
      code: 'PRODUCTS_RETRIEVED',
      message: 'Products retrieved',
      data: {
        items: [
          {
            id: 1,
            categoryId: 2,
            name: 'Organic Apples',
            slug: 'organic-apples',
            brand: 'EverFresh',
            description: 'Fresh organic apples.',
            price: 85.5,
            compareAtPrice: 100,
            rating: 4.5,
            reviewCount: 24,
            featured: true,
            available: true,
            stockQuantity: 50,
          },
        ],
        page: 0,
        size: 12,
        totalItems: 1,
        totalPages: 1,
        first: true,
        last: true,
      },
    },
    validation: [
      'categoryIds: list of category IDs',
      'minPrice: minimum 0',
      'maxPrice: minimum 0',
      'rating: 1-5',
      'discountedOnly: true/false',
    ],
    tests: [
      'Category filter',
      'Price range filter',
      'Rating filter',
      'Discounted-only filter',
      'Pagination',
      'Empty result state',
    ],
  },
  {
    title: 'Get Cart',
    method: 'GET',
    endpoint: '/cart',
    purpose: 'Load current user cart.',
    authRequired: true,
    response: {
      status: 200,
      code: 'CART_RETRIEVED',
      message: 'Cart retrieved',
      data: {
        items: [
          {
            product: {
              id: 1,
              categoryId: 2,
              name: 'Organic Apples',
              slug: 'organic-apples',
              brand: 'EverFresh',
              description: 'Fresh organic apples.',
              price: 85.5,
              compareAtPrice: 100,
              rating: 4.5,
              reviewCount: 24,
              featured: true,
              available: true,
              stockQuantity: 50,
            },
            quantity: 2,
            subTotal: 171,
          },
        ],
        totalItems: 2,
        totalPrice: 171,
      },
    },
    tests: [
      'Empty cart',
      'Cart with items',
      'Total items calculation',
      'Subtotal calculation',
      'Total price calculation',
    ],
  },
  {
    title: 'Add Cart Item',
    method: 'POST',
    endpoint: '/cart/items',
    purpose: 'Add product to cart.',
    authRequired: true,
    request: {
      productId: 15,
      quantity: 2,
    },
    response: {
      status: 200,
      code: 'CART_ITEM_ADDED',
      message: 'Item added to cart',
      data: null,
    },
    validation: ['productId: required', 'quantity: required'],
    tests: [
      'Add valid product',
      'Missing productId',
      'Missing quantity',
      'Unavailable product',
      'Quantity exceeds stock',
    ],
  },
  {
    title: 'Update Cart Item',
    method: 'PATCH',
    endpoint: '/cart/items/{productId}',
    purpose: 'Update cart item quantity.',
    authRequired: true,
    request: {
      quantity: 5,
    },
    response: {
      status: 200,
      code: 'CART_ITEM_UPDATED',
      message: 'Cart item updated',
      data: null,
    },
    validation: ['quantity: required', 'quantity: min 1', 'quantity: max 10'],
    tests: [
      'Quantity = 1',
      'Quantity = 10',
      'Quantity = 0',
      'Quantity = 11',
      'Product not in cart',
    ],
  },
  {
    title: 'Remove Cart Item',
    method: 'DELETE',
    endpoint: '/cart/items/{productId}',
    purpose: 'Remove product from cart.',
    authRequired: true,
    response: {
      status: 200,
      code: 'CART_ITEM_REMOVED',
      message: 'Cart item removed',
      data: null,
    },
    tests: ['Remove existing item', 'Remove missing item', 'Totals recalculate'],
  },
  {
    title: 'Clear Cart',
    method: 'DELETE',
    endpoint: '/cart',
    purpose: 'Remove all cart items.',
    authRequired: true,
    response: {
      status: 200,
      code: 'CART_CLEARED',
      message: 'Cart cleared',
      data: null,
    },
    tests: ['Clear full cart', 'Clear empty cart', 'Totals reset to zero'],
  },
  {
    title: 'Checkout',
    method: 'POST',
    endpoint: '/checkout',
    purpose: 'Create pending order from cart.',
    authRequired: true,
    request: {
      promoCode: 'SAVE20',
    },
    response: {
      status: 200,
      code: 'CHECKOUT_CREATED',
      message: 'Checkout created',
      data: {
        orderId: 101,
        totalAmount: 420,
        discountAmount: 80,
        promoCode: 'SAVE20',
        status: 'PENDING',
        createdAt: '2026-06-23T18:30:00',
        items: [
          {
            productId: 1,
            productName: 'Organic Apples',
            unitPrice: 85.5,
            quantity: 2,
            subtotal: 171,
          },
        ],
      },
    },
    validation: [
      'promoCode: max 100 chars',
      'promoCode: A-Z, 0-9, underscore, dash only',
    ],
    tests: [
      'Checkout with items',
      'Checkout empty cart',
      'Valid promo',
      'Invalid promo',
      'Discount calculation',
    ],
  },
  {
    title: 'Checkout Details',
    method: 'POST',
    endpoint: '/checkout/details',
    purpose: 'Save delivery address, delivery method, and payment method.',
    authRequired: true,
    request: {
      deliveryAddress: {
        street: 'Talaat Harb',
        building: '12',
        apartment: '5',
        city: 'Cairo',
      },
      deliveryMethod: 'EXPRESS',
      paymentMethod: 'CARD',
    },
    response: {
      status: 200,
      code: 'CHECKOUT_DETAILS_SAVED',
      message: 'Checkout details saved',
      data: {
        orderId: 101,
        paymentId: '9f52756c-8591-4e2c-a5f6-123456789abc',
        paymentMethod: 'CARD',
        totalAmount: 465,
      },
    },
    validation: [
      'deliveryAddress: required',
      'street: required, 2-255 chars',
      'building: required, 1-100 chars',
      'apartment: required, 1-100 chars',
      'city: required, 2-100 chars',
      'deliveryMethod: STANDARD or EXPRESS',
      'paymentMethod: CARD or CASH_ON_DELIVERY',
    ],
    tests: [
      'Standard delivery',
      'Express delivery',
      'Card payment',
      'Cash on delivery',
      'Missing address fields',
      'Final total includes delivery fee',
    ],
  },
  {
    title: 'Validate Promo Code',
    method: 'GET',
    endpoint: '/checkout/promo/{code}',
    purpose: 'Validate promo code eligibility.',
    authRequired: true,
    response: {
      status: 200,
      code: 'PROMO_CHECKED',
      message: 'Promo checked',
      data: {
        eligible: true,
        message: 'Promo applied',
        discountPercentage: 20,
        rawDiscount: 80,
      },
    },
    tests: [
      'Eligible promo',
      'Invalid promo',
      'Expired promo',
      'Ineligible cart',
      'Raw discount calculation',
    ],
  },
  {
    title: 'Pay By Card',
    method: 'POST',
    endpoint: '/payments/{paymentId}/pay',
    purpose: 'Pay a pending card payment.',
    authRequired: true,
    request: {
      cardNumber: '4242424242424242',
      cardHolder: 'QA Tester',
      expiry: '12/30',
      cvv: '123',
    },
    response: {
      status: 200,
      code: 'PAYMENT_SUCCESSFUL',
      message: 'Payment completed successfully',
      data: {
        paymentId: '9f52756c-8591-4e2c-a5f6-123456789abc',
        orderId: 101,
        paymentMethod: 'CARD',
        paymentStatus: 'PAID',
        orderStatus: 'PROCESSING',
        amount: 465,
        transactionReference: 'TXN-20260623-123456',
        paidAt: '2026-06-23T18:35:00',
      },
    },
    validation: [
      'cardNumber: required, exactly 16 digits',
      'cardHolder: required',
      'expiry: required, MM/YY format',
      'cvv: required, 3-4 digits',
    ],
    tests: [
      'Successful payment',
      'Invalid card',
      'Expired card',
      'Amount limit card',
      'Repeated payment',
      'Invalid CVV',
      'Invalid expiry format',
    ],
  },
  {
    title: 'My Orders',
    method: 'GET',
    endpoint: '/orders/my-orders',
    purpose: 'Load current user orders.',
    authRequired: true,
    response: {
      status: 200,
      code: 'ORDERS_RETRIEVED',
      message: 'Orders retrieved',
      data: [
        {
          orderId: 101,
          orderStatus: 'PROCESSING',
          totalItems: 2,
          totalAmount: 465,
          discountAmount: 80,
          promoCode: 'SAVE20',
          deliveryMethod: 'EXPRESS',
          street: 'Talaat Harb',
          building: '12',
          apartment: '5',
          city: 'Cairo',
          createdAt: '2026-06-23T18:30:00',
          estimatedDeliveryAt: '2026-06-24T18:30:00',
          deliveredAt: null,
          paymentId: '9f52756c-8591-4e2c-a5f6-123456789abc',
          paymentMethod: 'CARD',
          paymentStatus: 'PAID',
          paymentAmount: 465,
          transactionReference: 'TXN-20260623-123456',
          paidAt: '2026-06-23T18:35:00',
          items: [
            {
              productName: 'Organic Apples',
              unitPrice: 85.5,
              quantity: 2,
              subtotal: 171,
            },
          ],
        },
      ],
    },
    tests: [
      'Order list loads',
      'Order status shown',
      'Payment status shown',
      'Delivery details shown',
      'Item breakdown shown',
    ],
  },
];

function stringify(value: object | null | undefined) {
  if (value === undefined) {
    return 'No request body';
  }

  if (value === null) {
    return 'No request body';
  }

  return JSON.stringify(value, null, 2);
}

export function FAQsPage() {
  return (
    
    <main className="faqs-page">
                    <Link
            to="/"
            className="faqs-home-button"
            aria-label="Return to Home Page"
            >
            🏠
            </Link>
      <section className="faqs-hero">
        <span className="faqs-hero__eyebrow">
          Test Automation Guide
        </span>

        <h1>Everstock Testing FAQs</h1>

        <p>
          API contracts, request samples, response samples, test
          cards, validation rules, and automation coverage for the
          Everstock project.
        </p>
      </section>

      <section className="faqs-schema-banner">
        <div>
          <span className="faqs-section__eyebrow">
            Architecture
          </span>

          <h2>System Schema & API Flow</h2>

          <p>
            Open the schema PNG to review the database, checkout,
            payment, order, and authentication flow.
          </p>
        </div>

        <a
          href="/images/everstock-schema.png"
          target="_blank"
          rel="noopener noreferrer"
          className="faqs-schema-banner__button"
        >
          Open Schema PNG
        </a>
      </section>

      <section className="faqs-section">
        <div className="faqs-section__header">
          <span className="faqs-section__eyebrow">
            Authentication
          </span>
          <h2>Authentication & Security</h2>
        </div>

        <div className="faqs-card-grid">
          {authCards.map((card) => (
            <article key={card.title} className="faq-card">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="faqs-section">
  <div className="faqs-section__header">
    <span className="faqs-section__eyebrow">
      Security
    </span>

    <h2>Rate Limiting & Abuse Protection</h2>

    <p>
      Everstock uses Bucket4j-based rate limiting to protect
      authentication, checkout, payment, cart, catalog, and profile
      endpoints from abuse, brute-force attacks, and accidental
      automation loops.
    </p>
  </div>

  <div className="faqs-card-grid">
    <article className="faq-card">
      <h3>Authentication Limits</h3>

      <ul>
        <li>POST /auth/login → 5 requests/minute</li>
        <li>POST /auth/register → 10 requests/hour</li>
        <li>POST /auth/refresh → 75 requests/minute</li>
        <li>POST /auth/logout → 30 requests/minute</li>
        <li>GET /auth/me → 120 requests/minute</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>Commerce Limits</h3>

      <ul>
        <li>GET /cart → 120 requests/minute</li>
        <li>POST /cart/items → 60 requests/minute</li>
        <li>PATCH /cart/items → 60 requests/minute</li>
        <li>DELETE /cart/items → 60 requests/minute</li>
        <li>DELETE /cart → 30 requests/minute</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>Checkout & Payment Limits</h3>

      <ul>
        <li>POST /checkout → 5 requests/minute</li>
        <li>POST /checkout/details → 10 requests/minute</li>
        <li>GET /checkout/promo → 60 requests/minute</li>
        <li>POST /payments/{`{paymentId}`}/pay → 10 requests/minute</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>Catalog Limits</h3>

      <ul>
        <li>GET /products → 500 requests/minute</li>
        <li>GET /categories → 300 requests/minute</li>
        <li>Global Products Bucket → 2000 requests/minute</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>Profile Limits</h3>

      <ul>
        <li>
          GET /profiles/exists/username/{`{username}`}
          → 60 requests/minute
        </li>

        <li>
          GET /profiles/exists/email/{`{email}`}
          → 60 requests/minute
        </li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>How Limits Are Applied</h3>

      <p>
        Most endpoints are rate limited per client IP,
        HTTP method, and endpoint group. Product catalog
        requests additionally use a shared global bucket
        to protect the system during traffic spikes.
      </p>
    </article>
  </div>

  <div className="faq-api-card">
    <h3>Recommended Automation Scenarios</h3>

    <div className="faq-api-card__block">
      <ul>
        <li>
          Verify the 6th login attempt within one minute
          returns HTTP 429.
        </li>

        <li>
          Verify the 201th registration attempt within one
          hour returns HTTP 429.
        </li>

        <li>
          Verify excessive checkout requests are throttled.
        </li>

        <li>
          Verify excessive promo validation requests are
          throttled.
        </li>

        <li>
          Verify payment retry abuse is blocked.
        </li>

        <li>
          Verify catalog endpoints remain available under
          high load.
        </li>

        <li>
          Verify normal user activity remains unaffected
          while abusive traffic is rejected.
        </li>
      </ul>
    </div>
  </div>
</section>

      <section className="faqs-section">
        <div className="faqs-section__header">
          <span className="faqs-section__eyebrow">
            Test Cards
          </span>
          <h2>Payment Test Cards</h2>
        </div>

        <div className="faqs-card-grid">
          {testCards.map((card) => (
            <article key={card.value} className="faq-card">
              <h3>{card.title}</h3>
              <code>{card.value}</code>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="faqs-section">
  <div className="faqs-section__header">
    <span className="faqs-section__eyebrow">
      Test Environment
    </span>

    <h2>Database Reset Policy</h2>

    <p>
      This project is intended for testing and automation purposes.
      To maintain a clean and predictable environment, the database
      is automatically reset every 24 hours.
    </p>
  </div>

  <div className="faqs-card-grid">
    <article className="faq-card">
      <h3>When Does It Run?</h3>

      <p>
        The automated cleanup process executes once every 24 hours
        and removes application test data.
      </p>
    </article>

    <article className="faq-card">
      <h3>What Gets Removed?</h3>

      <ul>
        <li>Users</li>
        <li>User sessions</li>
        <li>Carts</li>
        <li>Cart items</li>
        <li>Orders</li>
        <li>Order items</li>
        <li>Payments</li>
        <li>Inventory test data</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>What Stays Available?</h3>

      <ul>
        <li>Application configuration</li>
        <li>Reference categories</li>
        <li>Product catalog seed data</li>
        <li>Promo code seed data</li>
      </ul>
    </article>

    <article className="faq-card">
      <h3>Why Is This Needed?</h3>

      <p>
        Automated tests generate large amounts of data. Periodic
        cleanup prevents test pollution, reduces flaky results,
        and ensures consistent execution across environments.
      </p>
    </article>

    <article className="faq-card">
      <h3>Impact on Testers</h3>

      <p>
        Test accounts, carts, orders, and payment history should
        not be considered permanent. Automated tests should create
        any required data as part of their setup process.
      </p>
    </article>

    <article className="faq-card">
      <h3>Best Practice</h3>

      <p>
        Tests should be self-contained and independent. Avoid
        relying on data created during previous executions.
      </p>
    </article>
  </div>

  <div className="faq-api-card">
    <h3>Automation Notes</h3>

    <div className="faq-api-card__block">
      <ul>
        <li>Create required test users during test setup.</li>
        <li>Do not assume previously created orders still exist.</li>
        <li>Do not depend on persistent cart contents.</li>
        <li>Generate fresh test data whenever possible.</li>
        <li>
          Tests should remain stable even after a full database reset.
        </li>
      </ul>
    </div>
  </div>
</section>

      <section className="faqs-section">
        <div className="faqs-section__header">
          <span className="faqs-section__eyebrow">
            API Testing
          </span>
          <h2>Endpoints, Requests & Responses</h2>
        </div>

        <div className="faqs-api-list">
          {apiDocs.map((api) => (
            <article
              key={`${api.method}-${api.endpoint}`}
              className="faq-api-card"
            >
              <div className="faq-api-card__top">
                <span
                  className={`faq-api-card__method faq-api-card__method--${api.method.toLowerCase()}`}
                >
                  {api.method}
                </span>

                <code>{api.endpoint}</code>

                <span className="faq-api-card__auth">
                  {api.authRequired ? 'Bearer token' : 'Public'}
                </span>
              </div>

              <p className="faq-api-card__purpose">
                {api.purpose}
              </p>

              <div className="faq-api-card__examples">
                <div>
                  <h3>Request</h3>
                  <pre>
                    <code>{stringify(api.request)}</code>
                  </pre>
                </div>

                <div>
                  <h3>Response</h3>
                  <pre>
                    <code>{stringify(api.response)}</code>
                  </pre>
                </div>
              </div>

              {api.validation && (
                <div className="faq-api-card__block">
                  <h3>Validation Rules</h3>

                  <ul>
                    {api.validation.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="faq-api-card__block">
                <h3>Automation Test Ideas</h3>

                <ul>
                  {api.tests.map((test) => (
                    <li key={test}>{test}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="faqs-section">
        <div className="faqs-section__header">
          <span className="faqs-section__eyebrow">
            Strategy
          </span>
          <h2>UI vs API vs Integration Testing</h2>
        </div>

        <div className="faqs-card-grid">
          <article className="faq-card">
            <h3>UI Tests</h3>
            <p>
              Use for full user journeys: registration, login,
              products, cart, checkout, payment, and orders.
            </p>
          </article>

          <article className="faq-card">
            <h3>API Tests</h3>
            <p>
              Use for validation rules, filters, cart totals, promo
              codes, checkout totals, payment states, and order data.
            </p>
          </article>

          <article className="faq-card">
            <h3>Integration Tests</h3>
            <p>
              Use for cart to checkout, checkout to payment, payment
              to order status, and token refresh retry behavior.
            </p>
          </article>
        </div>
      </section>
      
    </main>
  );
}