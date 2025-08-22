import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MealContext = createContext();

export function MealProvider({ children }) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- helpers ---
  const setSafeMeals = (arr) => setMeals(Array.isArray(arr) ? arr : []);

  // Search by name
  const searchMeals = async (name) => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
      );
      setSafeMeals(data.meals);
    } catch {
      setSafeMeals([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter by first letter
  const fetchMealsByLetter = async (letter) => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
      );
      setSafeMeals((data.meals || []).slice(0, 10));
    } catch {
      setSafeMeals([]);
    } finally {
      setLoading(false);
    }
  };

  // Random meal
  const fetchRandomMeal = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/random.php`
      );
      setSafeMeals(data.meals);
    } catch {
      setSafeMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const resetMeals = () => setMeals([]);

  
  useEffect(() => {
    setMeals([]); 
  }, []);

  return (
    <MealContext.Provider
      value={{
        meals,
        loading,
        searchMeals,
        fetchMealsByLetter,
        fetchRandomMeal,
        resetMeals,
      }}
    >
      {children}
    </MealContext.Provider>
  );
}
