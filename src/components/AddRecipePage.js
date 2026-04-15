import { Form, Row, Col, Button } from 'react-bootstrap';

function AddRecipePage({ newRecipe, setNewRecipe, handleSubmit }) {
  return (
    <Form className="mb-4" onSubmit={handleSubmit}>
      <h3>Add Recipe</h3>

      <Form.Group className="mb-3">
        <Form.Label>Recipe Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter recipe title"
          value={newRecipe.title}
          onChange={(e) =>
            setNewRecipe({ ...newRecipe, title: e.target.value })
          }
        />
      </Form.Group>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Meal Type</Form.Label>
            <Form.Select
              value={newRecipe.mealType}
              onChange={(e) =>
                setNewRecipe({ ...newRecipe, mealType: e.target.value })
              }
            >
              <option value="">Select meal type</option>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Calories</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter calories"
              value={newRecipe.calories}
              onChange={(e) =>
                setNewRecipe({ ...newRecipe, calories: e.target.value })
              }
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Protein</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter protein"
              value={newRecipe.protein}
              onChange={(e) =>
                setNewRecipe({ ...newRecipe, protein: e.target.value })
              }
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Carbs</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter carbs"
              value={newRecipe.carbs}
              onChange={(e) =>
                setNewRecipe({ ...newRecipe, carbs: e.target.value })
              }
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Fat</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter fat"
              value={newRecipe.fat}
              onChange={(e) =>
                setNewRecipe({ ...newRecipe, fat: e.target.value })
              }
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Ingredients - Separate with commas</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter ingredients"
          value={newRecipe.ingredients}
          onChange={(e) =>
            setNewRecipe({ ...newRecipe, ingredients: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Instructions</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          placeholder="Enter instructions"
          value={newRecipe.instructions}
          onChange={(e) =>
            setNewRecipe({ ...newRecipe, instructions: e.target.value })
          }
        />
      </Form.Group>

      <Button type="submit"   onClick={() => console.log('BUTTON CLICKED')}
>Add Recipe</Button>
    </Form>
  );
}

export default AddRecipePage;