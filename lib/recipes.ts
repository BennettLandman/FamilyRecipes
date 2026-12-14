export const assetPath = '/FamilyRecipes';

export const recipeSections = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Appetizers',
  'Side dishes',
  'Desserts',
  'Pantry',
] as const;
export type RecipeSection = (typeof recipeSections)[number];

export type RecipeIngredient = {
  amount?: number;
  range?: [number, number];
  unit?: string;
  pluralUnit?: string;
  item: string;
  approximate?: boolean;
};

export type RecipeStep = { title: string; text: string };

export type RecipePhoto = { src: string; alt: string; caption: string };

export type Recipe = {
  slug: string;
  title: string;
  description: string;
  author: string;
  yield: string;
  yieldRange: [number, number];
  yieldUnit: string;
  yieldPluralUnit: string;
  variableYield?: boolean;
  added: string;
  updated: string;
  section: RecipeSection;
  meals: string[];
  commonIngredients: string[];
  badges: string[];
  heroImage: string;
  heroAlt: string;
  photos?: RecipePhoto[];
  catImage: string;
  catAlt: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  houseNote?: { title: string; text: string };
  familyNote?: { title: string; text: string };
};

export const recipes: Recipe[] = [
  {
    slug: 'dads-french-toast',
    title: 'Dad’s French Toast',
    description:
      'Slow-cooked, cinnamon-sugared French toast with a custardy middle and caramelized edges.',
    author: 'Dad',
    yield: 'About 4–5 pieces',
    yieldRange: [4, 5],
    yieldUnit: 'piece',
    yieldPluralUnit: 'pieces',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: ['Eggs', 'Bread', 'Milk', 'Cinnamon'],
    badges: ['Dad’s recipe'],
    heroImage: '/photos/dads-french-toast-finished.webp',
    heroAlt:
      'Two pieces of French toast dusted with cinnamon sugar on a ceramic plate',
    catImage: '/cats/midcentury-kitchen-cat.webp',
    catAlt: 'A watchful mid-century print cat beside a tomato',
    ingredients: [
      { amount: 3, item: 'eggs' },
      { amount: 1.5, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'cinnamon sugar',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'vanilla extract',
        approximate: true,
      },
      {
        range: [4, 5],
        unit: 'piece',
        pluralUnit: 'pieces',
        item: 'of bread, bagel halves, or other mildly stale bread',
      },
      { item: 'Butter, for the pan' },
    ],
    steps: [
      {
        title: 'Make the custard',
        text: 'Gently whisk together the eggs, milk, cinnamon sugar, and vanilla.',
      },
      {
        title: 'Give the bread time',
        text: 'Soak the bread or bagels for at least 3 to 4 minutes. It should become soft without completely falling apart—you’re making a custard inside the bread.',
      },
      {
        title: 'Warm the pan',
        text: 'Set a pan over medium to medium-low heat and add a little butter for flavor around the edges of the toast.',
      },
      {
        title: 'Cook it slowly',
        text: 'Cook, turning once, with enough heat to caramelize the outside but slowly enough to cook the custardy center all the way through.',
      },
    ],
    houseNote: {
      title: 'The house cinnamon sugar',
      text: 'Mix light brown sugar or white sugar with a generous helping of cinnamon, shake it together, and keep it in a jar for next time.',
    },
    familyNote: {
      title: 'Family table note',
      text: 'Orinda only likes the end pieces of bread.',
    },
  },
  {
    slug: 'classic-crepes',
    title: 'Classic Crepes',
    description:
      'Thin, golden crepes ready for cinnamon sugar, jam, Nutella, or Pascal’s s’more filling.',
    author: 'Dad',
    yield: 'About 12–16 crepes',
    yieldRange: [12, 16],
    yieldUnit: 'crepe',
    yieldPluralUnit: 'crepes',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: [
      'Eggs',
      'Flour',
      'Milk',
      'Vanilla',
      'Chocolate',
      'Banana',
      'Jam',
    ],
    badges: ['Valen’s favorite', 'Pascal’s s’more invention'],
    heroImage: '/photos/classic-crepes-finished.webp',
    heroAlt:
      'A plate piled with rolled and folded homemade crepes, including one filled with chocolate chips',
    catImage: '/cats/watercolor-kitchen-cat.webp',
    catAlt: 'A soft watercolor cat quietly watching from the kitchen',
    ingredients: [
      { amount: 3, item: 'eggs' },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'flour' },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      { item: 'An extra little splash of milk, as needed' },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'homemade vanilla extract',
      },
      {
        item: 'Optional fillings: chocolate chips, Nutella, banana, cinnamon sugar, or any jam—especially raspberry',
      },
      {
        item: 'For s’more crepes: marshmallow pieces and chocolate chips',
      },
    ],
    steps: [
      {
        title: 'Whisk it smooth',
        text: 'Whisk the eggs, flour, 1 cup of milk, and homemade vanilla together until smooth. Add the extra little splash of milk if the batter needs loosening.',
      },
      {
        title: 'Heat the pan',
        text: 'Warm a pan over medium heat. Pour in enough batter to spread into a thin crepe; the pan size will determine whether the batch makes closer to 12 or 16.',
      },
      {
        title: 'Cook both sides',
        text: 'Cook until the first side is golden brown, then flip and cook the other side.',
      },
      {
        title: 'Fill and shape',
        text: 'Add a favorite filling or topping. Roll them for the kids, or fold them into squares the way Dad likes them.',
      },
    ],
    houseNote: {
      title: 'Pro tip: French toast → crepes',
      text: 'If Orinda wants French toast while everyone else wants crepes, start with the French toast. Then add flour, eggs, and a splash of milk to the remaining cinnamon-sugar custard. Aim for crepe-batter consistency rather than exact amounts.',
    },
    familyNote: {
      title: 'Valen’s favorite',
      text: 'The kids like their crepes rolled. Dad prefers them folded into squares, more French-style. S’more crepes—marshmallow pieces and chocolate chips—are Pascal’s invention.',
    },
  },
  {
    slug: 'orindas-honey-goat-cheese',
    title: 'Orinda’s Honey Goat Cheese',
    description:
      'Honeyed, lemon-zested goat cheese shaped by hand and dressed with fresh fig flowers.',
    author: 'Orinda',
    yield: 'One 8-ounce appetizer',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Appetizers',
    meals: ['Appetizers'],
    commonIngredients: ['Goat cheese', 'Honey', 'Lemon', 'Milk', 'Figs'],
    badges: ['Orinda’s recipe'],
    heroImage: '/photos/orindas-honey-goat-cheese-finished.webp',
    heroAlt:
      'Honey goat cheese on a wooden serving board decorated with fresh fig flowers',
    catImage: '/cats/collage-kitchen-cat.webp',
    catAlt: 'A small collage-style cat sitting quietly in the kitchen',
    ingredients: [
      {
        amount: 1,
        unit: '8-ounce log',
        pluralUnit: '8-ounce logs',
        item: 'goat cheese',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'honey, or to taste',
      },
      { item: 'Lemon zest, to taste' },
      { item: 'A dash of milk, plus more as needed' },
      { item: 'Fresh figs, optional' },
    ],
    steps: [
      {
        title: 'Coat the cheese',
        text: 'Take the goat cheese out of its package and place it in a bowl. Drizzle with the honey until fully coated, or until it reaches the amount you like.',
      },
      {
        title: 'Add the lemon',
        text: 'Zest lemon directly over the goat cheese.',
      },
      {
        title: 'Mix by hand',
        text: 'Use your fingers to mix the goat cheese, honey, and lemon zest until fully combined.',
      },
      {
        title: 'Adjust the consistency',
        text: 'Add milk a dash at a time until the mixture reaches the consistency you want.',
      },
      {
        title: 'Shape it',
        text: 'Line the bottom of a small container with parchment. Spoon in the mixture and pat it down lightly.',
      },
      {
        title: 'Turn it out',
        text: 'Slide a knife around the edges, invert the container, and pat the bottom until the goat cheese releases.',
      },
      {
        title: 'Make fig flowers',
        text: 'Optional: cut the figs into quarters. Arrange groups of 5 to 7 fig pieces like flowers on top of and around the goat cheese.',
      },
    ],
    houseNote: {
      title: 'Orinda’s measure',
      text: 'The honey and milk are guided by taste and texture: fully coat the cheese, then add milk only until the consistency feels right.',
    },
  },
  {
    slug: 'moms-roasted-okra',
    title: 'Mom’s Roasted Okra',
    description:
      'Garden okra and peppers roasted simply with olive oil, Lawry’s, and black pepper until tender.',
    author: 'Mom',
    yield: 'One sheet-pan batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Side dishes',
    meals: ['Side dishes'],
    commonIngredients: [
      'Okra',
      'Peppers',
      'Olive oil',
      'Lawry’s Seasoned Salt',
      'Black pepper',
    ],
    badges: ['Mom’s garden recipe'],
    heroImage: '/photos/moms-roasted-okra-finished.webp',
    heroAlt:
      'Whole roasted okra seasoned with black pepper in a white bowl with blue stars',
    catImage: '/cats/ink-kitchen-cat.webp',
    catAlt: 'A small ink-drawn cat stretching near the recipe',
    ingredients: [
      { item: 'Fresh okra' },
      { item: 'Other vegetables, such as spicy peppers, optional' },
      { item: 'Olive oil, as needed' },
      { item: 'Lawry’s Seasoned Salt, to taste' },
      { item: 'Black pepper, to taste' },
    ],
    steps: [
      {
        title: 'Pick, preheat, and line',
        text: 'Pick the okra and any other vegetables. Preheat the oven to 400°F. Choose a cookie sheet that can handle 400°F and fits easily in the dishwasher, then line it with parchment paper.',
      },
      {
        title: 'Wash well',
        text: 'Thoroughly wash the okra and other vegetables, making sure to remove the dirt. Put the vegetables on the parchment while they are still dripping wet.',
      },
      {
        title: 'Build a little wall',
        text: 'If some vegetables are spicy, fold a small parchment-paper wall to keep the peppers separate from the okra.',
      },
      {
        title: 'Season every side',
        text: 'Drizzle first with olive oil so the seasoning sticks; the water left from washing helps too. Sprinkle with Lawry’s Seasoned Salt and black pepper, then stir so every side gets coated.',
      },
      {
        title: 'Roast until soft',
        text: 'Roast in the hot oven for at least 10 minutes. Larger okra may need considerably longer at 400°F. Test it by touch and take it out when the okra is soft.',
      },
    ],
    houseNote: {
      title: 'Choose the practical pan',
      text: 'Use a cookie sheet that fits easily in the dishwasher. The parchment makes cleanup simpler and can double as a wall between mild and spicy vegetables.',
    },
  },
  {
    slug: 'moms-toasties',
    title: 'Mom’s Toasties',
    description:
      'Thin, diagonally sliced baguette toasties, broiled simply and ready for whatever spread comes next.',
    author: 'Mom',
    yield: 'One baguette',
    yieldRange: [1, 1],
    yieldUnit: 'baguette',
    yieldPluralUnit: 'baguettes',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Appetizers',
    meals: ['Appetizers'],
    commonIngredients: ['Bread', 'Baguette', 'Olive oil'],
    badges: ['Mom’s recipe'],
    heroImage: '/photos/moms-toasties-finished.webp',
    heroAlt:
      'A broiler-safe tray filled with diagonally sliced baguette toasties browned to different levels',
    catImage: '/cats/moms-toasties-linocut-cat.webp',
    catAlt: 'A handmade linocut-style cat inspecting a tiny toastie',
    ingredients: [
      {
        amount: 1,
        unit: 'baguette',
        pluralUnit: 'baguettes',
        item: 'for slicing',
      },
      { item: 'Olive oil, optional' },
    ],
    steps: [
      {
        title: 'Slice on the diagonal',
        text: 'Cut the baguette diagonally into thin slices, about ⅓ to ½ inch thick.',
      },
      {
        title: 'Choose oil or no oil',
        text: 'For a richer taste, lightly brush the slices with olive oil. To let the flavor of the eventual spread show through, leave them plain.',
      },
      {
        title: 'Arrange for broiling',
        text: 'Place the slices in a single layer on a broiler-safe pan.',
      },
      {
        title: 'Broil low and watch',
        text: 'Broil on low until the toasties are done to your liking. They can darken quickly, so stay close.',
      },
      {
        title: 'Flip only if fancy',
        text: 'For more even browning, carefully flip the toasties and briefly broil the second side—but do not burn yourself.',
      },
    ],
    houseNote: {
      title: 'Let the spread decide',
      text: 'Oil makes a richer toastie. Leaving the bread plain gives honey goat cheese or another flavorful spread the whole stage.',
    },
  },
  {
    slug: 'dads-lamb-gyros',
    title: 'Dad’s Lamb Gyros',
    description:
      'Herb-packed sous-vide lamb, flashed over a roaring-hot grill and piled into warm naan with garden vegetables and feta.',
    author: 'Dad',
    yield: 'About 5 pounds of lamb for gyros',
    yieldRange: [5, 5],
    yieldUnit: 'pound of lamb',
    yieldPluralUnit: 'pounds of lamb',
    added: 'September 13, 2026',
    updated: 'September 13, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Lamb',
      'Sage',
      'Chives',
      'Naan',
      'Feta',
      'Cucumber',
      'Tomatoes',
      'Tzatziki',
    ],
    badges: ['Dad’s recipe'],
    heroImage: '/photos/dads-lamb-gyros-chopped.webp',
    heroAlt: 'Medium-rare grilled lamb chopped into pieces for filling gyros',
    catImage: '/cats/dads-lamb-gyros-grill-cat.webp',
    catAlt:
      'A small painted cat using very long tongs to tend a tiny flaming grill',
    ingredients: [
      {
        amount: 5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'boneless leg of lamb, casing removed',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'large handful',
        pluralUnit: 'large handfuls',
        item: 'fresh sage',
      },
      {
        amount: 1,
        unit: 'large handful',
        pluralUnit: 'large handfuls',
        item: 'garlic chives',
      },
      {
        amount: 1,
        unit: 'large handful',
        pluralUnit: 'large handfuls',
        item: 'regular chives',
      },
      { item: 'Cutting celery, if available' },
      { item: 'Salt and black pepper, for seasoning' },
      { item: 'Store-bought naan and ghee, for serving' },
      { item: 'Onions, for grilling' },
      { item: 'Cucumbers and fresh tomatoes, chopped' },
      { item: 'Crumbled feta cheese and tzatziki sauce' },
    ],
    steps: [
      {
        title: 'Season and pack with herbs',
        text: 'Remove any casing from the lamb. For a faster cook, cut the leg into four pieces; with more time, leave it whole. Season every side with salt and pepper, then stuff and surround the lamb with the sage, garlic chives, regular chives, and cutting celery.',
      },
      {
        title: 'Sous vide at 132.5°F',
        text: 'Seal the lamb and herbs in bags. Sous vide at 132.5°F for at least 3 hours, continuing until the center of the meat has reached 132.5°F.',
      },
      {
        title: 'Drain and heat the grill',
        text: 'Remove the lamb from the bags. Discard the herbs and cooking liquid. Heat the grill as hot as it will go for at least 15 minutes; Dad’s registers about 800°F. A very hot cast-iron pan also works.',
      },
      {
        title: 'Sear fast—and stand back',
        text: 'Using long tongs, sear the lamb for 30 to 90 seconds per side. The fat can cause flare-ups, so stay back and keep the meat moving. Aim for a golden crust and grill marks without letting it turn black, smoky, or burned.',
      },
      {
        title: 'Rest, then chop',
        text: 'Rest the lamb for at least 10 minutes, then slice or chop it into pieces that fit easily inside the naan.',
      },
      {
        title: 'Warm the naan',
        text: 'While the lamb rests, brush store-bought naan with ghee and bake directly on the oven rack at 400°F for 3 to 4 minutes.',
      },
      {
        title: 'Build the gyros',
        text: 'Grill the onions over fairly indirect heat after the lamb. Fill the warm naan with lamb, grilled onions, chopped cucumber, fresh tomatoes, crumbled feta, and tzatziki. Peel garden cucumbers first if their skins are bitter.',
      },
    ],
    houseNote: {
      title: 'Golden, not singed',
      text: 'This is a very fast final sear. Use long tongs, expect the fatty lamb to flare up, and stay back from the grill while chasing a browned crust—not smoke or black edges.',
    },
    familyNote: {
      title: 'The barbecue-sauce situation',
      text: 'Pascal adds barbecue sauce. Dad considers that a separate issue and is not putting it on his. The lamb makes excellent leftovers; larger pieces can be seared again on the second day so a fresh surface gets a new crust.',
    },
  },
  {
    slug: 'egg-mcdad',
    title: 'Egg McDad',
    description:
      'A fast toasted-bagel breakfast sandwich with a fluffy microwave egg and whatever good toppings are waiting in the fridge.',
    author: 'Dad',
    yield: '1 sandwich',
    yieldRange: [1, 1],
    yieldUnit: 'sandwich',
    yieldPluralUnit: 'sandwiches',
    added: 'September 14, 2026',
    updated: 'September 14, 2026',
    section: 'Breakfast',
    meals: ['Breakfast', 'Lunch'],
    commonIngredients: ['Eggs', 'Bagel', 'Cheese'],
    badges: ['One of Dad’s favorites'],
    heroImage: '/photos/egg-mcdad-finished.webp',
    heroAlt:
      'An Egg McDad sandwich with egg, cheddar, and salami on a toasted everything bagel',
    catImage: '/cats/egg-mcdad-microwave-cat.webp',
    catAlt:
      'An ink-drawn kitchen cat holding a timer and watching an egg puff in a microwave',
    ingredients: [
      { amount: 1, item: 'bagel' },
      {
        range: [1, 2],
        unit: 'egg',
        pluralUnit: 'eggs',
        item: 'or the equivalent amount of egg whites',
      },
      { item: 'Salt and black pepper, if desired' },
      {
        item: 'Toppings such as cheddar or Mexican-blend cheese, salami, steak, or other leftovers',
      },
    ],
    steps: [
      {
        title: 'Defrost and toast the bagel',
        text: 'Microwave a frozen bagel for about 30 seconds, until it is still cold but defrosted. Slice it carefully and toast both halves.',
      },
      {
        title: 'Prepare the egg',
        text: 'While the bagel toasts, put 1 to 2 eggs—or the equivalent amount of egg whites—in a microwave-safe bowl. Add salt and pepper if desired. If using whole eggs, scramble them with a fork.',
      },
      {
        title: 'Microwave until puffed',
        text: 'Microwave for 60 to 70 seconds, depending on the bowl and microwave. The egg will puff as it cooks. Continue only until it is cooked or nearly cooked.',
      },
      {
        title: 'Add the toppings',
        text: 'Top the egg with cheese, salami, steak, or whatever leftovers look good. Microwave for about 10 seconds more to warm the toppings and finish the egg.',
      },
      {
        title: 'Release the sandwich',
        text: 'Carefully remove the hot bowl. Place the top half of the bagel on the egg and press down slightly. Turn it gently until the egg releases from the bowl, then invert the bowl to make an upside-down sandwich.',
      },
      {
        title: 'Flip, finish, and poof',
        text: 'Add the bottom half of the bagel, flip the sandwich right side up, and poof—you have an Egg McDad.',
      },
    ],
    houseNote: {
      title: 'Choose the bowl wisely',
      text: 'A microwave-safe bowl close to the width of the bagel makes a tidy round egg. The bowl and steam will be hot, so handle them carefully.',
    },
    familyNote: {
      title: 'One of Dad’s favorites',
      text: 'The topping changes with the leftovers, but the bagel-on-bowl flip is the essential Egg McDad maneuver.',
    },
  },
  {
    slug: 'dads-baked-tofu-bites',
    title: 'Dad’s Baked Tofu Bites',
    description:
      'Teriyaki-marinated tofu with a lightly crisp crust—cut it thin for chewy and meaty, or thicker for tender and savory.',
    author: 'Dad',
    yield: 'About 4 servings',
    yieldRange: [4, 4],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'September 14, 2026',
    updated: 'September 14, 2026',
    section: 'Dinner',
    meals: ['Dinner', 'Lunch'],
    commonIngredients: ['Tofu', 'Teriyaki sauce', 'Cornstarch'],
    badges: ['Dad’s recipe', 'Crispy edges'],
    heroImage: '/photos/dads-baked-tofu-bites-finished.webp',
    heroAlt:
      'Golden brown teriyaki tofu bites baked on a parchment-lined sheet pan',
    catImage: '/cats/dads-baked-tofu-bites-linocut-cat.webp',
    catAlt:
      'A warm brown linocut-style cat watching a tray of baked tofu bites',
    ingredients: [
      { amount: 1, item: 'package (16 ounces) firm tofu' },
      { item: 'Teriyaki sauce, enough to coat the tofu' },
      {
        item: 'Cornstarch, for a light coating (or flour if that is what you have)',
      },
    ],
    steps: [
      {
        title: 'Drain and slice the tofu',
        text: 'Drain the package of firm tofu. Slice it flatways into slabs, then slice crossways to make approximate cubes. Make the slabs thinner for a chewier, meatier bite, or thicker for a more tender and savory one.',
      },
      {
        title: 'Marinate',
        text: 'Add teriyaki sauce and let the tofu marinate for as long as you have time.',
      },
      {
        title: 'Make a little crust',
        text: 'When ready to bake, toss the tofu with just a little starch to dry the surfaces and help form a better crust. Dad prefers cornstarch; flour works when the cornstarch is out.',
      },
      {
        title: 'Bake the first side',
        text: 'Spread the bites on a parchment-lined baking sheet and bake at 325°F for 20 minutes.',
      },
      {
        title: 'Flip, raise the heat, and finish',
        text: 'Flip the bites with a spatula. Raise the oven to 375°F and bake for 20 minutes more, until they reach the brownness and consistency you want.',
      },
    ],
    houseNote: {
      title: 'The slice is the texture control',
      text: 'Thin tofu cooks up chewier and meatier. Thicker pieces stay more tender and savory, so choose the cut before the teriyaki goes on.',
    },
    familyNote: {
      title: 'Dad’s starch preference',
      text: 'Cornstarch is the first choice for the crust. On this tray, flour stepped in and still did the job.',
    },
  },
  {
    slug: 'moms-burned-broccoli',
    title: 'Burned Broccoli',
    description:
      'Bite-sized broccoli roasted until the edges get properly dark and deeply savory—Orinda’s favorite.',
    author: 'Mom',
    yield: 'One sheet-pan batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 14, 2026',
    updated: 'September 14, 2026',
    section: 'Side dishes',
    meals: ['Side dishes', 'Dinner'],
    commonIngredients: ['Broccoli', 'Olive oil', 'Worcestershire sauce'],
    badges: ['Orinda’s favorite', 'Mom’s recipe'],
    heroImage: '/photos/moms-burned-broccoli-finished.webp',
    heroAlt:
      'Broccoli florets with deeply browned edges on a foil-lined baking sheet',
    catImage: '/cats/moms-burned-broccoli-seedpacket-cat.webp',
    catAlt:
      'A retro seed-packet-style cat watching a sheet pan of roasted broccoli',
    ingredients: [
      { item: 'Broccoli, chopped into bite-sized pieces or a little larger' },
      { item: 'Olive oil, for a light coating' },
      { item: 'Mom’s special Worcestershire sauce, for a light coating' },
    ],
    steps: [
      {
        title: 'Chop the broccoli',
        text: 'Cut the broccoli into bite-sized pieces or a little larger. Spread it on a sheet pan.',
      },
      {
        title: 'Choose the coating',
        text: 'Lightly coat the broccoli with a little olive oil or Mom’s special Worcestershire sauce. Toss it around until the pieces are evenly coated.',
      },
      {
        title: 'Burn it nicely',
        text: 'Bake at 375°F for about 20 minutes, until the florets are as deeply browned as you like them.',
      },
    ],
    houseNote: {
      title: 'A little larger is fine',
      text: 'This is not fussy broccoli. Bite-sized pieces are perfect, but slightly larger florets are welcome too—just get every piece lightly coated.',
    },
    familyNote: {
      title: 'Orinda’s favorite',
      text: 'The dark, toasty edges are the point. Keep an eye on the pan near the end, but do not pull it just because the broccoli looks a little burned.',
    },
  },
  {
    slug: 'dads-trout-two-ways',
    title: 'Dad’s Trout Two Ways',
    description:
      'One steelhead trout, split down the middle: bright lemon and pepper on one half, basil, onion, and Parmesan on the other.',
    author: 'Dad',
    yield: 'One 3½-pound trout',
    yieldRange: [3.5, 3.5],
    yieldUnit: 'pound of trout',
    yieldPluralUnit: 'pounds of trout',
    added: 'September 14, 2026',
    updated: 'September 14, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Steelhead trout',
      'Basil',
      'Onion',
      'Parmesan',
      'Lemons',
    ],
    badges: ['Dad’s recipe', 'Two ways'],
    heroImage: '/photos/dads-trout-two-ways-finished.webp',
    heroAlt:
      'Baked steelhead trout with lemon slices on one half and a basil Parmesan topping on the other',
    catImage: '/cats/dads-trout-two-ways-fieldguide-cat.webp',
    catAlt:
      'A natural-history-style cat studying a baking sheet with two styles of trout',
    ingredients: [
      {
        amount: 3.5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'steelhead trout',
      },
      { item: 'Basil, minced' },
      {
        amount: 0.25,
        unit: 'onion',
        pluralUnit: 'onions',
        item: 'minced',
      },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'grated Parmesan cheese',
      },
      { item: 'Cracked pepper, to taste' },
      { item: 'Salt and pepper, to taste' },
      { item: 'Lemons, sliced' },
    ],
    steps: [
      {
        title: 'Prepare the trout',
        text: 'Place the 3½-pound steelhead trout on a parchment-lined baking sheet. Mentally divide it into two halves.',
      },
      {
        title: 'Make the basil Parmesan side',
        text: 'Mince the basil and ¼ onion, then mix them with about 1 cup grated Parmesan. Coat one half of the trout with the mixture and add a little cracked pepper.',
      },
      {
        title: 'Make the lemon side',
        text: 'On the other half, add a little salt, pepper, and cracked pepper. Cover it with sliced lemons.',
      },
      {
        title: 'Bake until firm',
        text: 'Bake at 375°F for about 40 minutes, or until the fish is firm.',
      },
    ],
    houseNote: {
      title: 'Two halves, no debate',
      text: 'The division is intentional: the lemon half stays simple and bright, while the basil–onion–Parmesan half gets more savory and rich.',
    },
    familyNote: {
      title: 'Dad’s insurance policy',
      text: 'Dad makes trout two ways so everyone has half the fish in case they hate the other half.',
    },
  },
  {
    slug: 'valens-rice',
    title: 'Valen’s Rice',
    description:
      'A rice-cooker ratio Valen measures by uncanny spout timing, with Mom’s useful advice about when not to rinse.',
    author: 'Valen',
    yield: 'One rice-cooker batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 14, 2026',
    updated: 'September 14, 2026',
    section: 'Side dishes',
    meals: ['Side dishes', 'Dinner'],
    commonIngredients: ['Rice', 'Water'],
    badges: ['Valen’s recipe', 'Mom’s tip'],
    heroImage: '/photos/valens-rice-finished.webp',
    heroAlt: 'Glossy white rice in the open bowl of a rice cooker',
    catImage: '/cats/valens-rice-colored-pencil-cat.webp',
    catAlt:
      'A colored-pencil cat watching an open rice cooker full of white rice',
    ingredients: [
      {
        amount: 0.75,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'rice',
      },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'water' },
    ],
    steps: [
      {
        title: 'Decide whether to rinse',
        text: 'Rinse the rice if you want it less glutinous. Do not rinse it if you want it stickier.',
      },
      {
        title: 'Use Valen’s ratio',
        text: 'For every ¾ cup rice, add 1 cup water to the rice-cooker bowl.',
      },
      {
        title: 'Time the spout',
        text: 'Valen magically times the water coming from the spout so it matches the rice exactly. Start the rice cooker and let it do its work.',
      },
    ],
    houseNote: {
      title: 'Mom’s tip',
      text: 'Rinse for less glutinous rice; do not rinse for stickier rice.',
    },
    familyNote: {
      title: 'The precision method',
      text: 'Valen can apparently time the water from the spout perfectly. This is completely not helpful, but it does make good rice.',
    },
  },
  {
    slug: 'great-grandma-ednas-steak-sandwiches',
    title: 'Great Grandma Edna’s Steak Sandwiches',
    description:
      'Thin, quickly browned steak on a single juice-soaked slice of toast—the small step that makes the sandwich.',
    author: 'Edna',
    yield: 'One skillet batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 15, 2026',
    updated: 'September 15, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Steak', 'Garlic salt', 'Bread', 'Butter', 'Cheese'],
    badges: ['Great Grandma Edna’s recipe', 'Dad’s current version'],
    heroImage: '/photos/great-grandma-ednas-steak-sandwiches-finished.webp',
    heroAlt: 'A thin steak sandwich on toasted rosemary Parmesan bread',
    catImage: '/cats/great-grandma-ednas-steak-sandwiches-diner-cat.webp',
    catAlt:
      'A mid-century diner-style cat watching an open-face steak sandwich',
    ingredients: [
      {
        item: 'Thin steak, about ¼ to ⅜ inch thick, or thin bulgogi steak',
      },
      { item: 'Garlic salt, for seasoning' },
      {
        item: 'Or equal parts onion powder, pepper, and salt, for seasoning',
      },
      { item: 'Butter, for a regular skillet if needed' },
      { item: 'Cheese, optional' },
      { item: 'One slice of toast for each sandwich' },
    ],
    steps: [
      {
        title: 'Make the steak thin',
        text: 'Start with a steak about ¼ to ⅜ inch thick. Like Great Grandma Edna, pound it thin with a meat mallet. If using thin bulgogi steak, do not pound it—it is already thin enough and will just disappear.',
      },
      {
        title: 'Season lightly',
        text: 'Use garlic salt, or make a simple seasoning with roughly equal parts onion powder, pepper, and salt. Lightly sprinkle the meat on both sides.',
      },
      {
        title: 'Fry fast',
        text: 'Quickly fry the steak in a nonstick pan, or use a little butter in a regular pan. Cook until browned on both sides.',
      },
      {
        title: 'Add cheese if wanted',
        text: 'If you want cheese, put it on the steak and let it melt. Dad tends to skip it, but some of the kids like it.',
      },
      {
        title: 'Make the sandwich',
        text: 'Put the steak on one slice of toast. Before serving, use that piece of bread to soak up the meat juices in the pan. That extra-flavorful bread is the key to Great Grandma Edna’s steak sandwiches.',
      },
    ],
    houseNote: {
      title: 'The bread is not an afterthought',
      text: 'Here, Dad used rosemary Parmesan toast. Any good slice works, as long as it gets a pass through the pan juices before it meets the steak.',
    },
    familyNote: {
      title: 'Great Grandma Edna’s move',
      text: 'The sandwich uses one slice of toast, not two. Let it soak up the juice—the bread carries the flavor all the way to the plate.',
    },
  },
  {
    slug: 'brentwood-cheesesteak-a-la-valen',
    title: 'Brentwood Cheesesteak Sandwiches à la Valen',
    description:
      'Thin steak, slow-browned onions, and gooey Swiss cheese tucked into a toasted baguette—Valen’s idea.',
    author: 'Valen',
    yield: 'One skillet batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'September 15, 2026',
    updated: 'September 15, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Steak', 'Onion', 'Swiss cheese', 'Baguette'],
    badges: ['Valen’s idea', 'Gooey mess'],
    heroImage: '/photos/brentwood-cheesesteak-a-la-valen-finished.webp',
    heroAlt:
      'A toasted baguette stuffed with thin steak, browned onions, and melted Swiss cheese',
    catImage: '/cats/brentwood-cheesesteak-a-la-valen-cutpaper-cat.webp',
    catAlt: 'A layered cut-paper cat quietly watching a cheesesteak sandwich',
    ingredients: [
      {
        amount: 0.5,
        unit: 'onion',
        pluralUnit: 'onions',
        item: 'sliced',
      },
      { item: 'Salt, for the onions and steak' },
      { item: 'Thinly sliced steak' },
      { item: 'Onion powder and pepper, for seasoning the steak' },
      { item: 'Swiss cheese' },
      { item: 'Baguette, sliced and toasted' },
    ],
    steps: [
      {
        title: 'Brown the onions slowly',
        text: 'Slice ½ onion and cook it over medium-low heat with just a tiny bit of salt to help it brown. When the onions are browned, move them to the side of the pan.',
      },
      {
        title: 'Cook the steak',
        text: 'Season the thinly sliced steak with a little onion powder, pepper, and salt. Cook it until it is essentially done and a little brown.',
      },
      {
        title: 'Bring it together',
        text: 'Add the onions back to the steak and top with Swiss cheese. Move everything around until the cheese melts into a proper gooey mess.',
      },
      {
        title: 'Fill the baguette',
        text: 'Serve the steak, onions, and melted cheese in a toasted, sliced baguette. Enjoy the gooey mess.',
      },
    ],
    houseNote: {
      title: 'Let the onion take its time',
      text: 'The steak cooks quickly. The onions are the patient part: medium-low heat and a tiny bit of salt are all they need.',
    },
    familyNote: {
      title: 'À la Valen',
      text: 'This is Valen’s idea: do not fuss over a perfectly tidy sandwich. The cheese is supposed to get gooey.',
    },
  },
  {
    slug: 'homemade-vanilla',
    title: 'Homemade Vanilla',
    description:
      'Vanilla beans steeped patiently in vodka or Tennessee whiskey for a deeply fragrant homemade extract.',
    author: 'Brentwood Bunch',
    yield: 'One 1.75-liter jar',
    yieldRange: [1.75, 1.75],
    yieldUnit: 'liter',
    yieldPluralUnit: 'liters',
    added: 'September 15, 2026',
    updated: 'September 15, 2026',
    section: 'Pantry',
    meals: ['Pantry'],
    commonIngredients: ['Vanilla beans', 'Vodka', 'Whiskey'],
    badges: ['Six-month extraction', 'Two ways'],
    heroImage: '/photos/homemade-vanilla-vodka.webp',
    heroAlt:
      'A 1.75-liter bottle holding vanilla beans for a homemade extract beside a whiskey bottle',
    catImage: '/cats/homemade-vanilla-letterpress-cat.webp',
    catAlt:
      'A sepia letterpress-style cat inspecting a bottle of steeping vanilla beans',
    ingredients: [
      {
        amount: 25,
        item: 'vanilla beans, Grade B or Grade A',
      },
      {
        amount: 1.75,
        unit: 'liter',
        pluralUnit: 'liters',
        item: 'Tito’s vodka, for a traditional Mexican-style extract',
      },
      {
        item: 'Or 1.75 liters Jack Daniel’s whiskey, for a warmer, rounder Tennessee special',
      },
    ],
    steps: [
      {
        title: 'Choose your beans',
        text: 'Buy vanilla beans in bulk. Grade B is less expensive and works beautifully for a long extraction; Grade A also makes a clean-tasting vanilla.',
      },
      {
        title: 'Choose your spirit',
        text: 'Put about 25 vanilla beans into a 1.75-liter jar or bottle. Cover them with Tito’s vodka for a traditional Mexican-style extract, or use Jack Daniel’s whiskey for a Tennessee special with a warmer, rounder flavor.',
      },
      {
        title: 'Let it steep',
        text: 'Store the bottle in a dark cabinet for at least six months before using the extract.',
      },
      {
        title: 'Shake gently now and then',
        text: 'Occasionally give the bottle a gentle shake to agitate the beans while the vanilla develops.',
      },
    ],
    houseNote: {
      title: 'Grade B is the practical choice',
      text: 'Grade B beans are less expensive and especially good when the extract will have plenty of time to steep. Grade A beans also work well when a clean-tasting vanilla is the goal.',
    },
    familyNote: {
      title: 'The Tennessee special',
      text: 'Jack Daniel’s makes a vanilla that is warmer and rounder than the vodka version. Both start with the same easy ratio: about 25 beans to a 1.75-liter bottle.',
    },
  },
  {
    slug: 'valens-cookie-cake',
    title: 'Valen’s Cookie Cake',
    description:
      'A thick chocolate-chip cookie cake with Valen’s optional oat twist, baked low and slow for a proper birthday-cookie-cake center.',
    author: 'Valen',
    yield: 'One cookie cake',
    yieldRange: [1, 1],
    yieldUnit: 'cake',
    yieldPluralUnit: 'cakes',
    added: 'September 15, 2026',
    updated: 'September 15, 2026',
    section: 'Desserts',
    meals: ['Desserts'],
    commonIngredients: ['Butter', 'Brown sugar', 'Chocolate chips', 'Oats'],
    badges: ['Valen’s recipe', 'Grandpa Gary’s favorite'],
    heroImage: '/photos/valens-cookie-cake-finished.webp',
    heroAlt:
      'A large finished chocolate-chip cookie cake on a parchment-lined sheet pan',
    catImage: '/cats/valens-cookie-cake-screenprint-cat.webp',
    catAlt:
      'A vintage screen-print cat watching a chocolate-chip cookie cake with a birthday candle',
    ingredients: [
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'unsalted butter, softened',
      },
      {
        amount: 0.75,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'granulated white sugar',
      },
      {
        amount: 0.75,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'brown sugar, measured generously',
      },
      { amount: 2, item: 'eggs' },
      { item: 'A splash of homemade vanilla' },
      {
        amount: 0.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'salt',
      },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'baking soda',
        approximate: true,
      },
      {
        amount: 2.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'all-purpose flour',
      },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'chocolate chips',
      },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'rolled oats, optional',
      },
    ],
    steps: [
      {
        title: 'Heat the oven',
        text: 'Preheat the oven to 325°F convection. Line a baking sheet with parchment paper.',
      },
      {
        title: 'Cream butter and sugar',
        text: 'Beat the softened butter with the granulated sugar and generously measured brown sugar until smooth.',
      },
      {
        title: 'Add the wet ingredients',
        text: 'Beat in the eggs, then add a splash of homemade vanilla. If you are quick, Valen says you can make the entire recipe without stopping the mixer.',
      },
      {
        title: 'Add the dry ingredients gently',
        text: 'Mix in the salt and about a teaspoon of baking soda. Slowly beat in the flour, stopping as soon as it is incorporated so the dough does not get stiff.',
      },
      {
        title: 'Fold in the good parts',
        text: 'Slowly fold in the chocolate chips so there are lovely pockets of chocolate and pockets of dough. If you want Valen’s variation, fold in the rolled oats instead of chopped nuts.',
      },
      {
        title: 'Shape and bake',
        text: 'Spread or pat the dough into one thick cookie cake on the prepared sheet. Bake for 20–30 minutes, rotating the pan halfway through, until it is baked through and lightly golden.',
      },
    ],
    houseNote: {
      title: 'Do not overmix the flour',
      text: 'The dough is supposed to stay tender. Add the flour slowly and stop mixing as soon as it disappears into the dough.',
    },
    familyNote: {
      title: 'Birthday-cookie-cake history',
      text: 'This cookie cake was modeled after Grandpa Gary’s favorite birthday cookie cakes. Valen’s only real departure from the recipe is the optional cup of oats at the end.',
    },
  },
  {
    slug: 'tennessee-thai-basil-curry',
    title: 'Tennessee Thai-Basil Curry',
    description:
      'A generously sized, one-pot curry of rotisserie chicken, andouille chicken sausage, peppers, rice, and fresh Thai basil—made even better with leftover roasted okra.',
    author: 'Brentwood Bunch',
    yield: '20 large servings',
    yieldRange: [20, 20],
    yieldUnit: 'large serving',
    yieldPluralUnit: 'large servings',
    added: 'September 17, 2026',
    updated: 'September 17, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Chicken',
      'Andouille chicken sausage',
      'Golden Curry mix',
      'Thai basil',
    ],
    badges: ['One-pot supper', 'Thai basil', 'Leftover brilliance'],
    heroImage: '/photos/tennessee-thai-basil-curry-finished.webp',
    heroAlt:
      'A large pot of Tennessee Thai-basil curry with chicken, andouille sausage, rice, peppers, okra, and basil',
    catImage: '/cats/tennessee-thai-basil-curry-tile-cat.webp',
    catAlt:
      'A small cat beside a simmering curry pot in a hand-painted ceramic-tile kitchen',
    ingredients: [
      {
        amount: 4,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'coconut oil',
      },
      {
        amount: 20,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'andouille chicken sausage, sliced',
      },
      { amount: 2, item: 'rotisserie chicken breasts, white meat, diced' },
      { amount: 1, item: 'onion, chopped' },
      {
        amount: 2,
        item: 'handfuls of mini multicolored bell peppers, chopped',
      },
      {
        amount: 6,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'tomato paste (one small can)',
      },
      { amount: 2, item: 'cubes Golden Curry mix' },
      {
        amount: 2.25,
        unit: 'rice-cooker cup',
        pluralUnit: 'rice-cooker cups',
        item: 'long-grain white rice (three 0.75-cup measures)',
      },
      {
        amount: 8,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'fresh chicken bone stock, plus more as needed',
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'fresh Thai basil, chopped and divided',
      },
      {
        range: [1, 2],
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'leftover softened roasted okra, with any tough pieces removed',
      },
      { item: 'For the bone stock: chicken carcass, wings, and skin' },
      { item: 'Peppercorns and any fresh herbs you want to use' },
    ],
    steps: [
      {
        title: 'Make the bone stock, if needed',
        text: 'Add the chicken carcass, wings, and skin to a pot of water with peppercorns. Boil for at least 20 minutes, until the water turns a rich color, then strain. If you have longer, add as many fresh herbs as you like from the garden or fridge.',
      },
      {
        title: 'Start the onion',
        text: 'Heat the coconut oil in a large pot over medium-high heat. Sauté the chopped onion until it begins to brown.',
      },
      {
        title: 'Brown the chicken, sausage, and peppers',
        text: 'Add the diced rotisserie chicken, sliced andouille chicken sausage, and chopped bell peppers. Cook until everything starts to pick up a little color.',
      },
      {
        title: 'Build the curry',
        text: 'Stir in the tomato paste and the two cubes of Golden Curry mix until the cubes begin to dissolve and the pot smells deeply savory.',
      },
      {
        title: 'Add rice and stock',
        text: 'Add the rice, 8 cups of chicken bone stock, and about half of the chopped Thai basil. Bring the pot to a simmer and cook until the rice is tender.',
      },
      {
        title: 'Keep it curry-like',
        text: 'As the rice cooks, add more stock as needed to keep the mixture loose and spoonable rather than thick and dry.',
      },
      {
        title: 'Finish with the leftovers',
        text: 'When the rice is nearly tender, fold in the softened roasted okra and the remaining Thai basil. Stir until hot and well combined, then serve.',
      },
    ],
    houseNote: {
      title: 'A rice-cooker cup is its own thing',
      text: 'This uses three 0.75-cup rice measures—2.25 rice-cooker cups total—rather than three standard measuring cups.',
    },
    familyNote: {
      title: 'Tennessee meets Thai basil',
      text: 'Rotisserie chicken, andouille chicken sausage, garden Thai basil, and leftover roasted okra all get to belong in the same generous pot.',
    },
  },
  {
    slug: 'shiitake-veggie-dumplings',
    title: 'Shiitake-Veggie Dumplings',
    description:
      'Tofu, mushrooms, vegetables, ginger, and sesame become a savory dumpling filling that is equally happy steamed, potsticker-crisped, or air-fried.',
    author: 'Bennett',
    yield: '40 dumplings',
    yieldRange: [40, 40],
    yieldUnit: 'dumpling',
    yieldPluralUnit: 'dumplings',
    added: 'September 24, 2026',
    updated: 'September 24, 2026',
    section: 'Appetizers',
    meals: ['Appetizers', 'Lunch'],
    commonIngredients: [
      'Tofu',
      'Shiitake mushrooms',
      'Napa cabbage',
      'Dumpling wrappers',
    ],
    badges: ['Three cooking methods', 'Vegetarian', 'Leftover-ready'],
    heroImage: '/photos/shiitake-veggie-dumplings-finished.webp',
    heroAlt:
      'A plate of shiitake-veggie dumplings prepared in several different ways',
    catImage: '/cats/shiitake-veggie-dumplings-watercolor-cat.webp',
    catAlt: 'A watercolor cat watching a bamboo steamer of vegetable dumplings',
    ingredients: [
      {
        amount: 8,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'tofu, mashed',
      },
      { amount: 2, item: 'medium carrots, very finely grated' },
      { amount: 4, item: 'green onions, thinly minced' },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'Napa cabbage, thinly minced',
      },
      {
        amount: 4,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'shiitake mushrooms, thinly minced',
      },
      {
        amount: 4,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'oyster mushrooms, thinly minced',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'toasted sesame oil',
        approximate: true,
      },
      {
        amount: 4,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'soy sauce',
      },
      { item: 'A large pinch of white pepper' },
      { item: 'One large thumb of fresh ginger, grated into a fine paste' },
      {
        amount: 12,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'dumpling wrappers (one package)',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'hoisin sauce, for serving',
      },
    ],
    steps: [
      {
        title: 'Prepare the vegetables',
        text: 'Mash the tofu. Very finely grate the carrots, and mince the green onions, Napa cabbage, shiitakes, and oyster mushrooms. Grate the ginger to a fine paste with a ceramic grater or a food processor.',
      },
      {
        title: 'Make the filling',
        text: 'Combine the tofu, vegetables, mushrooms, toasted sesame oil, soy sauce, white pepper, and ginger. Mix by hand until the tofu is fully broken up and the mixture becomes an even, consistent paste.',
      },
      {
        title: 'Fill and shape',
        text: 'Fill the dumpling wrappers and seal them into about 40 dumplings. A dumpling press makes quick work of it, but folding by hand is just as good.',
      },
      {
        title: 'Potsticker method',
        text: 'Add just enough water to coat the bottom of a skillet, then add the dumplings. When about half the water has evaporated, gently flip them once if your wrappers can take it. Let the remaining water evaporate so the bottoms crisp a little before serving.',
      },
      {
        title: 'Steamer method',
        text: 'Steam the dumplings over boiling water for 7–8 minutes, until heated through and the wrappers are tender and transparent.',
      },
      {
        title: 'Air-fryer method',
        text: 'For crispier dumplings, air-fry at 390°F for 4–5 minutes. They will be crisp on the outside with a more solid, compact filling.',
      },
      {
        title: 'Use every bit of filling',
        text: 'Cook any leftover filling in a frying pan until crisped, then spoon it over rice for lunch or another easy meal. Serve the dumplings with a little hoisin sauce.',
      },
    ],
    houseNote: {
      title: 'Thin wrappers need a gentle hand',
      text: 'These wrappers were delicate, so flip potstickers only when they are sturdy enough to cooperate. The steamer and air fryer are forgiving backup plans.',
    },
    familyNote: {
      title: 'Orinda’s dumpling field notes',
      text: 'The potstickers are gooey in the middle and crispy outside. The steamed dumplings are mostly tender and warm all the way through, while the air-fried version is crispy, compact, and perfect for a quick bite.',
    },
  },
  {
    slug: 'moms-breakfast-burrito',
    title: 'Mom’s Breakfast Burrito',
    description:
      'Soft scrambled eggs, tiny pieces of sausage, and shredded cheese rolled into a warm tortilla make a quick, satisfying breakfast.',
    author: 'Mom',
    yield: '1 burrito',
    yieldRange: [1, 1],
    yieldUnit: 'burrito',
    yieldPluralUnit: 'burritos',
    added: 'September 24, 2026',
    updated: 'September 24, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: ['Eggs', 'Breakfast sausage', 'Tortilla', 'Cheese'],
    badges: ['Weekday quick', 'Microwave assist', 'Mom’s recipe'],
    heroImage: '/photos/moms-breakfast-burrito-finished.webp',
    heroAlt: 'A finished breakfast burrito on a plate',
    catImage: '/cats/moms-breakfast-burrito-crayon-cat.webp',
    catAlt:
      'A colored-pencil cat watching a breakfast burrito with scrambled eggs and sausage',
    ingredients: [
      { amount: 2, item: 'eggs' },
      { item: 'Salt and pepper' },
      { amount: 2, item: 'frozen breakfast sausages' },
      { item: 'One dry paper towel and one damp paper towel' },
      { amount: 1, item: 'large burrito-size tortilla' },
      { item: 'Shredded cheese' },
    ],
    steps: [
      {
        title: 'Scramble the eggs',
        text: 'Heat a nonstick pan, then crack in the eggs. Season with salt and pepper and scramble until cooked to your liking.',
      },
      {
        title: 'Warm the sausages',
        text: 'Set the frozen sausages on a dry paper towel and cover with a damp paper towel. Microwave according to the package instructions, about 60 seconds, until hot throughout.',
      },
      {
        title: 'Make tiny sausage pieces',
        text: 'Slice each sausage lengthwise and then crosswise into lots of little bite-size bits. Stir them into the scrambled eggs if you have time, so everything becomes one happy mash.',
      },
      {
        title: 'Fill the tortilla',
        text: 'Lay the tortilla on a plate. Add the egg-and-sausage mixture down the center and scatter shredded cheese over the top.',
      },
      {
        title: 'Fold and roll',
        text: 'Starting at the bottom third, fold up the tortilla, fold the two ends inward, then roll it up into a burrito. Bon appétit.',
      },
    ],
    houseNote: {
      title: 'A dry towel and a damp towel',
      text: 'The dry towel catches microwave sausage grease, while the damp towel helps keep the sausages from drying out.',
    },
    familyNote: {
      title: 'Tiny pieces, maximum burrito coverage',
      text: 'Slicing the sausages lengthwise and then crosswise makes sure every bite gets a little sausage, egg, and cheese.',
    },
  },
  {
    slug: 'simply-amazing-shrimp-scampi',
    title: 'Simply Amazing Shrimp Scampi',
    description:
      'Buttery shrimp, a favorite pasta shape, and plenty of finely grated Parmesan make a fast, thoroughly kid-approved dinner.',
    author: 'Brentwood Bunch',
    yield: '4 servings',
    yieldRange: [4, 4],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'September 25, 2026',
    updated: 'September 25, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Shrimp', 'Unsalted butter', 'Pasta', 'Parmesan'],
    badges: ['Fast dinner', 'Kid-approved', 'Weeknight favorite'],
    heroImage: '/photos/simply-amazing-shrimp-scampi-finished.webp',
    heroAlt:
      'Shrimp and pasta tossed with finely grated Parmesan in a serving bowl',
    catImage: '/cats/simply-amazing-shrimp-scampi-gouache-cat.webp',
    catAlt: 'An ink-and-gouache cat peeking at a bowl of shrimp pasta',
    ingredients: [
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'shrimp, nearly defrosted',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'unsalted butter',
        approximate: true,
      },
      { item: 'Salt and pepper, to taste' },
      { item: 'A pasta shape of your preference' },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'freshly grated Parmesan cheese, divided',
      },
    ],
    steps: [
      {
        title: 'Start the pasta',
        text: 'Bring a pot of water to a boil and cook your chosen pasta according to the package directions. Aim for the shrimp and pasta to finish at about the same time.',
      },
      {
        title: 'Sauté the shrimp',
        text: 'Melt the unsalted butter in a skillet over medium heat. Add the nearly defrosted shrimp, season with salt and pepper, and sauté until opaque and cooked through. The shrimp may release plenty of water—that is okay.',
      },
      {
        title: 'Taste and drain',
        text: 'Taste the pasta before draining; use a spoon, blow carefully, and do not burn yourself. When the shrimp is essentially done, drain away the excess liquid, then heat it briefly and carefully to dry the shrimp a little.',
      },
      {
        title: 'Toss, layer, and serve',
        text: 'Put the drained pasta in a serving bowl and toss with half the Parmesan. Layer the shrimp on top, then sprinkle over the remaining Parmesan. Serve immediately and watch it disappear.',
      },
    ],
    houseNote: {
      title: 'Nearly defrosted is part of the plan',
      text: 'Do not worry when the shrimp releases water. Just drain it once the shrimp is cooked, then give the pan a short final heat to dry things out.',
    },
    familyNote: {
      title: 'Dinner with a vanishing act',
      text: 'A big serving bowl, lots of grated Parmesan, and somehow the kids have already eaten all of it.',
    },
  },
  {
    slug: 'teriyaki-mushroom-pork-dumplings',
    title: 'Teriyaki Mushroom Pork Dumplings',
    description:
      'Pork, two kinds of mushrooms, and scallions are folded into wonton wrappers with a glossy sesame-honey teriyaki sauce, then steamed until tender.',
    author: 'Brentwood Bunch',
    yield: 'One package of dumplings',
    yieldRange: [1, 1],
    yieldUnit: 'package',
    yieldPluralUnit: 'packages',
    added: 'September 25, 2026',
    updated: 'September 25, 2026',
    section: 'Appetizers',
    meals: ['Appetizers', 'Lunch'],
    commonIngredients: [
      'Ground pork',
      'Shiitake mushrooms',
      'Wonton wrappers',
      'Soy sauce',
    ],
    badges: ['Steamed', 'Sesame-honey teriyaki', 'Mushroom-packed'],
    heroImage: '/photos/teriyaki-mushroom-pork-dumplings-steamed.webp',
    heroAlt: 'Teriyaki mushroom pork dumplings steaming in a bamboo basket',
    catImage: '/cats/teriyaki-mushroom-pork-dumplings-woodblock-cat.webp',
    catAlt: 'A woodblock-style cat looking at a bamboo steamer of dumplings',
    ingredients: [
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'sesame oil',
      },
      {
        amount: 0.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'honey',
      },
      {
        amount: 0.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'soy sauce',
      },
      {
        range: [2, 3],
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'sesame seeds',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'ground ginger, or more to taste',
      },
      {
        range: [1, 2],
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'rice wine vinegar or light white vinegar',
      },
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'ground pork',
      },
      {
        amount: 8,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'shiitake mushroom caps, thinly diced (no stems)',
      },
      {
        amount: 8,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'cremini mushrooms, thinly diced, with dry stem portions discarded',
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'green onions, minced',
      },
      { item: 'One package wonton wrappers' },
      { item: 'Water, for sealing the wrappers' },
    ],
    steps: [
      {
        title: 'Make the teriyaki sauce',
        text: 'Combine the sesame oil, honey, soy sauce, sesame seeds, ground ginger, and vinegar in a small pan. Heat over low to medium-low heat, whisking gently with a heat-proof whisk, just until the mixture begins to boil and the flavors fuse. Let cool.',
      },
      {
        title: 'Mix the filling',
        text: 'In a bowl, combine the ground pork, diced shiitake caps, diced creminis, and minced green onions. Pour in the cooled teriyaki sauce and mix carefully until fully blended.',
      },
      {
        title: 'Fill and fold',
        text: 'Open the wonton wrappers. Moisten the edges of one wrapper with a thin line of water, then add about a teaspoon or a little more of filling. Fold it into a triangle, then bring the two long corners along the hypotenuse together to make a little basket shape. Repeat.',
      },
      {
        title: 'Steam until done',
        text: 'Steam the dumplings for 8–10 minutes, until the wrappers are tender and the pork filling is fully cooked. Enjoy.',
      },
    ],
    houseNote: {
      title: 'Cremini is a small portobello',
      text: 'Use the caps and tender parts of the cremini stems; discard any dry, woody stem portions before mincing.',
    },
    familyNote: {
      title: 'The little basket fold',
      text: 'The triangle starts simply. Bringing those two long corners together turns it into a cheerful little dumpling basket.',
    },
  },
  {
    slug: 'sweet-shrimp-and-pork-dumplings',
    title: 'Sweet Shrimp and Pork Dumplings',
    description:
      'Ground pork, shrimp, Napa cabbage, and fresh ginger are folded into wonton wrappers and steamed, then served with hoisin for a sweet finish.',
    author: 'Brentwood Bunch',
    yield: 'One package of dumplings',
    yieldRange: [1, 1],
    yieldUnit: 'package',
    yieldPluralUnit: 'packages',
    added: 'September 25, 2026',
    updated: 'September 25, 2026',
    section: 'Appetizers',
    meals: ['Appetizers', 'Lunch'],
    commonIngredients: [
      'Ground pork',
      'Shrimp',
      'Napa cabbage',
      'Hoisin sauce',
    ],
    badges: ['Steamed', 'Sweet hoisin finish', 'Shrimp and pork'],
    heroImage: '/photos/sweet-shrimp-pork-dumplings-finished.webp',
    heroAlt: 'A plate of steamed shrimp and pork dumplings',
    catImage: '/cats/sweet-shrimp-pork-dumplings-paper-collage-cat.webp',
    catAlt:
      'A paper-collage cat sitting beside shrimp and pork dumplings with hoisin sauce',
    ingredients: [
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'ground pork',
      },
      {
        amount: 1.5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'shrimp, minced or coarsely diced',
        approximate: true,
      },
      {
        range: [1, 2],
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'Napa cabbage, thinly chopped',
        approximate: true,
      },
      {
        amount: 0.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'low-sodium soy sauce',
        approximate: true,
      },
      { item: 'Two thumbs of fresh ginger, finely minced or finely grated' },
      { item: 'One package wonton wrappers' },
      { item: 'Water, for moistening wrapper edges' },
      { item: 'Hoisin sauce, for serving' },
    ],
    steps: [
      {
        title: 'Make the filling',
        text: 'Combine the ground pork, minced or coarsely diced shrimp, thinly chopped Napa cabbage, low-sodium soy sauce, and finely minced ginger. A ceramic rubbing grater makes an extra-fine ginger grate. Mix until fully homogeneous.',
      },
      {
        title: 'Fill and fold',
        text: 'Place about 1 teaspoon of filling in each wonton wrapper. Moisten the edges with water, fold the wrapper into a triangle, then bring the two corners adjacent to the hypotenuse together to make a little basket shape. Repeat.',
      },
      {
        title: 'Steam',
        text: 'Steam the dumplings for 8–10 minutes, until the wrappers are tender and the pork-and-shrimp filling is fully cooked.',
      },
      {
        title: 'Serve sweet',
        text: 'Serve with hoisin sauce for an extra-sweet complement to the other dumplings. Enjoy.',
      },
    ],
    houseNote: {
      title: 'The ceramic grater earns its place',
      text: 'A rubbing grater turns fresh ginger into a fine paste that disappears evenly through the shrimp-and-pork filling.',
    },
    familyNote: {
      title: 'The sweeter dumpling plate',
      text: 'Hoisin sauce makes this the sweet counterpoint when several kinds of dumplings share the table.',
    },
  },
  {
    slug: 'dads-famous-pizza-dogs',
    title: 'Dad’s Famous Pizza Dogs',
    description:
      'Fully cooked dogs wrapped in a soft homemade pizza-style dough and baked until lightly golden.',
    author: 'Dad',
    yield: 'One package of pizza dogs (about 6–8)',
    yieldRange: [6, 8],
    yieldUnit: 'pizza dog',
    yieldPluralUnit: 'pizza dogs',
    added: 'October 3, 2026',
    updated: 'October 3, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Hot dogs', 'Yeast', 'Flour', 'Honey'],
    badges: ['Dad’s recipe', 'Homemade dough', 'Kid-approved'],
    heroImage: '/photos/dads-famous-pizza-dogs-finished.webp',
    heroAlt: 'Golden baked pizza dogs on a parchment-lined baking sheet',
    catImage: '/cats/dads-famous-pizza-dogs-gouache-cat.webp',
    catAlt:
      'An orange-and-white cat beside a homemade pizza dog on a wooden board',
    ingredients: [
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'active dry yeast',
      },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'warm water, about 100–110°F',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'honey, or white or brown sugar',
      },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'salt',
      },
      {
        amount: 2.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'all-purpose flour (bread flour works even better)',
      },
      {
        range: [6, 8],
        unit: 'fully cooked hot dog',
        pluralUnit: 'fully cooked hot dogs',
        item: 'or other ready-to-eat sausage',
      },
      { item: 'Parchment paper, for the baking sheet' },
    ],
    steps: [
      {
        title: 'Wake up the yeast',
        text: 'Stir the yeast into warm-to-the-touch water, about 100–110°F, with the honey or sugar. Let it sit for 10–15 minutes, depending on the room temperature, until the mixture looks frothy. The water should be pleasantly warm, never scalding.',
      },
      {
        title: 'Mix and knead the dough',
        text: 'Add the salt and flour. With a dough hook, mix until the dough forms a ball, then continue on medium speed for about 5 minutes. Keep an eye on the mixer: an unbalanced mixer can walk right off the counter.',
      },
      {
        title: 'Let it rise',
        text: 'Cover the dough and let it rest for about 30 minutes. Use a damp cloth on a very dry, hot day; a dry cloth is fine when the kitchen is humid.',
      },
      {
        title: 'Dry the dogs completely',
        text: 'Meanwhile, pat the fully cooked hot dogs or sausages absolutely dry with paper towels. This works with ready-to-eat chicken dogs or sausages, too. If using something that needs cooking, cook it first, cool it completely, and dry it thoroughly. Sticky or humid dogs will not wrap well.',
      },
      {
        title: 'Wrap and proof again',
        text: 'Take small pieces of dough and stretch each one a little longer and wider than its hot dog. Wrap the dough around the dog and set it seam-side down on a parchment-lined baking sheet. Dad prefers a thicker blanket of dough, while the kids like theirs thin. Let the wrapped dogs rise for another 10–15 minutes.',
      },
      {
        title: 'Bake until lightly golden',
        text: 'Bake at 350°F for 10–15 minutes, until lightly golden brown. In a hotter oven, rotate the pan about halfway through; you can also bake at a slightly lower temperature for a little longer.',
      },
    ],
    houseNote: {
      title: 'One dough, two thicknesses',
      text: 'This dough can make two packages of thin pizza dogs or one package of thicker ones. Stretch accordingly.',
    },
    familyNote: {
      title: 'The drying rule',
      text: 'The most important non-dough step is drying the dogs. A completely dry surface gives the dough something to hold on to.',
    },
  },
  {
    slug: 'impossibly-good-cheeseburger-buns',
    title: 'Impossibly Good Cheeseburger Buns',
    description:
      'Mushroom-loaded plant-based cheeseburger filling tucked into soft homemade dough and baked until lightly golden.',
    author: 'Bennett',
    yield: '5 cheeseburger buns',
    yieldRange: [5, 5],
    yieldUnit: 'cheeseburger bun',
    yieldPluralUnit: 'cheeseburger buns',
    added: 'October 3, 2026',
    updated: 'October 3, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: [
      'Plant-based ground beef',
      'Mushrooms',
      'Cheese',
      'Flour',
    ],
    badges: ['Bennett’s recipe', 'Mushroom-loaded', 'Plant-based'],
    heroImage: '/photos/impossibly-good-cheeseburger-buns-finished.webp',
    heroAlt:
      'Five lightly golden cheeseburger buns on a parchment-lined baking sheet',
    catImage: '/cats/impossibly-good-cheeseburger-buns-linocut-cat.webp',
    catAlt:
      'A tuxedo cat near a mushroom-and-cheese cheeseburger bun in a linocut-style kitchen scene',
    ingredients: [
      {
        amount: 8,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'mushrooms, roughly chopped',
      },
      { item: 'Salt, for the mushrooms' },
      { item: 'Soy sauce, for the mushrooms' },
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'Impossible beef or other plant-based ground beef',
      },
      {
        amount: 0.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'dried chopped onions',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'Turkish oregano',
      },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'smoked paprika',
      },
      {
        amount: 0.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'white pepper',
      },
      { item: 'A couple dashes California seasoned pepper' },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'shredded cheese',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'active dry yeast',
      },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'warm water',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'honey, or another sugar',
      },
      {
        amount: 2.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'all-purpose flour (bread flour works even better)',
      },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'salt',
      },
      { item: 'Parchment paper, for the baking sheet' },
    ],
    steps: [
      {
        title: 'Cook the mushrooms dry',
        text: 'Sauté the roughly chopped mushrooms with a little salt and soy sauce until they are basically dry. The goal is to cook away as much water as possible. Set them aside.',
      },
      {
        title: 'Build the cheeseburger filling',
        text: 'Add the plant-based beef to the pan with the dried onions, Turkish oregano, smoked paprika, white pepper, and California seasoned pepper. Brown until nearly cooked, return the mushrooms, and stir until evenly combined. Cook through, scatter the cheese over the top, and let the filling cool.',
      },
      {
        title: 'Wake up the yeast',
        text: 'Stir the yeast into the warm water with the honey or other sugar. Let it stand for about 10 minutes, until frothy.',
      },
      {
        title: 'Mix and knead the dough',
        text: 'Add the flour and salt. With a dough hook, mix until a ball forms, then knead for about 5 more minutes to develop the right texture.',
      },
      {
        title: 'Let it rise',
        text: 'Cover the dough with a cloth and let it rise for about 30 minutes, until roughly doubled in volume.',
      },
      {
        title: 'Fill the buns',
        text: 'Press pieces of dough into palm-size circles, or a little larger. Place a generous mound of cooled cheeseburger filling in the middle, pull the dough up around it, and pinch it sealed. Set seam-side down on a parchment-lined baking sheet.',
      },
      {
        title: 'Rise once more and bake',
        text: 'Let the filled buns rise for 10 minutes. Bake at 350°F for about 15 minutes, until lightly golden brown. This batch makes 5 thinner, filling-forward buns with about half the dough; use thicker dough for a more bread-forward bun.',
      },
    ],
    houseNote: {
      title: 'The dry-mushroom rule',
      text: 'Cooking the mushrooms until nearly dry keeps the filling rich and savory instead of wet inside the dough.',
    },
    familyNote: {
      title: 'Thin bun, big filling',
      text: 'The kids prefer a lighter blanket of dough. If you want a thicker bun, simply give each pocket more dough before sealing.',
    },
  },
  {
    slug: 'end-of-season-beef-and-okra-stew',
    title: 'End-of-Season Beef and Okra Stew',
    description:
      'A deeply savory, thick beef-and-okra dinner that gives oversized late-season pods a very good second act.',
    author: 'Bennett',
    yield: 'One large pot of stew',
    yieldRange: [1, 1],
    yieldUnit: 'pot',
    yieldPluralUnit: 'pots',
    added: 'October 3, 2026',
    updated: 'October 3, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Ground beef', 'Okra', 'Mushrooms', 'Chicken stock'],
    badges: ['Bennett’s recipe', 'Late-season harvest', 'Definitely not soup'],
    heroImage: '/photos/end-season-beef-and-okra-stew-finished.webp',
    heroAlt:
      'A thick beef, okra, mushroom, and celery stew in a pan on the stove',
    catImage: '/cats/end-season-beef-and-okra-stew-field-journal-cat.webp',
    catAlt:
      'A striped tabby cat watching a pot of beef and okra stew in a field-journal-style kitchen illustration',
    ingredients: [
      {
        amount: 2,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'ground beef',
      },
      {
        amount: 3,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'large, late-season okra pods',
      },
      {
        amount: 0.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'dried minced onion',
      },
      {
        amount: 1,
        unit: 'medium',
        pluralUnit: 'medium',
        item: 'leek, chopped',
      },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'celery, diced',
      },
      {
        amount: 12,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'baby mushrooms, stems removed and broken into bite-size pieces',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'butter',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'smoked paprika',
      },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground white pepper',
      },
      { amount: 1, unit: 'whole', pluralUnit: 'whole', item: 'bay leaf' },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'salt, plus more to taste',
      },
      {
        amount: 5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'rich homemade chicken stock, plus a splash for deglazing as needed',
      },
      { item: 'Black pepper, to taste' },
    ],
    steps: [
      {
        title: 'Roast and salvage the okra',
        text: 'Roast the large okra pods at 400°F for about 30 minutes, then let them cool until you can handle them. Chop the tender, edible pods into a bowl. For the woody ones, save the seeds and any soft interior, discarding the tough outer portions. You should have about 3 cups of usable roasted okra.',
      },
      {
        title: 'Brown and drain the beef',
        text: 'Brown the ground beef, breaking it up well, then drain the fat into a grease jar. If starting with mostly frozen beef, add a little chicken stock to help it thaw and break apart in the pan.',
      },
      {
        title: 'Brown the vegetables',
        text: 'In a separate pan, brown the mushrooms in the butter. Brown the chopped leek with the celery. Add a splash of chicken stock while the mushrooms and leeks cook to deglaze the pans, loosen the fond, and soften the vegetables a little.',
      },
      {
        title: 'Build the stew',
        text: 'Combine the drained beef, mushrooms, leek, celery, dried onion, smoked paprika, white pepper, bay leaf, salt, roasted okra, and 5 cups of chicken stock. Stir well and season with more salt and pepper to taste.',
      },
      {
        title: 'Simmer until dinner',
        text: 'Simmer for about 1 hour, until the flavors are fully blended and the stew is thick and hearty. Remove the bay leaf before serving. This is most definitely not a soup.',
      },
    ],
    houseNote: {
      title: 'The oversized-okra plan',
      text: 'When an end-of-season pod is too woody to chop, the soft interior and seeds still belong in the stew.',
    },
    familyNote: {
      title: 'Kid report: approved',
      text: 'The kids liked it, and the thick, substantial texture earned its official classification: stew.',
    },
  },
  {
    slug: 'egg-white-crepe',
    title: 'Egg White Crepe',
    description:
      'A thin, gently seasoned egg-white crepe for a light breakfast with vegetables, toast, or both.',
    author: 'Bennett',
    yield: '1 egg white crepe',
    yieldRange: [1, 1],
    yieldUnit: 'crepe',
    yieldPluralUnit: 'crepes',
    added: 'October 4, 2026',
    updated: 'October 4, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: ['Egg whites', 'Butter', 'Salt', 'Black pepper'],
    badges: ['Bennett’s recipe', 'Quick breakfast', 'Vegetable-friendly'],
    heroImage: '/photos/egg-white-crepe-finished.webp',
    heroAlt:
      'A folded egg white crepe served with cherry tomatoes and mixed greens',
    catImage: '/cats/egg-white-crepe-pastel-cat.webp',
    catAlt:
      'A small gray cat watching an egg white crepe, toast, tomatoes, and greens in a pastel chalk illustration',
    ingredients: [
      { item: 'Egg whites, gently shaken' },
      { item: 'A tiny bit of butter' },
      { item: 'Pink salt, to taste' },
      { item: 'Freshly cracked black pepper, to taste (optional)' },
      { item: 'Vegetables, toast, or both, for serving' },
    ],
    steps: [
      {
        title: 'Warm the pan',
        text: 'Heat a pan over medium heat. Add just enough butter to melt gently and lightly coat the surface.',
      },
      {
        title: 'Make a thin round',
        text: 'Gently shake the egg whites, then pour them into the pan in a circle. Season with a touch of pink salt. Add cracked pepper if you like it; use less, or none, for a milder crepe.',
      },
      {
        title: 'Set, flip, and fold',
        text: 'Cook until the top is solid. Flip the egg white round gently, then fold it into a crepe.',
      },
      {
        title: 'Serve simply',
        text: 'Serve gently with vegetables, toast, or both.',
      },
    ],
    houseNote: {
      title: 'The pepper dial',
      text: 'Bennett likes plenty of freshly cracked pepper, but the crepe is just as happy with a lighter hand.',
    },
    familyNote: {
      title: 'A light breakfast plate',
      text: 'A few vegetables and a piece of toast turn one delicate crepe into an easy breakfast.',
    },
  },
  {
    slug: 'quick-smoked-sausage',
    title: 'Quick Smoked Sausage',
    description:
      'Golden pan-fried smoked sausage coins: an easy, more flavorful alternative to hot dogs for pasta, mac and cheese, or broccoli.',
    author: 'Brentwood Bunch',
    yield: '1 package of smoked sausage',
    yieldRange: [1, 1],
    yieldUnit: 'package',
    yieldPluralUnit: 'packages',
    added: 'October 5, 2026',
    updated: 'October 5, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Smoked sausage'],
    badges: ['Quick meal', 'Weeknight staple', 'Golden-brown edges'],
    heroImage: '/photos/quick-smoked-sausage-finished.webp',
    heroAlt: 'Sliced smoked sausage browning in a skillet',
    catImage: '/cats/quick-smoked-sausage-screenprint-cat.webp',
    catAlt:
      'An orange tabby cat beside a skillet of golden smoked sausage coins in a mid-century screenprint illustration',
    ingredients: [{ item: '1 prepackaged smoked sausage or kielbasa' }],
    steps: [
      {
        title: 'Slice the sausage',
        text: 'Slice the prepackaged smoked sausage or kielbasa into coins.',
      },
      {
        title: 'Pan-fry until golden',
        text: 'Cook the sausage coins in a skillet, turning them as needed, until golden brown on both sides.',
      },
      {
        title: 'Add it to dinner',
        text: 'Serve the sausage with broccoli, or stir it into cooked pasta or mac and cheese. It is an easy way to make a quick meal feel more substantial—and tastier than hot dogs.',
      },
    ],
    houseNote: {
      title: 'Wait for the golden edges',
      text: 'The sausage is already simple; browning both cut sides is the move that gives it extra flavor.',
    },
    familyNote: {
      title: 'A flexible little dinner helper',
      text: 'Keep this one in the back pocket for pasta night, mac and cheese, or a simple plate of broccoli.',
    },
  },
  {
    slug: 'steamed-asparagus',
    title: 'Steamed Asparagus',
    description:
      'A quick steel-pan steam that uses asparagus’s natural snap point to leave the woody ends behind.',
    author: 'Brentwood Bunch',
    yield: '1 pan of asparagus',
    yieldRange: [1, 1],
    yieldUnit: 'pan',
    yieldPluralUnit: 'pans',
    added: 'October 5, 2026',
    updated: 'October 5, 2026',
    section: 'Side dishes',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Asparagus', 'Salt', 'Black pepper'],
    badges: ['Quick side', 'Steel-pan steam', 'Natural snap trim'],
    heroImage: '/photos/steamed-asparagus-finished.webp',
    heroAlt: 'Steamed asparagus in a shallow steel pan',
    catImage: '/cats/steamed-asparagus-botanical-woodblock-cat.webp',
    catAlt:
      'A black-and-white cat beside a pan of steamed asparagus in a botanical woodblock illustration',
    ingredients: [
      { item: 'Asparagus' },
      { item: 'Salt, to taste' },
      { item: 'Black pepper, used lightly, to taste' },
      { item: 'Hot water, for steaming' },
    ],
    steps: [
      {
        title: 'Snap off the woody ends',
        text: 'Hold each asparagus spear near its end and gently bend it away from the tip. It should make a quick, natural break at the place where the woodiness ends. Discard the tough ends.',
      },
      {
        title: 'Season in a steel pan',
        text: 'Place the trimmed asparagus in a steel pan—do not use nonstick. Season lightly with salt and pepper; a little pepper goes a long way.',
      },
      {
        title: 'Steam quickly',
        text: 'Add hot water, cover the pan, and steam over medium-high heat. Keep an eye on the pan so it does not burn.',
      },
      {
        title: 'Watch the tips',
        text: 'The asparagus is ready quickly, when tiny bubbles begin to emerge from the cut ends. Serve right away.',
      },
    ],
    houseNote: {
      title: 'The snap knows',
      text: 'Snapping rather than cutting lets each spear show you exactly where its tender portion begins.',
    },
    familyNote: {
      title: 'Less pepper than the photo',
      text: 'The asparagus in the process photo is generously peppered. This recipe is better with a lighter hand.',
    },
  },
  {
    slug: 'moms-mashed-potatoes',
    title: "Mom's Mashed Potatoes",
    description:
      'Creamy or sturdy, these mashed potatoes are made to stand on their own or crown a shepherd’s pie.',
    author: 'Mom',
    yield: '1 large bowl',
    yieldRange: [1, 1],
    yieldUnit: 'bowl',
    yieldPluralUnit: 'bowls',
    added: 'October 5, 2026',
    updated: 'October 5, 2026',
    section: 'Side dishes',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: [
      'Potatoes',
      'Butter',
      'Cheese',
      'Milk',
      'Sour cream',
      'Yogurt',
    ],
    badges: ['Mom’s recipe', 'Shepherd’s-pie ready', 'Flexible texture'],
    heroImage: '/photos/moms-mashed-potatoes-cheese.webp',
    heroAlt: 'Shredded cheese being added to mashed potatoes in a mixing bowl',
    catImage: '/cats/moms-mashed-potatoes-paper-collage-cat.webp',
    catAlt:
      'A calico cat beside a bowl of buttery mashed potatoes in a hand-cut paper-collage illustration',
    ingredients: [
      {
        item: 'Potatoes (peel Idaho potatoes; leave thin-skinned potatoes unpeeled)',
      },
      { item: 'Salt, for the cooking water and to taste' },
      {
        amount: 1,
        range: [1, 2],
        unit: 'stick',
        pluralUnit: 'sticks',
        item: 'butter, depending on the quantity of potatoes',
      },
      { item: 'Black pepper, to taste' },
      { item: 'Shredded cheese, to taste' },
      { item: 'Milk, as needed to soften the potatoes (optional)' },
      { item: 'Sour cream or yogurt, for extra creaminess (optional)' },
    ],
    steps: [
      {
        title: 'Prepare the potatoes',
        text: 'Peel Idaho potatoes; thin-skinned potatoes can stay unpeeled. Wash them and cut them into roughly 1-inch cubes, keeping the pieces close to the same size.',
      },
      {
        title: 'Boil until fork tender',
        text: 'Bring a large pot of salted water to a full, rolling boil. Add the potatoes and cook until fork tender: a fork should slide in easily and let a cube break into two. Do not overcook them.',
      },
      {
        title: 'Set up the butter',
        text: 'While the potatoes boil, place 1 or 2 sticks of butter in the bottom of a mixing bowl, according to how many potatoes you prepared. Drain the fork-tender potatoes in a colander, then add them to the bowl so their heat begins to melt the butter.',
      },
      {
        title: 'Mix and season gently',
        text: 'Start mixing gently, keeping the potatoes in the bowl. Add salt and pepper a little at a time, tasting as you go.',
      },
      {
        title: 'Add cheese before cool ingredients',
        text: 'Add cheese while the potatoes are still hot so it can melt. Remember that cheese adds salt, so avoid over-salting the potatoes.',
      },
      {
        title: 'Choose the texture',
        text: 'For softer, more malleable potatoes, add a little milk as needed. Add sour cream or yogurt for extra creaminess. Because milk, sour cream, and yogurt cool the potatoes, add the butter and cheese first.',
      },
    ],
    houseNote: {
      title: 'Fork tender, not waterlogged',
      text: 'The moment a fork easily splits a cube, drain the potatoes. That keeps their flavor and texture where they belong.',
    },
    familyNote: {
      title: 'A side dish or a topping',
      text: 'Make them as a cozy bowl on their own, or use the same potatoes as the soft, golden top of a shepherd’s pie.',
    },
  },
  {
    slug: 'short-grain-stir-fry-rice',
    title: 'Short-Grain Stir-Fry Rice',
    description:
      'Chilled short-grain rice, leeks, and shiitakes cooked until the bottom crisps and caramelizes in a skillet.',
    author: 'Brentwood Bunch',
    yield: '1 skillet of stir-fry rice',
    yieldRange: [1, 1],
    yieldUnit: 'skillet',
    yieldPluralUnit: 'skillets',
    added: 'October 5, 2026',
    updated: 'October 5, 2026',
    section: 'Side dishes',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: [
      'Short-grain rice',
      'Chicken stock',
      'Leek',
      'Shiitake mushrooms',
      'Sesame oil',
      'Soy sauce',
      'Ginger',
    ],
    badges: ['Leftover rice', 'Crisp-bottomed', 'One skillet'],
    heroImage: '/photos/short-grain-stir-fry-rice-finished.webp',
    heroAlt:
      'Short-grain stir-fry rice with leeks and shiitake mushrooms in a skillet',
    catImage: '/cats/short-grain-stir-fry-rice-sumi-e-cat.webp',
    catAlt:
      'A ginger tabby cat beside a skillet of short-grain stir-fry rice in a sumi-e ink-wash illustration',
    ingredients: [
      {
        amount: 3.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'leftover short-grain rice, cooked with chicken stock and chilled',
      },
      { amount: 1, item: 'large leek, chopped' },
      {
        range: [2, 3],
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'sesame oil',
      },
      {
        amount: 5,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'shiitake mushrooms, chopped',
      },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground ginger',
      },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'soy sauce, plus more as needed',
      },
    ],
    steps: [
      {
        title: 'Warm the leeks',
        text: 'Cook the chopped leek in 2 to 3 tablespoons of sesame oil in a large skillet.',
      },
      {
        title: 'Wilt the mushrooms',
        text: 'Add the shiitakes and ground ginger. Add about 1½ teaspoons of soy sauce to help the vegetables cook, then stir until the leeks and mushrooms are wilted.',
      },
      {
        title: 'Break up the cold rice',
        text: 'Add the chilled rice, breaking it into the finest grains you can as it goes into the skillet. Mix thoroughly with a wooden spoon.',
      },
      {
        title: 'Crisp, mix, and repeat',
        text: 'Let the rice cook undisturbed for 3 to 4 minutes to crisp the bottom, then mix. Add a small splash of soy sauce as needed to steam, caramelize, and season the rice, taking care not to over-salt. Crisp the bottom 2 or 3 times total, mixing between rounds.',
      },
      {
        title: 'Serve warm',
        text: 'Serve warm as soon as the rice is hot, caramelized, and flecked with crisp bits.',
      },
    ],
    houseNote: {
      title: 'Cold rice is the starting point',
      text: 'The chilled, leftover rice breaks apart and crisps better than freshly cooked rice.',
    },
    familyNote: {
      title: 'The crisp-bottom rhythm',
      text: 'Let the skillet do its work, then mix with a wooden spoon and give it another chance to caramelize.',
    },
  },
  {
    slug: 'pink-fish-and-pineapple',
    title: 'Pink Fish and Pineapple',
    description:
      'Salmon two ways: chili-sugar-salt on one half, pineapple on the other.',
    author: 'Brentwood Bunch',
    yield: '1 salmon fillet',
    yieldRange: [1, 1],
    yieldUnit: 'fillet',
    yieldPluralUnit: 'fillets',
    added: 'October 5, 2026',
    updated: 'October 5, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Salmon',
      'Pineapple',
      'Chili powder',
      'Brown sugar',
      'Kosher salt',
    ],
    badges: ['Salmon two ways', 'Sweet heat'],
    heroImage: '/photos/pink-fish-and-pineapple-salmon.webp',
    heroAlt: 'Salmon fillet split between chili sugar seasoning and pineapple',
    catImage: '/cats/pink-fish-and-pineapple-botanical-cat.webp',
    catAlt:
      'A silver tabby cat beside salmon and pineapple in a botanical illustration',
    ingredients: [
      { item: 'Salmon fillet' },
      { item: 'Chili powder' },
      { item: 'Brown sugar' },
      { item: 'Kosher salt' },
      { item: 'Pineapple, thinly sliced' },
      { item: 'Black pepper, to taste' },
    ],
    steps: [
      {
        title: 'Heat the oven',
        text: 'Preheat the oven to 375°F. Set the salmon fillet on a parchment-lined baking sheet.',
      },
      {
        title: 'Make the chili sugar salt',
        text: 'Mix roughly equal volumes chili powder, brown sugar, and kosher salt.',
      },
      {
        title: 'Season both halves',
        text: 'Dust one half of the salmon with the chili-sugar-salt mixture. Lightly dust the other half with salt, then arrange thin pineapple slices on it and add a slight amount of pepper and salt.',
      },
      {
        title: 'Bake until flaky',
        text: 'Bake at 375°F until the fish is fully cooked and flakes easily, and the sugar mixture has lightly caramelized.',
      },
    ],
    houseNote: {
      title: 'Kosher salt is the move',
      text: 'Kosher salt gives the seasoning mix a less-salty feel while keeping the three parts balanced.',
    },
    familyNote: {
      title: 'Two sides, one pan',
      text: 'Pink fish, pineapple, and a sweet-hot crust make one salmon fillet feel like two dinners.',
    },
  },
  {
    slug: 'blistered-cherry-tomatoes',
    title: 'Blistered Cherry Tomatoes',
    description:
      'Quick, caramelized cherry tomatoes with balsamic vinegar and purple basil.',
    author: 'Brentwood Bunch',
    yield: '1 skillet',
    yieldRange: [1, 1],
    yieldUnit: 'skillet',
    yieldPluralUnit: 'skillets',
    added: 'October 7, 2026',
    updated: 'October 7, 2026',
    section: 'Side dishes',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: [
      'Cherry tomatoes',
      'Olive oil',
      'Balsamic vinegar',
      'Purple basil',
    ],
    badges: ['Quick side', 'Seven-minute skillet'],
    heroImage: '/photos/blistered-cherry-tomatoes-finished.webp',
    heroAlt: 'Blistered yellow and red cherry tomatoes with purple basil',
    catImage: '/cats/blistered-cherry-tomatoes-charcoal-cat.webp',
    catAlt:
      'A black cat beside blistered tomatoes and purple basil in a charcoal-and-pastel sketch',
    ingredients: [
      {
        range: [2, 3],
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'fresh cherry tomatoes, washed',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'olive oil',
      },
      { item: 'Salt, to taste' },
      { item: 'Extra-thick balsamic vinegar, for drizzling' },
      {
        amount: 0.75,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'purple basil, chopped',
      },
    ],
    steps: [
      {
        title: 'Start the tomatoes',
        text: 'Heat the olive oil in a skillet over medium-high heat. Add the washed cherry tomatoes and season lightly with salt.',
      },
      {
        title: 'Blister both sides',
        text: 'Leave the tomatoes undisturbed until they begin to caramelize on one side, then stir and let them caramelize on another side. This takes about 7 to 8 minutes.',
      },
      {
        title: 'Finish and serve',
        text: 'Drizzle with extra-thick balsamic vinegar and finish with the chopped purple basil. Serve warm.',
      },
    ],
    houseNote: {
      title: 'Let the pan work',
      text: 'Resist stirring too early so the tomatoes have time to blister and caramelize.',
    },
    familyNote: {
      title: 'A bright little finish',
      text: 'Purple basil makes the sweet tomatoes especially lively.',
    },
  },
  {
    slug: 'tennessee-potatoes-a-gratin',
    title: 'Tennessee Potatoes a Gratin',
    description:
      'A smoked-paprika, three-cheese potato gratin with a microwave shortcut and a deeply browned finish.',
    author: 'Brentwood Bunch',
    yield: '1 large baking dish',
    yieldRange: [1, 1],
    yieldUnit: 'baking dish',
    yieldPluralUnit: 'baking dishes',
    added: 'October 10, 2026',
    updated: 'October 10, 2026',
    section: 'Side dishes',
    meals: ['Dinner'],
    commonIngredients: [
      'Russet potatoes',
      'Butter',
      'Milk',
      'Parmesan',
      'Sharp cheddar',
      'Mexican-style cheese',
      'Smoked paprika',
    ],
    badges: ['Potato gratin', 'Three cheeses', 'Smoky'],
    heroImage: '/photos/tennessee-potatoes-a-gratin-finished.webp',
    heroAlt:
      'Deeply browned Tennessee potatoes a gratin in a glass baking dish',
    catImage: '/cats/tennessee-potatoes-a-gratin-ceramic-mosaic-cat.webp',
    catAlt:
      'A gray-and-white cat beside cheesy potato gratin in a ceramic mosaic illustration',
    ingredients: [
      {
        amount: 5,
        item: 'large russet potatoes, washed, bad spots removed, and sliced 1/8 inch thick',
      },
      {
        amount: 1,
        unit: 'stick',
        pluralUnit: 'sticks',
        item: 'unsalted butter',
      },
      {
        amount: 3,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'all-purpose flour',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'smoked paprika',
      },
      { item: 'Onion powder, to taste' },
      { amount: 3, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'shredded Parmesan cheese',
      },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'sharp cheddar cheese, plus a little more for the top',
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'Mexican-style mixed cheese',
      },
      { item: 'Salt and black pepper, to taste' },
    ],
    steps: [
      {
        title: 'Pre-cook the potatoes',
        text: 'Arrange the sliced potatoes in a microwave-safe Pyrex baking pan. Microwave for 20 minutes total in 5-minute segments, rotating the pan and potatoes between each segment, until mostly cooked through. Take care: both the dish and potatoes are hot.',
      },
      {
        title: 'Make the cheese sauce',
        text: 'While the potatoes cook, melt the butter in a saucepan over medium-low heat. Stir in the flour to make a roux, then add the smoked paprika and onion powder. Whisk in the milk, Parmesan, sharp cheddar, and Mexican-style cheese until melted into a relatively thin sauce that coats a spoon. Season with salt and just a little pepper, keeping in mind that the cheeses bring salt of their own.',
      },
      {
        title: 'Coat the layers',
        text: 'Use a spatula to gently separate the partly cooked potato slices into loose layers in the baking pan. Slowly pour the cheese sauce over the potatoes, working apart any slices that are stuck together so sauce reaches between the layers.',
      },
      {
        title: 'Bake until bubbling',
        text: 'Sprinkle a little sharp cheddar over the top. Bake at 400°F for 30 to 40 minutes, until bubbling and fork-tender all the way through. Let cool slightly, then serve warm.',
      },
    ],
    houseNote: {
      title: 'The microwave shortcut',
      text: 'Pre-cooking in short microwave segments gets the potato slices nearly tender before the oven has its turn to brown the cheese.',
    },
    familyNote: {
      title: 'Tennessee potatoes a gratin',
      text: 'Three cheeses, smoked paprika, and a deeply browned top make this the warmest kind of potato gratin.',
    },
  },
  {
    slug: 'pascals-nearly-homemade-tacos',
    title: "Pascal's Nearly Homemade Tacos",
    description:
      'A Costco taco-kit shortcut: warm the meat gently, fold in lime sauce and salsa, and serve in soft tortillas.',
    author: 'Pascal',
    yield: '1 taco kit',
    yieldRange: [1, 1],
    yieldUnit: 'taco kit',
    yieldPluralUnit: 'taco kits',
    added: 'October 10, 2026',
    updated: 'October 10, 2026',
    section: 'Lunch',
    meals: ['Lunch', 'Dinner'],
    commonIngredients: ['Costco taco kit', 'Tortillas', 'Lime sauce', 'Salsa'],
    badges: ['Quick meal', 'Taco kit', 'Weeknight easy'],
    heroImage: '/photos/pascals-nearly-homemade-tacos-finished.webp',
    heroAlt: 'Two warm tacos with shredded cabbage, cheese, and browned meat',
    catImage: '/cats/pascals-nearly-homemade-tacos-embroidery-cat.webp',
    catAlt:
      'A calico cat beside two tacos in an embroidered textile illustration',
    ingredients: [
      {
        amount: 1,
        item: 'Costco taco kit, with meat, tortillas, lime sauce, salsa, and toppings',
      },
      { item: 'Paper towel, dampened' },
    ],
    steps: [
      {
        title: 'Warm the meat',
        text: 'Remove the meat from the taco kit and put it in a skillet over medium to medium-low heat. Warm it through and let it brown just slightly; there is no need to take it too far.',
      },
      {
        title: 'Soften the tortillas',
        text: 'While the meat warms, place the tortillas in a microwave-safe bowl and cover with a damp paper towel. Microwave for about 1 minute, until warm and pliable. The damp towel helps keep the tortillas fresh.',
      },
      {
        title: 'Make it saucy',
        text: 'When the meat is hot and lightly browned, add half of the lime sauce and half of the salsa. Stir until the texture is even, keeping the heat gentle so the sauce does not overheat or scald.',
      },
      {
        title: 'Assemble and enjoy',
        text: 'Fill the warm tortillas with the saucy meat and the taco-kit toppings. Serve as soon as everything is hot.',
      },
    ],
    houseNote: {
      title: 'A damp towel makes the difference',
      text: 'Covering the tortillas while they microwave keeps them flexible instead of dry.',
    },
    familyNote: {
      title: 'Nearly homemade, very fast',
      text: 'A little skillet browning and a gentle sauce finish turn a prepared taco kit into dinner.',
    },
  },
  {
    slug: 'bacon-exactly-how-you-want-it',
    title: 'Bacon Exactly How You Want It',
    description:
      'A dependable, low-mess oven method for bacon, with crispness entirely in your hands.',
    author: 'Brentwood Bunch',
    yield: 'Bacon for the table',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'October 11, 2026',
    updated: 'October 11, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: ['Bacon'],
    badges: ['Oven method', 'Low mess', 'Cook to preference'],
    heroImage: '/photos/bacon-exactly-how-you-want-it-finished.webp',
    heroAlt: 'Oven-baked bacon collected in a bowl after cooking',
    catImage: '/cats/bacon-exactly-how-you-want-it-wax-resist-cat.webp',
    catAlt:
      'A ginger-and-white cat watching a tray of baked bacon in a wax-resist illustration',
    ingredients: [{ item: 'Bacon, as much as you would like to cook' }],
    steps: [
      {
        title: 'Heat the oven and arrange the bacon',
        text: 'Preheat the oven to 400°F. Lay the bacon out on easy-to-clean baking trays.',
      },
      {
        title: 'Bake and rotate',
        text: 'Bake the bacon, rotating the trays and moving them between oven racks every 5 minutes so they cook evenly.',
      },
      {
        title: 'Choose your crispness',
        text: 'Continue baking until the bacon reaches your preferred crispness. In this oven, three trays of thick-cut bacon took about 35 minutes.',
      },
      {
        title: 'Drain and save the grease',
        text: 'Remove the cooked bacon from the trays and place it on paper towels or in a bowl, keeping the grease separate. Save the bacon grease to cook with later in the day in place of butter, if you like.',
      },
    ],
    houseNote: {
      title: 'Crispness is the timer',
      text: 'Every oven and every thickness is different, so start checking as the bacon colors and stop at exactly the texture you enjoy.',
    },
    familyNote: {
      title: 'A better way to make a lot',
      text: 'The oven keeps bacon out of the splatter zone and makes room for enough strips to share.',
    },
  },
  {
    slug: 'breakfast-skillet-potatoes',
    title: 'Breakfast Skillet Potatoes',
    description:
      'Skin-on leftover baked potatoes, cubed and crisped in butter until golden.',
    author: 'Brentwood Bunch',
    yield: '1 full skillet',
    yieldRange: [1, 1],
    yieldUnit: 'skillet',
    yieldPluralUnit: 'skillets',
    added: 'October 11, 2026',
    updated: 'October 11, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: ['Baked potatoes', 'Butter', 'Black pepper', 'Salt'],
    badges: ['Leftover magic', 'Skin-on', 'Golden crisp'],
    heroImage: '/photos/breakfast-skillet-potatoes-finished.webp',
    heroAlt: 'Golden, skin-on breakfast potato cubes crisping in a skillet',
    catImage: '/cats/breakfast-skillet-potatoes-marquetry-cat.webp',
    catAlt:
      'A black-and-white cat beside a skillet of browned potato cubes in a wooden marquetry illustration',
    ingredients: [
      { item: 'Baked potatoes from the previous day, chilled' },
      {
        amount: 6,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'unsalted butter, for a full skillet of potatoes',
      },
      { item: 'Coarsely ground black pepper, to taste' },
      { item: 'Salt, to taste' },
    ],
    steps: [
      {
        title: 'Cube the cold potatoes',
        text: 'Cut the chilled baked potatoes into cubes about 1 centimeter across. Leave the skins on if you enjoy them; they add texture and, as Mom says, where the vitamins are.',
      },
      {
        title: 'Coat with butter',
        text: 'Melt the butter in a skillet. Add the potatoes and toss lightly until the pieces are coated. You want enough butter to coat the potatoes and skillet, not so much that it drips around.',
      },
      {
        title: 'Crisp until golden',
        text: 'Pan-fry the potatoes until appropriately golden and crisp. Season with coarse black pepper and salt to taste as they cook; both the butter and the potatoes started unsalted.',
      },
    ],
    houseNote: {
      title: 'Cold, fully cooked potatoes win',
      text: 'Starting with yesterday’s baked potatoes lets you warm the centers and chase the perfect crisp exterior without worrying about undercooked potato.',
    },
    familyNote: {
      title: 'Keep the skins',
      text: 'The skins add character, texture, and a little reminder from Mom about where the vitamins live.',
    },
  },

  {
    slug: 'double-chocolate-crepes',
    title: 'Double Chocolate Crepes',
    description:
      'Tender chocolate crepes made with sugared hot cocoa mix and filled with chocolate chips.',
    author: 'Family',
    yield: 'About 12–16 crepes',
    yieldRange: [12, 16],
    yieldUnit: 'crepe',
    yieldPluralUnit: 'crepes',
    added: 'October 18, 2026',
    updated: 'October 18, 2026',
    section: 'Breakfast',
    meals: ['Breakfast'],
    commonIngredients: [
      'Eggs',
      'Flour',
      'Milk',
      'Hot cocoa',
      'Chocolate chips',
    ],
    badges: ['Chocolate for breakfast'],
    heroImage: '/photos/double-chocolate-crepes-finished.webp',
    heroAlt: 'A plate of folded chocolate crepes with chocolate chips',
    catImage: '/cats/double-chocolate-crepes-cat.svg',
    catAlt: 'A cocoa-colored cat watching over a folded chocolate crepe',
    ingredients: [
      { amount: 3, item: 'eggs' },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'flour' },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      {
        amount: 2,
        unit: 'packet',
        pluralUnit: 'packets',
        item: 'sugared hot cocoa powder',
      },
      { item: 'Chocolate chips, for filling' },
    ],
    steps: [
      {
        title: 'Mix the batter',
        text: 'Whisk together the eggs, flour, milk, and two packets of sugared hot cocoa powder until smooth.',
      },
      {
        title: 'Cook gently',
        text: 'Pour a thin layer of batter into the pan over low to medium-low heat. The cocoa mix makes the crepes a little stickier, so avoid high heat or they can burn.',
      },
      {
        title: 'Flip carefully',
        text: 'When the first side is set, loosen the edges and flip carefully. Cook the second side until done.',
      },
      {
        title: 'Add chocolate chips and enjoy',
        text: 'Add chocolate chips as a filling, then fold or roll the crepes and enjoy.',
      },
    ],
    houseNote: {
      title: 'A gentler pan makes the difference',
      text: 'Sugared cocoa powder makes this batter a little stickier than the classic version. Keep the heat low and take care when flipping.',
    },
  },

  {
    slug: 'airbnb-chocolate-cookie-bars',
    title: 'Airbnb Chocolate Cookie Bars',
    description:
      'Warm, soft chocolate cookie bars made with sugared hot cocoa powder and plenty of chocolate chips.',
    author: 'Family',
    yield: '1 small baking pan',
    yieldRange: [1, 1],
    yieldUnit: 'pan',
    yieldPluralUnit: 'pans',
    added: 'October 18, 2026',
    updated: 'October 18, 2026',
    section: 'Desserts',
    meals: ['Desserts'],
    commonIngredients: [
      'Butter',
      'Hot cocoa',
      'Eggs',
      'Flour',
      'Chocolate chips',
    ],
    badges: ['Small-pan dessert', 'Best warm'],
    heroImage: '/photos/airbnb-chocolate-cookie-bars-finished.webp',
    heroAlt: 'A warm chocolate cookie bar served on a white plate',
    catImage: '/cats/airbnb-chocolate-cookie-bars-cat.png',
    catAlt:
      'An orange tabby cat looking at a pan of chocolate cookie bars on a kitchen counter',
    ingredients: [
      {
        amount: 1,
        unit: 'stick',
        pluralUnit: 'sticks',
        item: 'butter, softened in the microwave',
      },
      {
        amount: 150,
        unit: 'gram',
        pluralUnit: 'grams',
        item: 'sugared hot cocoa powder (about five Ghirardelli packets for this batch)',
      },
      { amount: 1, item: 'egg' },
      {
        amount: 1,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'flour, plus a little more as needed for texture',
        approximate: true,
      },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'chocolate chips' },
    ],
    steps: [
      {
        title: 'Soften the butter',
        text: 'Soften the butter in the microwave.',
      },
      {
        title: 'Mix until smooth',
        text: 'Add the hot cocoa powder and egg to the softened butter. Mix until very smooth.',
      },
      {
        title: 'Finish the dough',
        text: 'Mix in 1 cup of flour, then add a little more if needed to get the texture you want. Stir in the chocolate chips.',
      },
      {
        title: 'Bake the bars',
        text: 'Spread the dough in a small baking pan. Bake at 325°F for about 30 minutes, rotating the pan every 5 to 10 minutes, until the bar is set.',
      },
      {
        title: 'Enjoy carefully',
        text: 'The pan and bars are very hot when they come out of the oven. Let them cool enough to handle before serving.',
      },
    ],
    houseNote: {
      title: 'Hot from the oven',
      text: 'These bars come out very hot. Give them a little time before serving.',
    },
  },
  {
    slug: 'dads-impossibly-good-lasagna',
    title: 'Dad’s Impossibly Good Lasagna',
    description:
      'Golden, bubbling lasagna with browned mushrooms, spinach and onions, Impossible Burger, creamy herbed ricotta, and just enough tomato sauce to bring it all together.',
    author: 'Dad',
    yield: 'One 9 × 13-inch lasagna plus one 8 × 8-inch lasagna',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'October 27, 2026',
    updated: 'October 27, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Lasagna noodles',
      'Ricotta',
      'Eggs',
      'Mozzarella',
      'Mushrooms',
      'Spinach',
      'Onions',
      'Impossible Burger',
      'Tomato sauce',
    ],
    badges: ['Dad’s recipe', 'A bonus little lasagna'],
    heroImage: '/photos/dads-impossibly-good-lasagna-finished.webp',
    heroAlt:
      'Dad’s baked lasagna in a rectangular glass dish, with golden mozzarella and tomato sauce on top',
    photos: [
      {
        src: '/photos/dads-impossibly-good-lasagna-fillings.webp',
        alt: 'Prepared ricotta, browned mushrooms, spinach and onions, tomato sauce, Impossible Burger, and drained lasagna noodles ready for layering',
        caption:
          'Everything ready for assembly: creamy ricotta, dry fillings, thick sauce, and well-drained noodles.',
      },
      {
        src: '/photos/dads-impossibly-good-lasagna-ready-to-bake.webp',
        alt: 'The assembled lasagna topped with a light coating of tomato sauce and shredded mozzarella before baking',
        caption:
          'Just enough sauce to coat, with a little mozzarella to finish the top.',
      },
      {
        src: '/photos/dads-impossibly-good-lasagna-small-pan.webp',
        alt: 'The smaller baked lasagna with browned cheese, visible mushrooms and ricotta, and a serving spatula',
        caption:
          'The extra fillings became an 8 × 8-inch lasagna. A very good overflow plan.',
      },
    ],
    catImage: '/cats/dads-impossibly-good-lasagna-etching-cat.webp',
    catAlt:
      'A delicate sepia etching of a seated tabby quietly watching a red lasagna dish cool on a trivet',
    ingredients: [
      {
        amount: 32,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'ricotta cheese',
      },
      { amount: 3, item: 'eggs' },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'dried oregano',
      },
      {
        amount: 0.5,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'dried basil',
      },
      { item: 'A few shakes of black pepper' },
      {
        amount: 2,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'cremini and/or portobello mushrooms, stems removed and caps sliced',
      },
      { item: 'Olive oil, a little for sautéing' },
      {
        item: 'Worcestershire sauce, a little for the mushrooms and Impossible Burger',
      },
      { amount: 2, item: 'onions, diced' },
      { item: 'A shake of salt, for the onions' },
      {
        amount: 2,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'fresh spinach',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'jar',
        pluralUnit: 'jars',
        item: 'Prego cheese tomato sauce (24 ounces per jar)',
      },
      { amount: 4, unit: 'ounce', pluralUnit: 'ounces', item: 'tomato paste' },
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'Impossible Burger',
      },
      { item: 'Soy sauce, a little for the Impossible Burger' },
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'lasagna noodles (one package for the original batch)',
      },
      {
        amount: 4,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'shredded mozzarella, not fresh mozzarella',
      },
    ],
    steps: [
      {
        title: 'Make the creamy ricotta',
        text: 'Mix the ricotta, eggs, dried oregano, dried basil, and a few shakes of black pepper until creamy.',
      },
      {
        title: 'Let the sauce simmer alongside',
        text: 'Combine the Prego cheese tomato sauce and tomato paste in a saucepan. Heat over low heat for about 20 minutes while preparing the other ingredients.',
      },
      {
        title: 'Brown the mushrooms',
        text: 'Remove the mushroom stems and slice the caps. Sauté in a little olive oil over medium to medium-low heat until nicely golden brown and a bit dehydrated. Add a little Worcestershire sauce to loosen the browned bits, then remove the mushrooms from the pan.',
      },
      {
        title: 'Cook the onions and spinach dry',
        text: 'Brown the diced onions in a little olive oil with a shake of salt, then remove them from the pan. Add the fresh spinach—it starts as an overflowing pan—and sauté over medium to medium-low heat until wilted and dry. Off the heat, mix the spinach with the onions.',
      },
      {
        title: 'Brown the Impossible Burger',
        text: 'Add a little soy sauce and Worcestershire sauce to the Impossible Burger and brown it until crumbly.',
      },
      {
        title: 'Boil and really drain the noodles',
        text: 'Boil the lasagna noodles until slightly overdone. Drain in a colander in the sink for about 10 minutes, until quite dry. Heat the oven to 375°F.',
      },
      {
        title: 'Build the layers',
        text: 'Spread a little tomato sauce over the bottom of a 9 × 13-inch baking dish to keep the noodles from sticking. Add a layer of noodles, then alternate ricotta and shredded-mozzarella layers, distributing the mushrooms, browned Impossible Burger, and spinach-onion mixture among the layers. Add noodles between layers and use only a little sauce as you go: enough to coat, never enough to make it soupy. Keep sauce on top whenever possible, and finish with a little shredded mozzarella. Use the extra ingredients to assemble a second, smaller 8 × 8-inch lasagna.',
      },
      {
        title: 'Bake until bubbly',
        text: 'Bake at 375°F for about 30 minutes, until bubbly and heated all the way through.',
      },
      {
        title: 'Give it the full rest',
        text: 'Let stand for 15 minutes to cool and settle into the perfect texture. Run a spatula around the edges to release them, then serve and enjoy.',
      },
    ],
    houseNote: {
      title: 'One batch, two pans',
      text: 'The original batch filled one 9 × 13-inch dish and a second 8 × 8-inch dish. Cook the vegetables until dry, drain the noodles thoroughly, and use just enough sauce to coat the layers. The 15-minute rest makes the texture.',
    },
    familyNote: {
      title: 'Dad’s overflow plan',
      text: 'There were extra ingredients, so Dad made a second, smaller lasagna. Serve and enjoy.',
    },
  },
  {
    slug: 'moms-lasagna',
    title: 'Mom’s Lasagna',
    description:
      'Mom’s layered lasagna with seasoned ground beef, spaghetti sauce, herbed ricotta, and plenty of mozzarella. Overlap the noodles, save sauce for the top, and let the cheese layers settle before slicing.',
    author: 'Mom',
    yield: 'One 9 × 13-inch or slightly larger pan',
    yieldRange: [1, 1],
    yieldUnit: 'pan',
    yieldPluralUnit: 'pans',
    added: 'October 28, 2026',
    updated: 'October 28, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Ground beef',
      'Lasagna noodles',
      'Spaghetti sauce',
      'Ricotta',
      'Eggs',
      'Mozzarella',
      'Parmesan',
    ],
    badges: ['Mom’s recipe', 'Extra noodles encouraged'],
    heroImage: '/photos/moms-lasagna-finished.webp',
    heroAlt:
      'Mom’s lasagna in a rectangular glass dish with a golden, browned mozzarella topping',
    catImage: '/cats/moms-lasagna-felt-cat.webp',
    catAlt:
      'A small gray-and-white felt cat quietly watching a colander of extra lasagna noodles',
    photos: [
      {
        src: '/photos/moms-lasagna-meat-sauce.webp',
        alt: 'Seasoned browned ground beef mixed with tomato spaghetti sauce in a skillet',
        caption:
          'Season the meat like spaghetti sauce before browning, then stir in the sauce.',
      },
      {
        src: '/photos/moms-lasagna-ricotta.webp',
        alt: 'Creamy ricotta mixture with eggs, herbs, and optional mozzarella in a mixing bowl',
        caption:
          'Whisk the eggs first, then mix with ricotta, oregano, and parsley. A little mozzarella can go in too.',
      },
      {
        src: '/photos/moms-lasagna-noodle-layer.webp',
        alt: 'Cooked lasagna noodles overlapping across the baking dish during assembly',
        caption:
          'Overlap the noodles in the lower layers so each layer has good coverage.',
      },
      {
        src: '/photos/moms-lasagna-sauce-layer.webp',
        alt: 'The final noodle layer covered with meat sauce before the mozzarella and Parmesan topping',
        caption:
          'Save enough sauce to cover all the top noodles. This last layer gets cheese, but no ricotta.',
      },
    ],
    ingredients: [
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'ground beef, at least; use more if you like',
      },
      { item: 'Lawry’s seasoned salt, to taste' },
      { item: 'Black pepper, to taste' },
      { item: 'Oregano, for the meat and ricotta, to taste' },
      { item: 'Parsley, for the meat and ricotta, to taste' },
      { item: 'Minced onion, for seasoning the meat, to taste' },
      { item: 'Worcestershire sauce, for seasoning the meat, to taste' },
      {
        item: 'Spaghetti sauce, enough for the meat and several thin layers, including full coverage of the top noodles',
      },
      {
        amount: 12,
        item: 'lasagna noodles, at least; extra noodles are welcome',
      },
      {
        amount: 32,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'ricotta cheese',
      },
      { range: [3, 4], item: 'eggs, whisked before adding to the ricotta' },
      {
        item: 'Shredded mozzarella, as needed for the layers and topping, plus an optional handful for the ricotta mixture',
      },
      { item: 'Parmesan cheese, for the top, if you have it (optional)' },
    ],
    steps: [
      {
        title: 'Defrost if needed and season the meat',
        text: 'If the ground beef is frozen, defrost it using your microwave’s defrost setting and the appliance instructions, then begin cooking promptly. If the meat is already thawed, start here: before browning, season it as you would for spaghetti sauce with Lawry’s seasoned salt, black pepper, oregano, parsley, minced onion, and Worcestershire sauce. Stir the seasonings into the meat.',
      },
      {
        title: 'Brown the meat and add sauce',
        text: 'Brown the seasoned beef fully, breaking it up as it cooks. Drain the grease if needed. Transfer to a large bowl and stir in spaghetti sauce appropriate to the amount of meat. Plan enough sauce for several layers and full coverage of the top noodles.',
      },
      {
        title: 'Cook the noodles',
        text: 'Meanwhile, boil water and cook at least 12 lasagna noodles. Drain and let them cool just enough to handle. Extra noodles are fine—Mom always makes extra and eats them.',
      },
      {
        title: 'Mix the ricotta',
        text: 'Whisk 3 or 4 eggs before adding them to the ricotta in a separate bowl. Season with oregano and parsley, mix together, and set aside. You can mix some shredded mozzarella into the ricotta too; Mom did for this batch, but it is optional.',
      },
      {
        title: 'Start the layers',
        text: 'Heat the oven to 375–400°F. Use a 9 × 13-inch or slightly larger pan. Spread a thin layer of meat sauce over the bottom, then add noodles, overlapping them slightly. Add another thin layer of sauce, smooth ricotta over it, and sprinkle with mozzarella.',
      },
      {
        title: 'Repeat, then cover the top noodles',
        text: 'Repeat with noodles, sauce, ricotta, and mozzarella. Finish with a final layer of noodles, then sauce, mozzarella, and Parmesan if you have it. Do not add ricotta to this final layer. Keep the sauce layers modest so you have enough left to cover every noodle on top.',
      },
      {
        title: 'Bake through, then crisp if you like',
        text: 'Bake at 375–400°F for about 30 to 40 minutes, until the center is hot all the way through. If you want a crisper top and your pan is broiler-safe, finish briefly under the low broil setting, watching closely. Let the center finish baking before crisping the top.',
      },
      {
        title: 'Let the layers settle',
        text: 'After the lasagna comes out of the oven, let it sit and cool so the cheese layers firm up before cutting and serving.',
      },
    ],
    houseNote: {
      title: 'Save sauce for the top',
      text: 'One batch fills a 9 × 13-inch or slightly larger pan. There are several sauce layers, so keep each one thin and reserve enough to cover all the noodles on top. Mom’s note from this batch: it needed more baking time before the top was crisped. Check the middle, then give the finished lasagna time to settle.',
    },
    familyNote: {
      title: 'The extra noodles are spoken for',
      text: '“It is okay to have extra noodles. I always have extra noodles, and I just eat them.” — Mom',
    },
  },
  {
    slug: 'mushroom-risotto',
    title: 'Mushroom Risotto',
    description:
      'Orinda’s special request: a big pan of creamy Arborio rice, hand-broken mushrooms, homemade chicken stock, and plenty of freshly shredded Parmesan.',
    author: 'Dad',
    yield: 'About 20–25 servings',
    yieldRange: [20, 25],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'October 31, 2026',
    updated: 'October 31, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Rice',
      'Mushrooms',
      'Onion',
      'Green onion',
      'Chicken stock',
      'Butter',
      'Parmesan',
    ],
    badges: ['Dad’s recipe', 'Orinda’s special request'],
    heroImage: '/photos/mushroom-risotto-finished.webp',
    heroAlt: 'A wide pan of finished creamy mushroom risotto on the stove',
    photos: [
      {
        src: '/photos/mushroom-risotto-stovetop.webp',
        alt: 'Arborio rice with onion and green onion in the front pan, broken mushrooms in the middle pan, and homemade chicken stock cooking behind them',
        caption:
          'Three pans at work: toast the rice, soften the mushrooms, and keep the homemade stock ready.',
      },
      {
        src: '/photos/mushroom-risotto-garden-onion.webp',
        alt: 'A large garden green onion with its pale stalk and green leaves on an orange cutting board',
        caption:
          'The garden supplied a very large green onion. A leek is Dad’s usual choice.',
      },
    ],
    catImage: '/cats/mushroom-risotto-majolica-cat.webp',
    catAlt:
      'A sleeping blue-and-ochre tabby beside mushrooms and a green onion on a painted ceramic tile',
    ingredients: [
      {
        amount: 8,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'unsalted butter',
      },
      { amount: 1, item: 'medium-large onion, chopped' },
      { amount: 1, item: 'large garden green onion, chopped, or a leek' },
      { amount: 4, unit: 'cup', pluralUnit: 'cups', item: 'Arborio rice' },
      {
        amount: 2,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'mushrooms, hard stem ends removed; broken into pieces or diced',
      },
      { item: 'A little ghee, butter, or oil, for cooking the mushrooms' },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'unsalted homemade chicken stock, for the first addition to the rice',
      },
      {
        amount: 16,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'unsalted chicken stock, to simmer with the mushrooms and add gradually to the rice',
      },
      {
        amount: 12,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'freshly shredded Parmesan cheese',
        approximate: true,
      },
      { item: 'Salt and pepper, to taste' },
    ],
    steps: [
      {
        title: 'Soften the onions',
        text: 'Melt the butter in a large pan. Add the chopped onion and garden green onion (or leek), with a little salt. Cook gently until both are soft and becoming translucent. For this original batch, 8 tablespoons of butter is one stick.',
      },
      {
        title: 'Toast the rice gently',
        text: 'Add the Arborio rice to the onions and butter. Stir and toast until lightly golden, without browning. You want to dry the rice, not fry the rice.',
      },
      {
        title: 'Let the mushrooms wilt',
        text: 'Meanwhile, remove the little hard ends of the mushroom stems. Dad likes to break the mushrooms by hand so the irregular surfaces soak up the juices, but dicing is fine too. In a separate pan, cook them in a little ghee, butter, or oil until they begin to wilt.',
      },
      {
        title: 'Start the stock in both pans',
        text: 'Once the rice is toasted, add the first 1½ cups of homemade chicken stock to the rice. Add the remaining 16 cups of chicken stock to the mushrooms and keep that pan simmering. The mushrooms will continue to release water and make a rich mushroom-chicken stock.',
      },
      {
        title: 'A little stock, a lot of stirring',
        text: 'Keep the rice at a gentle simmer, stirring continually so it does not stick or burn on the bottom. As the liquid is absorbed, ladle in a little more stock with mushrooms from the other pan. Add just enough for the rice to soak up, without leaving it boiling in a pool of liquid. For this big batch, an addition might be ½ to ¾ cup; for a smaller batch, try ¼ cup or even less. Let each addition absorb before adding the next.',
      },
      {
        title: 'Watch the texture and seasoning',
        text: 'Continue simmering, stirring, and adding the mushroom stock a little at a time until the rice is tender and very creamy, almost like a porridge, with a little bite in the center. Add salt and pepper to taste. The butter and stock here are unsalted, so taste as you go, remembering that Parmesan is still to come. Orinda prefers very little pepper, so Dad keeps it light.',
      },
      {
        title: 'Finish with Parmesan',
        text: 'When the stock additions are finished and the rice has reached that tender, creamy texture, stir in about 12 ounces of freshly shredded Parmesan for the original batch. Taste again and adjust the seasoning. Dad skips cream or half-and-half and uses a little extra cheese instead. I hope you enjoy!',
      },
    ],
    houseNote: {
      title: 'A big batch, made a little at a time',
      text: 'The original recipe uses 17½ cups of stock total: 1½ cups straight into the toasted rice, then 16 cups simmered with the mushrooms. Scale the ingredients for a smaller pan, and make the stock additions smaller too. The texture of the rice is your guide.',
    },
    familyNote: {
      title: 'Orinda’s special request',
      text: 'Dad usually uses a leek, but this time a large green onion from the garden stepped in. Some cooks use a little wine to deglaze the toasted rice before adding stock; Dad had none and happily skipped it. He likes this risotto cheesier rather than finished with cream or half-and-half.',
    },
  },

  {
    slug: 'dads-mega-batch-lamb-saag',
    title: 'Dad’s Mega-Batch Lamb Saag',
    description:
      'A big, slow-simmered pot of tender lamb and spiced spinach, with the pan juices saved for a richer sauce.',
    author: 'Dad',
    yield: 'About 20–25 servings',
    yieldRange: [20, 25],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'October 31, 2026',
    updated: 'October 31, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Lamb',
      'Spinach',
      'Onion',
      'Tomatoes',
      'Shallots',
      'Ginger',
    ],
    badges: ['Dad’s recipe', 'Mega batch'],
    heroImage: '/photos/lamb-saag-finished.webp',
    heroAlt: 'A bowl of lamb saag served with rice',
    photos: [
      {
        src: '/photos/lamb-saag-onions.webp',
        alt: 'Chopped onions and spices softening in a large pot',
        caption: 'Onions and spices start the big pot.',
      },
      {
        src: '/photos/lamb-saag-tomatoes.webp',
        alt: 'Chopped tomatoes on a green cutting board',
        caption: 'Tomatoes ready for the sauce.',
      },
      {
        src: '/photos/lamb-saag-spinach.webp',
        alt: 'A pot of bright green spinach sauce with tomatoes and onions',
        caption: 'The spinach sauce comes together before the lamb joins in.',
      },
    ],
    catImage: '/cats/lamb-saag-blockprint-cat.webp',
    catAlt:
      'A sleeping cat beside a simmering pot in a block-print illustration',
    ingredients: [
      {
        amount: 6,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'boneless lamb leg, cut into bite-sized pieces',
        approximate: true,
      },
      {
        amount: 50,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'frozen spinach, thawed',
      },
      { item: 'Hot water, as needed for blending' },
      {
        amount: 6,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'ghee, plus a little for browning the lamb',
      },
      { amount: 3, item: 'large onions, finely chopped' },
      { amount: 3, item: 'large tomatoes, finely chopped' },
      { item: 'Shallots, finely chopped, to taste' },
      { item: 'Ground ginger, to taste' },
      { amount: 3, unit: 'bay leaf', pluralUnit: 'bay leaves', item: '' },
      { range: [6, 9], item: 'whole cloves' },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground cumin, or to taste',
        approximate: true,
      },
      { item: 'Ground cardamom, to taste' },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'dark chili powder, or more to taste',
        approximate: true,
      },
      {
        amount: 3,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'garam masala, or a little more to taste',
        approximate: true,
      },
      {
        amount: 4,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'lemon juice',
        approximate: true,
      },
      { item: 'Salt and a little white pepper, to taste' },
      { item: 'Cooked rice, for serving' },
    ],
    steps: [
      {
        title: 'Blend the spinach',
        text: 'Thaw the frozen spinach in the microwave. Blend until smooth, adding enough hot water to help the blender along. Work in batches if needed.',
      },
      {
        title: 'Build the spice base',
        text: 'Warm the ghee in a large pot. Add the bay leaves and cloves, then the onions and shallots; cook until softened and lightly golden. Stir in the ground ginger, cumin, cardamom, and chili powder. Add the tomatoes and cook until soft, then stir in the garam masala.',
      },
      {
        title: 'Bring the spinach together',
        text: 'Stir in the spinach purée and lemon juice, then let the sauce simmer gently while you brown the lamb.',
      },
      {
        title: 'Brown the lamb, save the juices',
        text: 'Cut the boneless lamb into bite-sized pieces and brown in a separate pan with a little ghee, working in batches if needed. The lamb gives off plenty of juice: pour it into the spinach sauce as it collects, and bring the sauce to a boil. Keep cooking the lamb until browned, then add it to the pot.',
      },
      {
        title: 'Let the big pot take its time',
        text: 'Cover and simmer on low for a couple of hours, stirring occasionally, until the lamb is tender and the flavors have come together. Add water if the sauce needs loosening. Season with salt and a touch of white pepper, taste, and serve with rice.',
      },
    ],
    houseNote: {
      title: 'Keep the good juices',
      text: 'The lamb gives off a lot of flavorful liquid as it cooks. Dad pours it into the sauce instead of discarding it, brings the sauce to a boil, and keeps browning the meat before adding it to the pot.',
    },
    familyNote: {
      title: 'Make it with what you have',
      text: 'Dad used lemon juice for brightness in place of amchur, ground cardamom and cumin in place of whole spices, and shallots and powdered ginger in place of garlic and fresh ginger. He skipped fenugreek and fresh chilies, but used dark chili powder and a little extra garam masala. A big batch, a long simmer, and dinner is ready.',
    },
  },

  {
    slug: 'brentwood-chana-masala',
    title: 'Brentwood Chana Masala',
    description:
      'A generous pot of chickpeas in a warmly spiced tomato sauce, with shallots, ghee, and a couple of very lively garden peppers.',
    author: 'Dad',
    yield: 'About 40 servings',
    yieldRange: [40, 40],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'October 31, 2026',
    updated: 'October 31, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Chickpeas', 'Tomatoes', 'Onion', 'Shallots', 'Ginger'],
    badges: ['Dad’s recipe', 'Garden peppers'],
    heroImage: '/photos/brentwood-chana-masala-finished.webp',
    heroAlt: 'Chana masala served with rice in a black bowl',
    photos: [
      {
        src: '/photos/brentwood-chana-masala-garden-peppers.webp',
        alt: 'Two green peppers on an orange cutting board',
        caption:
          'Two mysterious garden peppers with a surprising amount of heat.',
      },
      {
        src: '/photos/brentwood-chana-masala-spiced-onions.webp',
        alt: 'Onions and spices cooking in a large pot',
        caption: 'The onions and spices make a fragrant start.',
      },
      {
        src: '/photos/brentwood-chana-masala-simmering.webp',
        alt: 'Chickpeas simmering in a tomato sauce in a large pot',
        caption: 'Chickpeas and tomato sauce, getting to know each other.',
      },
    ],
    catImage: '/cats/brentwood-chana-masala-pencil-cat.webp',
    catAlt:
      'A colored-pencil tabby watching a bowl of chickpeas beside green peppers',
    ingredients: [
      { amount: 1.25, unit: 'cup', pluralUnit: 'cups', item: 'ghee' },
      { amount: 5, item: 'medium yellow onions, finely chopped' },
      { item: 'Sliced shallots, to taste' },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'ground ginger, heaping',
      },
      {
        amount: 2,
        item: 'small-to-medium extra-spicy garden peppers, sliced (adjust to taste)',
      },
      {
        amount: 5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'cumin seeds',
      },
      {
        amount: 10,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground coriander',
      },
      {
        amount: 5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground cumin',
      },
      {
        amount: 5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'paprika or Kashmiri chili powder',
      },
      {
        amount: 2.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground turmeric',
      },
      {
        amount: 1.25,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'red chili powder',
      },
      {
        amount: 1500,
        unit: 'gram',
        pluralUnit: 'grams',
        item: 'tomatoes total: fresh tomatoes plus canned diced tomatoes, blended',
      },
      {
        amount: 10,
        unit: '15-ounce can',
        pluralUnit: '15-ounce cans',
        item: 'chickpeas, rinsed and drained',
      },
      {
        amount: 1.25,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'baking soda',
      },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'water, plus a little more if needed',
      },
      { item: 'Salt, to taste' },
      { item: 'A little garam masala and lemon juice, to finish' },
      { item: 'Cooked rice, for serving' },
    ],
    steps: [
      {
        title: 'Blend the tomatoes',
        text: 'Blend the fresh tomatoes together with the canned diced tomatoes. Dad used one 15-ounce can and enough fresh tomatoes to bring the combined total to 1,500 grams for this batch.',
      },
      {
        title: 'Start with the onions',
        text: 'Heat the ghee in a large heavy pot over medium-high heat. Add the cumin seeds and onions and cook, stirring, until the onions are golden, about 7 to 8 minutes. Add a splash of water if the pan gets dry.',
      },
      {
        title: 'Wake up the spices',
        text: 'Add the sliced shallots, ground ginger, and garden peppers. Cook briefly, then stir in the ground coriander, cumin, paprika, turmeric, and red chili powder. Give everything a few stirs, adding a splash of water if needed.',
      },
      {
        title: 'Bring the pot together',
        text: 'Stir in the blended tomatoes and cook for a few minutes. Add the drained chickpeas, baking soda, salt, and water. Bring to a boil, then cover and simmer over medium heat for about 25 to 30 minutes, until the chickpeas are very tender.',
      },
      {
        title: 'Finish to taste',
        text: 'Uncover and lightly crush some chickpeas with a wooden spoon to thicken the sauce. Simmer a few more minutes to the consistency you like. Taste for salt, then add a little garam masala and lemon juice. Serve with rice, or let it cool and refrigerate for later. Enjoy!',
      },
    ],
    houseNote: {
      title: 'About those tomatoes',
      text: 'For the original batch, Dad blended a 15-ounce can of diced tomatoes with enough fresh tomatoes to make 1,500 grams total. The canned tomatoes are part of that weight, not an addition to it.',
    },
    familyNote: {
      title: 'The garden keeps its secrets',
      text: 'The two peppers came from the garden and their exact variety is a mystery. They were extra spicy, so use the amount that suits your table. Dad used ghee instead of neutral oil, sliced shallots instead of garlic, and ground ginger instead of fresh.',
    },
  },
  {
    slug: 'moms-hamburgers',
    title: 'Mom’s Hamburgers',
    description:
      'Juicy grilled hamburgers seasoned by eye with minced onion, seasoned salt, Worcestershire sauce, and pepper.',
    author: 'Mom',
    yield: 'Varies by batch',
    yieldRange: [8, 8],
    yieldUnit: 'patty',
    yieldPluralUnit: 'patties',
    variableYield: true,
    added: 'November 12, 2026',
    updated: 'November 12, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Ground beef', 'Onion', 'Worcestershire sauce'],
    badges: ['Mom’s recipe'],
    heroImage: '/photos/moms-hamburgers-finished.webp',
    heroAlt: 'A grilled hamburger on toasted bread with cheese and ketchup',
    photos: [
      {
        src: '/photos/moms-hamburgers-seasoned.webp',
        alt: 'Ground beef topped with seasonings in a metal mixing bowl',
        caption: 'Minced onion, seasoned salt, and pepper before mixing.',
      },
      {
        src: '/photos/moms-hamburgers-mixed.webp',
        alt: 'Seasoned ground beef mixed evenly in a metal bowl',
        caption: 'Look for flecks of onion and pepper throughout the meat.',
      },
      {
        src: '/photos/moms-hamburgers-grill.webp',
        alt: 'Eight hand-shaped hamburger patties on the grill',
        caption: 'This batch made eight patties.',
      },
    ],
    catImage: '/cats/moms-hamburgers-charcoal-cat.webp',
    catAlt: 'A charcoal illustration of a cat keeping watch near a kettle grill',
    ingredients: [
      { item: 'Ground beef with enough fat to stay juicy on the grill' },
      { item: 'Minced onion' },
      { item: 'Lawry’s Seasoned Salt' },
      { item: 'Worcestershire sauce' },
      { item: 'Pepper' },
    ],
    steps: [
      {
        title: 'Season by eye',
        text: 'Mix the beef with minced onion, seasoned salt, Worcestershire sauce, and pepper. Look for little bits of onion and flecks of pepper and seasoning throughout the meat. Add a little more wherever the mixture looks sparse.',
      },
      {
        title: 'Look for a change in color',
        text: 'The Worcestershire sauce should darken the mixture slightly as you mix it in. Add another splash if needed.',
      },
      {
        title: 'Shape the patties',
        text: 'Make the patties a little wider than you want them to end up. They’ll shrink on the grill.',
      },
      {
        title: 'Grill the burgers',
        text: 'Mom grills them to medium-well. Use a food thermometer to check that the center of each patty reaches at least 160°F.',
      },
    ],
    familyNote: {
      title: 'Thin or thick?',
      text: 'Thinner patties cook faster. Thicker patties take longer on the grill and stay juicier.',
    },
  },
  {
    slug: 'fish-cakes',
    title: 'Fish Cakes',
    description:
      'Crisp baked fish cakes made with leftover salmon or tilapia, herbed breadcrumbs, and eggs.',
    author: 'Brentwood Bunch',
    yield: 'About 10 fish cakes',
    yieldRange: [10, 10],
    yieldUnit: 'fish cake',
    yieldPluralUnit: 'fish cakes',
    added: 'November 12, 2026',
    updated: 'November 12, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Salmon', 'Tilapia', 'Eggs', 'Bread'],
    badges: [],
    heroImage: '/photos/fish-cakes-finished.webp',
    heroAlt: 'Ten browned fish cakes on a parchment-lined baking sheet',
    photos: [
      {
        src: '/photos/fish-cakes-breadcrumbs.webp',
        alt: 'Toasted breadcrumbs, dried herbs, and butter in a food processor',
        caption: 'Blend the toast, herbs, butter, pepper, and salt into fine crumbs.',
      },
      {
        src: '/photos/fish-cakes-shaped.webp',
        alt: 'A fish cake just turned out of the ramekin, with the parchment circle still on top',
        caption: 'Turn the cake out onto the lined pan, then peel off the small parchment circle.',
      },
      {
        src: '/photos/fish-cakes-oven.webp',
        alt: 'Round fish cakes baking on a parchment-lined sheet in the oven',
        caption: 'Bake on the sheet until the centers are set and the outsides are crisp.',
      },
    ],
    catImage: '/cats/fish-cakes-delft-cat.webp',
    catAlt: 'A blue-and-white ceramic tile illustration of a curled cat beside a tiny fish',
    ingredients: [
      {
        amount: 3,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'leftover cooked salmon or tilapia',
        approximate: true,
      },
      { amount: 6, item: 'eggs' },
      {
        amount: 6,
        unit: 'slice',
        pluralUnit: 'slices',
        item: 'of bread, for homemade breadcrumbs',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'dried oregano',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'dried basil',
      },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'pepper',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'unsalted butter',
      },
      { amount: 1, unit: 'teaspoon', pluralUnit: 'teaspoons', item: 'salt' },
      { item: 'Lemon, fresh salsa, or barbecue sauce, for serving' },
    ],
    steps: [
      {
        title: 'Make the breadcrumbs',
        text: 'Toast the bread slowly until it is completely dry. Blend it in a food processor with the oregano, basil, pepper, butter, and salt until the crumbs are fine and evenly mixed. You can also start with store-bought breadcrumbs in place of the toast.',
      },
      {
        title: 'Flake the fish and bind the mixture',
        text: 'Mix the cooked fish and breadcrumbs by hand, breaking the fish into flakes as you go. Mix in the eggs to bind everything together.',
      },
      {
        title: 'Shape the cakes',
        text: 'Cut a parchment circle to fit the bottom of a ramekin. Press a portion of the mixture into the lined ramekin, run a knife around the edge, and turn the cake out onto a parchment-lined baking sheet. Peel off the small circle and repeat with the remaining mixture.',
      },
      {
        title: 'Bake until crisp',
        text: 'Bake at 350–400°F, depending on the thickness of the cakes, until the egg is fully cooked and the outsides are crisp.',
      },
      {
        title: 'Serve',
        text: 'Serve with lemon, fresh salsa, or barbecue sauce.',
      },
    ],
    familyNote: {
      title: 'Save the leftover fish',
      text: 'Leftover cooked salmon or tilapia both work well. The pictured batch used about three pounds of fish and made ten ramekin-shaped cakes.',
    },
  },
  {
    slug: 'roasted-green-tomato-salsa',
    title: 'Roasted Green Tomato Salsa',
    description:
      'A tangy, mild salsa made with green tomatoes, shallots, onion, and a hot pepper blistered under the broiler.',
    author: 'Brentwood Bunch',
    yield: 'One batch',
    yieldRange: [1, 1],
    yieldUnit: 'batch',
    yieldPluralUnit: 'batches',
    added: 'November 12, 2026',
    updated: 'November 12, 2026',
    section: 'Appetizers',
    meals: ['Appetizers'],
    commonIngredients: [
      'Tomatoes',
      'Green tomatoes',
      'Shallots',
      'Onion',
      'Hot pepper',
    ],
    badges: [],
    heroImage: '/photos/roasted-green-tomato-salsa-finished.webp',
    heroAlt: 'Roasted green tomato salsa in a glass bowl with a spoon',
    photos: [
      {
        src: '/photos/roasted-green-tomato-salsa-prep.webp',
        alt: 'Green tomatoes, shallots, chopped onion, and hot pepper on a sheet pan',
        caption: 'Coat the vegetables with olive oil and dust them with salt.',
      },
      {
        src: '/photos/roasted-green-tomato-salsa-roasted.webp',
        alt: 'Blistered green tomatoes and browned onions and shallots after broiling',
        caption: 'Turn the vegetables every few minutes so they blister without burning.',
      },
      {
        src: '/photos/roasted-green-tomato-salsa-blended.webp',
        alt: 'Blended green tomato salsa in the bowl of a food processor',
        caption: 'Process the roasted vegetables until smooth.',
      },
    ],
    catImage: '/cats/roasted-green-tomato-salsa-linocut-cat.webp',
    catAlt: 'A linocut-style cat peeking over a green tomato',
    ingredients: [
      {
        amount: 3,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'green tomatoes',
        approximate: true,
      },
      { amount: 2, item: 'large shallots, peeled and split' },
      { amount: 1, item: 'medium onion, peeled and roughly chopped' },
      { amount: 1, item: 'hot pepper' },
      { item: 'Olive oil, enough to coat' },
      { item: 'Salt, for a light dusting' },
    ],
    steps: [
      {
        title: 'Coat the vegetables',
        text: 'Spread the green tomatoes, shallots, onion, and hot pepper on a baking sheet. Coat them with olive oil and dust lightly with salt.',
      },
      {
        title: 'Broil until blistered',
        text: 'Broil on low for about 15 minutes, until the vegetables are blistered. Turn and flip them every few minutes to keep them from burning.',
      },
      {
        title: 'Blend until smooth',
        text: 'Transfer the roasted vegetables to a food processor and blend until smooth.',
      },
    ],
    familyNote: {
      title: 'Tangy and mild',
      text: 'The green tomatoes give this salsa its tang. The original batch was mild with one hot pepper.',
    },
  },
  {
    slug: 'deconstructed-eggplant-panini',
    title: 'Deconstructed Eggplant Panini',
    description:
      'Creamy pesto pasta layered with thinly sliced tomatoes, panini-pressed eggplant, Parmesan, and fresh mozzarella.',
    author: 'Bennett',
    yield: 'One 9 × 13-inch pan',
    yieldRange: [1, 1],
    yieldUnit: '9 × 13-inch pan',
    yieldPluralUnit: '9 × 13-inch pans',
    added: 'November 15, 2026',
    updated: 'November 15, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Eggplant',
      'Pasta',
      'Pesto',
      'Tomatoes',
      'Mexican-blend cheese',
      'Parmesan',
      'Mozzarella',
    ],
    badges: ['Panini press'],
    heroImage: '/photos/deconstructed-eggplant-panini-finished.webp',
    heroAlt:
      'Baked eggplant and sliced tomatoes topped with melted mozzarella in a glass baking dish',
    photos: [
      {
        src: '/photos/deconstructed-eggplant-panini-tomato-layer.webp',
        alt: 'Thin tomato slices and grated Parmesan layered over pesto pasta',
        caption:
          'The first layer of tomatoes and Parmesan goes right on the pesto pasta.',
      },
      {
        src: '/photos/deconstructed-eggplant-panini-grill.webp',
        alt: 'Seasoned eggplant rounds on an open panini press',
        caption:
          'Start the eggplant on medium-low so it softens before you turn up the heat.',
      },
      {
        src: '/photos/deconstructed-eggplant-panini-before-baking.webp',
        alt: 'Halved mozzarella balls and grated Parmesan scattered over the top layer of tomatoes',
        caption:
          'Finish with halved mozzarella balls and the rest of the Parmesan.',
      },
    ],
    catImage: '/cats/deconstructed-eggplant-panini-risograph-cat.webp',
    catAlt:
      'A purple risograph cat peeking over a panini press beside an eggplant',
    ingredients: [
      { amount: 1, unit: 'pound', pluralUnit: 'pounds', item: 'pasta' },
      { amount: 0.25, unit: 'cup', pluralUnit: 'cups', item: 'homemade pesto' },
      {
        amount: 0.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'Mexican-blend cheese',
        approximate: true,
      },
      { amount: 3, item: 'medium tomatoes, sliced very thin' },
      { amount: 5, item: 'small to medium eggplants' },
      { item: 'Kosher salt, for a light dusting' },
      { item: 'Olive oil, enough to coat the eggplant' },
      { item: 'Black pepper, to taste' },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'finely grated Parmesan, divided',
        approximate: true,
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'small fresh mozzarella balls, halved',
        approximate: true,
      },
    ],
    steps: [
      {
        title: 'Make the pesto pasta',
        text: 'Cook and drain the pasta, then stir in the homemade pesto and Mexican-blend cheese while the pasta is hot. Spread it in a 9 × 13-inch baking dish. Add a layer of very thin tomato slices and dust with Parmesan.',
      },
      {
        title: 'Salt the eggplant',
        text: 'Cut the eggplants into ½- to ¾-inch rounds. Dust them lightly with kosher salt and let them sit in a stainless steel bowl for 30 minutes to draw out moisture and mellow any bitterness. Leave the salt on the slices and toss them with enough olive oil to coat and some black pepper.',
      },
      {
        title: 'Grill the eggplant',
        text: 'Working in batches as needed, close the panini press over the eggplant and press down lightly. Grill for about 10 minutes on medium-low, then 3 to 4 minutes on medium-high. The slices should be very soft, with light grill marks and no burnt spots.',
      },
      {
        title: 'Finish layering',
        text: 'Preheat the oven to 350°F. Arrange the grilled eggplant in a single layer over the tomatoes and Parmesan. Add the remaining tomato slices and another dusting of Parmesan. Scatter the halved mozzarella balls over the tomatoes and finish with the remaining Parmesan.',
      },
      {
        title: 'Bake until bubbly',
        text: 'Bake at 350°F for about 15 minutes, until heated through and the cheese is melted and bubbly. Pull the dish out before the cheese browns or crisps, then serve.',
      },
    ],
    familyNote: {
      title: 'How the panini became a pasta bake',
      text: 'Bennett saw a delicious-looking eggplant panini and wanted those flavors without pressing a sandwich for everyone. The eggplant fans loved the bake, and everyone else liked the rest. Bennett had fun making it.',
    },
  },
  {
    slug: 'roasted-eggplant-green-tomato-shepherds-pie',
    title: 'Roasted Eggplant and Green Tomato Shepherd’s Pie',
    description:
      'Thai eggplant and tart green tomatoes with oregano and smoked Spanish paprika, under prosciutto mashed potatoes and golden Parmesan.',
    author: 'Bennett',
    yield: 'Two 9 × 9-inch pies',
    yieldRange: [2, 2],
    yieldUnit: '9 × 9-inch pie',
    yieldPluralUnit: '9 × 9-inch pies',
    added: 'November 15, 2026',
    updated: 'November 15, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Thai eggplant',
      'Green tomatoes',
      'Potatoes',
      'Prosciutto',
      'Mexi-Melt cheese',
      'Parmesan',
      'Smoked Spanish paprika',
    ],
    badges: [],
    heroImage: '/photos/roasted-eggplant-green-tomato-shepherds-pie.webp',
    heroAlt:
      'A square shepherd’s pie with a golden Parmesan and mashed potato crust',
    photos: [
      {
        src: '/photos/shepherds-pie-eggplant-skillet.webp',
        alt: 'Roasted eggplant with sautéed onion and shallots in a skillet',
        caption: 'The roasted eggplant goes in with the onion and shallots.',
      },
      {
        src: '/photos/shepherds-pie-green-tomato-filling.webp',
        alt: 'Roasted green tomatoes and eggplant steaming together in a skillet',
        caption: 'Fold in the green tomatoes and let the filling cook down.',
      },
    ],
    catImage: '/cats/shepherds-pie-woodcut-cat.webp',
    catAlt: 'A woodcut of a sleeping tortoiseshell cat beside an oven mitt',
    ingredients: [
      { amount: 7, item: 'medium long Thai eggplants, chopped' },
      {
        amount: 4,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'green tomatoes, cut into chunks',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'medium yellow onion',
        pluralUnit: 'medium yellow onions',
        item: 'chopped',
      },
      { amount: 4, unit: 'shallot', pluralUnit: 'shallots', item: 'chopped' },
      { item: 'Olive oil, for roasting and sautéing' },
      { item: 'Oregano, to taste' },
      { item: 'Smoked Spanish paprika, a generous amount' },
      {
        amount: 5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'potatoes, peeled and cut into chunks',
      },
      { amount: 8, unit: 'ounce', pluralUnit: 'ounces', item: 'prosciutto' },
      { item: 'Butter, for crisping the prosciutto' },
      { item: 'Mexi-Melt cheese, to taste' },
      { item: 'Milk, a splash or as needed' },
      { item: 'Grated Parmesan, for topping' },
    ],
    steps: [
      {
        title: 'Roast the vegetables separately',
        text: 'Heat the oven to 400°F. Toss the chopped eggplant and green tomatoes lightly with olive oil and spread them on separate rimmed pans. Roast the eggplant until tender and browned, checking at about 20 minutes. Roast the tomatoes until they start to soften, checking at about 15 minutes, then give them about 5 minutes under the low broiler to dry the surfaces and turn the edges golden. Watch them closely and return the oven to 400°F for the pies.',
      },
      {
        title: 'Cook down the filling',
        text: 'Sauté the yellow onion and shallots in olive oil until softened and lightly golden. Stir in the roasted eggplant, oregano, and a generous amount of smoked Spanish paprika. Fold in the roasted green tomatoes and cook uncovered until the filling is thick enough to spoon into the baking dishes.',
      },
      {
        title: 'Make the prosciutto mash',
        text: 'Boil the potatoes until fork-tender and drain them well. While they cook, crisp the prosciutto in butter, then chop it. Mash the hot potatoes in a stand mixer on low, adding Mexi-Melt and a splash of milk until the mash is spreadable. Fold in the chopped prosciutto.',
      },
      {
        title: 'Bake the two pies',
        text: 'Divide the filling between two 9 × 9-inch baking dishes. Spread the prosciutto mash over the filling and scatter grated Parmesan on top. Bake at 400°F for about 20 minutes, until the top is golden and the filling bubbles around the edges.',
      },
    ],
    familyNote: {
      title: 'Two dishes from the green tomato haul',
      text: 'Bennett turned a full roasting tray of green tomatoes into two pies and served them with crispy green cherry tomatoes and rémoulade.',
    },
  },
  {
    slug: 'fried-green-cherry-tomatoes',
    title: 'Fried Green Cherry Tomatoes, Two Ways',
    description:
      'Green cherry tomato halves in a paprika-spiked cornmeal crust, pan-fried or air-fried and served with rémoulade.',
    author: 'Bennett',
    yield: 'One full 9 × 9-inch dish',
    yieldRange: [1, 1],
    yieldUnit: '9 × 9-inch dish',
    yieldPluralUnit: '9 × 9-inch dishes',
    added: 'November 15, 2026',
    updated: 'November 15, 2026',
    section: 'Side dishes',
    meals: ['Dinner'],
    commonIngredients: [
      'Green cherry tomatoes',
      'Cornmeal',
      'Flour',
      'Eggs',
      'Paprika',
      'Rémoulade',
    ],
    badges: [],
    heroImage: '/photos/fried-green-cherry-tomatoes.webp',
    heroAlt:
      'A square dish filled with golden cornmeal-crusted green cherry tomatoes',
    photos: [
      {
        src: '/photos/fried-green-cherry-tomatoes-remoulade.webp',
        alt: 'A small bowl of rémoulade with a spoon',
        caption: 'Rémoulade for dipping.',
      },
    ],
    catImage: '/cats/green-cherry-tomato-pencil-cat.webp',
    catAlt:
      'A colored-pencil illustration of a tuxedo cat sniffing a green cherry tomato',
    ingredients: [
      {
        amount: 4,
        unit: 'pint',
        pluralUnit: 'pints',
        item: 'firm green cherry tomatoes, halved',
      },
      { item: 'All-purpose flour, for the first dredge' },
      {
        amount: 4,
        unit: 'egg',
        pluralUnit: 'eggs',
        item: 'for the dip',
      },
      { item: 'Milk, a splash for the egg dip' },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'cornmeal' },
      {
        amount: 0.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'all-purpose flour, for the coating',
      },
      { amount: 1, unit: 'teaspoon', pluralUnit: 'teaspoons', item: 'salt' },
      {
        amount: 0.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'black pepper',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'paprika',
        approximate: true,
      },
      { item: 'Butter and olive oil, for pan-frying' },
      { item: 'Rémoulade, for serving' },
    ],
    steps: [
      {
        title: 'Set up the breading',
        text: 'Pat the tomato halves dry. Set out three shallow bowls. Put plain flour in the first, beat the eggs with a splash of milk in the second, and stir together the cornmeal, measured flour, salt, pepper, and paprika in the third.',
      },
      {
        title: 'Coat the halves',
        text: 'Dust each half with flour, dip it in the egg mixture, and press it gently into the cornmeal coating. Let the coated tomatoes rest briefly while you heat the skillet and air fryer.',
      },
      {
        title: 'Pan-fry half the batch',
        text: 'Heat a mix of butter and olive oil in a skillet over medium heat. Fry the tomatoes in a single layer, in batches as needed, turning when the underside is golden. Cook until crisp on both sides, then drain on a rack or paper towels.',
      },
      {
        title: 'Air-fry the other half',
        text: 'Arrange the coated halves in a single layer in the air fryer basket and mist lightly with oil. Air-fry at 375°F for about 8 to 10 minutes, turning halfway through, until crisp and golden. Work in batches if needed.',
      },
      {
        title: 'Serve with rémoulade',
        text: 'Pile both batches into a serving dish and bring them to the table warm, with rémoulade for dipping.',
      },
    ],
    familyNote: {
      title: 'One dish, two batches',
      text: 'Bennett pan-fried half in butter and olive oil, air-fried the other half, and served both alongside the roasted eggplant and green tomato shepherd’s pie.',
    },
  },
  {
    slug: 'orindas-vegetarian-scallops',
    title: 'Orinda’s Vegetarian Scallops',
    description:
      'Butter-browned eggplant “scallops” with sweet smoked paprika, savory mixed mushrooms, and golden tomatoes tossed with fresh linguine.',
    author: 'Orinda',
    yield: 'About 8 servings',
    yieldRange: [8, 8],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'November 25, 2026',
    updated: 'November 25, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Eggplant',
      'Mushrooms',
      'Linguine',
      'Golden tomatoes',
      'Parmesan',
      'Soy sauce',
      'Smoked paprika',
    ],
    badges: ['Orinda’s recipe'],
    heroImage: '/photos/orindas-vegetarian-scallops-finished.webp',
    heroAlt:
      'Fresh linguine tossed with browned eggplant, mixed mushrooms, golden tomatoes, and shaved Parmesan',
    photos: [
      {
        src: '/photos/orindas-vegetarian-scallops-mushrooms.webp',
        alt: 'A medley of fresh mushrooms on a cutting board',
        caption: 'Slice the whole mushroom medley thinly.',
      },
      {
        src: '/photos/orindas-vegetarian-scallops-eggplant.webp',
        alt: 'Peeled, quartered eggplant lightly salted on a red plate',
        caption: 'Quarter the rounds for small scallops and let them sit with a dusting of salt.',
      },
      {
        src: '/photos/orindas-vegetarian-scallops-browned-mushrooms.webp',
        alt: 'Browned mushrooms and a wooden spoon in an enamel pan',
        caption: 'Leave the browned bits in the pan to season the eggplant.',
      },
      {
        src: '/photos/orindas-vegetarian-scallops-tomatoes.webp',
        alt: 'Golden grape tomatoes with lightly blistered skins in an enamel pan',
        caption: 'Blister the tomatoes lightly so they still hold their shape.',
      },
    ],
    catImage: '/cats/orindas-vegetarian-scallops-scratchboard-cat.webp',
    catAlt: 'A scratchboard illustration of a gray tabby eyeing a golden tomato',
    ingredients: [
      {
        amount: 12,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'mixed mushrooms, including oyster and shiitake',
      },
      { item: 'Olive oil, for sautéing' },
      { item: 'Soy sauce, a splash to season the mushrooms' },
      {
        amount: 3,
        unit: 'small eggplant',
        pluralUnit: 'small eggplants',
        item: '(peeled and thinly sliced)',
      },
      { item: 'Kosher salt, for lightly dusting the eggplant' },
      {
        amount: 6,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'butter',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'sweet smoked paprika',
        approximate: true,
      },
      { amount: 36, unit: 'ounce', pluralUnit: 'ounces', item: 'fresh linguine' },
      {
        amount: 16,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'golden grape or cherry tomatoes',
        approximate: true,
      },
      {
        amount: 6,
        unit: 'ounce',
        pluralUnit: 'ounces',
        item: 'shaved Parmesan, divided',
        approximate: true,
      },
    ],
    steps: [
      {
        title: 'Cut and salt the scallops',
        text: 'Peel the eggplants, trim any blemishes, and slice them into thin rounds. Leave the rounds whole for large scallops or quarter them for small ones. Remove as many seeds as you like. Save the skins and seedy centers for Dad’s Leftover Baba Ganoush. Lightly dust the scallops with kosher salt and let sit for about 30 minutes.',
      },
      {
        title: 'Brown the mushrooms',
        text: 'Thinly slice the mushroom medley. Sauté in a little olive oil until the mushrooms cook down and become tender, with some crisp edges. Season with a splash of soy sauce and set aside, leaving the browned bits in the pan.',
      },
      {
        title: 'Cook the eggplant in butter',
        text: 'Melt the butter in the mushroom pan. Cook the eggplant in the butter until golden, turning the pieces and loosening the browned mushroom bits as you go. Toss with the sweet smoked paprika at the end, then set aside.',
      },
      {
        title: 'Cook the pasta and blister the tomatoes',
        text: 'Cook the linguine according to the package directions. Meanwhile, cook the tomatoes whole in a hot pan for about 3 minutes on each of two sides, about 6 minutes total. They should be warm and lightly blistered while still holding their shape.',
      },
      {
        title: 'Toss and finish with Parmesan',
        text: 'Combine the tomatoes, mushrooms, and eggplant. Scatter half the Parmesan over them and cover while the pasta finishes. Drain the linguine, toss it with the toppings in a large serving bowl, and finish with the remaining Parmesan.',
      },
    ],
    houseNote: {
      title: 'For a vegetarian version',
      text: 'Choose a Parmesan-style cheese made with vegetarian rennet.',
    },
    familyNote: {
      title: 'Orinda’s notes for next time',
      text: 'The mushrooms were her favorite, and there was plenty of umami. She recommends taking out as many eggplant seeds as possible and adding the tomatoes at the end so they just warm through.',
    },
  },
  {
    slug: 'dads-leftover-baba-ganoush',
    title: 'Dad’s Leftover Baba Ganoush',
    description:
      'A mildly spicy eggplant dip made from the skins and seedy centers left over from Orinda’s vegetarian scallops, with tahini, lemon, and garlic chili crisp.',
    author: 'Dad',
    yield: 'One small bowl',
    yieldRange: [1, 1],
    yieldUnit: 'small bowl',
    yieldPluralUnit: 'small bowls',
    added: 'November 25, 2026',
    updated: 'November 25, 2026',
    section: 'Appetizers',
    meals: ['Appetizers'],
    commonIngredients: [
      'Eggplant',
      'Tahini',
      'Lemon',
      'Garlic chili crisp',
      'Soy sauce',
      'Olive oil',
    ],
    badges: ['Dad’s recipe'],
    heroImage: '/photos/dads-leftover-baba-ganoush-finished.webp',
    heroAlt: 'Finished eggplant dip with dark specks of peel in an orange bowl',
    photos: [
      {
        src: '/photos/dads-leftover-baba-ganoush-eggplant.webp',
        alt: 'Eggplant skins and seedy centers softening in a steaming pan',
        caption: 'Cook the skins and centers until they are soft enough to mash.',
      },
      {
        src: '/photos/dads-leftover-baba-ganoush-tahini.webp',
        alt: 'Tahini, lemon juice, and garlic chili crisp in a food processor',
        caption: 'Tahini, lemon juice, and garlic chili crisp go into the food processor.',
      },
    ],
    catImage: '/cats/dads-leftover-baba-ganoush-cut-paper-cat.webp',
    catAlt: 'A cut-paper calico cat curled beside a strip of purple eggplant peel',
    ingredients: [
      {
        amount: 3,
        unit: 'small eggplant',
        pluralUnit: 'small eggplants',
        item: '(skins and seedy centers only)',
      },
      {
        amount: 2,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'olive oil, plus more to adjust the consistency',
        approximate: true,
      },
      { item: 'Soy sauce, a splash to deglaze the pan' },
      { amount: 1, unit: 'lemon', pluralUnit: 'lemons', item: '(juiced)' },
      {
        amount: 1.5,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'jarred garlic chili crisp',
      },
      { amount: 3, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'tahini' },
      { item: 'Chips, for serving' },
    ],
    steps: [
      {
        title: 'Cook the eggplant until very soft',
        text: 'Heat the olive oil in the pan used for Orinda’s Vegetarian Scallops. Add the eggplant skins and seedy centers and cook for about 15 minutes, stirring occasionally, until very soft and mashable.',
      },
      {
        title: 'Deglaze with soy sauce',
        text: 'Splash in a little soy sauce and scrape up the browned bits. Transfer the eggplant and everything you scraped from the pan to a food processor.',
      },
      {
        title: 'Blend until smooth',
        text: 'Add the lemon juice, garlic chili crisp, and tahini. Process until the skins are finely broken down, stopping to scrape the bowl as needed. Dad’s batch took about 10 to 15 minutes of blending. Add just enough olive oil to get a smooth, dippable consistency and blend again.',
      },
      {
        title: 'Chill and serve',
        text: 'Refrigerate for about 45 minutes to let the flavors come together. Serve with chips for dipping.',
      },
    ],
    houseNote: {
      title: 'Use the scallop pan',
      text: 'The browned mushroom bits, soy sauce, and sweet smoked paprika left in the pan season the dip as the eggplant cooks.',
    },
    familyNote: {
      title: 'The family tasting verdict',
      text: '“Fancy hummus” was the comparison at the table. When Dad asked about the umami, “aggressive” got a yes.',
    },
  },
  {
    slug: 'charlottes-thanksgiving-pumpkin-pie',
    title: 'Charlotte’s Thanksgiving Pumpkin Pie',
    description:
      'A brown sugar and spice custard made with pumpkins from Grandma’s garden, baked in a fork-crimped crust.',
    author: 'Charlotte',
    yield: '1 deep-dish 9-inch pie (8–10 slices)',
    yieldRange: [1, 1],
    yieldUnit: 'pie',
    yieldPluralUnit: 'pies',
    added: 'November 25, 2026',
    updated: 'November 25, 2026',
    section: 'Desserts',
    meals: ['Thanksgiving'],
    commonIngredients: [
      'Pumpkin',
      'Eggs',
      'Brown sugar',
      'Milk',
      'Butter',
      'Cinnamon',
    ],
    badges: ['Thanksgiving'],
    heroImage: '/photos/charlottes-thanksgiving-pumpkin-pie-finished.webp',
    heroAlt:
      'Charlotte’s pumpkin pie with a golden fork-crimped crust cooling on a wire rack',
    photos: [
      {
        src: '/photos/charlottes-pumpkin-pie-garden-pumpkins.webp',
        alt: 'Two whole orange pumpkins with their stems intact',
        caption: 'Two sweet pumpkins from Grandma’s garden.',
      },
      {
        src: '/photos/charlottes-pumpkin-pie-roasted-pumpkins.webp',
        alt: 'Roasted pumpkin halves cooling on a yellow plate',
        caption: 'Roast the halves until the flesh is soft.',
      },
      {
        src: '/photos/charlottes-pumpkin-pie-processor.webp',
        alt: 'Roasted pumpkin flesh in a food processor',
        caption: 'Peel the cooled pumpkin and blend the flesh until smooth.',
      },
      {
        src: '/photos/charlottes-pumpkin-pie-crust.webp',
        alt: 'Unbaked pie shell with a fork-crimped rim and small holes in the bottom',
        caption: 'Crimp the rim and prick the base with a fork.',
      },
    ],
    catImage: '/cats/charlottes-pumpkin-pie-engraving-cat.webp',
    catAlt: 'A sepia engraving of a tortoiseshell cat watching a small pumpkin',
    ingredients: [
      {
        amount: 1,
        unit: 'unbaked 9-inch pie crust',
        pluralUnit: 'unbaked 9-inch pie crusts',
        item: 'for a deep-dish pie plate',
      },
      {
        amount: 425,
        unit: 'g',
        item: 'homemade pumpkin purée, from small sweet pumpkins',
      },
      { amount: 3, item: 'large eggs' },
      {
        amount: 1.25,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'packed brown sugar',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'cornstarch',
      },
      { amount: 0.5, unit: 'teaspoon', pluralUnit: 'teaspoons', item: 'salt' },
      {
        amount: 1.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground cinnamon',
      },
      {
        amount: 0.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground ginger',
      },
      {
        amount: 0.25,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground nutmeg',
      },
      {
        amount: 0.125,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'ground cloves',
      },
      { amount: 0.75, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      { amount: 0.25, unit: 'cup', pluralUnit: 'cups', item: 'butter, melted' },
    ],
    steps: [
      {
        title: 'Roast the pumpkins',
        text: 'Heat the oven to 350°F. Halve two small sweet pumpkins, scoop out the seeds and strings, and place the halves cut side down on a rimmed baking sheet. Roast for about an hour, until the flesh is soft.',
      },
      {
        title: 'Make the purée',
        text: 'Let the pumpkin cool until you can handle it. Remove the skins and blend the flesh until smooth. If the purée looks watery, blot it lightly before weighing it for the filling.',
      },
      {
        title: 'Par-bake the crust',
        text: 'Raise the oven to 375°F. Fit the dough into a deep 9-inch pie plate and crimp the rim with a fork. Line the shell with parchment and fill it with pie weights or dry beans. Bake for 10 minutes, lift out the parchment and weights, then prick the bottom with a fork. Bake another 7 to 8 minutes, until the base just begins to color.',
      },
      {
        title: 'Whisk the filling',
        text: 'Whisk the pumpkin purée, eggs, and brown sugar together. Whisk in the cornstarch, salt, and ground spices. Stir the melted butter into room-temperature milk, then whisk it into the pumpkin mixture until smooth.',
      },
      {
        title: 'Bake until the center barely jiggles',
        text: 'Pour the filling into the warm crust, leaving room at the rim. Bake at 375°F for about 55 to 60 minutes, checking from 50 minutes onward. Gently nudge the pan. The pie is ready when the filling is set and only a small spot at the center barely jiggles. Shield the crust with foil if it browns early.',
      },
      {
        title: 'Cool before slicing',
        text: 'Set the pie on a wire rack to cool, then chill it in the refrigerator until the filling is firm enough to slice.',
      },
    ],
    houseNote: {
      title: 'Recipe inspiration',
      text: 'The Great Pumpkin Pie Recipe from Sally’s Baking.',
    },
    familyNote: {
      title: 'Grandma’s pumpkins, Mom’s jiggle test',
      text: 'Charlotte’s secret is purée made from the sweet pumpkins Grandma grew. When it’s time to check the pie, ask Mom for the jiggle test.',
    },
  },
  {
    slug: 'great-grandma-ednas-lemon-meringue-pie',
    title: 'Great Grandma Edna’s Lemon Meringue Pie',
    description:
      'Fresh lemon juice and zest make a bright custard under a crown of golden meringue.',
    author: 'Edna',
    yield: '1 9-inch pie',
    yieldRange: [1, 1],
    yieldUnit: 'pie',
    yieldPluralUnit: 'pies',
    added: 'November 26, 2026',
    updated: 'November 26, 2026',
    section: 'Desserts',
    meals: ['Thanksgiving'],
    commonIngredients: ['Lemon', 'Eggs', 'Butter', 'Sugar', 'Cornstarch'],
    badges: ['Thanksgiving'],
    heroImage: '/photos/ednas-lemon-meringue-pie-finished.webp',
    heroAlt: 'Lemon meringue pie on a cooling rack with lightly toasted peaks',
    photos: [
      {
        src: '/photos/ednas-lemon-meringue-pie-zest.webp',
        alt: 'Freshly grated lemon zest in a small white bowl',
        caption: 'Fresh lemon zest goes into the filling with the juice.',
      },
      {
        src: '/photos/ednas-lemon-meringue-pie-thickening.webp',
        alt: 'Thickened cornstarch mixture in a stainless steel saucepan',
        caption:
          'Cook the sugar and cornstarch until the mixture thickens and bubbles.',
      },
      {
        src: '/photos/ednas-lemon-meringue-pie-filled-shell.webp',
        alt: 'Glossy yellow lemon filling in a baked pie shell',
        caption: 'Pour the lemon filling into the baked shell while it’s hot.',
      },
      {
        src: '/photos/ednas-lemon-meringue-pie-whipped-meringue.webp',
        alt: 'Glossy meringue around the whisk of a stand mixer',
        caption: 'Beat until the meringue holds stiff, glossy peaks.',
      },
    ],
    catImage: '/cats/ednas-lemon-meringue-pie-lithograph-cat.webp',
    catAlt: 'A green and yellow print of a cat beside a whisk and a lemon half',
    ingredients: [
      {
        amount: 1,
        unit: 'pie shell',
        pluralUnit: 'pie shells',
        item: '(9-inch, fully baked)',
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'granulated sugar for the filling',
      },
      { amount: 1 / 3, unit: 'cup', pluralUnit: 'cups', item: 'cornstarch' },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'additional cornstarch',
      },
      { amount: 1.5, unit: 'cup', pluralUnit: 'cups', item: 'water' },
      { amount: 3, item: 'egg yolks for the filling' },
      {
        amount: 3,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'butter',
      },
      {
        amount: 2,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'finely grated lemon zest',
      },
      {
        amount: 0.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'fresh lemon juice',
      },
      { amount: 3, item: 'egg whites for the meringue' },
      {
        amount: 0.25,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'cream of tartar',
      },
      {
        amount: 6,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'granulated sugar for the meringue',
      },
      {
        amount: 0.5,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'vanilla extract',
      },
    ],
    steps: [
      {
        title: 'Get the shell and eggs ready',
        text: 'Start with a fully baked pie shell and heat the oven to 400°F. Separate the eggs. Lightly beat the yolks in one bowl and put the whites in a clean, dry mixer bowl.',
      },
      {
        title: 'Thicken the filling',
        text: 'Whisk the filling sugar and both measures of cornstarch together in a saucepan. Add the water gradually, whisking until smooth. Stir over medium heat until the mixture thickens and bubbles, then keep it boiling for 1 minute while you stir.',
      },
      {
        title: 'Temper the yolks and add the lemon',
        text: 'Slowly whisk about half of the hot mixture into the yolks. Whisk it back into the saucepan and bring it to a boil again, stirring for 1 minute. Take the pan off the heat and stir in the butter, lemon zest, and lemon juice. Cover to keep the filling hot.',
      },
      {
        title: 'Beat the meringue to stiff peaks',
        text: 'Whip the whites with the cream of tartar until foamy. Beat in the meringue sugar a spoonful at a time. Keep whipping until the meringue is glossy and the peaks stand upright when you lift the whisk. Beat in the vanilla.',
      },
      {
        title: 'Top the pie and brown the peaks',
        text: 'Pour the hot filling into the shell. Spoon the meringue over it right away and spread it all the way to the pastry so it seals against the rim. Lift the back of a spoon to make peaks. Bake for about 10 minutes, until the tips are light golden and the meringue reaches 160°F.',
      },
      {
        title: 'Let the pie set',
        text: 'Cool the pie on a wire rack away from drafts, then refrigerate until the filling is set. Serve chilled.',
      },
    ],
    houseNote: {
      title: 'Seal the edges',
      text: 'Spread the meringue to the crust while the filling is hot. That helps keep the topping from pulling away as it bakes.',
    },
    familyNote: {
      title: 'Two pies for Thanksgiving',
      text: 'We started with the well-used cookbook recipe and doubled the batch to make two pies, whipping the meringue until the peaks stood up on their own.',
    },
  },
  {
    slug: 'mediterranean-leg-of-lamb-stew',
    title: 'Mediterranean Leg of Lamb Stew',
    description:
      'Browned lamb, russet potatoes, and shallots slow-cooked in red wine with smoked paprika and oregano, then finished with tomato sauce.',
    author: 'Bennett',
    yield: 'About 6–8 servings',
    yieldRange: [6, 8],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'December 2, 2026',
    updated: 'December 2, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Lamb',
      'Shallots',
      'Onion',
      'Russet potatoes',
      'Red wine',
      'Smoked paprika',
      'Oregano',
      'Tomato sauce',
    ],
    badges: ['Slow cooker'],
    heroImage: '/photos/mediterranean-leg-of-lamb-stew-finished.webp',
    heroAlt:
      'Lamb and potato stew on a plate with pasta, Parmesan, and steamed broccoli',
    photos: [
      {
        src: '/photos/mediterranean-leg-of-lamb-stew-slow-cooker.webp',
        alt: 'Chunks of lamb and russet potato in tomato sauce in the slow cooker',
        caption:
          'The finished stew, with tender lamb and potatoes in the tomato sauce.',
      },
    ],
    catImage: '/cats/mediterranean-leg-of-lamb-stew-red-chalk-cat.webp',
    catAlt:
      'A red-chalk drawing of a tabby peeking over the counter beside a slow cooker',
    ingredients: [
      { amount: 0.5, item: 'boneless leg of lamb, excess fat trimmed' },
      {
        amount: 7,
        item: 'medium to large shallots, peeled and halved',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'medium yellow onion',
        pluralUnit: 'medium yellow onions',
        item: '(chopped)',
      },
      {
        amount: 1.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'red wine',
        approximate: true,
      },
      {
        amount: 5,
        item: 'medium to large Idaho russet potatoes, peeled and cut into chunks',
      },
      { item: 'Kosher salt and black pepper, to taste' },
      {
        amount: 2,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'smoked paprika',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'oregano',
        approximate: true,
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'lemon juice',
        approximate: true,
      },
      {
        amount: 0.5,
        unit: 'jar',
        pluralUnit: 'jars',
        item: 'of Rao’s tomato sauce',
      },
      {
        item: 'Cooked pasta, grated Parmesan, and steamed broccoli, for serving',
      },
    ],
    steps: [
      {
        title: 'Brown the lamb',
        text: 'Trim the excess fat and cut the lamb into rough chunks. Brown in a large pan, seasoning with kosher salt and black pepper as it cooks. Allow 3–4 minutes per side, about 10 minutes total, until well browned.',
      },
      {
        title: 'Layer the shallots and potatoes',
        text: 'While the lamb browns, set the slow cooker to low. Add the peeled, halved shallots, chopped onion, and red wine. Layer the peeled potato chunks on top and sprinkle them lightly with kosher salt.',
      },
      {
        title: 'Season the lamb and cook on low',
        text: 'Toss the browned lamb with the smoked paprika and oregano until evenly coated. Layer it over the potatoes and pour the lemon juice over the lamb. Cover and cook on low all day, until the lamb and potatoes are tender. Check the liquid level during cooking so the stew does not dry out.',
      },
      {
        title: 'Finish with tomato sauce',
        text: 'Stir in the Rao’s tomato sauce near the end and let it warm through. The sauce should coat the lamb and potatoes and give the pot a stew-like consistency.',
      },
    ],
    familyNote: {
      title: 'At the table',
      text: 'We served the stew with pasta, grated Parmesan, and steamed broccoli.',
    },
  },
  {
    slug: 'lamb-ragu',
    title: 'Lamb Ragù',
    description:
      'Coarsely ground leg of lamb simmered with tomatoes, white wine, and chicken stock, finished with orange zest and served over homemade linguine.',
    author: 'Bennett',
    yield: 'About 8–10 servings',
    yieldRange: [8, 10],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'December 2, 2026',
    updated: 'December 2, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Lamb',
      'Onion',
      'Celery',
      'Parsley',
      'Tomatoes',
      'White wine',
      'Chicken stock',
      'Orange zest',
      'Linguine',
      'Parmesan',
    ],
    badges: [],
    heroImage: '/photos/lamb-ragu-finished.webp',
    heroAlt:
      'Homemade linguine topped with lamb ragù and freshly grated Parmesan',
    photos: [
      {
        src: '/photos/lamb-ragu-grinder.webp',
        alt: 'Coarsely ground lamb coming through a stand mixer’s metal grinder plate',
        caption:
          'Use the coarsest grinder plate to give the sauce some texture.',
      },
      {
        src: '/photos/lamb-ragu-simmering.webp',
        alt: 'Ground lamb, diced tomatoes, and chopped greens simmering in a blue Dutch oven',
        caption: 'Celery and parsley go in with the tomatoes after the wine.',
      },
      {
        src: '/photos/lamb-ragu-reduced.webp',
        alt: 'Thick, reduced lamb ragù with a ladle in the pot',
        caption:
          'Simmer until the liquid reduces by about half and the sauce holds together on a spoon.',
      },
    ],
    catImage: '/cats/lamb-ragu-ceramic-tile-cat.webp',
    catAlt:
      'A cobalt-blue ceramic-style cat looking at a curl of orange peel and a sprig of parsley',
    ingredients: [
      {
        amount: 2.5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'boneless leg of lamb, coarsely ground',
        approximate: true,
      },
      { amount: 2, item: 'medium onions, finely chopped' },
      {
        amount: 1,
        unit: 'teaspoon',
        pluralUnit: 'teaspoons',
        item: 'salt, plus more to taste',
        approximate: true,
      },
      { amount: 1, unit: 'cup', pluralUnit: 'cups', item: 'dry white wine' },
      {
        amount: 2,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'finely chopped celery and winter parsley, combined',
        approximate: true,
      },
      {
        amount: 1,
        unit: '6-ounce can',
        pluralUnit: '6-ounce cans',
        item: 'of tomato paste',
      },
      {
        amount: 2,
        unit: '14½-ounce can',
        pluralUnit: '14½-ounce cans',
        item: 'of diced tomatoes',
      },
      {
        amount: 1,
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'coarsely ground black pepper',
        approximate: true,
      },
      {
        amount: 2.5,
        unit: 'cup',
        pluralUnit: 'cups',
        item: 'chicken stock, preferably homemade',
        approximate: true,
      },
      {
        range: [1, 1.5],
        unit: 'tablespoon',
        pluralUnit: 'tablespoons',
        item: 'orange zest',
      },
      { item: 'Homemade linguine and freshly grated Parmesan, for serving' },
    ],
    steps: [
      {
        title: 'Grind the lamb and chop the onions',
        text: 'Run the lamb through the KitchenAid meat grinder fitted with its coarsest plate. Chop the onions fairly small and mix them with the ground lamb.',
      },
      {
        title: 'Brown the lamb and onions',
        text: 'Brown the lamb and onions together in a large pot with the initial salt. If too much liquid collects and the meat starts steaming, spoon off the excess so the lamb can brown.',
      },
      {
        title: 'Deglaze with white wine',
        text: 'Pour the dry white wine into the pot and scrape up the browned bits. Stir in the finely chopped celery and parsley, then add the tomato paste, diced tomatoes, black pepper, and chicken stock. Season with salt to taste.',
      },
      {
        title: 'Reduce and finish with orange zest',
        text: 'Simmer uncovered for about 45 minutes, until the liquid has reduced by about half. Stir in the orange zest near the end. Serve over homemade linguine with freshly grated Parmesan.',
      },
    ],
    houseNote: {
      title: 'Use regular celery next time',
      text: 'Cutting celery was a little bitter in this batch. Finely chopped regular celery is the better choice alongside the winter parsley.',
    },
    familyNote: {
      title: 'From the stove',
      text: 'We used a Costco leg of lamb and added the liquid spooned off during browning to the chicken stock already simmering on the stove. Some of that stock went right back into the ragù.',
    },
  },
  {
    slug: 'hot-pot-at-home',
    title: 'Hot Pot at Home',
    description:
      'Thinly sliced beef, shrimp, and mushrooms in a tomato hot pot broth with napa cabbage and rice on the side.',
    author: 'Dad',
    yield: 'About 5–6 servings',
    yieldRange: [5, 6],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'December 6, 2026',
    updated: 'December 6, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: [
      'Beef',
      'Shrimp',
      'Mushrooms',
      'Green onions',
      'Napa cabbage',
      'Chicken stock',
      'Hot pot soup base',
      'Rice',
    ],
    badges: ['Dad’s recipe'],
    heroImage: '/photos/hot-pot-at-home-finished.webp',
    heroAlt: 'A bowl of tomato hot pot with beef, shrimp, mushrooms, and greens beside a bowl of white rice',
    photos: [
      {
        src: '/photos/hot-pot-at-home-mushrooms.webp',
        alt: 'Roughly chopped baby bella mushrooms in a blue Dutch oven',
        caption: 'Start with the baby bellas and a splash of soy sauce.',
      },
      {
        src: '/photos/hot-pot-at-home-green-onions.webp',
        alt: 'One-inch pieces of green onion stirred into the steaming mushrooms',
        caption: 'Stir in the green onions once the mushrooms have released some moisture.',
      },
      {
        src: '/photos/hot-pot-at-home-soup-base.webp',
        alt: 'Haidilao tomato hot pot soup base packet',
        caption: 'Dad stirred Haidilao tomato hot pot soup base into homemade chicken stock.',
      },
      {
        src: '/photos/hot-pot-at-home-shrimp.webp',
        alt: 'Kirkland Signature bag of raw, peeled, deveined, tail-off shrimp',
        caption: 'The frozen shrimp used here were 31–40 per pound, with the tails removed.',
      },
      {
        src: '/photos/hot-pot-at-home-beef.webp',
        alt: 'A tray of very thinly sliced beef for shabu-shabu',
        caption: 'Costco’s unseasoned shabu-shabu beef is sliced thin enough to cook quickly in the broth.',
      },
    ],
    catImage: '/cats/hot-pot-at-home-linocut-cat.webp',
    catAlt: 'A linocut-style cat watching steam curl above a red ceramic hot pot',
    ingredients: [
      { item: 'Baby bella mushrooms, roughly chopped' },
      { item: 'Soy sauce, a splash for the mushrooms and more to taste' },
      {
        amount: 2,
        unit: 'large handful',
        pluralUnit: 'large handfuls',
        item: 'of green onions, roots and tips trimmed and cut into 1-inch pieces',
        approximate: true,
      },
      { item: 'Homemade chicken stock, using the soup base packet’s suggested liquid amount' },
      { amount: 1, unit: 'packet', pluralUnit: 'packets', item: 'of hot pot soup base, such as Haidilao tomato' },
      {
        amount: 1,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'of frozen raw shrimp, peeled and deveined with tails removed',
        approximate: true,
      },
      {
        amount: 1.5,
        unit: 'pound',
        pluralUnit: 'pounds',
        item: 'of unseasoned, very thinly sliced beef, such as Costco’s shabu-shabu beef',
        approximate: true,
      },
      { amount: 1, unit: 'handful', pluralUnit: 'handfuls', item: 'of chopped napa cabbage' },
      { item: 'Cooked rice, for serving' },
      { item: 'Hot sauce, extra soy sauce, or salt, to taste at the table' },
    ],
    steps: [
      {
        title: 'Sweat the mushrooms',
        text: 'Cook the baby bellas in a large pot over medium heat with a splash of soy sauce until they release some moisture. Stir in the green onions.',
      },
      {
        title: 'Make the broth',
        text: 'Pour in the homemade chicken stock, stir in the hot pot soup base, and bring the broth to a simmer.',
      },
      {
        title: 'Simmer the shrimp and beef',
        text: 'Add the shrimp straight from the freezer, then add the beef, separating the thin slices as they go in. Bring the broth back to a simmer and cook until the beef is cooked through and the shrimp are opaque throughout.',
      },
      {
        title: 'Add the napa and serve',
        text: 'Stir in the chopped napa cabbage at the end and let it wilt briefly. Taste the broth and adjust with soy sauce. Serve with rice on the side and let everyone season their own bowl with hot sauce, soy sauce, or salt.',
      },
    ],
    houseNote: {
      title: 'Tomato for the table',
      text: 'Dad likes the spicy soup bases, but tomato works for the whole table. He adds hot sauce to his own bowl. He likes to sweat the baby bellas first. Other mushrooms can go straight into the broth.',
    },
    familyNote: {
      title: 'Cook it at the table',
      text: 'Keep the broth simmering in a tabletop hot pot or an open Instant Pot on Sauté. Everyone can add their own ingredients in small batches and let them cook through before serving. Use separate utensils for handling raw ingredients and serving cooked food. Try extra mushrooms, any greens you like, or a mix of seafood.',
    },
  },
  {
    slug: 'mini-broccoli-cheddar-quiches',
    title: 'Mini Broccoli Cheddar Quiches',
    description: 'Six crustless quiches baked in buttered ramekins, with softened onions and broccoli between two layers of sharp cheddar.',
    author: 'Dad',
    yield: '6 mini quiches',
    yieldRange: [6, 6],
    yieldUnit: 'mini quiche',
    yieldPluralUnit: 'mini quiches',
    added: 'December 13, 2026',
    updated: 'December 13, 2026',
    section: 'Breakfast',
    meals: ['Breakfast', 'Brunch'],
    commonIngredients: ['Eggs', 'Milk', 'Broccoli', 'Onion', 'Cheddar cheese', 'Tomatoes'],
    badges: ['Dad’s recipe', 'Crustless'],
    heroImage: '/photos/mini-quiches-finished.webp',
    heroAlt: 'A golden broccoli quiche in a blue ramekin topped with four red tomato petals',
    photos: [
      {
        src: '/photos/mini-quiches-vegetables.webp',
        alt: 'Finely chopped broccoli and diced onion cooking in a skillet',
        caption: 'Cook the vegetables until the bottom of the pan looks dry.',
      },
      {
        src: '/photos/mini-quiches-cheddar.webp',
        alt: 'Ramekins lined with shredded cheddar beside a bowl of whisked eggs and milk',
        caption: 'Two tablespoons of cheddar go into each buttered ramekin first.',
      },
      {
        src: '/photos/mini-quiches-oven.webp',
        alt: 'Six blue and white ramekins on a baking sheet in the oven',
        caption: 'One baking sheet makes it easy to turn all six at once.',
      },
    ],
    catImage: '/cats/mini-quiches.webp',
    catAlt: 'A paper collage of a tuxedo cat peering over a quiche',
    ingredients: [
      { amount: 1.5, approximate: true, unit: 'cup', pluralUnit: 'cups', item: 'finely diced onion' },
      { amount: 1, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'butter, plus more for the ramekins' },
      { item: 'A dash of olive oil' },
      { item: 'Kosher salt, for the onions and eggs' },
      { amount: 2, unit: 'cup', pluralUnit: 'cups', item: 'very finely shredded broccoli crowns, thick stems discarded' },
      { amount: 6, item: 'eggs' },
      { amount: 2, unit: 'cup', pluralUnit: 'cups', item: 'milk' },
      { item: 'Black pepper, to taste' },
      { amount: 18, approximate: true, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'shredded sharp cheddar, divided' },
      { item: 'Small tomatoes, for garnish' },
    ],
    steps: [
      { title: 'Butter the ramekins', text: 'Preheat the convection oven to 350°F. Butter the bottom and sides of each ramekin and set them on a baking sheet.' },
      { title: 'Soften the vegetables', text: 'Melt the butter with a dash of olive oil in a skillet over medium heat. Add the onion and a pinch of kosher salt. Cook until soft. Stir in the broccoli and cook until tender and the liquid has evaporated.' },
      { title: 'Whisk the custard', text: 'Whisk the eggs and milk with another pinch of kosher salt and some black pepper.' },
      { title: 'Layer the filling', text: 'Put 2 tablespoons of cheddar in the bottom of each ramekin. Divide the vegetables evenly among them, leaving any liquid behind. Pour the custard evenly over the vegetables and top each with about 1 tablespoon of cheddar.' },
      { title: 'Bake and rotate', text: 'Bake for 20 minutes, rotate the baking sheet, and bake for 5 more minutes. Check the centers with a skewer. If you see runny egg, keep baking until the centers are set and any juices run clear.' },
      { title: 'Add the tomato flowers', text: 'Let the quiches rest for 5 minutes. Cut the tomatoes into little flower shapes and set one flower on each quiche just before serving.' },
    ],
    familyNote: { title: 'Dad’s December batch', text: 'I upped the milk to two cups this time. Six eggs, six ramekins, and a little tomato flower on each one.' },
  },
  {
    slug: 'winter-chili',
    title: 'Winter Chili over Roasted Sweet Potatoes',
    description: 'A rich, mild sausage chili with black beans, red kidney beans and chickpeas, spooned over sweet potatoes roasted until tender.',
    author: 'Dad',
    yield: 'About 8–10 servings',
    yieldRange: [8, 10],
    yieldUnit: 'serving',
    yieldPluralUnit: 'servings',
    added: 'December 14, 2026',
    updated: 'December 14, 2026',
    section: 'Dinner',
    meals: ['Dinner'],
    commonIngredients: ['Sweet potatoes', 'Sausage', 'Onion', 'Black beans', 'Kidney beans', 'Chickpeas', 'Garbanzo beans', 'Tomatoes', 'Cheese', 'Green beans'],
    badges: ['Dad’s recipe', 'Mild'],
    heroImage: '/photos/winter-chili-finished.webp',
    heroAlt: 'Sausage and bean chili spooned over golden sweet potato wedges with green beans on the side',
    photos: [
      {
        src: '/photos/winter-chili-potatoes.webp',
        alt: 'Two trays of quartered sweet potatoes roasting in the oven',
        caption: 'Five pounds of sweet potatoes took two trays.',
      },
      {
        src: '/photos/winter-chili-sausage.webp',
        alt: 'Crumbled sausage cooking with diced onion in a deep pot',
        caption: 'We started with nine patties and broke them up with a spatula.',
      },
      {
        src: '/photos/winter-chili-spices.webp',
        alt: 'Worcestershire sauce, oregano, smoked paprika, seasoned pepper and dark chili powder',
        caption: 'Two tablespoons each of oregano, smoked paprika and chili powder.',
      },
      {
        src: '/photos/winter-chili-pot.webp',
        alt: 'A wooden spoon resting in a pot of thick chili with whole beans and chickpeas',
        caption: 'Once the beans go in, go easy with the spoon.',
      },
    ],
    catImage: '/cats/winter-chili.webp',
    catAlt: 'A curled-up blue cat beside a sweet potato wedge in a winter block print',
    ingredients: [
      { amount: 5, unit: 'pound', pluralUnit: 'pounds', item: 'of sweet potatoes, peeled and quartered lengthwise' },
      { item: 'A little olive oil for the potatoes and the onion' },
      { item: 'Kosher salt for the potatoes' },
      { amount: 1.5, unit: 'medium onion', pluralUnit: 'medium onions', item: 'diced' },
      { amount: 1, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'butter' },
      { amount: 1.5, unit: 'pound', pluralUnit: 'pounds', item: 'of unseasoned sausage', approximate: true },
      { amount: 1, unit: 'can', pluralUnit: 'cans', item: 'black beans, drained and rinsed' },
      { amount: 1, unit: 'can', pluralUnit: 'cans', item: 'light red kidney beans, drained and rinsed' },
      { amount: 2, unit: 'can', pluralUnit: 'cans', item: 'chickpeas (garbanzo beans), drained and rinsed' },
      { amount: 1, unit: 'can', pluralUnit: 'cans', item: 'diced tomatoes with their juice' },
      { amount: 2, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'dried oregano' },
      { amount: 2, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'dark red chili powder' },
      { amount: 2, unit: 'tablespoon', pluralUnit: 'tablespoons', item: 'smoked paprika' },
      { amount: 2, unit: 'teaspoon', pluralUnit: 'teaspoons', item: 'Lea & Perrins Worcestershire sauce', approximate: true },
      { amount: 1, unit: 'teaspoon', pluralUnit: 'teaspoons', item: 'Penzeys California Seasoned Pepper' },
      { item: 'A little shredded cheese for the top' },
      { item: 'Green beans to serve alongside' },
    ],
    steps: [
      { title: 'Start the sweet potatoes', text: 'Preheat the convection oven to 400°F. Toss the sweet potatoes lightly with olive oil and a little kosher salt. Spread them out on baking sheets. Roast for 20 minutes, turn the wedges and roast for about 20 minutes more, until tender all the way through.' },
      { title: 'Soften the onion', text: 'As soon as the potatoes go in, melt the butter with a little olive oil in a 6-quart pot over medium heat. Add the diced onion and cook until soft.' },
      { title: 'Brown the sausage', text: 'Add the sausage and break it up with a spatula. Cook until lightly browned on all sides and cooked through. Leave the little bit of rendered fat in the pot.' },
      { title: 'Keep the beans whole', text: 'Add the rinsed beans and chickpeas, the tomatoes and their juice, the oregano, chili powder, smoked paprika, Worcestershire sauce and seasoned pepper. Stir gently to distribute the seasonings without mashing the beans.' },
      { title: 'Finish together', text: 'Turn the heat down very low and let the chili barely simmer for about 20 minutes, just long enough to heat the beans through. The potatoes should be ready about the same time.' },
      { title: 'Serve', text: 'Spoon the chili over the sweet potato wedges, sprinkle with a little shredded cheese and serve with green beans on the side.' },
    ],
    familyNote: {
      title: 'Dad’s winter chili',
      text: 'We used nine sausage patties, about a pound and a half in all. With all that chili powder and smoked paprika, the chili was warm and rich and not at all spicy.',
    },
  },
];

