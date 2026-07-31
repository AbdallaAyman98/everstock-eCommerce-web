import { useMemo, useState } from 'react';

import '../styles/recipes-page-style.css';
import {Header} from '../components/Header';

type Recipe = {
  title: string;
  category: string;
  difficulty: string;
  time: string;
  servings: number;
  calories: number;
  image: string;
  description: string;
  ingredients: string[];
  steps: string[];
  tips: string[];
};

const recipes: Recipe[] = [
  {
    title: 'Creamy Garlic Pasta',
    category: 'Dinner',
    difficulty: 'Easy',
    time: '25 min',
    servings: 4,
    calories: 420,
    image: '/images/recipes/creamy-garlic-pasta.jpg',
    description:
      'A rich, comforting pasta made with garlic, milk, butter, and cheese.',
    ingredients: ['Pasta', 'Milk', 'Garlic', 'Cheese', 'Butter', 'Parsley'],
    steps: [
      'Boil pasta in salted water until al dente.',
      'Sauté garlic in butter until fragrant.',
      'Add milk and cheese, then stir until creamy.',
      'Toss pasta with the sauce.',
      'Garnish with parsley and serve warm.',
    ],
    tips: ['Use pasta water to loosen the sauce.', 'Add chili flakes for heat.'],
  },
  {
    title: 'Fresh Fruit Bowl',
    category: 'Breakfast',
    difficulty: 'Very Easy',
    time: '10 min',
    servings: 2,
    calories: 260,
    image: '/images/recipes/fruit-bowl.jpg',
    description:
      'A colorful breakfast bowl with fresh fruit, yogurt, granola, and honey.',
    ingredients: ['Banana', 'Apple', 'Strawberry', 'Honey', 'Yogurt', 'Granola'],
    steps: [
      'Slice all fruits.',
      'Add yogurt to a bowl.',
      'Top with fruit and granola.',
      'Drizzle honey on top.',
      'Serve chilled.',
    ],
    tips: ['Use cold yogurt.', 'Add nuts for extra crunch.'],
  },
  {
    title: 'Chicken Veggie Wrap',
    category: 'Lunch',
    difficulty: 'Medium',
    time: '20 min',
    servings: 3,
    calories: 390,
    image: '/images/recipes/chicken-wrap.jpg',
    description:
      'A fresh lunch wrap with chicken, crunchy vegetables, and soft tortilla.',
    ingredients: ['Chicken', 'Lettuce', 'Tomato', 'Tortilla', 'Cucumber', 'Sauce'],
    steps: [
      'Cook chicken until golden.',
      'Warm the tortilla.',
      'Layer vegetables and chicken.',
      'Add sauce.',
      'Roll tightly and slice.',
    ],
    tips: ['Do not overfill the wrap.', 'Toast lightly for better texture.'],
  },
  {
    title: 'Classic Margherita Pizza',
    category: 'Dinner',
    difficulty: 'Medium',
    time: '45 min',
    servings: 4,
    calories: 520,
    image: '/images/recipes/margherita-pizza.jpg',
    description:
      'A simple homemade pizza with tomato sauce, mozzarella, and basil.',
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Basil', 'Olive Oil'],
    steps: [
      'Roll out the dough.',
      'Spread tomato sauce.',
      'Add mozzarella.',
      'Bake until golden.',
      'Top with basil and olive oil.',
    ],
    tips: ['Preheat the oven well.', 'Use fresh mozzarella if available.'],
  },
  {
    title: 'Beef Burger Deluxe',
    category: 'Lunch',
    difficulty: 'Easy',
    time: '30 min',
    servings: 2,
    calories: 680,
    image: '/images/recipes/beef-burger.jpg',
    description:
      'Juicy beef burgers with cheese, lettuce, tomato, onion, and toasted buns.',
    ingredients: ['Burger Buns', 'Ground Beef', 'Cheese', 'Lettuce', 'Tomato', 'Onion'],
    steps: [
      'Shape beef into patties.',
      'Season both sides.',
      'Cook patties until done.',
      'Toast buns.',
      'Assemble with toppings.',
    ],
    tips: ['Rest the patty before serving.', 'Toast buns for better flavor.'],
  },
  {
    title: 'Mediterranean Greek Salad',
    category: 'Healthy',
    difficulty: 'Very Easy',
    time: '15 min',
    servings: 3,
    calories: 220,
    image: '/images/recipes/greek-salad.jpg',
    description:
      'A refreshing salad with cucumber, tomato, feta, olives, and olive oil.',
    ingredients: ['Cucumber', 'Tomato', 'Red Onion', 'Feta', 'Olives', 'Olive Oil'],
    steps: [
      'Chop vegetables.',
      'Add them to a large bowl.',
      'Add feta and olives.',
      'Drizzle olive oil.',
      'Toss gently and serve.',
    ],
    tips: ['Do not overdress the salad.', 'Serve immediately for freshness.'],
  },
  {
    title: 'Chocolate Pancakes',
    category: 'Breakfast',
    difficulty: 'Easy',
    time: '20 min',
    servings: 4,
    calories: 380,
    image: '/images/recipes/chocolate-pancakes.jpg',
    description:
      'Soft chocolate pancakes served with syrup, fruit, or chocolate drizzle.',
    ingredients: ['Flour', 'Milk', 'Eggs', 'Cocoa Powder', 'Sugar', 'Syrup'],
    steps: [
      'Mix dry ingredients.',
      'Whisk in milk and eggs.',
      'Pour batter into a hot pan.',
      'Flip when bubbles appear.',
      'Serve with syrup.',
    ],
    tips: ['Do not overmix the batter.', 'Cook on medium heat.'],
  },
  {
    title: 'Salmon Rice Bowl',
    category: 'Dinner',
    difficulty: 'Medium',
    time: '35 min',
    servings: 2,
    calories: 510,
    image: '/images/recipes/salmon-rice-bowl.jpg',
    description:
      'A balanced bowl with salmon, rice, avocado, cucumber, and soy sauce.',
    ingredients: ['Salmon', 'Rice', 'Avocado', 'Cucumber', 'Soy Sauce'],
    steps: [
      'Cook the rice.',
      'Season the salmon.',
      'Bake or pan-sear salmon.',
      'Slice vegetables.',
      'Assemble the bowl.',
    ],
    tips: ['Use warm rice.', 'Add sesame seeds for extra flavor.'],
  },
  {
    title: 'Strawberry Smoothie',
    category: 'Drinks',
    difficulty: 'Very Easy',
    time: '5 min',
    servings: 2,
    calories: 180,
    image: '/images/recipes/strawberry-smoothie.jpg',
    description:
      'A creamy strawberry smoothie made with milk, honey, and ice.',
    ingredients: ['Strawberries', 'Milk', 'Honey', 'Ice'],
    steps: [
      'Wash strawberries.',
      'Add all ingredients to blender.',
      'Blend until smooth.',
      'Adjust sweetness.',
      'Serve chilled.',
    ],
    tips: ['Use frozen strawberries for thickness.', 'Add yogurt for creaminess.'],
  },
];

