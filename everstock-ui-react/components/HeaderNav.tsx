import { Link } from 'react-router-dom';

import { SubMenu } from './SubMenu';
import categories from '../constants/categories';
import '../styles/header-style.css';

const headerLeftItemsList = ['Home', 'Categories'];

export function HeaderNav() {
  return (
    <>
      {headerLeftItemsList.map((item) =>
        item === 'Categories' ? (
          <div key={item} className="nav__item">
            <Link
              id="categories-link"
              className="nav__links"
              to="/products"
            >
              {item}
            </Link>

            <SubMenu
              subMenuItems={categories}
              parentCategory={item.toLowerCase()}
            />
          </div>
        ) : (
          <Link
            key={item}
            id={`${item.toLowerCase()}-link`}
            className="nav__links"
            to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
          >
            {item}
          </Link>
        )
      )}
    </>
  );
}