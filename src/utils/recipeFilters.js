export const filterRecipes = (recipes, filters) => {
  return recipes.filter((recipe) => {
    if (
      filters.searchTerm &&
      !(recipe.title || '').toLowerCase().includes(filters.searchTerm.toLowerCase())
    ) {
      return false;
    }

    if (
      filters.mealType &&
      filters.mealType !== 'all' &&
      (recipe.mealType || '').toLowerCase() !== filters.mealType.toLowerCase()
    ) {
      return false;
    }

    if (
      filters.maxCalories &&
      Number(recipe.calories) > Number(filters.maxCalories)
    ) {
      return false;
    }

    if (
  filters.minProtein &&
  Number(recipe.protein) < Number(filters.minProtein)
) {
  return false;
}

    return true;
  });
};

export const sortRecipes = (recipes) => {
  return [...recipes].sort((a, b) =>
    (a.title || '')
      .trim()
      .toLowerCase()
      .localeCompare((b.title || '').trim().toLowerCase())
  );
};