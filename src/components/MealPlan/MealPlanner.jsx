import { useState } from 'react';
import { Sparkles, Check } from 'lucide-react';

const MealPlanner = ({ recipes, onGenerate }) => {
  const [selectedRecipes, setSelectedRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleToggleRecipe = (recipeId) => {
    if (selectedRecipes.includes(recipeId)) {
      setSelectedRecipes(selectedRecipes.filter(id => id !== recipeId));
    } else {
      setSelectedRecipes([...selectedRecipes, recipeId]);
    }
  };

  const handleSubmit = async () => {
    if (selectedRecipes.length === 0) {
      alert('Please select at least one recipe');
      return;
    }

    setLoading(true);
    try {
      await onGenerate(selectedRecipes);
    } finally {
      setLoading(false);
    }
  };

  if (recipes.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-500 text-lg mb-4">No saved recipes found</p>
        <p className="text-gray-400">Save some recipes first to create a meal plan!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Recipes for Your Meal Plan</h2>
      <p className="text-gray-600 mb-6">Choose multiple recipes and AI will distribute them across the week</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {recipes.map(recipe => (
          <div
            key={recipe._id}
            onClick={() => handleToggleRecipe(recipe._id)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              selectedRecipes.includes(recipe._id)
                ? 'border-primary bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">{recipe.title}</h3>
                <p className="text-sm text-gray-600">{recipe.cookingTime || 'No time specified'}</p>
                {recipe.difficulty && (
                  <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-gray-100">
                    {recipe.difficulty}
                  </span>
                )}
              </div>
              {selectedRecipes.includes(recipe._id) && (
                <div className="flex-shrink-0 ml-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <p className="text-gray-600">
          <span className="font-semibold">{selectedRecipes.length}</span> recipe(s) selected
        </p>
        <button
          onClick={handleSubmit}
          disabled={loading || selectedRecipes.length === 0}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="h-5 w-5" />
          <span>{loading ? 'Generating...' : 'Generate AI Meal Plan'}</span>
        </button>
      </div>
    </div>
  );
};

export default MealPlanner;