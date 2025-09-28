// Task 1: Using forEach()
// 1. Create an array of five of your favorite cities
const cities = ["Tokyo", "Barcelona", "New York", "Cape Town", "Kyoto"];

// 2. Use forEach() to log each city name to the console in uppercase
cities.forEach(city => {
  console.log(city.toUpperCase());
});

// Task 2: Transforming with map()
// 1. Create an array called numbers with the numbers 1-5
const numbers = [1, 2, 3, 4, 5];

// 2. Use map() to create an array where each number is squared
const squares = numbers.map(num => num * num);
console.log(squares);

// Task 3: Filtering with filter()
// 1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and 100
const scores = [85, 42, 90, 75, 30, 100];

// 2. Use filter() to create a new array containing only the scores >= 80
const highScores = scores.filter(score => score >= 80);
console.log(highScores);

// Task 4: Finding with find() and findIndex()
// 1. Create an array called favoriteFood that contains a list of your favorite dishes
const favoriteFood = ["sushi", "tacos", "ramen", "pie", "biryani", "pho"];

// 2. Use find() to locate the first food with more than 4 letters
const firstLongNameFood = favoriteFood.find(food => food.length > 4);

// 3. Use findIndex() to find the index of that food
const indexOfLongNameFood = favoriteFood.findIndex(food => food.length > 4);

console.log(firstLongNameFood); 
console.log(indexOfLongNameFood); 