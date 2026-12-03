import {
  RecipePageLayout,
  createRecipeMetadata,
  type RecipePageDetails,
} from '@/components/recipe-page-layout';
import { lambRagu as recipe } from '@/lib/recipes';

export const dynamic = 'force-static';
export const metadata = createRecipeMetadata(recipe);

const details: RecipePageDetails = {
  heroCaption: 'Homemade linguine with a generous grating of Parmesan.',
  catCaption: 'The Parmesan has an audience.',
  catClassName: 'recipe-cat-inset-caption',
  ingredientNote: 'Save the orange zest for the end.',
  gallery: {
    eyebrow: 'In the kitchen',
    title: 'From the grinder to the pot',
    intro: 'A coarse grind keeps the lamb’s texture as the sauce reduces.',
    threeColumn: true,
    items: recipe.photos ?? [],
  },
};

export default function RecipePage() {
  return <RecipePageLayout recipe={recipe} details={details} />;
}
