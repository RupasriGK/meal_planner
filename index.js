const API_KEY = "a64caa1199404f11a206d56b9eed36b7";

async function getMealPlan() {
  const timeFrame = document.getElementById("timeFrame").value;
  const calories = document.getElementById("calories").value;

  let url = `https://api.spoonacular.com/mealplanner/generate?timeFrame=${timeFrame}&apiKey=${API_KEY}`;

  if (calories) {
    url += `&targetCalories=${calories}`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (timeFrame === "day") {
      displayMeals(data.meals);
    } else {
      displayWeeklyMeals(data.week);
    }

  } catch (error) {
    console.log(error);
  }
}

async function displayMeals(meals) {
  const container = document.getElementById("mealContainer");
  container.innerHTML = "";

  for (let i = 0; i < meals.length; i++) {
    const meal = meals[i];

    const res = await fetch(`https://api.spoonacular.com/recipes/${meal.id}/information?apiKey=${API_KEY}`);
    const data = await res.json();

    container.innerHTML += createCard(data);
  }
}

async function displayWeeklyMeals(week) {
  const container = document.getElementById("mealContainer");
  container.innerHTML = "";

  for (let day in week) {
    container.innerHTML += `<h3 class="mt-4">${day.toUpperCase()}</h3>`;

    const meals = week[day].meals;

    for (let i = 0; i < meals.length; i++) {
      const meal = meals[i];

      const res = await fetch(`https://api.spoonacular.com/recipes/${meal.id}/information?apiKey=${API_KEY}`);
      const data = await res.json();

      container.innerHTML += createCard(data);
    }
  }
}

function createCard(meal) {
  return `
    <div class="col-md-4 mb-4">
      <div class="card shadow p-3 text-center">
        <div class="card-body">
           <img src="${meal.image}" 
               class="card-img"
               alt="${meal.title}">
          <h5 class="card-title">${meal.title}</h5>
          <p>${meal.readyInMinutes} mins</p>

          <button class="btn btn-primary"
            onclick="alert('Recipe feature coming soon!')">
            View Recipe
          </button>

        </div>
      </div>
    </div>
  `;
}