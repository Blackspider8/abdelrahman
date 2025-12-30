const recipes = [
    {
        id: 1,
        title: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        rating: 4.8,
        reviews: 234,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Italian",
        ingredients: [
            "400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],
        instructions: [
            "Bring a large pot of salted water to a boil. Add spaghetti and cook until al dente.",
            "While pasta cooks, heat a large pan over medium heat. Add diced pancetta and cook until crispy.",
            "In a bowl, whisk together eggs, grated cheeses, and black pepper.",
            "Drain pasta, reserving 1 cup of pasta water. Add hot pasta to the pan with pancetta.",
            "Remove pan from heat and quickly toss in the egg mixture, adding pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper."
        ],
        nutrition: {
            calories: 520,
            protein: "28g",
            carbs: "65g",
            fat: "18g"
        },
        tips: [
            "Never add the egg mixture while the pan is on heat - it will scramble!",
            "Use the hottest pasta water to help create the creamy sauce.",
            "Guanciale is traditional, but pancetta works great too.",
            "Freshly grated cheese makes all the difference."
        ]
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        image: "https://images.unsplash.com/photo-byTYXNHeVoU?w=800&q=80&auto=format&fit=crop",
        rating: 4.7,
        reviews: 389,
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        difficulty: "Intermediate",
        cuisine: "Asian",
        ingredients: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish"
        ],
        instructions: [
            "Marinate chicken in yogurt and half the tikka masala paste for at least 30 minutes.",
            "Heat oil in a large pan and cook chicken until golden. Remove and set aside.",
            "In the same pan, sauté onion, garlic, and ginger until fragrant.",
            "Add remaining tikka masala paste and cook for 1 minute.",
            "Add canned tomatoes and simmer for 10 minutes until thickened.",
            "Stir in coconut cream and return chicken to the pan. Simmer for 15 minutes.",
            "Garnish with fresh cilantro and serve with basmati rice or naan."
        ],
        nutrition: {
            calories: 485,
            protein: "35g",
            carbs: "18g",
            fat: "32g"
        },
        tips: [
            "Marinate the chicken overnight for maximum flavor.",
            "Don't skip the step of cooking the masala paste - it deepens the flavor.",
            "Adjust the spice level by adding more or less masala paste.",
            "Serve with cooling raita to balance the heat."
        ]
    },
    {
        id: 3,
        title: "Beef Bourguignon",
        description: "Classic French stew with tender beef braised in red wine",
        image: "https://images.unsplash.com/photo-1546833613-3d0d0c0d8f1f?w=800&q=80",
        rating: 4.9,
        reviews: 156,
        prepTime: 30,
        cookTime: 180,
        servings: 6,
        difficulty: "Hard",
        cuisine: "French",
        ingredients: [
            "1.5kg beef chuck, cut into chunks",
            "750ml red wine (Burgundy)",
            "200g bacon, diced",
            "2 onions, quartered",
            "3 carrots, sliced",
            "250g mushrooms, quartered",
            "4 cloves garlic, minced",
            "2 tablespoons tomato paste",
            "Fresh thyme and bay leaves",
            "Salt and pepper"
        ],
        instructions: [
            "Marinate beef in red wine with herbs overnight in the refrigerator.",
            "Preheat oven to 325°F (165°C).",
            "Pat beef dry and sear in batches until browned. Set aside.",
            "Cook bacon until crispy. Remove and set aside.",
            "Sauté onions and carrots in bacon fat until softened.",
            "Add garlic and tomato paste, cook for 1 minute.",
            "Return beef and bacon to pot. Add wine marinade and bring to a simmer.",
            "Cover and braise in oven for 2.5-3 hours until beef is tender.",
            "In the last 30 minutes, add mushrooms and continue cooking.",
            "Season with salt and pepper. Serve hot with crusty bread."
        ],
        nutrition: {
            calories: 625,
            protein: "42g",
            carbs: "22g",
            fat: "35g"
        },
        tips: [
            "Use a good quality red wine - you'll taste the difference.",
            "Don't rush the braising - low and slow is key.",
            "Make this a day ahead - it tastes even better the next day.",
            "Serve with mashed potatoes or crusty French bread."
        ]
    },
    {
        id: 4,
        title: "Vegetarian Pad Thai",
        description: "Sweet and tangy Thai noodles with tofu and vegetables",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
        rating: 4.6,
        reviews: 278,
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Asian",
        ingredients: [
            "400g rice noodles",
            "300g firm tofu, cubed",
            "2 eggs",
            "2 cups bean sprouts",
            "4 green onions, sliced",
            "1/2 cup peanuts, crushed",
            "3 tablespoons tamarind paste",
            "3 tablespoons fish sauce (or soy sauce for vegan)",
            "2 tablespoons brown sugar",
            "2 limes, juiced",
            "Fresh cilantro"
        ],
        instructions: [
            "Soak rice noodles in warm water for 30 minutes until pliable.",
            "Mix tamarind paste, fish sauce, brown sugar, and lime juice for the sauce.",
            "Heat oil in a wok and cook tofu until golden. Remove and set aside.",
            "Scramble eggs in the wok. Push to one side.",
            "Add noodles and sauce. Toss everything together.",
            "Add bean sprouts, green onions, and return tofu to the wok.",
            "Toss everything together and cook for 2 more minutes.",
            "Serve topped with crushed peanuts, lime wedges, and cilantro."
        ],
        nutrition: {
            calories: 420,
            protein: "18g",
            carbs: "58g",
            fat: "14g"
        },
        tips: [
            "Don't overcook the noodles - they should be slightly chewy.",
            "Have all ingredients ready before you start - this cooks fast!",
            "Adjust the sweet/sour balance to your taste.",
            "Add chili flakes or sriracha for extra heat."
        ]
    },
    {
        id: 5,
        title: "Grilled Salmon with Lemon Dill Sauce",
        description: "Tender grilled salmon with a refreshing lemon and dill sauce",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
        rating: 4.8,
        reviews: 192,
        prepTime: 15,
        cookTime: 12,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        ingredients: [
            "4 salmon fillets (150g each)",
            "2 lemons",
            "Fresh dill, chopped",
            "3 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper",
            "Asparagus or green beans for serving"
        ],
        instructions: [
            "Preheat grill to medium-high heat.",
            "Season salmon fillets with salt, pepper, and olive oil.",
            "Grill salmon skin-side down for 5-6 minutes, then flip and grill for 4-5 minutes more.",
            "While salmon cooks, make the sauce: mix lemon juice, olive oil, garlic, and dill.",
            "Grill asparagus alongside the salmon for the last 5 minutes.",
            "Serve salmon with lemon dill sauce drizzled on top and grilled vegetables."
        ],
        nutrition: {
            calories: 385,
            protein: "38g",
            carbs: "4g",
            fat: "24g"
        },
        tips: [
            "Don't overcook salmon - it should be slightly pink in the center.",
            "Let the grill get hot before adding the fish.",
            "Fresh dill makes a huge difference in the sauce.",
            "Serve immediately while hot for best flavor."
        ]
    },
    {
        id: 6,
        title: "Greek Moussaka",
        description: "Traditional layered eggplant casserole with lamb",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
        rating: 4.8,
        reviews: 312,
        prepTime: 45,
        cookTime: 60,
        servings: 6,
        difficulty: "Intermediate",
        cuisine: "Mediterranean",
        ingredients: [
            "3 large eggplants, sliced",
            "500g ground lamb",
            "400g canned tomatoes",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "500ml béchamel sauce",
            "100g parmesan cheese, grated",
            "1 teaspoon cinnamon",
            "1 teaspoon oregano",
            "Olive oil for frying",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Slice eggplants lengthwise into 1cm thick slices. Salt them and let sit for 30 minutes to remove bitterness.",
            "Rinse eggplant slices and pat dry. Fry in olive oil until golden on both sides. Set aside on paper towels.",
            "In a large pan, brown the ground lamb over medium-high heat. Remove excess fat.",
            "Add diced onion and cook until translucent. Add garlic and cook for 1 minute.",
            "Add canned tomatoes, cinnamon, and oregano. Simmer for 20 minutes until sauce thickens. Season with salt and pepper.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer half the eggplant slices, then the meat sauce, then remaining eggplant.",
            "Pour béchamel sauce over the top layer and sprinkle with parmesan cheese.",
            "Bake for 45-60 minutes until golden brown and bubbly.",
            "Let rest for 15 minutes before serving to allow layers to set."
        ],
        nutrition: {
            calories: 485,
            protein: "28g",
            carbs: "32g",
            fat: "28g"
        },
        tips: [
            "Salting the eggplant removes bitterness and prevents it from absorbing too much oil.",
            "Let the moussaka rest after baking - it makes slicing much easier.",
            "You can make this a day ahead and reheat - it actually tastes better the next day.",
            "Traditional moussaka uses béchamel, but you can use a simpler white sauce if preferred."
        ]
    }
];

