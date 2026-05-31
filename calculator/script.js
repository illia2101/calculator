const display = document.querySelector("#display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clear = document.getElementById("clear");
const equal = document.getElementById("equals");
const backspace = document.getElementById("backspace");


numbers.forEach((button)=>{
    button.addEventListener("click", (event) => {

       
    display.value += button.textContent;
    });
});
clear.addEventListener("click", function() {
display.value = "";
});

operators.forEach((button)=>{
    button.addEventListener("click", (event)=>{
        if (button.id !== "clear" && button.id !== "equals") {
    display.value += button.textContent;
}
    })
})
equal.addEventListener("click", () => {
    display.value = eval(display.value);
});
backspace.addEventListener("click", () => {
    console.log(display.value);
display.value = display.value.slice(0, -1);
});
