import React, { useContext } from "react";
import AlphabetList from "../components/AlphabetList";
import SearchBar from "../components/SearchBar";
import MealCard from "../components/MealCard";
import { MealContext } from "../MealContext";

function Home({ onSelectMeal }) {
  const {
    meals,
    loading,
    searchMeals,
    fetchMealsByLetter,
    fetchRandomMeal,
  } = useContext(MealContext);

  return (
    <div className="home">
      <SearchBar onSearch={searchMeals} />
      <AlphabetList onLetterClick={fetchMealsByLetter} />
      <button className="random-btn" onClick={fetchRandomMeal}>
        🎲 Surprise Me!
      </button>

      {loading && <p>Loading...</p>}
      {!loading && meals.length === 0 && <p>No meals found.</p>}

      <div className="meal-grid">
        {meals.map((meal) => (
          <MealCard
            key={meal.idMeal}
            meal={meal}
            onClick={() => onSelectMeal(meal.idMeal)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
