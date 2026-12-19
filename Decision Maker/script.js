
let canvas = document.querySelector("#wheel");
let ctx = canvas.getContext("2d");

let optionInput = document.querySelector("#optionInput");
let addBtn = document.querySelector("#addBtn");
let optionList = document.querySelector("#optionList");
let spinBtn = document.querySelector("#spinBtn");
let result = document.querySelector("#result");

let options = ["Pizza", "Burger", "Pasta", "Dosa"];

let colors = [
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
    "#9966FF",
    "#4BC0C0",
    "#FF9F40"
];

let rotation = 0;
let spinning = false;

function drawWheel() {

    let center = 200;
    let radius = 190;

    ctx.clearRect(0, 0, 400, 400);

    if (options.length === 0) return;

    let angle = (2 * Math.PI) / options.length;

    options.forEach((option, index) => {

        let start = rotation + index * angle;
        let end = start + angle;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.closePath();

        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();

        ctx.save();

        ctx.translate(center, center);
        ctx.rotate(start + angle / 2);

        ctx.fillStyle = "white";
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "right";
        ctx.fillText(option, radius - 15, 5);

        ctx.restore();

    });

}

// Show Options
function displayOptions() {

    optionList.innerHTML = "";

    options.forEach((option, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${option}</span>
            <button class="delete">X</button>
        `;

        li.querySelector(".delete").addEventListener("click", function() {

            options.splice(index, 1);

            displayOptions();
            drawWheel();

            result.innerText = "";

        });

        optionList.appendChild(li);

    });

}

// Add Option
addBtn.addEventListener("click", function() {

    let value = optionInput.value.trim();

    if (value === "") return;

    if (options.includes(value)) {
        alert("Option already exists!");
        return;
    }

    options.push(value);

    optionInput.value = "";

    displayOptions();
    drawWheel();

    result.innerText = "";

});

// Spin Wheel
spinBtn.addEventListener("click", function() {

    if (spinning || options.length < 2) {
        if (options.length < 2) {
            alert("Add at least 2 options!");
        }
        return;
    }

    spinning = true;
    spinBtn.disabled = true;
    result.innerText = "";

    let winner = Math.floor(Math.random() * options.length);

    let angle = (2 * Math.PI) / options.length;

    let targetAngle = -(winner + 0.5) * angle;

    let current = rotation % (2 * Math.PI);

    let extra = 5 * 2 * Math.PI;

    let finalRotation =
        rotation + extra +
        ((targetAngle - current) % (2 * Math.PI) + 2 * Math.PI) %
        (2 * Math.PI);

    let startRotation = rotation;
    let difference = finalRotation - startRotation;
    let startTime = null;
    let duration = 4000;

    function animate(timestamp) {

        if (!startTime) startTime = timestamp;

        let progress = Math.min((timestamp - startTime) / duration, 1);

        let ease = 1 - Math.pow(1 - progress, 4);

        rotation = startRotation + difference * ease;

        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {

            rotation = finalRotation;
            drawWheel();

            result.innerText = "🎉 Winner: " + options[winner];

            spinning = false;
            spinBtn.disabled = false;

        }

    }

    requestAnimationFrame(animate);

});

// Initial Setup
displayOptions();
drawWheel();
