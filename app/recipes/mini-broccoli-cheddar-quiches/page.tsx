import {
  RecipePageLayout,
  createRecipeMetadata,
  type RecipePageDetails,
} from '@/components/recipe-page-layout';
import { miniBroccoliCheddarQuiches as recipe } from '@/lib/recipes';

export const dynamic = 'force-static';
export const metadata = createRecipeMetadata(recipe);

const details: RecipePageDetails = {
  heroCaption: 'Four tomato petals on a golden cheddar top.',
  catCaption: 'Counting to six and hoping we only need five.',
  ingredientNote: 'Two spoonfuls of cheddar underneath, one on top.',
  gallery: {
    eyebrow: 'In the kitchen',
    title: 'From skillet to oven',
    intro:
      'While the onions and broccoli soften, whisk the eggs and get the ramekins ready.',
    threeColumn: true,
    items: recipe.photos ?? [],
  },
  methodEyebrow: 'How we make it',
};

export default function RecipePage() {
  return <RecipePageLayout recipe={recipe} details={details} />;
}
