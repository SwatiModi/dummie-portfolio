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
      note: 'The flattened chana are so light that some might try to fly around when the air fryer starts, haha! Follow your air fryer’s guidance for small, lightweight foods and stop it if pieces lift towards the heating element.',
      photos: [
        { src: '/assets/recipes/chana-chor-garam/smashing.jpg', alt: 'Whole and flattened chana on a round board during smashing', caption: 'Press the chana flat.', width: 675, height: 900 },
        { src: '/assets/recipes/chana-chor-garam/tray.jpg', alt: 'Flattened chana spread across an air-fryer tray before cooking', caption: 'Onto the tray, with a light spray of oil.', width: 675, height: 900 },
        { src: '/assets/recipes/chana-chor-garam/air-frying.jpg', alt: 'Chana cooking on a tray inside the air fryer', caption: '180°C for 6–7 minutes.', width: 675, height: 900 }
      ]
    }
  ]
};
