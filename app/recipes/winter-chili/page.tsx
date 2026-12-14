import {
  RecipePageLayout,
  createRecipeMetadata,
  type RecipePageDetails,
} from '@/components/recipe-page-layout';
import { winterChili as recipe } from '@/lib/recipes';

export const dynamic = 'force-static';
export const metadata = createRecipeMetadata(recipe);

const details: RecipePageDetails = {
  heroCaption: 'Sweet potatoes underneath, green beans on the side.',
  catCaption: 'Set a timer for the second nap.',
  ingredientNote:
    'Four cans of beans, three kinds. Double up on the chickpeas.',
  gallery: {
    eyebrow: 'In the kitchen',
    title: 'Two trays and a pot',
    intro:
      'When it’s time to turn the potatoes, it’s about time to turn down the chili.',
    items: recipe.photos ?? [],
  },
  methodEyebrow: 'How we make it',
};

export default function RecipePage() {
  return <RecipePageLayout recipe={recipe} details={details} />;
}
