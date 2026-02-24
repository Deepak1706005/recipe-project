import { Calendar, ChefHat } from 'lucide-react';

const WeeklyPlan = ({ mealPlan }) => {
  if (!mealPlan) {
    return (
      <div className="card text-center py-12">
        <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No meal plan created yet</p>
      </div>
    );
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const groupedMeals = mealPlan.meals.reduce((acc, meal) => {
    if (!acc[meal.day]) acc[meal.day] = [];
    acc[meal.day].push(meal);
    return acc;
  }, {});

  const getMealTypeColor = (mealType) => {
    const colors = {
      breakfast: 'bg-yellow-100 text-yellow-800',
      lunch: 'bg-blue-100 text-blue-800',
      dinner: 'bg-purple-100 text-purple-800',
      snack: 'bg-pink-100 text-pink-800'
    };
    return colors[mealType] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <Calendar className="h-8 w-8 text-primary" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Your Weekly Meal Plan</h2>
          <p className="text-gray-600">
            Week starting: {new Date(mealPlan.weekStartDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {days.map(day => (
          <div key={day} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-300 pb-2">
              {day}
            </h3>
            <div className="space-y-3">
              {groupedMeals[day] && groupedMeals[day].length > 0 ? (
                groupedMeals[day].map((meal, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="flex items-start space-x-2">
                      <ChefHat className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                      <div className="flex-1 min-w-0">
                        <span className={`inline-block text-xs px-2 py-1 rounded-full mb-1 ${getMealTypeColor(meal.mealType)}`}>
                          {meal.mealType}
                        </span>
                        <p className="font-semibold text-gray-800 text-sm truncate">
                          {meal.recipeName}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-400 text-sm">No meals planned</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            <p><span className="font-semibold">{mealPlan.meals.length}</span> total meals planned</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <div className="w-3 h-3 rounded-full bg-yellow-200"></div>
            <span>Breakfast</span>
            <div className="w-3 h-3 rounded-full bg-blue-200 ml-3"></div>
            <span>Lunch</span>
            <div className="w-3 h-3 rounded-full bg-purple-200 ml-3"></div>
            <span>Dinner</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyPlan;