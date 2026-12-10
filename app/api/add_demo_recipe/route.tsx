import mongoose from "mongoose";
import Recipe from "@/Schema/recipeDet"; // Update the path if needed
import Connect from "@/middleware/mongo_connect";

const MONGO_URI = process.env.MONGO_URI!;

async function seedDrink() {
    try {
        await Connect();

        const drink = [
            {
                UID : 2074,
                Author_name: "Prateek",
                Recipe_name: "Watermelon Mint Cooler",
                Recipe_short_desc: "A naturally sweet and refreshing watermelon cooler infused with fresh mint.",
                Tags: ["Drinks", "Summer"],
                Blog: "This watermelon mint cooler is light, hydrating, and packed with natural sweetness, making it the perfect summer refreshment.",
                Prep_Time: 15,
                Cook_Time: 0,
                Servings: 3,
                Ingredient: [
                    "3 cups watermelon cubes",
                    "10 fresh mint leaves",
                    "1 tbsp lemon juice",
                    "1 tbsp honey",
                    "1 cup chilled water",
                    "6 ice cubes"
                ],
                Instructions: [
                    "Add watermelon cubes, mint leaves, lemon juice, honey, and water to a blender.",
                    "Blend until smooth.",
                    "Strain the juice if preferred.",
                    "Pour over ice cubes in serving glasses.",
                    "Garnish with mint leaves and a watermelon slice.",
                    "Serve immediately."
                ],

            },
            {
                UID: 2075,
                Author_name: "Prateek",
                Recipe_name: "Mango Lassi",
                Recipe_short_desc: "A creamy and refreshing Indian yogurt-based drink blended with sweet mangoes and a hint of cardamom.",
                Tags: ["Drinks", "Indian", "Summer"],
                Blog: "Mango lassi is a classic Indian summer favourite. Made with ripe mangoes, chilled yogurt, and a touch of cardamom, this smooth and creamy drink is perfect for cooling down on a warm day.",
                Prep_Time: 10,
                Cook_Time: 0,
                Servings: 2,
                Ingredient: [
                    "1 cup ripe mango cubes",
                    "1 cup chilled plain yogurt",
                    "1/2 cup chilled milk",
                    "2 tbsp honey or sugar",
                    "1/4 tsp cardamom powder",
                    "4 ice cubes",
                    "Chopped pistachios for garnish"
                ],
                Instructions: [
                    "Add mango cubes, yogurt, milk, honey, and cardamom powder to a blender.",
                    "Blend until smooth and creamy.",
                    "Add ice cubes and blend again briefly.",
                    "Taste and adjust sweetness if required.",
                    "Pour into serving glasses.",
                    "Garnish with chopped pistachios and serve chilled."
                ]
            },
            {
                UID: 2076,
                Author_name: "Prateek",
                Recipe_name: "Classic Strawberry Milkshake",
                Recipe_short_desc: "A rich and creamy strawberry milkshake made with fresh strawberries, chilled milk, and vanilla ice cream.",
                Tags: ["Drinks", "Milkshake", "Dessert"],
                Blog: "This classic strawberry milkshake combines the natural sweetness of fresh strawberries with creamy vanilla ice cream. It is a quick and delicious treat that works perfectly as a refreshing drink or an evening dessert.",
                Prep_Time: 10,
                Cook_Time: 0,
                Servings: 2,
                Ingredient: [
                    "1 cup fresh strawberries",
                    "2 cups chilled milk",
                    "2 scoops vanilla ice cream",
                    "2 tbsp sugar",
                    "1/2 tsp vanilla extract",
                    "Whipped cream for topping",
                    "Fresh strawberries for garnish"
                ],
                Instructions: [
                    "Wash and remove the stems from the strawberries.",
                    "Add strawberries, chilled milk, vanilla ice cream, sugar, and vanilla extract to a blender.",
                    "Blend until smooth and frothy.",
                    "Taste and adjust sweetness if needed.",
                    "Pour into tall serving glasses.",
                    "Top with whipped cream and fresh strawberries.",
                    "Serve immediately while chilled."
                ]
            },
            {
                UID: 2077,
                Author_name: "Prateek",
                Recipe_name: "Classic Lemon Iced Tea",
                Recipe_short_desc: "A refreshing homemade iced tea infused with black tea, fresh lemon juice, and a hint of sweetness.",
                Tags: ["Drinks", "Summer", "Tea"],
                Blog: "Classic lemon iced tea is a refreshing combination of brewed black tea and freshly squeezed lemon juice. Lightly sweetened and served over ice, it is an ideal drink for warm afternoons and relaxing evenings.",
                Prep_Time: 10,
                Cook_Time: 5,
                Servings: 3,
                Ingredient: [
                    "3 cups water",
                    "2 black tea bags",
                    "2 tbsp fresh lemon juice",
                    "3 tbsp sugar or honey",
                    "1 lemon sliced",
                    "6 ice cubes",
                    "Fresh mint leaves for garnish"
                ],
                Instructions: [
                    "Bring water to a gentle boil in a saucepan.",
                    "Add black tea bags and let them steep for 3 to 5 minutes.",
                    "Remove the tea bags and stir in sugar or honey.",
                    "Allow the tea to cool completely.",
                    "Add fresh lemon juice and mix well.",
                    "Fill serving glasses with ice cubes and lemon slices.",
                    "Pour the chilled tea into the glasses.",
                    "Garnish with fresh mint leaves and serve."
                ]
            },
            {
                UID: 2078,
                Author_name: "Prateek",
                Recipe_name: "Pineapple Coconut Cooler",
                Recipe_short_desc: "A tropical and refreshing drink combining sweet pineapple juice with creamy coconut milk and a splash of lime.",
                Tags: ["Drinks", "Tropical", "Summer"],
                Blog: "This pineapple coconut cooler brings tropical flavours together in one refreshing glass. The sweetness of pineapple blends beautifully with creamy coconut milk, while fresh lime adds a light citrusy finish. It is a perfect drink for summer gatherings.",
                Prep_Time: 10,
                Cook_Time: 0,
                Servings: 2,
                Ingredient: [
                    "1 cup fresh pineapple cubes",
                    "1/2 cup coconut milk",
                    "1/2 cup chilled pineapple juice",
                    "1 tbsp fresh lime juice",
                    "1 tbsp honey",
                    "5 ice cubes",
                    "Pineapple slices for garnish",
                    "Fresh mint leaves for garnish"
                ],
                Instructions: [
                    "Add pineapple cubes, coconut milk, pineapple juice, and lime juice to a blender.",
                    "Add honey and ice cubes.",
                    "Blend until smooth and creamy.",
                    "Taste and adjust sweetness or lime juice as preferred.",
                    "Pour into chilled serving glasses.",
                    "Garnish with pineapple slices and fresh mint leaves.",
                    "Serve immediately."
                ]
            }
        ];
        

        const result = await Recipe.create(drink);

        console.log("Drink added successfully!");
        console.log(result);

        await mongoose.disconnect();
    } catch (error) {
        console.error(error);
    }
}

seedDrink();