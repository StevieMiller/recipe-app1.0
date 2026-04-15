// App.jsx
// Main controller for the recipe app.
// This component owns the core app state, talks to the backend API,
// and decides which page to show.

import { useState, useEffect } from 'react';
import { Container, Button, Modal } from 'react-bootstrap';
import SearchPage from './components/SearchPage';
import AddRecipePage from './components/AddRecipePage';
import { filterRecipes, sortRecipes } from './utils/recipeFilters';

function App() {
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  // Stores all search/filter values in one object.
  // This makes it easier to pass filters around as a group.
  const [filters, setFilters] = useState({
    searchTerm: '',
    mealType: '',
    maxCalories: '',
    minProtein: '',
    maxCarbs: '',
    maxFat: '',
  });

  // Holds the recipe the user is about to delete.
  // This is used by the delete confirmation modal.
  const [recipeToDelete, setRecipeToDelete] = useState(null);

  // Controls whether the app shows every recipe
  // or only filtered results.
  const [showAllRecipes, setShowAllRecipes] = useState(false);

  // Holds one randomly selected recipe when the user clicks Random Recipe.
  const [randomRecipe, setRandomRecipe] = useState(null);

  // Controls which page is visible in the app.
  // 'search' = SearchPage
  // 'add' = AddRecipePage
  const [currentPage, setCurrentPage] = useState('search');

  // Holds the recipe being edited.
  // If this is null, the form is creating a new recipe.
  // If this has a recipe object, the form is updating an existing one.
  const [editingRecipe, setEditingRecipe] = useState(null);

  // Main array of recipes loaded from the backend.
  const [recipes, setRecipes] = useState([]);

  // Controls whether the delete confirmation modal is visible.
  const [showModal, setShowModal] = useState(false);

  // Holds the form values for the Add/Edit recipe page.
  // This state is shared for both creating and editing.
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: '',
    ingredients: '',
    instructions: '',
  });

  // Runs once when the component first loads.
  // Fetches recipes from the backend API and stores them in state.
