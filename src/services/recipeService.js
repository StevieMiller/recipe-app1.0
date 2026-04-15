export const getRecipes = async () => {
  const res = await fetch('http://localhost:5000/api/recipes');
  return res.json();
};

export const createRecipe = async (recipe) => {
  const res = await fetch('http://localhost:5000/api/recipes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe),
  });
  return res.json();
};

export const updateRecipe = async (id, recipe) => {
  const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe),
  });
  return res.json();
};

export const deleteRecipe = async (id) => {
  const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
    method: 'DELETE',
  });
  return res.json();
};