export const dadsFrenchToast = recipes[0];
export const classicCrepes = recipes[1];
export const orindasHoneyGoatCheese = recipes[2];
export const momsRoastedOkra = recipes[3];
export const momsToasties = recipes[4];
export const dadsLambGyros = recipes[5];
export const eggMcDad = recipes[6];
export const dadsBakedTofuBites = recipes[7];
export const momsBurnedBroccoli = recipes[8];
export const dadsTroutTwoWays = recipes[9];
export const valensRice = recipes[10];
export const greatGrandmaEdnasSteakSandwiches = recipes[11];
export const brentwoodCheesesteakALaValen = recipes[12];
export const homemadeVanilla = recipes[13];
export const valensCookieCake = recipes[14];
export const tennesseeThaiBasilCurry = recipes[15];
export const shiitakeVeggieDumplings = recipes[16];
export const momsBreakfastBurrito = recipes[17];
export const simplyAmazingShrimpScampi = recipes[18];
export const teriyakiMushroomPorkDumplings = recipes[19];
export const sweetShrimpAndPorkDumplings = recipes[20];
export const dadsFamousPizzaDogs = recipes[21];
export const impossiblyGoodCheeseburgerBuns = recipes[22];
export const endOfSeasonBeefAndOkraStew = recipes[23];
export const eggWhiteCrepe = recipes[24];
export const quickSmokedSausage = recipes[25];
export const steamedAsparagus = recipes[26];
export const momsMashedPotatoes = recipes[27];
export const shortGrainStirFryRice = recipes[28];
export const pinkFishAndPineapple = recipes[29];
export const blisteredCherryTomatoes = recipes[30];
export const tennesseePotatoesAGratin = recipes[31];
export const pascalsNearlyHomemadeTacos = recipes[32];
export const baconExactlyHowYouWantIt = recipes[33];
export const breakfastSkilletPotatoes = recipes[34];

