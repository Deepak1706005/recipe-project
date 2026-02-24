import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ChefHat, LogOut, Home, Package, BookOpen, Calendar } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-gray-800">What's in My Fridge</span>
          </Link>

          {isAuthenticated && (
            <div className="flex items-center space-x-6">
              <Link to="/dashboard" className="flex items-center space-x-1 text-gray-700 hover:text-primary transition">
                <Home className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <Link to="/ingredients" className="flex items-center space-x-1 text-gray-700 hover:text-primary transition">
                <Package className="h-5 w-5" />
                <span>Ingredients</span>
              </Link>
              <Link to="/recipes" className="flex items-center space-x-1 text-gray-700 hover:text-primary transition">
                <BookOpen className="h-5 w-5" />
                <span>Recipes</span>
              </Link>
              <Link to="/meal-plan" className="flex items-center space-x-1 text-gray-700 hover:text-primary transition">
                <Calendar className="h-5 w-5" />
                <span>Meal Plan</span>
              </Link>
              
              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300">
                <span className="text-sm text-gray-600">Hi, {user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          {!isAuthenticated && (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-primary transition">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;