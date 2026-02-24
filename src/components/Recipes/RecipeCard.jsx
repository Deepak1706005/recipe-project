import { Clock, Users, ChefHat, Bookmark, Youtube } from 'lucide-react';

const RecipeCard = ({ recipe, onView, onSave, showSaveButton = false }) => {
  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      hard: 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || colors.easy;
  };

  const openYouTube = () => {
    if (recipe.youtubeQuery) {
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(recipe.youtubeQuery)}`, '_blank');
    }
  };

  return (
    <div className="card hover:shadow-xl transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{recipe.title}</h3>
        {showSaveButton && (
          <button
            onClick={() => onSave(recipe._id)}
            className={`${recipe.isSaved ? 'text-primary' : 'text-gray-400'} hover:text-primary transition`}
          >
            <Bookmark className="h-6 w-6" fill={recipe.isSaved ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <p className="text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {recipe.cookingTime && (
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>{recipe.cookingTime}</span>
          </div>
        )}
        {recipe.servings && (
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} servings</span>
          </div>
        )}
        {recipe.difficulty && (
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
        )}
      </div>

      {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-orange-600 mb-1">Missing Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {recipe.missingIngredients.slice(0, 3).map((ing, idx) => (
              <span key={idx} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                {ing}
              </span>
            ))}
            {recipe.missingIngredients.length > 3 && (
              <span className="text-xs text-gray-500">+{recipe.missingIngredients.length - 3} more</span>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button onClick={() => onView(recipe)} className="flex-1 btn-primary flex items-center justify-center space-x-2">
          <ChefHat className="h-4 w-4" />
          <span>View Recipe</span>
        </button>
        {recipe.youtubeQuery && (
          <button onClick={openYouTube} className="btn-secondary flex items-center justify-center space-x-2">
            <Youtube className="h-4 w-4" />
            <span>Video</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;