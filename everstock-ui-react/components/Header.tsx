import { useState } from 'react';
import { Search } from 'lucide-react';

import '../styles/header-style.css';

import { Logo } from './Logo';
import { SearchBox } from './SearchBox';
import { HeaderNav } from './HeaderNav';
import { HeaderActions } from './HeaderActions';
import { LoginModal } from './LoginModal';

import { useAuth } from '../context/AuthContext';
import { useLoadingOverlay } from '../context/LoadingOverlayContext';
import { showComingSoonToast } from '../utils/toastUtils';

const DELIVERY_PROMISE_MESSAGE =
  'Order now and get it by 15mins! ⚡';

export function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const { isAuthenticated, user, logout } = useAuth();
  const { showLoader, hideLoader } = useLoadingOverlay();

  const username = isAuthenticated
    ? user?.username ?? 'User'
    : 'User';

  const handleSearchClick = () => {
    showComingSoonToast(
      'Product search is currently under development. Coming soon!',
      'search-coming-soon',
      '🔍',
    );
  };

  const handleLogout = async () => {
    setIsUserMenuOpen(false);
    setIsLoginOpen(false);

    try {
      showLoader('Signing out...');
      await logout();
    } finally {
      hideLoader();
    }
  };

  return (
    <>
      <header
        id="header__container"
        className="main__item"
      >
        <div className="header__left-side">
          <a href="/" className="logo__link">
            <Logo />
          </a>

          <HeaderNav />

          <div className="delivery-promise">
            {DELIVERY_PROMISE_MESSAGE}
          </div>
        </div>

        <div className="header__center">
          <SearchBox />
        </div>

        <button
          type="button"
          className="search__icon"
          aria-label="Search"
          onClick={handleSearchClick}
        >
          <Search className="search-icon" />
        </button>

        <HeaderActions
          isAuthenticated={isAuthenticated}
          username={username}
          isUserMenuOpen={isUserMenuOpen}
          onAuthClick={() => setIsLoginOpen(true)}
          onUserMenuToggle={() =>
            setIsUserMenuOpen((prev) => !prev)
          }
          onLogout={handleLogout}
        />
      </header>

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
        />
      )}
    </>
  );
}