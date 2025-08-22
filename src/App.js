import React, { useState, useContext } from "react";
import Home from "./pages/Home";
import MealDetails from "./components/MealDetails";
import "./App.css";
import { MealProvider, MealContext } from ".//MealContext";

function AppInner() {
  const [selectedMeal, setSelectedMeal] = useState(null);
  const { resetMeals } = useContext(MealContext);

  const handleBack = () => {
    setSelectedMeal(null);
    resetMeals(); 
  };

  return (
    <div className="App">
      <h1 className="app-title">🍽 Meal Explorer</h1>
      {selectedMeal ? (
        <MealDetails mealId={selectedMeal} onBack={handleBack} />
      ) : (
        <Home onSelectMeal={setSelectedMeal} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <MealProvider>
      <AppInner />
    </MealProvider>
  );
}
