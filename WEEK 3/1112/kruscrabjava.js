

let firstNumber = Number(prompt(" Enter first number for multiplication"));
let secondNumber = Number(prompt(" Enter second number for multiplication"));

for (let i = 1; i <= firstNumber; i++) {
  for (let j = 1; j <= secondNumber; j++){
    alert(i * j);
  }
}