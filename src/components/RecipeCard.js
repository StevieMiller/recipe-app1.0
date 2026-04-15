import { Card, Button } from 'react-bootstrap';

function RecipeCard({ recipe, onDelete, onEdit }) {
  return (
    <div className='recipe-card'>
      <Card className="mb-3 h-100">
        <Card.Body>
          <Card.Title className='card-title'>{recipe.title}</Card.Title>

          {recipe.mealType && (
            <Card.Text>
              <strong>Meal Type:</strong> {recipe.mealType}
            </Card.Text>
          )}

          <Card.Text>
            <strong>Calories:</strong> {recipe.calories}
          </Card.Text>
          <Card.Text>
            <strong>Protein:</strong> {recipe.protein}g
          </Card.Text>
          <Card.Text>
            <strong>Carbs:</strong> {recipe.carbs}g
          </Card.Text>
          <Card.Text>
            <strong>Fat:</strong> {recipe.fat}g
          </Card.Text>

         {recipe.ingredients && (
  <>
    <strong>Ingredients:</strong>
    <ul>
      {recipe.ingredients.split(',').map((item, index) => (
        <li key={index}>{item.trim()}</li>
      ))}
    </ul>
  </>
)}

          {recipe.instructions && (
            <Card.Text>
              <strong>Instructions:</strong> {recipe.instructions}
            </Card.Text>
          )}

          {/* ✅ Edit button */}
          <Button className="me-2" onClick={() => onEdit(recipe)}>
            Edit
          </Button>

          {/* Existing delete */}
          <Button className='delete-btn' onClick={() => onDelete(recipe)}>
            Delete
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default RecipeCard;