export interface Category {
  id: number;
  name: string;
  slug: string;
}

const categories: Category[] = [
  { id: 1, name: 'Fresh Produce', slug: 'fresh-produce' },
  { id: 2, name: 'Dairy & Eggs', slug: 'dairy-eggs' },
  { id: 3, name: 'Meat & Seafood', slug: 'meat-seafood' },
  { id: 4, name: 'Bakery', slug: 'bakery' },
  { id: 5, name: 'Pantry', slug: 'pantry' },
  { id: 6, name: 'Snacks & Drinks', slug: 'snacks-drinks' },
  { id: 7, name: 'Frozen Foods', slug: 'frozen-foods' },
  { id: 8, name: 'Health & Beauty', slug: 'health-beauty' },
  { id: 9, name: 'Household', slug: 'household' },
];


export default categories;