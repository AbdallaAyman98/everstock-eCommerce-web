import { Link } from 'react-router-dom';
import type { Category } from '../constants/categories';

interface SubMenuProps {
  subMenuItems: Category[];
  parentCategory: string;
}

export function SubMenu({
  subMenuItems,
  parentCategory,
}: SubMenuProps) {
  const categorySlug = parentCategory.toLowerCase().trim();

  return (
    <div className={`${categorySlug}__subMenu`}>
      {subMenuItems.map((item) => (
        <Link
          key={item.id}
          data-id={item.id}
          className="nav__links"
          to={`/products?categoryIds=${item.id}`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}