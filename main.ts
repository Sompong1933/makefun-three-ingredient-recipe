// Entry for make.fun bounty:
// "The 3-Ingredient Home Recipe That Tastes Expensive"
// (u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
//
// One line, at most 160 characters: three cheap ingredients and one
// small trick. The trick here is patience in a dry, ripping-hot pan —
// cabbage wedges left completely untouched until the cut side chars
// like a steak crust, then sardines draped over and lemon off the heat.

export const recipe =
  "Cabbage wedges, tinned sardines, lemon: sear cabbage cut-side down in a dry ripping-hot pan, 6 minutes untouched till charred, drape sardines, lemon off heat.";

if (recipe.length > 160) {
  throw new Error(`Recipe is ${recipe.length} characters, over the 160 limit.`);
}

if (recipe.includes("\n")) {
  throw new Error("Recipe must be a single line.");
}

console.log(recipe);
console.log(`(${recipe.length} characters, one line)`);
