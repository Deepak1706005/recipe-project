import { ShoppingCart, Check, Download, Printer } from 'lucide-react';

const GroceryList = ({ groceryList, onToggleItem }) => {
  if (!groceryList || groceryList.length === 0) {
    return (
      <div className="card text-center py-12">
        <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No grocery list generated yet</p>
        <p className="text-gray-400 mt-2">Create a meal plan first!</p>
      </div>
    );
  }

  const purchasedCount = groceryList.filter(item => item.isPurchased).length;
  const totalCount = groceryList.length;
  const progress = (purchasedCount / totalCount) * 100;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const listText = groceryList
      .map(item => `${item.isPurchased ? '✓' : '☐'} ${item.ingredient} - ${item.quantity}`)
      .join('\n');
    
    const blob = new Blob([listText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grocery-list.txt';
    a.click();
  };

  const groupByCategory = () => {
    // Group items by their first letter for organization
    const grouped = {};
    groceryList.forEach(item => {
      const firstLetter = item.ingredient.charAt(0).toUpperCase();
      if (!grouped[firstLetter]) grouped[firstLetter] = [];
      grouped[firstLetter].push(item);
    });
    return grouped;
  };

  const groupedItems = groupByCategory();

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <ShoppingCart className="h-8 w-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Shopping List</h2>
            <p className="text-gray-600">
              {purchasedCount} of {totalCount} items purchased
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="btn-secondary flex items-center space-x-2"
            title="Print List"
          >
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </button>
          <button
            onClick={handleDownload}
            className="btn-secondary flex items-center space-x-2"
            title="Download as Text"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-primary h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Grocery Items */}
      <div className="space-y-6">
        {Object.keys(groupedItems).sort().map(letter => (
          <div key={letter}>
            <h3 className="text-lg font-bold text-gray-700 mb-3 border-b border-gray-300 pb-2">
              {letter}
            </h3>
            <div className="space-y-2">
              {groupedItems[letter].map((item, idx) => {
                const globalIdx = groceryList.findIndex(
                  gi => gi.ingredient === item.ingredient && gi.quantity === item.quantity
                );
                return (
                  <div
                    key={idx}
                    onClick={() => onToggleItem(globalIdx)}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition ${
                      item.isPurchased 
                        ? 'bg-green-50 hover:bg-green-100' 
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                      item.isPurchased 
                        ? 'bg-primary border-primary' 
                        : 'border-gray-300'
                    }`}>
                      {item.isPurchased && <Check className="h-4 w-4 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        item.isPurchased ? 'text-gray-500 line-through' : 'text-gray-800'
                      }`}>
                        {item.ingredient}
                      </p>
                      <p className={`text-sm ${
                        item.isPurchased ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {item.quantity}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      {purchasedCount === totalCount && totalCount > 0 && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-semibold text-center">
            🎉 All items purchased! Happy cooking!
          </p>
        </div>
      )}
    </div>
  );
};

export default GroceryList;