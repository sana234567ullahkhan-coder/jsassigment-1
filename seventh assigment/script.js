// Step 1
for (let i = 1; i <= 5; i++) {
  console.log("Roll Number: " + i);
}

// Step 2
let item = 1;
while (item <= 3) {
  console.log("Item Number: " + item);
  item++;
}

// Step 3
let correctPin = "1234";
let userPin;

do {
  userPin = prompt("Enter your 4-digit PIN (Hint: 1234)");
} while (userPin !== correctPin);

alert("PIN is correct! Access Granted.");

// Step 4
let count = prompt("How many times do you want to print Hello?");

for (let i = 1; i <= count; i++) {
  console.log("Hello");
}

for (let i = 10; i >= 1; i--) {
  console.log(i);
}

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
