import axios from 'axios';

/* ===============================
   Axios Instance
================================ */
const API = axios.create({
  baseURL: 'https://recipe-project-back.onrender.com/api',
});

/* ===============================
   Attach JWT Token Automatically
================================ */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ===============================
   AUTH APIs
================================ */
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

/* ===============================
   INGREDIENT APIs
================================ */
export const getIngredients = () => API.get('/ingredients');
export const addIngredient = (data) => API.post('/ingredients', data);
export const updateIngredient = (id, data) =>
  API.put(`/ingredients/${id}`, data);
export const deleteIngredient = (id) =>
  API.delete(`/ingredients/${id}`);

/* ===============================
   RECIPE APIs
================================ */
export const generateRecipes = () =>
  API.post('/recipes/generate');

export const getHomeRecipes = (category) =>
  API.get(`/recipes/home/${category}`);

export const getRecipes = () =>
  API.get('/recipes');

export const getRecipe = (id) =>
  API.get(`/recipes/${id}`);

export const toggleSaveRecipe = (id) =>
  API.put(`/recipes/${id}/save`);

export const deleteRecipe = (id) =>
  API.delete(`/recipes/${id}`);

/* ===============================
   MEAL PLAN APIs
================================ */

// 🔥 IMPORTANT: backend expects recipeIds array
export const generateMealPlan = (data) =>
  API.post('/mealplans/generate', data);

export const generateGroceryList = (mealPlanId) =>
  API.post(`/mealplans/${mealPlanId}/grocery-list`);

export const getMealPlans = () =>
  API.get('/mealplans');

export const getActiveMealPlan = () =>
  API.get('/mealplans/active');

export const toggleGroceryItem = (mealPlanId, itemIndex) =>
  API.put(`/mealplans/${mealPlanId}/grocery/${itemIndex}`);

export const deleteMealPlan = (mealPlanId) =>
  API.delete(`/mealplans/${mealPlanId}`);

/* ===============================
   EXPORT DEFAULT INSTANCE
================================ */
export default API;
