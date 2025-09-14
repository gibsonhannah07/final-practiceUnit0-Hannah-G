// Fitness Tracker App - Final Practice Unit 0
// Hannah Gibson - LaunchCode Fall 2025 Women+ Cohort
// ----
// This app will 
// - Track user workout information: name, workout goals, workout preferences
// - Store personal user data and workout information
// - Display personalized messages depending on progress
// - Use logic to assess if a user reached their goals
// - Display a user summary stored in an object at the end of app use
// ----

// Using "Values, Data Types, and Operations"//
const readline = require('readline-sync');
// Prompts the user to ask for their name//
let userName = readline.question("\nThanks for signing up for this fitness app and for choosing a healthier lifestyle! What's your name? ");
let userAge = parseInt(readline.question("\nHow old are you? "));

// Using "Building Arrays" //
//Workout options stored in an array//
let workouts = ["Running", "Walking", "Lifting weights", "Biking"]; // These are potential workout types the user could choose housed within an array //

// Using "Using Arrays" //
// Using "Values, Data Types, and Operations" //
console.log("\nWelcome to your fitness journey!");
// App can use a forEach loop to print each exercise option, looping using array length and accessing using the index//
// Using "Control Structures and Logic" //
// The app can use values like numbers and operations like comparisons to decide when to show a message //
console.log("\nHere are your available workout options for today: ");
workouts.forEach((workout, index) => {
    console.log(`${index + 1}. ${workout}`);
});
// Prompts the user to select a workout from the list //
let userChoiceIndex = parseInt(readline.question("\nEnter the number of your chosen workout: ")) -1; 
//Validate user input//
let selectedWorkout = workouts[userChoiceIndex];

//"Creating and Using Objects"//
// The app could house the amount of calories per workout type for the user; in this project we can hypothetically use the following numbers //
let calorieOptions = {
    "Running": 300,
    "Walking": 150,
    "Lifting weights": 75,
    "Biking": 200
}; //calories options per workout are stored in an object//



// Using "Values, Data Types, and Operations" //
// Using "Control Structures and Logic" //
// The app can use values like numbers and operations like comparisons to decide when to show a message //
// App can use if/else statements to provide different outputs//
let caloriesBurned = calorieOptions[selectedWorkout];

function logWorkout (caloriesBurned) {
    console.log("\nWorkout logged. Calories burned: ", caloriesBurned);
    if (caloriesBurned >= 75) {
        console.log("Great work! You have completed a workout today and are one step closer to your fitness goals!");
    } else {
        console.log("Unfortunately, you did not complete a workout today. Try again tomorrow!");
    }
}
if (workouts[userChoiceIndex]) {
    console.log(`You chose: ${workouts[userChoiceIndex]}`);
} else { 
    console.log("You did not choose a workout."); //using if/else to choose provide different messages//
}
logWorkout(caloriesBurned);

// Using "Creating and Using Objects" //
// Using "Stringing Characters Together" and other features //
// App prompts the user for a yes/no question and can create a user profile housed within an object//
let seeSummary = readline.question("Thanks for using this app, would you like to see your daily summary? (Answer yes or no): ")
let user = {
    name: userName,
    age: userAge,
    todayWorkout: selectedWorkout
};

if (seeSummary === "yes") {
    console.log("\nUser Profile: ");
    console.log(user);
// App displays a message summarizing a user's workout; stores the user's name and workout summary and combines strings to create a message//
    let workoutSummary = `${selectedWorkout}, and burned ${caloriesBurned} calories.`;
    let finalMessage = `${userName} completed today's workout, ${workoutSummary} \nGreat job! Way to put in the effort towards a healthier future!`;

     console.log("\n" + finalMessage);
} else {
    console.log("\nNo Summary will be shown to the user.");
};
