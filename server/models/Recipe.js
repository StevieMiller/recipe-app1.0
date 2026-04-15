const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  mealType: String,
  ingredients: String,
  instructions: String,
});

module.exports = mongoose.model('Recipe', recipeSchema);