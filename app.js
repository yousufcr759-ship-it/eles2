var user = prompt("Enter your name");
if (user) {
  alert("Hello " + user);
} else {
  alert("Hello User");
}

var tableNum = prompt("Enter number for table");
if (tableNum === "" || tableNum === null) {
  tableNum = 3;
}
tableNum = Number(tableNum);

document.write("<h2>Multiplication Table of " + tableNum + "</h2>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}

var userCity = prompt("Enter your city");
if (userCity && userCity.toLowerCase() === "karachi") {
  alert("Welcome to Karachi");
} else {
  alert("Welcome");
}

var userGender = prompt("Enter gender");
if (userGender && userGender.toLowerCase() === "male") {
  alert("Good Morning Sir");
} else if (userGender && userGender.toLowerCase() === "female") {
  alert("Good Morning Ma'am");
} else {
  alert("Invalid gender");
}

var signal = prompt("Enter traffic signal color");
if (signal && signal.toLowerCase() === "red") {
  alert("Stop");
} else if (signal && signal.toLowerCase() === "yellow") {
  alert("Ready");
} else if (signal && signal.toLowerCase() === "green") {
  alert("Go");
} else {
  alert("Wrong color");
}

var userAge = Number(prompt("Enter your age"));
if (userAge >= 18) {
  alert("You are eligible");
} else {
  alert("You are not eligible");
}

var fuelQty = Number(prompt("Enter fuel in litres"));
if (fuelQty < 0.25) {
  alert("Please refill the fuel");
} else {
  alert("Fuel is sufficient");
}

