import {
  RecipePageLayout,
  createRecipeMetadata,
  type RecipePageDetails,
} from '@/components/recipe-page-layout';
import { mediterraneanLegOfLambStew as recipe } from '@/lib/recipes';

export const dynamic = 'force-static';
export const metadata = createRecipeMetadata(recipe);

const details: RecipePageDetails = {
  heroCaption: 'With pasta, Parmesan, and steamed broccoli.',
  catCaption: 'On slow-cooker watch.',
  catClassName: 'recipe-cat-inset-caption',
  ingredientNote: 'The tomato sauce goes in last.',
  gallery: {
    eyebrow: 'In the kitchen',
    title: 'Straight from the slow cooker',
    intro: 'The lamb and potatoes cook all day on low.',
    items: recipe.photos ?? [],
  },
};

export default function RecipePage() {
  return <RecipePageLayout recipe={recipe} details={details} />;
}
