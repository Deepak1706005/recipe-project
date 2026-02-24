import RecipeCard from './RecipeCard';
import { ChefHat } from 'lucide-react';

const RecipeList = ({ recipes, onViewRecipe, onSaveRecipe, showSaveButton = false }) => {
  if (recipes.length === 0) {
    return (
      <div className="card text-center py-12">
        <ChefHat className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No recipes found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe._id || recipe.title}
          recipe={recipe}
          onView={onViewRecipe}
          onSave={onSaveRecipe}
          showSaveButton={showSaveButton}
        />
      ))}
    </div>
  );
};

export default RecipeList;