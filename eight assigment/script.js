// Task 1
const company = {
  name: "Tech Solutions",
  employees: {
    emp1: { name: "Ali", role: "Developer", salary: 80000 },
    emp2: { name: "Sara", role: "Designer", salary: 70000 },
  },
};

console.log(company.employees.emp1.role);
console.log(company.employees.emp2.salary);

// Task 2
const product = {
  id: 101,
  name: "Headphones",
  price: 3500,
};

product.price = 4000;
console.log(product);

// Task 3
const student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Math", "Physics", "Computer"],
};

console.log(student.subjects);
console.log(student.subjects[1]);

// Task 4
const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 78 },
  { name: "Hina", marks: 92 },
];

console.log(students[0].name);
console.log(students[2].marks);

// Task 5
const user = {
  username: "user123",
  profile: {
    email: "user@mail.com",
    address: {
      city: "Karachi",
      zip: "75000",
    },
  },
};

console.log(user.profile.email);
console.log(user.profile.address.city);

// Task 6
const order = {
  orderId: 555,
  delivery: {
    status: "Pending",
    days: 5,
  },
};

order.delivery.status = "Delivered";
console.log(order);

// Task 7
const cart = {
  items: [
    { name: "Shirt", price: 2000 },
    { name: "Shoes", price: 5000 },
  ],
};

console.log(cart.items[1].price);
cart.items[0].price = 2200;
console.log(cart.items);

// Task 8
const mobile = {
  brand: "Samsung",
  model: "S21",
};

mobile.price = 120000;
console.log(mobile);

// Task 9
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
};

for (let key in car) {
  console.log(key + ": " + car[key]);
}

// Task 10t
const menuItem = {
  name: "Burger",
  price: 450,
  available: true,
};

console.log(menuItem.name);
console.log(menuItem.price);
menuItem.available = false;
console.log(menuItem);
