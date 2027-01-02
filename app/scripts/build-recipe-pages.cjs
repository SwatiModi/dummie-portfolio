// Generate static route documents and metadata; recipe content stays in wellbeing-content.js.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const app = path.resolve(__dirname, '..');
const content = vm.runInNewContext(fs.readFileSync(path.join(app, 'wellbeing-content.js'), 'utf8') + '; wellbeingContent');
const template = fs.readFileSync(path.join(app, 'wellbeing/recipes/index.html'), 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const baseDescription = 'Vegetarian recipes and food notes from Swati Modi, with a focus on satisfying meals rich in protein and fibre.';
for (const recipe of content.recipes) {
  if (!/^[a-z0-9-]+$/.test(recipe.id)) throw Error('Invalid recipe ID');
  const url = `https://swatimodi.com/wellbeing/recipes/${recipe.id}/`;
  let html = template
    .replaceAll('Vegetarian Recipes — Swati Modi', escape(`${recipe.title} — Swati Modi`))
    .replaceAll(baseDescription, escape(recipe.body[0]))
    .replaceAll('https://swatimodi.com/wellbeing/recipes/', url)
    .replace('property="og:type" content="website"', 'property="og:type" content="article"');
  if (recipe.image) {
    html = html
      .replaceAll('https://swatimodi.com/assets/og-image.png', `https://swatimodi.com${recipe.image.src}`)
      .replace('property="og:image:type" content="image/png"', 'property="og:image:type" content="image/jpeg"')
      .replace('property="og:image:width" content="1200"', `property="og:image:width" content="${recipe.image.width}"`)
      .replace('property="og:image:height" content="630"', `property="og:image:height" content="${recipe.image.height}"`)
      .replaceAll('Swati Modi — software engineer, founder and technical writer', escape(recipe.image.alt));
  }
  const fallback = `<article><h1>${escape(recipe.title)}</h1><p>${escape(recipe.body[0])}</p><h2>Ingredients</h2><ul>${recipe.ingredients.map(item => `<li>${escape(item)}</li>`).join('')}</ul><h2>How I make it</h2><ol>${recipe.steps.map(step => `<li><strong>${escape(step.title)}</strong>: ${escape(step.text)}</li>`).join('')}</ol><p><a href="/wellbeing/recipes/">All recipes</a></p></article>`;
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${fallback}</noscript>`);
  const structured = {
    '@context': 'https://schema.org', '@type': 'Recipe', name: recipe.title,
    description: recipe.body[0], author: { '@type': 'Person', name: 'Swati Modi' },
    url, image: recipe.image ? [`https://swatimodi.com${recipe.image.src}`] : undefined,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map(step => ({ '@type': 'HowToStep', name: step.title, text: step.text }))
  };
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(structured).replace(/</g, '\\u003c')}</script>\n</head>`);
  const folder = path.join(app, 'wellbeing/recipes', recipe.id);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), html);
}
console.log(`Generated ${content.recipes.length} individual recipe pages.`);
