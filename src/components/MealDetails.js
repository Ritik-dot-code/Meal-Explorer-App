import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { MealContext } from "../MealContext";

function MealDetails({ mealId, onBack }) {
  const [meal, setMeal] = useState(null);
  const { resetMeals } = useContext(MealContext);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const { data } = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
        );
        setMeal(data.meals[0]);
      } catch {
        setMeal(null);
      }
    };
    fetchDetails();
  }, [mealId]);

  if (!meal) return <p>Loading...</p>;

  // ingredients + measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const msr = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push({ ing, msr });
  }

  const handleBack = () => {
    onBack?.();
    resetMeals(); 
  };

  return (
    <div className="meal-details">
      <button className="back-btn" onClick={handleBack}>⬅ Back</button>
      <h2>{meal.strMeal}</h2>
      <p><b>Category:</b> {meal.strCategory}</p>
      <p><b>Area:</b> {meal.strArea}</p>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />

      <h3>Instructions</h3>
      <p>{meal.strInstructions}</p>

      <h3>Ingredients</h3>
      <ul className="ingredients">
        {ingredients.map((x, idx) => (
          <li key={idx}>
            <img
              src={`https://www.themealdb.com/images/ingredients/${x.ing}-Small.png`}
              alt={x.ing}
            />
            {x.ing} - {x.msr}
          </li>
        ))}
      </ul>

      {meal.strYoutube && (
        <div className="video">
          <h3>🎥 Tutorial</h3>
          <iframe
            width="400"
            height="250"
            src={meal.strYoutube.replace("watch?v=", "embed/")}
            title="YouTube video"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}

export default MealDetails;
