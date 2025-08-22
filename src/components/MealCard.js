import React from "react";
import "../App.css";

function MealCard({ meal, onClick }) {
  return (
    <div className="meal-card" onClick={onClick}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
    </div>
  );
}

export default MealCard;
