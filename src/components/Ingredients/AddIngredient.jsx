import { useState } from 'react';
import { Plus } from 'lucide-react';

const AddIngredient = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'piece',
    category: 'other',
    expiryDate: ''
  });

  const categories = ['vegetable', 'fruit', 'meat', 'dairy', 'grain', 'spice', 'other'];
  const units = ['piece', 'kg', 'g', 'liter', 'ml', 'cup', 'tbsp', 'tsp'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      name: '',
      quantity: '',
      unit: 'piece',
      category: 'other',
      expiryDate: ''
    });
  };

  return (
    <div className="card mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Ingredient</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <input
          type="text"
          placeholder="Ingredient name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          required
        />
        
        <input
          type="text"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          className="input-field"
          required
        />
        
        <select
          value={formData.unit}
          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          className="input-field"
        >
          {units.map(unit => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
        
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="input-field"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <button type="submit" className="btn-primary flex items-center justify-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};

export default AddIngredient;