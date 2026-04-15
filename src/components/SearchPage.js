import { useState } from 'react';
import { Row, Col, Button, Card, Form } from 'react-bootstrap';
import RecipeCard from './RecipeCard';

function SearchPage({
  filters,
  onSearchTermChange,
  onMealTypeChange,
  onMaxCaloriesChange,
  onMinProteinChange,
  onMaxCarbsChange,
  onMaxFatChange,
  onClearFilters,
  showAllRecipes,
  setShowAllRecipes,
  recipes,
  randomRecipe,
  setRandomRecipe,
  shouldShowResults,
  sortedRecipes,
  onDelete,
  onEdit,
}) {
  // Local UI state: tracks which page of results the user is on
  const [currentPage, setCurrentPage] = useState(1);

  // Fixed number of recipes per page
  const recipesPerPage = 6;

  // Total number of pages based on filtered + sorted results
  const totalPages = Math.ceil(sortedRecipes.length / recipesPerPage);

  // Calculate slice boundaries for current page
  const startIndex = (currentPage - 1) * recipesPerPage;

  // Final dataset that actually gets rendered
  // This is the only array used in the UI
  const paginatedRecipes = sortedRecipes.slice(
    startIndex,
    startIndex + recipesPerPage
  );

  return (
    <>
      {/* SEARCH + FILTER INPUTS */}
      {/* These inputs do NOT filter here—they call handlers passed from App */}
      {/* App updates filters → recalculates sortedRecipes → flows back down */}
      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Search Recipes</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter keywords"
              value={filters.searchTerm}
              onChange={(e) => {
                onSearchTermChange(e.target.value);

                // Critical: reset pagination when dataset changes
                setCurrentPage(1);
              }}
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Meal Type</Form.Label>
            <Form.Select
              value={filters.mealType}
              onChange={(e) => {
                onMealTypeChange(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Select meal type</option>
              <option value="all">All meal types</option>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* MACRO FILTERS */}
      {/* Same pattern: update global filter state → reset pagination */}
      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Maximum Calories</Form.Label>
            <Form.Control
              type="number"
              value={filters.maxCalories}
              onChange={(e) => {
                onMaxCaloriesChange(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Minimum Protein (g)</Form.Label>
            <Form.Control
              type="number"
              value={filters.minProtein}
              onChange={(e) => {
                onMinProteinChange(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Maximum Carbs (g)</Form.Label>
            <Form.Control
              type="number"
              value={filters.maxCarbs}
              onChange={(e) => {
                onMaxCarbsChange(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Maximum Fat (g)</Form.Label>
            <Form.Control
              type="number"
              value={filters.maxFat}
              onChange={(e) => {
                onMaxFatChange(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form.Group>
        </Col>
      </Row>

      {/* ACTION BUTTONS */}
      <div className="mb-3">
        {/* Toggle between filtered vs full dataset */}
        <Button
          className="me-2"
          onClick={() => {
            setShowAllRecipes(!showAllRecipes);

            // Dataset changes → reset page
            setCurrentPage(1);
          }}
        >
          {showAllRecipes ? 'Hide All Recipes' : 'Show All Recipes'}
        </Button>

        {/* Picks a random recipe from ALL recipes (not filtered) */}
        <Button
          onClick={() => {
            if (recipes.length === 0) return;

            const random =
              recipes[Math.floor(Math.random() * recipes.length)];

            setRandomRecipe(random);
          }}
        >
          Random Recipe
        </Button>

        {/* Clears filters AND resets UI state */}
        <Button
          className="ms-2 clear-btn"
          onClick={() => {
            onClearFilters();      // reset filters in App
            setShowAllRecipes(false);
            setRandomRecipe(null);

            // Reset pagination
            setCurrentPage(1);
          }}
        >
          Clear Filters
        </Button>
      </div>

      {/* RANDOM RECIPE DISPLAY */}
      {/* Completely separate from filtered/paginated list */}
      {randomRecipe && (
        <Card className="mb-4 random-pick">
          <Card.Body>
            <Card.Title>
              Random Pick: {randomRecipe.title}
            </Card.Title>

            {/* Conditional rendering: only show fields that exist */}
            {randomRecipe.mealType && (
              <Card.Text>
                <strong>Meal Type:</strong> {randomRecipe.mealType}
              </Card.Text>
            )}

            <Card.Text>
              <strong>Calories:</strong> {randomRecipe.calories}
            </Card.Text>

            <Card.Text>
              <strong>Protein:</strong> {randomRecipe.protein}g
            </Card.Text>

            <Card.Text>
              <strong>Carbs:</strong> {randomRecipe.carbs}g
            </Card.Text>

            <Card.Text>
              <strong>Fat:</strong> {randomRecipe.fat}g
            </Card.Text>

            {/* Converts comma-separated string → list */}
            {randomRecipe.ingredients && (
              <>
                <strong>Ingredients:</strong>
                <ul>
                  {randomRecipe.ingredients
                    .split(',')
                    .map((item, index) => (
                      <li key={index}>{item.trim()}</li>
                    ))}
                </ul>
              </>
            )}

            {randomRecipe.instructions && (
              <Card.Text>
                <strong>Instructions:</strong>{' '}
                {randomRecipe.instructions}
              </Card.Text>
            )}
          </Card.Body>
        </Card>
      )}

      {/* RESULTS SECTION */}
      {/* Controlled by App logic (shouldShowResults) */}
      {shouldShowResults && (
        <>
          <Row>
            {/* Final render layer:
                recipes → filtered → sorted → paginated → mapped to UI */}
            {paginatedRecipes.map((recipe) => (
              <Col md={6} key={recipe._id}>
                <RecipeCard
                  recipe={recipe}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              </Col>
            ))}
          </Row>

          {/* PAGINATION CONTROLS */}
          {/* Only shown if more than 1 page exists */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center align-items-center mt-4 mb-4">
              <Button
                className="me-2"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Prev
              </Button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <Button
                className="ms-2"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default SearchPage;