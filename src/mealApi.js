import axios from "axios";

const api = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1/",
});

export const searchMeals = (query) => api.get(`search.php?s=${query}`);
export const filterByLetter = (letter) => api.get(`search.php?f=${letter}`);
export const getMealDetails = (id) => api.get(`lookup.php?i=${id}`);
export const getRandomMeal = () => api.get("random.php");
