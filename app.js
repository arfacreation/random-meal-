let meals = [
  {
    name: "🍔 Burger with Fries",
    recipe: "Grill a beef patty, place it in a bun with cheese, lettuce, and tomato. Serve with crispy fries."
  },
  {
    name: "🍕 Cheesy Pizza",
    recipe: "Spread pizza sauce on dough, add mozzarella cheese and toppings of your choice. Bake until golden."
  },
  {
    name: "🥗 Fresh Veg Salad",
    recipe: "Mix lettuce, cucumber, tomato, and carrots. Add olive oil, lemon juice, and a pinch of salt."
  },
  {
    name: "🍛 Chicken Curry with Rice",
    recipe: "Cook chicken with onions, tomatoes, garlic, and spices. Serve with steamed rice."
  },
  {
    name: "🍝 Spaghetti Pasta",
    recipe: "Boil spaghetti, toss with garlic, tomato sauce, olive oil, and herbs. Add parmesan if you like."
  },
  {
    name: "🐟 Grilled Fish",
    recipe: "Marinate fish with lemon, salt, and spices. Grill until golden and serve hot."
  },
  {
    name: "🥪 Sandwich",
    recipe: "Layer bread with cheese, tomato, cucumber, and lettuce. Add mayo or ketchup, then toast."
  },
  {
    name: "🍜 Noodles",
    recipe: "Boil noodles, stir-fry with soy sauce, garlic, veggies, and scrambled egg for extra taste."
  }
];


function Meal() {
  let random = Math.floor(Math.random() * meals.length);
  let meal = meals[random];
  document.getElementById("result").innerHTML =
    `<div style="font-size:28px; margin:15px 0;">${meal.name}</div>
     <div style="font-size:18px; color:#333; max-width:500px; margin:auto; line-height:1.6;">
       📖 Recipe: ${meal.recipe}
     </div>`;
}