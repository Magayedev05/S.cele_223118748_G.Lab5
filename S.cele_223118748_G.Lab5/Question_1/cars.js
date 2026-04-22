const cars = [
    {
        name: "Golf Mk1",
        type: "Hatchback",
        make: "VW",
        image: "images/golf.jfif"
    },
    {
        name: "M3 E30",
        type: "Sports Sedan",
        make: "BMW",
        image: "images/bmw.jfif"
    },
    {
        name: "C-Class 1995",
        type: "Sedan",
        make: "Benz",
        image: "images/benz.jfif"
    },
    {
        name: "Audi Quattro",
        type: "Coupe",
        make: "Audi",
        image: "images/audi.jfif"
    },
    {
        name: "Mustang 1967",
        type: "Muscle Car",
        make: "Ford",
        image: "images/mustang.jfif"
    },
    {
        name: "Corolla 1985",
        type: "Sedan",
        make: "Toyota",
        image: "images/toyota.jfif"
    },

    {
        name: "Supra MK4",
        type: "Sports Car",
        make: "Toyota",
        image: "images/supra.jfif"
    },
    {
        name: "RS6 Avant",
        type: "Wagon",
        make: "Audi",
        image: "images/rs6.jfif"
    }
];

const carName = document.getElementById("car-name");
const carType = document.getElementById("car-type");
const carImg = document.getElementById("car-img");

const makeList = document.getElementById("make-list");
const guessBtn = document.getElementById("guess-btn");

const correctDisplay = document.getElementById("correct");
const totalDisplay = document.getElementById("total");

let count = 0;
let total = 0;

let currentCar = null;

function populateDropdown() {
    const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

    makes.forEach((make, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = make;

        makeList.appendChild(option);
    });
}

function loadRandomCar() {
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    carName.textContent = currentCar.name;
    carType.textContent = currentCar.type;
    carImg.src = currentCar.image;

    carImg.classList.remove("hidden");

    guessBtn.classList.remove("disabled");
}

function init() {
    populateDropdown();
    loadRandomCar();
}



function handleGuess() {

    guessBtn.classList.add("disabled");

    const selectedText = makeList.options[makeList.selectedIndex].text;

    if (selectedText === currentCar.make) {
        count++;
    }

    total++;

    correctDisplay.textContent = count;
    totalDisplay.textContent = total;

    loadRandomCar();
}

//button event listener
guessBtn.addEventListener("click", handleGuess);

window.onload = init;