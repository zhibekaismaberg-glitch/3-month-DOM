//document.getElementById("text2").innerText = "changed value"

// console.dir(document.getElementById("text2").innerText);
   

var color = prompt("Введите цвет (red, green, blue и т.д.):");

if (
  color === "red" ||
  color === "green" ||
  color === "blue" ||
  color === "yellow" ||
  color === "black" ||
  color === "pink"
) {
  document.body.style.backgroundColor = color;
  document.querySelector("h1").innerText = "Фон изменён на " + color;
} else {
  document.querySelector("h1").innerText = "Ошибка! Введите корректный цвет";
} 

  