let currentRecipeIndex = 0;

function getRandomRecipe() {
    const randomIndex = Math.floor(Math.random() * recipes.length);
    return randomIndex;
}

function updateRecipeDisplay(recipe) {
    const recipeImage = document.getElementById('recipeImage');
    if (recipeImage) {
        recipeImage.src = recipe.image;
        recipeImage.alt = recipe.title;
    }

    const ratingOverlay = document.querySelector('.rating-overlay span');
    if (ratingOverlay) {
        ratingOverlay.textContent = `${recipe.rating} (${recipe.reviews} reviews)`;
    }

    const prepTimeEl = document.getElementById('prepTime');
    const cookTimeEl = document.getElementById('cookTime');
    const servingsEl = document.getElementById('servings');
    
    if (prepTimeEl) prepTimeEl.textContent = `${recipe.prepTime} min`;
    if (cookTimeEl) cookTimeEl.textContent = `${recipe.cookTime} min`;
    if (servingsEl) servingsEl.textContent = `${recipe.servings} people`;

    const difficultyTag = document.getElementById('difficultyTag');
    const cuisineTag = document.getElementById('cuisineTag');
    
    if (difficultyTag) {
        difficultyTag.textContent = recipe.difficulty;
        difficultyTag.className = `tag tag-${recipe.difficulty.toLowerCase()}`;
    }
    if (cuisineTag) {
        cuisineTag.textContent = recipe.cuisine;
    }

    const recipeTitle = document.getElementById('recipeTitle');
    const recipeDescription = document.getElementById('recipeDescription');
    
    if (recipeTitle) recipeTitle.textContent = recipe.title;
    if (recipeDescription) recipeDescription.textContent = recipe.description;

    const warningBanner = document.getElementById('warningBanner');
    const totalTime = recipe.prepTime + recipe.cookTime;
    if (warningBanner) {
        if (totalTime > 45) {
            warningBanner.style.display = 'flex';
        } else {
            warningBanner.style.display = 'none';
        }
    }

    updateIngredients(recipe.ingredients);
    
    updateInstructions(recipe.instructions);
    
    updateNutrition(recipe.nutrition);
    
    updateTips(recipe.tips);
}

