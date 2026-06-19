const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;

// 🎯 IMPORTANT: create real black background (NOT CSS)
function initCanvas() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
initCanvas();

// drawing style
ctx.lineWidth = 30;
ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.strokeStyle = "white";

// start drawing
canvas.addEventListener("mousedown", (e) => {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});

// stop drawing
canvas.addEventListener("mouseup", () => {
    drawing = false;
    ctx.beginPath();
});

// draw
canvas.addEventListener("mousemove", draw);

function draw(e) {
    if (!drawing) return;

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
}

// clear canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // re-add black background
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();

    document.getElementById("result").innerHTML = "";
}

// predict digit
function predictDigit() {
    let image = canvas.toDataURL("image/png");

    fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            image: image
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("result").innerHTML =
            "Predicted Digit: " + data.digit;
    })
    .catch(err => {
        console.error("Error:", err);
    });
}