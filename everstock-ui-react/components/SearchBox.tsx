import { SearchIcon } from './SearchIcon';
import { showComingSoonToast } from '../utils/toastUtils';

export function SearchBox() {
  const handleSearchClick = () => {
    showComingSoonToast(
      'Product search is currently under development. Coming soon!',
      'search-coming-soon',
      '🔍',
    );
  };

  return (
    <div className="search__box">
      <SearchIcon />

      <input
        className="facade__input"
        placeholder="Search products..."
        aria-label="Search"
        readOnly
        onClick={handleSearchClick}
        onFocus={(event) => {
          event.target.blur();
          handleSearchClick();
        }}
      />
    </div>
  );
}