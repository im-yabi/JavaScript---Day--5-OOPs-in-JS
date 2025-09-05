
class Person {
  constructor(name, age, gender, email, phone) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.email = email;
    this.phone = phone;
  }
  getDetails() {
    return `${this.name}, ${this.age} yrs, ${this.gender}, Email: ${this.email}, Phone: ${this.phone}`;
  }
}


class Movie {
  constructor(title, studio, rating = "PG") {
    this.title = title;
    this.studio = studio;
    this.rating = rating;
  }
  static getPG(movies) {
    return movies.filter(m => m.rating === "PG");
  }
}

class Circle {
  constructor(radius, color) {
    this.radius = radius;
    this.color = color;
  }
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
  getCircumference() {
    return 2 * Math.PI * this.radius;
  }
}


class UberFareCalculator {
  constructor(baseFare, costPerKm, costPerMinute, bookingFee) {
    this.baseFare = baseFare;
    this.costPerKm = costPerKm;
    this.costPerMinute = costPerMinute;
    this.bookingFee = bookingFee;
  }
  calculateFare(distanceKm, durationMin) {
    return (
      this.baseFare +
      this.costPerKm * distanceKm +
      this.costPerMinute * durationMin +
      this.bookingFee
    );
  }
}


function createPerson() {
  let name = document.getElementById("pName").value;
  let age = parseInt(document.getElementById("pAge").value);
  let gender = document.getElementById("pGender").value;
  let email = document.getElementById("pEmail").value;
  let phone = document.getElementById("pPhone").value;

  if (!name || !age || !email || !phone) {
    document.getElementById("personOutput").textContent = "⚠️ Please fill all fields.";
    return;
  }

  const person = new Person(name, age, gender, email, phone);
  document.getElementById("personOutput").textContent = person.getDetails();
}

const moviesList = [
  new Movie("The Batman", "Warner Bros", "PG-13"),
  new Movie("Finding Nemo", "Pixar", "PG"),
  new Movie("Avengers", "Marvel Studios", "PG-13"),
  new Movie("The Lion King", "Disney", "PG")
];
document.getElementById("movieOutput").textContent =
  "PG Movies: " + Movie.getPG(moviesList).map(m => m.title).join(", ");

const park = new Circle(7, "Green");
document.getElementById("circleOutput").textContent =
  `Area: ${park.getArea().toFixed(2)} sq.m\nCircumference: ${park.getCircumference().toFixed(2)} m`;

const uberRide = new UberFareCalculator(50, 15, 2, 20);

function calculateUber() {
  let distance = parseFloat(document.getElementById("distance").value);
  let duration = parseFloat(document.getElementById("duration").value);

  if (isNaN(distance) || isNaN(duration)) {
    document.getElementById("uberOutput").textContent = "⚠️ Please enter valid numbers.";
    return;
  }

  let fare = uberRide.calculateFare(distance, duration);
  document.getElementById("uberOutput").textContent = `Fare: ₹${fare}`;
}


window.createPerson = createPerson;
window.calculateUber = calculateUber;