export const doubleChocolateCrepes = recipes.find(
  (recipe) => recipe.slug === 'double-chocolate-crepes',
)!;
export const airbnbChocolateCookieBars = recipes.find(
  (recipe) => recipe.slug === 'airbnb-chocolate-cookie-bars',
)!;
export const dadsImpossiblyGoodLasagna = recipes.find(
  (recipe) => recipe.slug === 'dads-impossibly-good-lasagna',
)!;
export const momsLasagna = recipes.find(
  (recipe) => recipe.slug === 'moms-lasagna',
)!;
export const mushroomRisotto = recipes.find(
  (recipe) => recipe.slug === 'mushroom-risotto',
)!;

export const dadsMegaBatchLambSaag = recipes.find(
  (recipe) => recipe.slug === 'dads-mega-batch-lamb-saag',
)!;

export const brentwoodChanaMasala = recipes.find(
  (recipe) => recipe.slug === 'brentwood-chana-masala',
)!;

export const momsHamburgers = recipes.find(
  (recipe) => recipe.slug === 'moms-hamburgers',
)!;

export const fishCakes = recipes.find((recipe) => recipe.slug === 'fish-cakes')!;

export const roastedGreenTomatoSalsa = recipes.find(
  (recipe) => recipe.slug === 'roasted-green-tomato-salsa',
)!;


