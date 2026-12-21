// Task 1
function addNumbers(a, b) {
  return a + b;
}
console.log(addNumbers(3, 5));

// Task 2
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(checkEvenOdd(7));

// Task 3
function toFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}
console.log(toFahrenheit(0));

// Task 4
function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(getFullName("Ali", "Khan"));

// Task 5
function squareNumber(num) {
  return num * num;
}
console.log(squareNumber(4));

// Task 6
function countVowels(str) {
  let count = 0;
  let text = str.toLowerCase();

  for (let i = 0; i < text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Hello"));

// Task 7
function findMax(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}
console.log(findMax(3, 9, 5));

// Task 8
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }
  return reversed;
}
console.log(reverseString("abc"));

// Task 9
function isPalindrome(word) {
  let cleanWord = word.toLowerCase();
  let reversed = "";

  for (let i = cleanWord.length - 1; i >= 0; i--) {
    reversed = reversed + cleanWord[i];
  }

  if (cleanWord === reversed) {
    return true;
  } else {
    return false;
  }
}
console.log(isPalindrome("Madam"));

// Task 10
function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result * i;
  }
  return result;
}
console.log(factorial(5));

// Task 11
function largestInArray(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(largestInArray([10, 45, 22, 89, 5]));

// Task 12
function getEvenNumbers(arr) {
  let evens = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}
console.log(getEvenNumbers([1, 2, 3, 4]));

// Task 13
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3]));

// Task 13
function calculateDiscount(price, discountPercent) {
  let discountAmount = (price * discountPercent) / 100;
  let finalPrice = price - discountAmount;
  return finalPrice;
}
console.log(calculateDiscount(100, 20));

// Task 14
function generateOTP() {
  let otp = Math.floor(1000 + Math.random() * 9000);
  return otp;
}
console.log(generateOTP());

// Task 15
function countWords(sentence) {
  let trimmed = sentence.trim();
  let words = trimmed.split(" ");
  return words.length;
}
console.log(countWords(" Hello world "));

// Task 16
function calculateGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}
console.log(calculateGrade(82));

// Task 17
function checkVoting(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}
console.log(checkVoting(17));
