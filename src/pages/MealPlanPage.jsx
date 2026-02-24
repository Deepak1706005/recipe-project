import { useState, useEffect } from 'react';
import {
  getRecipes,
  generateMealPlan,
  generateGroceryList,
  getActiveMealPlan,
  toggleGroceryItem
} from '../services/api';
import { Calendar, ShoppingCart, Check, Sparkles } from 'lucide-react';

const MealPlanPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipes, setSelectedRecipes] = useState([]);
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('create');

  useEffect(() => {
    fetchRecipes();
    fetchActiveMealPlan();
  }, []);

  /* ================= FETCH ================= */

  const fetchRecipes = async () => {
    try {
      const res = await getRecipes();
      setRecipes(res.data.filter(r => r.isSaved));
    } catch (err) {
      console.error('Fetch recipes error:', err);
    }
  };

  const fetchActiveMealPlan = async () => {
    try {
      const res = await getActiveMealPlan();
      if (res.data) {
        setMealPlan(res.data);
        setView('view');
      }
    } catch (err) {
      console.error('Fetch meal plan error:', err);
    }
  };

  /* ================= SELECT RECIPES ================= */

  const handleToggleRecipe = (recipe) => {
    const exists = selectedRecipes.find(r => r._id === recipe._id);
    if (exists) {
      setSelectedRecipes(selectedRecipes.filter(r => r._id !== recipe._id));
    } else {
      setSelectedRecipes([...selectedRecipes, recipe]);
    }
  };

  const isRecipeSelected = (id) =>
    selectedRecipes.some(r => r._id === id);

  /* ================= GENERATE MEAL PLAN ================= */

  const handleGenerateMealPlan = async () => {
    if (!selectedRecipes.length) {
      alert('Please select at least one recipe');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        recipeIds: selectedRecipes.map(r => r._id),
        days: 7,
        weekStartDate: new Date()
      };

      const res = await generateMealPlan(payload);
      setMealPlan(res.data);
      setView('view');
    } catch (err) {
      console.error('Meal plan generation failed:', err);
      alert('Failed to generate meal plan');
    } finally {
      setLoading(false);
    }
  };

  /* ================= GROCERY LIST ================= */

  const handleGenerateGroceryList = async () => {
    if (!mealPlan) return;

    setLoading(true);
    try {
      const res = await generateGroceryList(mealPlan._id);
      setMealPlan(res.data);
    } catch (err) {
      console.error('Grocery list error:', err);
      alert('Failed to generate grocery list');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleGroceryItem = async (index) => {
    try {
      const res = await toggleGroceryItem(mealPlan._id, index);
      setMealPlan(res.data);
    } catch (err) {
      console.error('Toggle grocery item error:', err);
    }
  };

  /* ================= HELPERS ================= */

  const groupedMeals = mealPlan?.meals?.reduce((acc, meal) => {
    acc[meal.day] = acc[meal.day] || [];
    acc[meal.day].push(meal);
    return acc;
  }, {});

  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Meal Planner
          </h1>
          <p className="text-gray-600">
            Plan your weekly meals with AI
          </p>
        </div>

        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setView('create')}
            className={`px-6 py-3 rounded-lg font-semibold ${
              view === 'create'
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700'
            }`}
          >
            Create New Plan
          </button>

          {mealPlan && (
            <button
              onClick={() => setView('view')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                view === 'view'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              View Current Plan
            </button>
          )}
        </div>

        {/* ================= CREATE VIEW ================= */}

        {view === 'create' && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">
              Select Recipes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {recipes.map(recipe => (
                <div
                  key={recipe._id}
                  onClick={() => handleToggleRecipe(recipe)}
                  className={`p-4 rounded-lg border-2 cursor-pointer ${
                    isRecipeSelected(recipe._id)
                      ? 'border-primary bg-green-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex justify-between">
                    <h3 className="font-semibold">
                      {recipe.title}
                    </h3>
                    {isRecipeSelected(recipe._id) && (
                      <Check className="text-primary" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    {recipe.cookingTime}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={handleGenerateMealPlan}
              disabled={loading}
              className={`btn-primary flex items-center gap-2 ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Sparkles />
              {loading ? 'Generating...' : 'Generate AI Meal Plan'}
            </button>
          </div>
        )}

        {/* ================= VIEW PLAN ================= */}

        {view === 'view' && mealPlan && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold flex gap-2">
                  <Calendar />
                  Weekly Meal Plan
                </h2>

                {!mealPlan.groceryList?.length && (
                  <button
                    onClick={handleGenerateGroceryList}
                    disabled={loading}
                    className={`btn-primary flex gap-2 ${
                      loading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <ShoppingCart />
                    {loading ? 'Generating...' : 'Generate Grocery List'}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {days.map(day => (
                  <div key={day} className="bg-gray-100 p-4 rounded">
                    <h3 className="font-bold mb-2">{day}</h3>
                    {groupedMeals?.[day]?.length ? (
                      groupedMeals[day].map((meal, idx) => (
                        <div key={idx} className="bg-white p-2 rounded mb-2">
                          <p className="text-xs uppercase text-gray-500">
                            {meal.mealType}
                          </p>
                          <p className="font-semibold">
                            {meal.recipeName}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">
                        No meals planned
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ================= GROCERY LIST ================= */}

            {mealPlan.groceryList?.length > 0 && (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4 flex gap-2">
                  <ShoppingCart />
                  Grocery List
                </h2>

                {mealPlan.groceryList.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleToggleGroceryItem(idx)}
                    className={`p-3 rounded cursor-pointer flex gap-3 ${
                      item.isPurchased
                        ? 'bg-green-50 line-through'
                        : 'bg-gray-50'
                    }`}
                  >
                    <Check />
                    {item.ingredient} – {item.quantity}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default MealPlanPage;