useEffect(() => {
  fetch(`${API_BASE_URL}/api/recipes`)
    .then((res) => res.json())
    .then((data) => {
      setRecipes(data);
    })
    .catch((err) => {
      console.error('Error fetching recipes:', err);
    });
}, [API_BASE_URL]);

  // Handles form submission for both:
  // 1. creating a brand new recipe
  // 2. updating an existing recipe
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent saving a blank title.
    if (!newRecipe.title.trim()) return;

    // Build a clean recipe object before sending to backend.
    // Number(...) converts number inputs from strings to actual numbers.
    // || 0 gives a fallback if the user leaves a number field blank.
    const recipeToSave = {
      title: newRecipe.title.trim(),
      calories: Number(newRecipe.calories) || 0,
      protein: Number(newRecipe.protein) || 0,
      carbs: Number(newRecipe.carbs) || 0,
      fat: Number(newRecipe.fat) || 0,
      mealType: newRecipe.mealType.trim(),
      ingredients: newRecipe.ingredients,
      instructions: newRecipe.instructions,
    };

    try {
      // If editingRecipe exists, update that recipe with PUT.
      // Otherwise create a new one with POST.
      const url = editingRecipe
        ? `${API_BASE_URL}/api/recipes/${editingRecipe._id}`
        : `${API_BASE_URL}/api/recipes`;

      const method = editingRecipe ? 'PUT' : 'POST';

      // Send recipe data to the backend.
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(recipeToSave),
      });

      // Read the backend response.
      const savedRecipe = await res.json();

      // If backend returned an error, stop here.
      if (!res.ok) {
        console.error('Backend error:', savedRecipe);
        return;
      }

      if (editingRecipe) {
        // UPDATE FLOW:
        // Replace the old recipe in state with the updated one from backend.
        setRecipes((prev) =>
          prev.map((r) =>
            r._id === editingRecipe._id ? savedRecipe : r
          )
        );
      } else {
        // CREATE FLOW:
        // Add the new recipe to the end of the recipes array.
        setRecipes((prev) => [...prev, savedRecipe]);
      }

      // Reset the form after saving.
      setNewRecipe({
        title: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        mealType: '',
        ingredients: '',
        instructions: '',
      });

      // Exit edit mode and return to the search page.
      setEditingRecipe(null);
      setCurrentPage('search');
    } catch (err) {
      console.error('Error saving recipe:', err);
    }
  };

  // Each of these handlers updates one specific filter field.
  // The pattern is:
  // - take the previous filters object
  // - copy it with ...
  // - overwrite only the one field being changed

  const handleSearchTermChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      searchTerm: value,
    }));
  };

  const handleMealTypeChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      mealType: value,
    }));
  };

  const handleMaxCaloriesChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      maxCalories: value,
    }));
  };

  const handleMinProteinChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      minProtein: value,
    }));
  };

  const handleMaxCarbsChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      maxCarbs: value,
    }));
  };

  const handleMaxFatChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      maxFat: value,
    }));
  };

  // Resets all filters back to empty values.
  const handleClearFilters = () => {
    setFilters({
      searchTerm: '',
      mealType: '',
      maxCalories: '',
      minProtein: '',
      maxCarbs: '',
      maxFat: '',
    });
  };

  // Step 1:
  // Build a filtered version of the recipes array.
  // This uses your utility function from recipeFilters.js.
  const filteredRecipes = filterRecipes(recipes, filters);

  // Step 2:
  // Decide what should actually be shown:
  // - all recipes if "Show All" is turned on
  // - otherwise only filtered recipes
  const displayedRecipes = showAllRecipes
    ? recipes
    : filteredRecipes;

  // Step 3:
  // Sort the final list before passing it to SearchPage.
  const sortedRecipes = sortRecipes(displayedRecipes);

  // This controls whether results should appear at all.
  // The app shows results if:
  // - showAllRecipes is true
  // - OR at least one filter has a value
  const shouldShowResults =
    showAllRecipes ||
    filters.searchTerm.trim() !== '' ||
    filters.mealType !== '' ||
    filters.maxCalories !== '' ||
    filters.minProtein !== '' ||
    filters.maxCarbs !== '' ||
    filters.maxFat !== '';

  return (
    <Container className="mt-4">
      <h1 className="mb-4">My Recipe App</h1>

      {/* Top navigation buttons for switching pages */}
      <div className="mb-4">
        <Button
          className="me-2"
          variant={currentPage === 'search' ? 'primary' : 'outline-primary'}
          onClick={() => setCurrentPage('search')}
        >
          Search Recipes
        </Button>

        <Button
          variant={currentPage === 'add' ? 'primary' : 'outline-primary'}
          onClick={() => setCurrentPage('add')}
        >
          Add Recipe
        </Button>
      </div>

      {/* SEARCH PAGE */}
      {/* Only render SearchPage when currentPage is 'search' */}
      {currentPage === 'search' && (
        <SearchPage
          filters={filters}
          onSearchTermChange={handleSearchTermChange}
          onMealTypeChange={handleMealTypeChange}
          onMaxCaloriesChange={handleMaxCaloriesChange}
          onMinProteinChange={handleMinProteinChange}
          onMaxCarbsChange={handleMaxCarbsChange}
          onMaxFatChange={handleMaxFatChange}
          onClearFilters={handleClearFilters}
          showAllRecipes={showAllRecipes}
          setShowAllRecipes={setShowAllRecipes}
          recipes={recipes}
          randomRecipe={randomRecipe}
          setRandomRecipe={setRandomRecipe}
          shouldShowResults={shouldShowResults}
          sortedRecipes={sortedRecipes}

          // When delete is clicked on a recipe card:
          // store that recipe and open the confirmation modal
          onDelete={(recipe) => {
            setRecipeToDelete(recipe);
            setShowModal(true);
          }}

          // When edit is clicked on a recipe card:
          // 1. save the selected recipe as editingRecipe
          // 2. preload the form with that recipe's values
          // 3. switch to the Add/Edit page
          onEdit={(recipe) => {
            setEditingRecipe(recipe);

            setNewRecipe({
              title: recipe.title || '',
              calories: recipe.calories || '',
              protein: recipe.protein || '',
              carbs: recipe.carbs || '',
              fat: recipe.fat || '',
              mealType: recipe.mealType || '',
              ingredients: recipe.ingredients || '',
              instructions: recipe.instructions || '',
            });

            setCurrentPage('add');
          }}
        />
      )}

      {/* ADD / EDIT PAGE */}
      {/* Same form handles both adding and editing */}
      {currentPage === 'add' && (
        <AddRecipePage
          newRecipe={newRecipe}
          setNewRecipe={setNewRecipe}
          handleSubmit={handleSubmit}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Recipe</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to delete {recipeToDelete?.title}?
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={async () => {
              try {
                // Send DELETE request to backend for the selected recipe.
                const res = await fetch(
                  `${API_BASE_URL}/api/recipes/${recipeToDelete._id}`,
                  {
                    method: 'DELETE',
                  }
                );

                const data = await res.json();

                if (!res.ok) {
                  console.error('Delete failed:', data);
                  return;
                }

                // Remove the deleted recipe from local state
                // so the UI updates immediately.
                setRecipes((prevRecipes) =>
                  prevRecipes.filter((r) => r._id !== recipeToDelete._id)
                );

                // Close modal and clear selected recipe.
                setShowModal(false);
                setRecipeToDelete(null);
              } catch (err) {
                console.error('Error deleting recipe:', err);
              }
            }}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default App;