export function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe>(recipes[0]);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (image: string) => {
    setFailedImages((prev) => new Set(prev).add(image));
  };

  const relatedRecipes = useMemo(
    () =>
      recipes.filter(
        (recipe) =>
          recipe.category === selectedRecipe.category &&
          recipe.title !== selectedRecipe.title
      ),
    [selectedRecipe]
  );

  return (
    <main className="recipes-page">
      <Header/>

      <header className="recipes-page__header">
        <h1>Fresh ingredients. Delicious meals. Everything in one basket.</h1>
        <p>Discover quick recipes using everyday grocery essentials.</p>
      </header>

      <section className="recipes-section">
        <div className="recipes-section__header">
          <h2>What to cook today?</h2>
        </div>

        <div className="recipes-grid">
          {recipes.map((recipe) => (
            <article className="recipe-card" key={recipe.title}>
              <div className="recipe-card__image">
                {failedImages.has(recipe.image) ? (
                  <div className="recipe-card__image-placeholder">
                    Image unavailable
                  </div>
                ) : (
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    onError={() => handleImageError(recipe.image)}
                  />
                )}
              </div>

              <div className="recipe-card__content">
                <div className="recipe-card__meta">
                  <span>{recipe.category}</span>
                  <span>{recipe.time}</span>
                  <span>{recipe.difficulty}</span>
                  <span>{recipe.servings} servings</span>
                  <span className="recipe-card__calories">
                    {recipe.calories} cal
                  </span>
                </div>

                <p className="recipe-card__name">{recipe.title}</p>

                <p className="recipe-card__description">
                  {recipe.description}
                </p>

                <ul className="recipe-card__ingredients">
                  {recipe.ingredients.slice(0, 5).map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>
                  ))}
                </ul>

                <button
                  className="recipe-card__button"
                  type="button"
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    document
                      .getElementById('recipe-details')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View full recipe
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="recipe-details" id="recipe-details">
        <div className="recipe-details__image">
          {failedImages.has(selectedRecipe.image) ? (
            <div className="recipe-details__image-placeholder">
              Image unavailable
            </div>
          ) : (
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.title}
              onError={() => handleImageError(selectedRecipe.image)}
            />
          )}
        </div>

        <div className="recipe-details__content">
          <h2>{selectedRecipe.title}</h2>

          <p>{selectedRecipe.description}</p>

          <div className="recipe-details__stats">
            <span>{selectedRecipe.category}</span>
            <span>{selectedRecipe.time}</span>
            <span>{selectedRecipe.difficulty}</span>
            <span>{selectedRecipe.servings} servings</span>
            <span>{selectedRecipe.calories} calories</span>
          </div>

          <div className="recipe-details__grid">
            <div>
              <h3>Ingredients</h3>

              <ul className="recipe-details__ingredients">
                {selectedRecipe.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Cooking steps</h3>

              <ol className="recipe-details__steps">
                {selectedRecipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="recipe-details__tips">
            <h3>Chef tips</h3>

            <ul>
              {selectedRecipe.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          {relatedRecipes.length > 0 && (
            <div>
              <h3>More {selectedRecipe.category} ideas</h3>

              <div className="recipe-details__related">
                {relatedRecipes.map((recipe) => (
                  <button
                    type="button"
                    key={recipe.title}
                    onClick={() => setSelectedRecipe(recipe)}
                  >
                    {recipe.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}