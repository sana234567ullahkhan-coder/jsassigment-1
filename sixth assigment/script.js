// Step 1
let role = prompt("Enter your role (admin / manager / developer / intern)");

switch (role) {
  case "admin":
    alert("Full system access");
    break;

  case "manager":
    alert("Team management access");
    break;

  case "developer":
    alert("Code access");
    break;

  case "intern":
    alert("Limited access");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 2
let payment = prompt("Choose payment method (credit / debit / upi / cod)");

switch (payment) {
  case "credit":
    alert("You selected Credit Card payment.");
    break;

  case "debit":
    alert("You selected Debit Card payment.");
    break;

  case "upi":
    alert("You selected UPI payment.");
    break;

  case "cod":
    alert("You selected Cash on Delivery.");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 3
let status = prompt(
  "Enter order status (placed / packed / shipped / delivered / cancelled)",
);

switch (status) {
  case "placed":
    alert("Your order has been placed.");
    break;

  case "packed":
    alert("Your order is packed and ready.");
    break;

  case "shipped":
    alert("Your order is on the way.");
    break;

  case "delivered":
    alert("Your order has been delivered.");
    break;

  case "cancelled":
    alert("Your order has been cancelled.");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 4
let day = prompt("Enter day name (Monday - Sunday)");

switch (day) {
  case "Monday":
    alert("Working day");
    break;

  case "Tuesday":
    alert("Working day");
    break;

  case "Wednesday":
    alert("Working day");
    break;

  case "Thursday":
    alert("Working day");
    break;

  case "Friday":
    alert("Working day");
    break;

  case "Saturday":
    alert("Half day");
    break;

  case "Sunday":
    alert("Holiday");
    break;

  default:
    alert("Invalid input. Please try again.");
}
