import { X, Clock, Users, Check, AlertCircle } from 'lucide-react';

const RecipeDetails = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{recipe.title}</h2>
            <p className="text-gray-600 mt-2">{recipe.description}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex gap-4">
            {recipe.cookingTime && (
              <div className="flex items-center space-x-2 text-gray-700">
                <Clock className="h-5 w-5 text-primary" />
                <span>{recipe.cookingTime}</span>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center space-x-2 text-gray-700">
                <Users className="h-5 w-5 text-primary" />
                <span>{recipe.servings} servings</span>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Ingredients</h3>
            <div className="space-y-2">
              {recipe.ingredients && recipe.ingredients.map((ing, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  {ing.available ? (
                    <Check className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-orange-600" />
                  )}
                  <span className={ing.available ? 'text-gray-700' : 'text-orange-700'}>
                    {ing.quantity} {ing.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-800 mb-2">You'll Need to Buy:</h4>
              <ul className="list-disc list-inside text-orange-700">
                {recipe.missingIngredients.map((ing, idx) => (
                  <li key={idx}>{ing}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Instructions</h3>
            <ol className="space-y-3">
              {recipe.instructions && recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    {idx + 1}
                  </span>
                  <p className="text-gray-700 mt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {recipe.youtubeQuery && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Watch Video Tutorial</h3>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(recipe.youtubeQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block"
              >
                Search on YouTube
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;