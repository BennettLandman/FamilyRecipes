import {
  RecipePageLayout,
  createRecipeMetadata,
  type RecipePageDetails,
} from '@/components/recipe-page-layout';
import { hotPotAtHome as recipe } from '@/lib/recipes';

export const dynamic = 'force-static';
export const metadata = createRecipeMetadata(recipe);

const details: RecipePageDetails = {
  heroCaption: 'Hot pot with a bowl of rice on the side.',
  catCaption: 'Waiting for a shrimp to volunteer.',
  catClassName: 'recipe-cat-inset-caption',
  ingredientNote: 'Save the napa for the end.',
  gallery: {
    eyebrow: 'In the kitchen',
    title: 'What went into the pot',
    intro: 'Start with the mushrooms and green onions. Here’s the soup base, shrimp, and beef Dad used for this batch.',
    threeColumn: true,
    items: recipe.photos ?? [],
  },
};

export default function RecipePage() {
  return <RecipePageLayout recipe={recipe} details={details} />;
}
