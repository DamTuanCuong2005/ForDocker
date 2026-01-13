function changeColor() {
    const name = document.getElementById("name");
    const colors = ["red", "blue", "green", "purple", "orange"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    name.style.color = randomColor;
}
