import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getHomeRecipes } from '../services/api';
import RecipeList from '../components/Recipes/RecipeList';
import RecipeDetails from '../components/Recipes/RecipeDetails';
import { ChefHat, Sparkles, Clock, DollarSign, TrendingUp } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();

  const [category, setCategory] = useState('trending');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // 🔹 Categories
  const categories = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'seasonal', label: 'Seasonal', icon: Sparkles },
    { id: 'quick', label: 'Quick Meals', icon: Clock },
    { id: 'budget', label: 'Budget Friendly', icon: DollarSign }
  ];

  // 🔹 Fetch Recipes Effect (Fixed)
  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);

      try {
        const response = await getHomeRecipes(category);
        setRecipes(response.data);
      } catch (error) {
        console.error('Failed to fetch recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [category]); // ✅ Only category dependency (no warning)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* 🔹 Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <ChefHat className="h-20 w-20 text-primary" />
          </div>

          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            What's in My Fridge?
          </h1>

          <p className="text-xl text-gray-600 mb-8">
            AI-Powered Recipe Discovery & Meal Planning
          </p>

          {/* 🔹 Auth Buttons */}
          {!isAuthenticated && (
            <div className="flex justify-center gap-4">
              <Link to="/register" className="btn-primary px-8 py-3 text-lg">
                Get Started Free
              </Link>

              <Link to="/login" className="btn-secondary px-8 py-3 text-lg">
                Login
              </Link>
            </div>
          )}
        </div>

        {/* 🔹 Quick Actions (Only Logged In) */}
        {isAuthenticated && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <Link
                to="/ingredients"
                className="p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
              >
                <h3 className="font-semibold text-lg mb-2">
                  Add Ingredients
                </h3>
                <p className="text-gray-600">
                  Stock your virtual fridge
                </p>
              </Link>

              <Link
                to="/dashboard"
                className="p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
              >
                <h3 className="font-semibold text-lg mb-2">
                  Get AI Recipes
                </h3>
                <p className="text-gray-600">
                  Generate personalized recipes
                </p>
              </Link>

              <Link
                to="/meal-plan"
                className="p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
              >
                <h3 className="font-semibold text-lg mb-2">
                  Plan Meals
                </h3>
                <p className="text-gray-600">
                  Create weekly meal plans
                </p>
              </Link>

            </div>
          </div>
        )}

        {/* 🔹 Discover Recipes */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Discover Recipes
          </h2>

          {/* 🔹 Category Buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((cat) => {
              const Icon = cat.icon;

              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
                    category === cat.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* 🔹 Loading */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <RecipeList
              recipes={recipes}
              onViewRecipe={setSelectedRecipe}
              showSaveButton={false}
            />
          )}
        </div>
      </div>

      {/* 🔹 Recipe Details Modal */}
      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
};

export default Home;
