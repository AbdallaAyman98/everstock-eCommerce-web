import {
  Zap,
  Leaf,
  Truck,
  Percent,
  Gift,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import '../styles/offer-ticker-style.css';

type OfferMessage = {
  icon: LucideIcon;
  text: string;
};

type OfferTickerProps = {
  messages?: OfferMessage[];
};

const DEFAULT_MESSAGES: OfferMessage[] = [
  { icon: Zap, text: 'Get your groceries in 15 minutes' },
  { icon: Leaf, text: 'Fresh produce, delivered daily' },
  { icon: Truck, text: 'Free delivery on orders over EGP 400' },
  { icon: Percent, text: '20% off fruits & veggies - today only' },
  { icon: Gift, text: 'First order? Get EGP 300 off orders over EGP 500' },
  { icon: Clock, text: 'Weekly deals - while stock lasts' },
];
export function OfferTicker({
  messages = DEFAULT_MESSAGES,
}: OfferTickerProps) {
  return (
    <div className="offer-ticker">
      <div className="offer-ticker__track">
        {/* Two identical groups placed back-to-back. The track scrolls
            exactly 50% of its own width, then snaps back to 0 — since
            the second half is a copy of the first, the loop is seamless. */}
        <div className="offer-ticker__group">
          {messages.map(({ icon: Icon, text }, i) => (
            <span className="offer-ticker__item" key={`a-${i}`}>
              <Icon size={13} />
              {text}
            </span>
          ))}
        </div>

        <div className="offer-ticker__group" aria-hidden="true">
          {messages.map(({ icon: Icon, text }, i) => (
            <span className="offer-ticker__item" key={`b-${i}`}>
              <Icon size={13} />
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}