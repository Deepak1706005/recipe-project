import { useState, useEffect } from 'react';
import { getRecipes, toggleSaveRecipe, deleteRecipe } from '../services/api';
import RecipeList from '../components/Recipes/RecipeList';
import RecipeDetails from '../components/Recipes/RecipeDetails';
import { BookOpen, Bookmark } from 'lucide-react';

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await getRecipes();
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to fetch recipes:', error);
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

  const filteredRecipes = filter === 'saved' 
    ? recipes.filter(r => r.isSaved)
    : recipes;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Recipes</h1>
          <p className="text-gray-600">View and manage your generated recipes</p>
        </div>

        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
              filter === 'all' ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>All Recipes ({recipes.length})</span>
          </button>
          <button
            onClick={() => setFilter('saved')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
              filter === 'saved' ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Bookmark className="h-5 w-5" />
            <span>Saved ({recipes.filter(r => r.isSaved).length})</span>
          </button>
        </div>

        <RecipeList
          recipes={filteredRecipes}
          onViewRecipe={setSelectedRecipe}
          onSaveRecipe={handleSaveRecipe}
          showSaveButton={true}
        />
      </div>

      {selectedRecipe && (
        <RecipeDetails recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default MyRecipes;