document.getElementById("blendBtn").addEventListener("click", blendSurname);

function blendSurname() {

    const output = document.getElementById("output");
    const surnameInput = document.getElementById("surname").value;

    output.innerHTML = "";

    if (surnameInput === "") return;

    const font = document.getElementById("font").value;
    const colorDropdown = document.getElementById("color").value;
    const colorPicker = document.getElementById("colorPicker").value;

    const fontSizeInput = document.getElementById("size").value;
    const sizeSlider = document.getElementById("sizeSlider").value;

    const spacing = document.getElementById("spacing").value;

    const finalColor = colorPicker || colorDropdown;
    const finalSize = sizeSlider || fontSizeInput;

    const position = document.querySelector('input[name="pos"]:checked').value;

    let letters = surnameInput.split("");

    if (position === "rev") {
        letters = letters.reverse();
    }

    letters.forEach((char, index) => {

        const span = document.createElement("span");
        span.className = "letter";
        span.textContent = char;

        span.style.fontFamily = font;
        span.style.color = finalColor;
        span.style.fontSize = finalSize + "px";
        span.style.letterSpacing = spacing + "px";

        let x, y;

        if (position === "rand") {
            x = Math.floor(Math.random() * 300);
            y = Math.floor(Math.random() * 100);
        } else {
            x = (index + 1) * 15;
            y = (index + 1) * 15;
        }

        span.style.left = x + "px";
        span.style.top = y + "px";

        output.appendChild(span);
    });
}