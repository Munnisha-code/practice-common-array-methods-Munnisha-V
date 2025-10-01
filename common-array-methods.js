// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],    
  ["Croissant", "Muffin", "Bagel"]  
];

// Task 2: Log the number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders Using Bracket Notation (hardcoded)
console.log("First drink:", orders[0][0]);   
console.log("Last pastry:", orders[1][2]);   
console.log("Second drink:", orders[0][1]);  

// Task 4: Access Orders Dynamically with Variables
let row = 0;   
let item = 2;  
console.log("Dynamic access:", orders[row][item]); 

row = 1;      
item = 1;     
console.log("Dynamic access:", orders[row][item]); 

// Task 5: Write a loop that logs all the drinks dynamically
console.log("All drinks:");
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

// Task 6: Add a new order and track length
orders[0].push("Flat White"); 
console.log("Updated number of drinks:", orders[0].length);

// Access the newly added drink dynamically
row = 0;
item = orders[0].length - 1; 
console.log("Newly added drink:", orders[row][item]); 
