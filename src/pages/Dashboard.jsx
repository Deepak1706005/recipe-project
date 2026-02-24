import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getIngredients, generateRecipes, toggleSaveRecipe } from '../services/api';
import RecipeList from '../components/Recipes/RecipeList';
import RecipeDetails from '../components/Recipes/RecipeDetails';
import { Sparkles, Package, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchIngredients();
  }, []);

  const fetchIngredients = async () => {
    try {
      const response = await getIngredients();
      setIngredients(response.data);
    } catch (error) {
      console.error('Failed to fetch ingredients:', error);
    }
  };

  const handleGenerateRecipes = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await generateRecipes();
      setRecipes(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to generate recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = async (recipeId) => {
    try {
      const response = await toggleSaveRecipe(recipeId);
      setRecipes(recipes.map(r => r._id === recipeId ? response.data : r));
    } catch (error) {
      console.error('Failed to save recipe:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-600">Generate AI recipes from your ingredients</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-800">Your Ingredients</h3>
              <Package className="h-6 w-6 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">{ingredients.length}</p>
            <Link to="/ingredients" className="text-sm text-primary hover:underline mt-2 inline-block">
              Manage Ingredients →
            </Link>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-800">Generated Recipes</h3>
              <Sparkles className="h-6 w-6 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-600">{recipes.length}</p>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <h3 className="text-lg font-semibold mb-4">Ready to Cook?</h3>
            <button
              onClick={handleGenerateRecipes}
              disabled={loading || ingredients.length === 0}
              className="w-full bg-white text-green-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Get AI Recipes ✨'}
            </button>
          </div>
        </div>

        {ingredients.length === 0 && (
          <div className="card bg-yellow-50 border border-yellow-200 mb-8">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">No Ingredients Added</h3>
                <p className="text-yellow-700 mb-3">
                  Add some ingredients to your fridge to generate personalized AI recipes!
                </p>
                <Link to="/ingredients" className="btn-primary">
                  Add Ingredients Now
                </Link>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="card bg-red-50 border border-red-200 mb-8">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {recipes.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your AI Generated Recipes</h2>
            <RecipeList
              recipes={recipes}
              onViewRecipe={setSelectedRecipe}
              onSaveRecipe={handleSaveRecipe}
              showSaveButton={true}
            />
          </div>
        )}
      </div>

      {selectedRecipe && (
        <RecipeDetails recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default Dashboard;