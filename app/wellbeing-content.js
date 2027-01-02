const wellbeingContent = {
  workouts: [],
  recipes: [
    {
      id: 'chana-chor-garam',
      title: 'Chana Chor Garam',
      category: 'Air-fried / Snacking',
      body: ['My air-fried take on chana chor garam: smashed chana, a light spray of oil, and a lemony chilli finish. Crunchy, tangy, and made for snacking.'],
      image: {
        src: '/assets/recipes/chana-chor-garam/finished.jpg',
        alt: 'A bowl of homemade air-fried chana chor garam with chilli seasoning',
        width: 900,
        height: 1200
      },
      details: [
        { label: 'Chana', value: '50 g dry' },
        { label: 'Soak', value: 'Overnight' },
        { label: 'Dry', value: '30 minutes' },
        { label: 'Air fry', value: '180°C · 6–7 minutes' }
      ],
      ingredients: [
        '50 g dry chana (black chickpeas)',
        'Water, for soaking and boiling',
        'Salt, for the boiling water and seasoning, to taste',
        'A light spray of oil',
        'Lemon juice, to taste',
        'Chilli powder, to taste'
      ],
      steps: [
        { title: 'Soak overnight', text: 'Soak 50 g of chana in plenty of water overnight.' },
        { title: 'Boil', text: 'In the morning, drain the soaking water and boil the chana in fresh salted water. I boil mine for about 5 minutes; check that yours are cooked through and soft enough to smash, and cook longer if needed.' },
        { title: 'Dry', text: 'Drain the chana and spread them on a clean cloth. Leave them to dry for 30 minutes.' },
        { title: 'Smash', text: 'Press or gently smash each chana to flatten it.' },
        { title: 'Air fry', text: 'Spread the flattened chana on your air-fryer tray, lightly spray with oil, and sprinkle with a little salt. Air fry at 180°C for 6–7 minutes, checking towards the end for crispness.' },
        { title: 'Season, shake & enjoy', text: 'Transfer to a container, add lemon juice, salt, and chilli powder to taste, then shake it all well. Enjoy!' }
      ],
      nutrition: { calories: 201, protein: 10, carbs: 33, fat: 4, assumptions: 'Whole batch: 50 g dry chana, about 1 g oil spray and 1 tbsp lemon juice. Spices are approximate; the amount of oil retained can vary.' },
      note: 'The flattened chana are so light that some might try to fly around when the air fryer starts, haha!',
      photos: [
        { src: '/assets/recipes/chana-chor-garam/smashing.jpg', alt: 'Whole and flattened chana on a round board during smashing', caption: 'Press the chana flat.', width: 675, height: 765 },
        { src: '/assets/recipes/chana-chor-garam/tray.jpg', alt: 'Flattened chana spread across an air-fryer tray before cooking', caption: 'Onto the tray, with a light spray of oil.', width: 675, height: 900 },
        { src: '/assets/recipes/chana-chor-garam/air-frying.jpg', alt: 'Chana cooking on a tray inside the air fryer', caption: '180°C for 6–7 minutes.', width: 675, height: 900 }
      ]
    },
    {
      id: 'hummus', title: 'Hummus', category: 'Dips / A splash of olive oil',
      body: ['The usual hummus, but I leave the chana skins on for the fibre. Homemade tahini, lemon, garlic, and a little cumin.'],
      image: { src: '/assets/recipes/hummus/finished.jpg', alt: 'Homemade hummus spread on a white plate', width: 750, height: 1000 },
      details: [{ label: 'Chana', value: '1½ cups cooked' }, { label: 'Soak', value: 'Overnight' }, { label: 'Tahini', value: '⅓ cup homemade' }, { label: 'Oil', value: 'A splash in the tahini' }],
      ingredients: ['1½ cups cooked chana (about 246 g), skins left on', '⅓ cup homemade tahini (about 80 g): roughly 75 g white sesame seeds and 1 tsp olive oil', '2 tbsp lemon juice, plus more to taste', '1 garlic clove', '½ tsp cumin', '½ tsp salt, adjusted to taste', '3–5 tbsp water, as needed'],
      steps: [{ title: 'Soak & cook', text: 'Soak the chana overnight. Drain, add fresh water, and pressure-cook until very soft. Keep the skins on.' }, { title: 'Make the tahini', text: 'Dry-roast the white sesame seeds and let them cool. Blend with a small splash of olive oil into a paste.' }, { title: 'Blend', text: 'Blend the cooked chana, tahini, lemon juice, garlic, cumin, and salt. Add water a spoonful at a time until smooth. Taste and adjust the lemon and salt.' }],
      noteTitle: 'About the quantities', note: 'I had forgotten my exact measurements, so these are suggested proportions adapted from Love & Lemons’ hummus recipe, with my homemade tahini and no extra oil in the hummus.',
      source: { label: 'Quantity baseline: Love & Lemons', href: 'https://www.loveandlemons.com/hummus-recipe/' },
      nutrition: { calories: 892, protein: 36, carbs: 88, fat: 49, assumptions: 'Whole batch, including all 80 g homemade tahini (75 g sesame seeds + about 5 g olive oil). No extra oil drizzle or sides included.' },
      photos: [{ src: '/assets/recipes/hummus/photo-1.jpg', alt: 'Another batch of hummus served on a patterned plate', caption: 'Another batch from my kitchen.', width: 600, height: 800 }]
    },
    {
      id: 'mushroom-tofu-ramen', title: 'Mushroom Tofu Ramen', category: 'Quick meals / No extra oil',
      body: ['Nothing complicated: just a ramen packet with tofu and mushrooms added. A quick ramen upgrade.'],
      image: { src: '/assets/recipes/mushroom-tofu-ramen/finished.jpg', alt: 'A bowl of packet ramen with tofu cubes and mushrooms', width: 750, height: 1000 },
      details: [{ label: 'Ramen', value: '1 packet' }, { label: 'Tofu', value: '100 g' }, { label: 'Mushrooms', value: '1 pack' }, { label: 'Oil', value: 'No extra added' }],
      ingredients: ['1 packet ramen, with its seasoning', '100 g tofu, cubed', '1 pack mushrooms, cleaned and sliced', 'Water, as directed on the ramen packet'],
      steps: [{ title: 'Cook it all together', text: 'Make the ramen according to its packet instructions, adding the tofu and mushrooms to cook with the noodles. No need to boil them separately. Cook until the mushrooms are tender, then enjoy.' }],
      nutrition: { pending: 'Whole-dish macros need the ramen packet’s nutrition label and mushroom pack weight. The packet’s oil and seasoning are part of the dish.', partial: 'Tofu + mushrooms only: approximately 188 kcal · 24 g protein · 9 g carbs · 9 g fat, assuming 100 g firm tofu and a 200 g mushroom pack. Add the whole ramen packet’s macros to get the dish total.' }
    },
    {
      id: 'oats-poha', title: 'Oats Poha', category: 'Breakfast / No added oil',
      body: ['My quick oats version of poha. A little water for the texture, then onion, lemon, and peanuts on top.'],
      image: { src: '/assets/recipes/oats-poha/finished.jpg', alt: 'Oats poha topped with chopped onion and peanuts in a steel bowl', width: 562, height: 1000 },
      details: [{ label: 'Oats', value: '40 g' }, { label: 'Water', value: '2–3 spoonfuls' }, { label: 'Finish', value: 'Onion, lemon & peanuts' }, { label: 'Oil', value: 'None added' }],
      ingredients: ['40 g oats', '½ onion, chopped, plus a little extra for topping', '1 small tomato, chopped', '1 green chilli, chopped', 'Cumin seeds, salt, turmeric, and red chilli powder, to taste', '2–3 spoonfuls water, plus a splash if needed while cooking', 'Lemon juice and peanuts, for topping'],
      steps: [{ title: 'Cook the vegetables', text: 'Add the onion, tomato, green chilli, cumin seeds, salt, turmeric, and red chilli powder to a dry pan. Sauté, adding a small splash of water if needed to stop things sticking.' }, { title: 'Add the oats', text: 'Stir in the oats. Splash in 2–3 spoonfuls of water so the oats soften and become a little wetter, then cook to your preferred texture.' }, { title: 'Top it up', text: 'Finish with chopped onion, lemon juice, and peanuts.' }],
      nutrition: { calories: 272, protein: 11, carbs: 41, fat: 8, assumptions: 'Whole batch: 40 g dry oats, 75 g onion including topping, 80 g tomato, 10 g peanuts, 1 tbsp lemon juice, 1 green chilli and about 1 tsp cumin. No oil.' },
      photos: [{ src: '/assets/recipes/oats-poha/photo-1.jpg', alt: 'Another serving of oats poha with chopped onion', caption: 'A little onion on top, always.', width: 600, height: 800 }]
    },
    {
      id: 'oats-tofu-khichdi', title: 'Oats Tofu Khichdi', category: 'One-pot meals / No added oil',
      body: ['Oats, moong dal, and tofu, all in the cooker. My easy one-pot khichdi.'],
      image: { src: '/assets/recipes/oats-tofu-khichdi/finished.jpg', alt: 'Oats tofu khichdi served as part of a meal with roti and yogurt', caption: 'Khichdi with some sides. The recipe and macros below are for the khichdi only.', width: 750, height: 1000 },
      details: [{ label: 'Tofu', value: '150 g' }, { label: 'Oats / dal', value: '80 g / 50 g dry' }, { label: 'Cook', value: '4 whistles · medium heat' }, { label: 'Oil', value: 'None added' }],
      ingredients: ['150 g tofu, cut into pieces', '80 g oats', '50 g moong dal, washed', '1 onion, chopped', '1 tomato, chopped', 'Ginger-garlic paste, to taste', '1 green chilli, chopped', 'Cumin seeds, salt, turmeric, and chilli powder, to taste', 'Water: twice the volume of the ingredients already in the cooker, plus a little for the vegetables'],
      steps: [{ title: 'Start the base', text: 'Heat the cooker. Add the onion, tomato, ginger-garlic paste, green chilli, cumin seeds, salt, turmeric, and chilli powder with a little water. Cook the vegetables down a bit.' }, { title: 'Add the rest', text: 'Add the washed moong dal, oats, and tofu. Add water equal to twice the volume of the ingredients already in the cooker, without exceeding your cooker’s fill limit for grains and pulses.' }, { title: 'Pressure-cook', text: 'Close the cooker and cook for 4 whistles on medium heat. Let the pressure release naturally before opening, then stir and enjoy.' }],
      nutrition: { calories: 778, protein: 54, carbs: 105, fat: 20, assumptions: 'Whole pot: 150 g firm tofu, 80 g dry oats, 50 g dry moong dal, 100 g each onion and tomato, 10 g ginger-garlic paste, 1 green chilli and about 1 tsp cumin. No oil; roti and yogurt in the photo are not included.' },
      photos: [{ src: '/assets/recipes/oats-tofu-khichdi/photo-1.jpg', alt: 'Oats and chopped ingredients ready for making khichdi', caption: 'Everything ready for the cooker.', width: 600, height: 800 }]
    },
    {
      id: 'protein-cake', title: 'Protein Cake', category: 'Air-fried / Something sweet',
      body: ['Mix it all, put it in the air fryer, and cake is sorted. Chocolate whey is nice here, but use whatever flavour you like.'],
      image: { src: '/assets/recipes/protein-cake/finished.jpg', alt: 'Air-fried chocolate protein cake in a white baking dish', width: 750, height: 1000 },
      details: [{ label: 'Oats', value: '40 g, ground' }, { label: 'Whey', value: '1 scoop' }, { label: 'Air fry', value: '180°C · 8–10 minutes' }, { label: 'Fat', value: 'Peanut butter or oil' }],
      ingredients: ['1 large banana or 2 small bananas', '1 tsp cacao powder', '40 g ground oats', '2 g coffee powder', '1 scoop whey, chocolate or any flavour you like', '1 spoon peanut butter OR 1 spoon groundnut oil', 'A pinch of baking powder', 'Optional: pumpkin seeds or chocolate chunks, in the batter or on top'],
      steps: [{ title: 'Mix', text: 'Mash the banana and mix with the cacao, ground oats, coffee, whey, peanut butter or groundnut oil, and baking powder. Fold in pumpkin seeds or chocolate chunks if you like, or sprinkle them on top.' }, { title: 'Air fry', text: 'Transfer to an air-fryer-safe baking dish. Air fry at 180°C for 8–10 minutes, checking that the centre is set; timing can vary with the dish and air fryer.' }],
      nutrition: { calories: 489, protein: 37, carbs: 63, fat: 13, assumptions: 'Whole cake, using 120 g peeled banana, 40 g oats, 2.5 g cacao, 2 g coffee, a 30 g whey scoop (about 24 g protein) and 1 tbsp peanut butter (16 g). Optional toppings excluded. The groundnut-oil alternative and different whey labels change these values.' },
      photos: [{ src: '/assets/recipes/protein-cake/photo-1.jpg', alt: 'Chocolate protein cake with chunks scattered on top', caption: 'Chocolate chunks on top? Yes please.', width: 800, height: 600 }]
    },
    {
      id: 'protein-pancakes', title: 'Protein Pancakes', category: 'Breakfast / Packet shortcut',
      body: ['These are just the Cosmix pancakes out of the packet. Greek yogurt and blueberries on top, and breakfast is done.'],
      image: { src: '/assets/recipes/protein-pancakes/finished.jpg', alt: 'Protein pancakes topped with Greek yogurt and blueberries', width: 750, height: 1000 },
      details: [{ label: 'Mix', value: 'Cosmix pancakes' }, { label: 'Batter', value: 'Mix + milk' }, { label: 'Top with', value: 'Greek yogurt & fruit' }],
      ingredients: ['Cosmix protein pancake mix, enough for your serving', 'Milk, added gradually to make a pourable batter', 'Greek yogurt, for serving', 'Blueberries or other fruit you like'],
      steps: [{ title: 'Make the batter', text: 'Add milk to the pancake mix a little at a time until the batter is pourable but not too thin.' }, { title: 'Cook', text: 'Cook on a nonstick pan. I also use a stainless-steel pan preheated until water droplets bead and glide; lower the heat before adding the batter. Flip once the underside is set and cook the other side.' }, { title: 'Serve', text: 'Top with Greek yogurt and blueberries, or whatever fruit you like.' }],
      nutrition: { pending: 'Whole-dish macros need the Cosmix mix nutrition label, grams of mix used, milk type and amount, and yogurt and fruit quantities. No fixed serving size was supplied, so a reliable total is not available yet.' },
      photos: [{ src: '/assets/recipes/protein-pancakes/photo-1.jpg', alt: 'Cosmix pancake mix beside a pancake cooking in a pan', caption: 'A packet shortcut I actually use.', width: 450, height: 800 }]
    },
    {
      id: 'soya-chunks-salad', title: 'Soya Chunks Salad', category: 'Salads / No added oil',
      body: ['Boiled soya chunks, chopped vegetables, and dahi or Greek yogurt. Salt, pepper, chaat masala, and done.'],
      image: { src: '/assets/recipes/soya-chunks-salad/finished.jpg', alt: 'Soya chunks salad mixed with vegetables and a yogurt dressing', width: 750, height: 1000 },
      details: [{ label: 'Soya chunks', value: '100 g dry' }, { label: 'Dressing', value: 'Dahi or Greek yogurt' }, { label: 'Oil', value: 'None added' }],
      ingredients: ['100 g dry soya chunks', '1 large onion, chopped', '2 tomatoes, chopped', '1 cucumber, chopped', '2 green chillies, finely chopped', 'Dahi or Greek yogurt, enough to coat', 'Salt, pepper, and chaat masala, to taste'],
      steps: [{ title: 'Boil & squeeze', text: 'Boil the soya chunks until softened, following the packet’s cooking instructions. Drain, let cool enough to handle, and squeeze out the water.' }, { title: 'Mix', text: 'Combine with the onion, tomatoes, cucumber, green chillies, and dahi or Greek yogurt. Add salt, pepper, and chaat masala, then mix well.' }],
      nutrition: { calories: 534, protein: 67, carbs: 66, fat: 2, assumptions: 'Whole batch: 100 g dry soya chunks, 150 g onion, 200 g tomatoes, 200 g cucumber, 2 green chillies and 100 g plain nonfat Greek yogurt. Regular dahi and your soya brand will change the estimate.' }
    },
    {
      id: 'tofu-bhurji', title: 'Tofu Bhurji', category: 'Everyday meals / No added oil',
      body: ['Soft, crumbled tofu in an onion-tomato base. I like it thick and softly moist, not watery.'],
      image: { src: '/assets/recipes/tofu-bhurji/finished.jpg', alt: 'Tofu bhurji in a pan, finished with fresh coriander', width: 562, height: 1000 },
      details: [{ label: 'Tofu', value: '200 g, crumbled' }, { label: 'Texture', value: 'Thick & softly moist' }, { label: 'Oil', value: 'None added' }],
      ingredients: ['200 g tofu, crumbled', '1 onion, chopped', '1 tomato, chopped', '1 green chilli, chopped', 'Cumin seeds, salt, turmeric, and chilli powder, to taste', 'A little water, for cooking', 'Fresh coriander, for garnish'],
      steps: [{ title: 'Cook the base', text: 'Add the onion, tomato, green chilli, cumin seeds, salt, turmeric, and chilli powder to a pan with a little water. Bring to a boil and cook the vegetables until softened.' }, { title: 'Add tofu', text: 'Add the crumbled tofu and let it cook. Reduce the liquid until the bhurji is thick and softly moist, a bit like a good pudding, rather than watery.' }, { title: 'Finish', text: 'Garnish with chopped coriander and enjoy.' }],
      nutrition: { calories: 356, protein: 37, carbs: 20, fat: 18, assumptions: 'Whole pan: 200 g firm tofu, 100 g onion, 100 g tomato, 1 green chilli and about 1 tsp cumin. No oil or sides included; spices and coriander are approximate.' }
    },
    {
      id: 'chilli-tofu', title: 'Chilli Tofu', category: 'Saucy tofu / A little oil',
      body: ['Tofu in a sticky, spicy sauce with honey, sesame, and bell pepper. A little almond flour helps thicken the gravy.'],
      image: { src: '/assets/recipes/chilli-tofu/finished.jpg', alt: 'Chilli tofu cubes and bell pepper in a thick sauce in a pan', width: 750, height: 1000 },
      details: [{ label: 'Tofu', value: '200 g' }, { label: 'Sauce', value: 'Honey, soy & chilli' }, { label: 'Oil', value: 'A little for sautéing' }],
      ingredients: ['200 g tofu, cut into pieces', '1 spoon honey', '1 tsp white sesame seeds', '1–2 spoons almond flour', '1 spoon soy sauce', '1 spoon chilli sauce', '2 green chillies, finely chopped', 'Garlic, finely chopped, to taste', '1 bell pepper, chopped', 'A little oil, for sautéing', 'Salt, to taste'],
      steps: [{ title: 'Sauté the tofu', text: 'Heat a little oil in a pan and sauté the tofu pieces until lightly coloured.' }, { title: 'Add the sauce & vegetables', text: 'Mix the honey, sesame seeds, almond flour, soy sauce, and chilli sauce. Add to the same pan with the green chillies, garlic, and bell pepper.' }, { title: 'Let it thicken', text: 'Cook until the bell pepper is done to your liking and the sauce thickens around the tofu. Taste before adding salt, since the sauces are already salty, and enjoy.' }],
      nutrition: { calories: 576, protein: 42, carbs: 43, fat: 31, assumptions: 'Whole pan: 200 g firm tofu, 1 tbsp honey (21 g), 1 tsp sesame (3 g), 2 tbsp almond flour (14 g), 1 tbsp each soy and chilli sauce, 150 g bell pepper, 2 chillies, 6 g garlic and 1 tsp oil (5 g). Spoon sizes and sauce brands can change the totals.' }
    },
    {
      id: 'tofu-salad', title: 'Tofu Salad', category: 'Salads / Very little oil',
      body: ['Sauté the tofu and vegetables, let them cool, then add the lettuce and avocado. Guacamole works instead of avocado too.'],
      image: { src: '/assets/recipes/tofu-salad/finished.jpg', alt: 'Tofu salad with zucchini, colourful bell peppers, lettuce and avocado', width: 1000, height: 750 },
      details: [{ label: 'Tofu', value: '200 g' }, { label: 'Vegetables', value: '½ zucchini + 2 peppers' }, { label: 'Finish', value: 'Avocado & lemon' }, { label: 'Oil', value: 'Very little' }],
      ingredients: ['200 g tofu, cut into pieces', '½ zucchini, chopped', '1 red bell pepper, chopped', '1 yellow or green bell pepper, chopped', 'Garlic and green chillies, finely chopped, to taste', 'Very little oil, for sautéing', 'Lettuce, chopped', '1 small avocado, chopped, OR guacamole', 'Salt, pepper, and lemon juice, to taste'],
      steps: [{ title: 'Sauté', text: 'Sauté the tofu, zucchini, and bell peppers in very little oil with finely chopped garlic, green chillies, and salt.' }, { title: 'Cool & toss', text: 'Let the cooked ingredients cool. Add chopped lettuce and the avocado, or guacamole instead.' }, { title: 'Season', text: 'Add salt, pepper, and lemon juice. Toss together and enjoy.' }],
      nutrition: { calories: 626, protein: 42, carbs: 41, fat: 38, assumptions: 'Whole salad: 200 g firm tofu, 100 g zucchini, 300 g bell peppers, 1 tsp oil (5 g), 6 g garlic, 2 chillies, 50 g lettuce, 100 g avocado flesh and 1 tbsp lemon juice. Guacamole quantity and ingredients will change the estimate.' },
      photos: [{ src: '/assets/recipes/tofu-salad/photo-1.jpg', alt: 'Another view of the tofu and vegetable salad in the pan', caption: 'Colourful vegetables, tofu, and a good squeeze of lemon.', width: 800, height: 600 }]
    },
    {
      id: 'tofu-sourdough-avocado-toast', title: 'Tofu Sourdough Avocado Toast', category: 'Quick meals / Toast',
      body: ['Toasted sourdough, toasted tofu, and guacamole. Never forget the lemon.'],
      image: { src: '/assets/recipes/tofu-sourdough-avocado-toast/finished.jpg', alt: 'Sourdough toast topped with guacamole and thin slices of tofu', width: 750, height: 1000 },
      details: [{ label: 'Tofu', value: '100 g, thinly sliced' }, { label: 'Guacamole', value: '2–3 spoonfuls' }, { label: 'Don’t forget', value: 'Lemon!' }],
      ingredients: ['Sourdough bread, for your toast', '100 g tofu, thinly sliced', '2–3 spoonfuls guacamole', 'Lemon juice, to taste'],
      steps: [{ title: 'Toast', text: 'Toast the sourdough. Toast the thin tofu slices in a pan until lightly coloured.' }, { title: 'Assemble', text: 'Spread the guacamole on the sourdough and add the tofu. Give it a good squeeze of lemon, and done.' }],
      nutrition: { calories: 426, protein: 25, carbs: 47, fat: 17, assumptions: 'Whole assembled dish, assuming 80 g sourdough (about 2 slices), 100 g firm tofu, 3 tbsp guacamole (45 g, approximated as avocado) and 10 g lemon juice. No toasting oil or butter included. Bread size and guacamole recipe vary.' }
    },
    {
      id: 'tofu-thai-curry', title: 'Tofu Thai Curry', category: 'Comfort food / A little oil',
      body: ['The same zucchini and bell peppers I use for my salad, this time in a coconut Thai curry. I like adding an oregano mix too. Enjoy it plain or with white rice.'],
      image: { src: '/assets/recipes/tofu-thai-curry/finished.jpg', alt: 'Tofu, zucchini and colourful bell peppers in coconut Thai curry', width: 750, height: 1000 },
      details: [{ label: 'Tofu', value: '200 g' }, { label: 'Coconut milk', value: '200–300 ml' }, { label: 'Curry paste', value: '30 g' }, { label: 'Simmer', value: '5 minutes' }],
      ingredients: ['200 g tofu, cut into pieces', '½ zucchini, chopped', '2 bell peppers, chopped', 'Optional: broccoli florets', 'Garlic and green chillies, finely chopped, to taste', 'A little oil, for sautéing', '2 spoonfuls water', '30 g Real Thai Red Curry Paste (the packet I use is pictured below)', '200–300 ml coconut milk', 'Salt, pepper, and oregano mix, to taste', 'Optional: cooked white rice, to serve'],
      steps: [{ title: 'Sauté the vegetables', text: 'Sauté the zucchini and bell peppers in a little oil with garlic and green chillies. Add broccoli if using. Set the vegetables aside.' }, { title: 'Make the curry', text: 'In the same pan, add 2 spoonfuls of water and the Thai curry paste. Stir to dissolve the paste, then add the coconut milk.' }, { title: 'Simmer & season', text: 'Add the vegetables and tofu. Let everything cook for 5 minutes, then season with salt, pepper, and oregano mix. Enjoy plain or with white rice.' }],
      nutrition: { calories: 978, protein: 45, carbs: 41, fat: 78, assumptions: 'Whole curry, not per bowl: 200 g firm tofu, 100 g zucchini, 300 g bell peppers, 1 tsp oil (5 g), 6 g garlic, 2 chillies, 30 g generic curry paste and the midpoint 250 ml full-fat canned coconut milk. Light coconut milk gives a very different total. Optional broccoli and rice are excluded.' },
      noteTitle: 'The curry paste I use',
      note: 'I use Real Thai Red Curry Paste—the red 50 g packet pictured below. I use 30 g for this curry, not the whole packet.',
      photos: [{ src: '/assets/recipes/tofu-thai-curry/photo-1.jpg', alt: 'A second view of tofu and vegetables simmering in Thai curry', caption: 'Plain or with white rice—both work.', width: 600, height: 800 }, { src: '/assets/recipes/tofu-thai-curry/real-thai-red-curry-paste.png', alt: 'A 50 g packet of Real Thai Red Curry Paste', caption: 'This is the paste I use: Real Thai Red Curry Paste. 30 g goes into this recipe.', width: 600, height: 600, fit: 'contain' }]
    }
  ]
};
