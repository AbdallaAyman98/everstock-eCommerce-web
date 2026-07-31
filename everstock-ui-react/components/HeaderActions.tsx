import {
  ShoppingCart,
  Heart,
  User,
  ChevronDown,
  Package,
  Settings,
  LogOut,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { showComingSoonToast } from '../utils/toastUtils';

type HeaderActionsProps = {
  isAuthenticated: boolean;
  username: string;
  isUserMenuOpen: boolean;
  onAuthClick: () => void;
  onUserMenuToggle: () => void;
  onLogout: () => void | Promise<void>;
};

export function HeaderActions({
  isAuthenticated,
  username,
  isUserMenuOpen,
  onAuthClick,
  onUserMenuToggle,
  onLogout,
}: HeaderActionsProps) {
  const navigate = useNavigate();
  const { totalCartItems } = useCart();

  const initial =
    username.trim().charAt(0).toUpperCase() || 'U';

  const handleLogoutClick = async () => {
    await onLogout();
  };

  const handleFavoritesClick = () => {
    showComingSoonToast(
      'Favorites are currently under development. Coming soon!',
      'favorites-coming-soon',
      '❤️',
    );
  };

  const handleProfileClick = () => {
    showComingSoonToast(
      'Profile is currently under development. Coming soon!',
      'profile-coming-soon',
      '👤',
    );
  };

  const handleSettingsClick = () => {
    showComingSoonToast(
      'Settings are currently under development. Coming soon!',
      'settings-coming-soon',
      '⚙️',
    );
  };

  return (
    <div className="header__right-side">
      <button
        type="button"
        className="heart__icon"
        aria-label="Favorites"
        onClick={handleFavoritesClick}
      >
        <Heart className="heart-icon" />
      </button>

      <button
        type="button"
        className="cart__icon"
        aria-label={`Cart with ${totalCartItems} items`}
        onClick={() => navigate('/cart')}
      >
        <ShoppingCart className="cart-icon" />

        {totalCartItems > 0 && (
          <span className="cart__badge">
            {totalCartItems > 99 ? '99+' : totalCartItems}
          </span>
        )}
      </button>

      {!isAuthenticated ? (
        <>
          <button
            type="button"
            className="login__button"
            onClick={onAuthClick}
          >
            Login
          </button>

          <button
            type="button"
            className="user__icon"
            aria-label="Login"
            onClick={onAuthClick}
          >
            <User className="user-icon" />
          </button>
        </>
      ) : (
        <div className="user__menu_wrapper">
          <button
            type="button"
            className={`user__menu_button${
              isUserMenuOpen
                ? ' user__menu_button--open'
                : ''
            }`}
            onClick={onUserMenuToggle}
            aria-haspopup="menu"
            aria-expanded={isUserMenuOpen}
          >
            <span
              className="user__avatar"
              aria-hidden="true"
            >
              {initial}
            </span>

            <span className="user__menu_name">
              Hi, {username}
            </span>

            <ChevronDown
              className="user__menu_chevron"
              size={16}
            />
          </button>

          {isUserMenuOpen && (
            <div className="user__dropdown" role="menu">
              <div className="user__dropdown_header">
                <span
                  className="user__avatar user__avatar--lg"
                  aria-hidden="true"
                >
                  {initial}
                </span>

                <span className="user__dropdown_name">
                  {username}
                </span>
              </div>

              <div className="user__dropdown_divider" />

              <button
                type="button"
                role="menuitem"
                onClick={handleProfileClick}
              >
                <User size={16} />
                <span>Profile</span>
              </button>

              <a href="/orders" role="menuitem">
                <Package size={16} />
                <span>Orders</span>
              </a>

              <button
                type="button"
                role="menuitem"
                onClick={handleFavoritesClick}
              >
                <Heart size={16} />
                <span>Favorites</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={handleSettingsClick}
              >
                <Settings size={16} />
                <span>Settings</span>
              </button>

              <div className="user__dropdown_divider" />

              <button
                type="button"
                role="menuitem"
                className="user__dropdown_logout"
                onClick={handleLogoutClick}
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}