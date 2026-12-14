const foods = {
    pizza: {
        name: "Pizza Margherita",
        image: "pizza.jpg", 
        description: "Pizza Margherita is a typical Neapolitan pizza, made with tomatoes, mozzarella, and basil.",
        recipe: `
            <h3>Ingredients:</h3>
            <ul>
                <li>Pizza dough (1 ball)</li>
                <li>Tomato sauce (1/2 cup)</li>
                <li>Fresh mozzarella cheese (200g, sliced)</li>
                <li>Fresh basil leaves</li>
                <li>Olive oil (2 tablespoons)</li>
                <li>Salt (to taste)</li>
            </ul>
            <h3>Instructions:</h3>
            <p>1. Preheat your oven to the highest temperature (usually 250°C or 480°F).</p>
            <p>2. Stretch the pizza dough into a round shape on a floured surface.</p>
            <p>3. Spread the tomato sauce evenly over the dough and add a pinch of salt.</p>
            <p>4. Arrange the fresh mozzarella slices on top.</p>
            <p>5. Bake in the oven for 10 to 15 minutes, until the crust is golden brown.</p>
            <p>6. Remove from the oven and top with fresh basil leaves and a drizzle of olive oil.</p>
        `
    },
    Lasagna: {
        name: "Lasagna",
        image: "Lasagna.jpg",
        description: "Lasagna is a classic Italian dish made with layers of pasta, meat sauce, and cheese.",
        recipe: `
            <h3>Ingredients:</h3>
            <ul>
                <li>Lasagna noodles (12 sheets)</li>
                <li>Ground beef (500g)</li>
                <li>Tomato sauce (2 cups)</li>
                <li>Ricotta cheese (1 cup)</li>
                <li>Mozzarella cheese (2 cups, shredded)</li>
                <li>Parmesan cheese (1/2 cup)</li>
            </ul>
            <h3>Instructions:</h3>
            <p>1. Cook the lasagna noodles according to the package directions.</p>
            <p>2. In a pan, brown the ground beef and mix it with tomato sauce.</p>
            <p>3. In a baking dish, layer noodles, meat sauce, ricotta, and mozzarella. Repeat the layers.</p>
            <p>4. Top with the remaining mozzarella and parmesan cheese.</p>
            <p>5. Bake at 180°C (350°F) for 45 minutes until bubbly and golden.</p>
        `
    },
    pasta: {
        name: "Pasta Carbonara",
        image: "pasta.jpg",
        description: "Pasta Carbonara is a creamy Italian pasta dish made with eggs, cheese, and pancetta.",
        recipe: `
            <h3>Ingredients:</h3>
            <ul>
                <li>Spaghetti (400g)</li>
                <li>Pancetta or bacon (150g, chopped)</li>
                <li>Eggs (4 large)</li>
                <li>Parmesan cheese (1 cup, grated)</li>
                <li>Black pepper</li>
            </ul>
            <h3>Instructions:</h3>
            <p>1. Boil the spaghetti in salted water until al dente.</p>
            <p>2. While the pasta cooks, fry the pancetta in a pan until crispy.</p>
            <p>3. In a bowl, whisk the eggs, grated parmesan, and black pepper together.</p>
            <p>4. Drain the pasta (keep some pasta water). Mix the pasta with the pancetta.</p>
            <p>5. Remove from heat, pour the egg mixture over the pasta, and stir quickly. Add a little pasta water to make it creamy.</p>
        `
    },
    Risotto: {
        name: "Mushroom Risotto",
        image: "Risotto.jpg",
        description: "Risotto is a creamy northern Italian rice dish cooked with broth.",
        recipe: `
            <h3>Ingredients:</h3>
            <ul>
                <li>Arborio rice (1 cup)</li>
                <li>Mushrooms (200g, sliced)</li>
                <li>Warm vegetable broth (4 cups)</li>
                <li>Onion (1, chopped)</li>
                <li>Olive oil (2 tablespoons)</li>
                <li>Parmesan cheese (1/2 cup)</li>
            </ul>
            <h3>Instructions:</h3>
            <p>1. Heat olive oil in a pan and cook the onion and mushrooms until soft.</p>
            <p>2. Add the rice and stir for 2 minutes until it looks slightly transparent.</p>
            <p>3. Pour in the broth one cup at a time. Stir constantly and wait for the liquid to be absorbed before adding more.</p>
            <p>4. Continue for about 20 minutes until the rice is creamy and tender.</p>
            <p>5. Remove from heat, mix in the Parmesan cheese, and serve hot.</p>
        `
    },
    Gelato: {
        name: "Gelato",
        image: "Gelato.jpg",
        description: "Gelato is Italian ice cream, famous for its rich flavor and dense, smooth texture.",
        recipe: `
            <h3>Ingredients:</h3>
            <ul>
                <li>Whole milk (2 cups)</li>
                <li>Heavy cream (1 cup)</li>
                <li>Sugar (3/4 cup)</li>
                <li>Egg yolks (4)</li>
                <li>Vanilla extract (1 teaspoon)</li>
            </ul>
            <h3>Instructions:</h3>
            <p>1. In a saucepan, heat the milk, cream, and half of the sugar until warm.</p>
            <p>2. In a bowl, whisk the egg yolks with the rest of the sugar until pale.</p>
            <p>3. Slowly pour the warm milk into the egg mixture, stirring constantly.</p>
            <p>4. Return the mixture to the saucepan and cook on low heat until it thickens.</p>
            <p>5. Let it cool completely, add vanilla extract, and churn in an ice cream maker. Freeze for a few hours before serving.</p>
        `
    }
};

const params = new URLSearchParams(window.location.search);
const selectedFood = params.get("food");
const food = foods[selectedFood];

if (food) {
    document.getElementById("food-name").textContent = food.name;
    document.getElementById("food-image").src = food.image;
    document.getElementById("food-description").textContent = food.description;
    document.getElementById("food-recipe").innerHTML = food.recipe;
}