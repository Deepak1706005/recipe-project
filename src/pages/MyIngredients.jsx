import { useState, useEffect } from 'react';
import { getIngredients, addIngredient, deleteIngredient } from '../services/api';
import AddIngredient from '../components/Ingredients/AddIngredient';
import IngredientList from '../components/Ingredients/IngredientList';

const MyIngredients = () => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIngredients();
  }, []);

  const fetchIngredients = async () => {
    try {
      const response = await getIngredients();
      setIngredients(response.data);
    } catch (error) {
      console.error('Failed to fetch ingredients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddIngredient = async (data) => {
    try {
      const response = await addIngredient(data);
      setIngredients([response.data, ...ingredients]);
    } catch (error) {
      console.error('Failed to add ingredient:', error);
      alert('Failed to add ingredient');
    }
  };

  const handleDeleteIngredient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ingredient?')) {
      return;
    }

    try {
      await deleteIngredient(id);
      setIngredients(ingredients.filter(ing => ing._id !== id));
    } catch (error) {
      console.error('Failed to delete ingredient:', error);
      alert('Failed to delete ingredient');
    }
  };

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
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Ingredients</h1>
          <p className="text-gray-600">Manage your fridge inventory</p>
        </div>

        <AddIngredient onAdd={handleAddIngredient} />
        
        <IngredientList ingredients={ingredients} onDelete={handleDeleteIngredient} />
      </div>
    </div>
  );
};

export default MyIngredients;