function updateIngredients(ingredients) {
    const ingredientsList = document.getElementById('ingredientsList');
    if (!ingredientsList) return;

    ingredientsList.innerHTML = '';
    
    ingredients.forEach(function(ingredient, index) {
        const li = document.createElement('li');
        li.setAttribute('data-number', index + 1);
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });
}

function updateInstructions(instructions) {
    const instructionsList = document.getElementById('instructionsList');
    if (!instructionsList) return;

    instructionsList.innerHTML = '';
    
    instructions.forEach(function(instruction) {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });
}

function updateNutrition(nutrition) {
    const nutritionGrid = document.getElementById('nutritionGrid');
    if (!nutritionGrid) return;

    nutritionGrid.innerHTML = '';
    
    const nutritionItems = [
        { label: 'Calories', value: nutrition.calories },
        { label: 'Protein', value: nutrition.protein },
        { label: 'Carbs', value: nutrition.carbs },
        { label: 'Fat', value: nutrition.fat }
    ];

    nutritionItems.forEach(function(item) {
        const div = document.createElement('div');
        div.className = 'nutrition-item';
        div.innerHTML = `
            <div class="label">${item.label}</div>
            <div class="value">${item.value}</div>
        `;
        nutritionGrid.appendChild(div);
    });
}

function updateTips(tips) {
    const tipsList = document.getElementById('tipsList');
    if (!tipsList) return;

    tipsList.innerHTML = '';
    
    tips.forEach(function(tip) {
        const li = document.createElement('li');
        li.textContent = tip;
        tipsList.appendChild(li);
    });
}

function switchTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    
    tabPanes.forEach(function(pane) {
        pane.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    const activePane = document.getElementById(tabName);
    
    if (activeTab) activeTab.classList.add('active');
    if (activePane) activePane.classList.add('active');
}

function loadNewRecipe() {
    let newIndex;
    do {
        newIndex = getRandomRecipe();
    } while (newIndex === currentRecipeIndex && recipes.length > 1);
    
    currentRecipeIndex = newIndex;
    const recipe = recipes[currentRecipeIndex];
    updateRecipeDisplay(recipe);
    
    switchTab('ingredients');
}

function initializeApp() {
    currentRecipeIndex = 0;
    updateRecipeDisplay(recipes[currentRecipeIndex]);
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    const tryAnotherBtn = document.getElementById('tryAnotherBtn');
    if (tryAnotherBtn) {
        tryAnotherBtn.addEventListener('click', loadNewRecipe);
    }
    
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadNewRecipe);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