export const deconstructedEggplantPanini = recipes.find(
  (recipe) => recipe.slug === 'deconstructed-eggplant-panini',
)!;

export const roastedEggplantGreenTomatoShepherdsPie = recipes.find(
  (recipe) => recipe.slug === 'roasted-eggplant-green-tomato-shepherds-pie',
)!;

export const friedGreenCherryTomatoes = recipes.find(
  (recipe) => recipe.slug === 'fried-green-cherry-tomatoes',
)!;

export const orindasVegetarianScallops = recipes.find(
  (recipe) => recipe.slug === 'orindas-vegetarian-scallops',
)!;

export const dadsLeftoverBabaGanoush = recipes.find(
  (recipe) => recipe.slug === 'dads-leftover-baba-ganoush',
)!;

export const charlottesThanksgivingPumpkinPie = recipes.find(
  (recipe) => recipe.slug === 'charlottes-thanksgiving-pumpkin-pie',
)!;

export const greatGrandmaEdnasLemonMeringuePie = recipes.find(
  (recipe) => recipe.slug === 'great-grandma-ednas-lemon-meringue-pie',
)!;

export const mediterraneanLegOfLambStew = recipes.find(
  (recipe) => recipe.slug === 'mediterranean-leg-of-lamb-stew',
)!;

export const lambRagu = recipes.find((recipe) => recipe.slug === 'lamb-ragu')!;

export const hotPotAtHome = recipes.find(
  (recipe) => recipe.slug === 'hot-pot-at-home',
)!;

export const miniBroccoliCheddarQuiches = recipes.find(
  (recipe) => recipe.slug === 'mini-broccoli-cheddar-quiches',
)!;

export const winterChili = recipes.find((recipe) => recipe.slug === 'winter-chili')!;
