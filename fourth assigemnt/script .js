// Logical AND (&&)

let age = 20;
let feePaid = true;

let examAllowed = age >= 18 && feePaid;

console.log("Exam Permission:", examAllowed);

// Logical OR (||)

let emailCorrect = false;
let phoneCorrect = true;

let loginAllowed = emailCorrect || phoneCorrect;

console.log("Login Permission:", loginAllowed);

// Logical NOT (!)

let isBlocked = false;

let accessAllowed = !isBlocked;

console.log("Website Access:", accessAllowed);

// Combine Logical Operators

let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

let specialDiscount = isLoggedIn && (isPremium || hasCoupon);

console.log("Special Discount:", specialDiscount);

// Practice Task

age = 16;
feePaid = true;

examAllowed = age >= 18 && feePaid;

console.log("Updated Exam Permission:", examAllowed);

// Age is below 18, so the result is false.

emailCorrect = false;
phoneCorrect = false;

loginAllowed = emailCorrect || phoneCorrect;

console.log("Updated Login Permission:", loginAllowed);

// Both conditions are false, so the result is false.

isBlocked = true;

accessAllowed = !isBlocked;

console.log("Updated Website Access:", accessAllowed);

// User is blocked, so NOT changes true into false.

isLoggedIn = false;
isPremium = true;
hasCoupon = true;

specialDiscount = isLoggedIn && (isPremium || hasCoupon);

console.log("Updated Special Discount:", specialDiscount);


