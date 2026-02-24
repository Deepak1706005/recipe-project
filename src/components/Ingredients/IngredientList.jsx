import { Trash2, Package } from 'lucide-react';

const IngredientList = ({ ingredients, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      vegetable: 'bg-green-100 text-green-800',
      fruit: 'bg-orange-100 text-orange-800',
      meat: 'bg-red-100 text-red-800',
      dairy: 'bg-blue-100 text-blue-800',
      grain: 'bg-yellow-100 text-yellow-800',
      spice: 'bg-purple-100 text-purple-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.other;
  };

  if (ingredients.length === 0) {
    return (
      <div className="card text-center py-12">
        <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No ingredients yet. Start adding some!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {ingredients.map((ingredient) => (
        <div key={ingredient._id} className="card hover:shadow-lg transition">
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-lg font-semibold text-gray-800 capitalize">
              {ingredient.name}
            </h4>
            <button
              onClick={() => onDelete(ingredient._id)}
              className="text-red-500 hover:text-red-700 transition"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
          
          <div className="space-y-2">
            <p className="text-gray-600">
              <span className="font-medium">Quantity:</span> {ingredient.quantity} {ingredient.unit}
            </p>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(ingredient.category)}`}>
              {ingredient.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IngredientList;