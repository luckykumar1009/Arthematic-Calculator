let btn = document.getElementById("btn");
let result = document.getElementById("result");

btn.onclick = () => {
  let a = +document.getElementById("d1").value;
  let b = +document.getElementById("d11").value;
  let c = document.getElementById("d2").value;
  let add = a + b;
  let sub = a - b;
  let mul = a * b;
  let div = a / b;

  switch (c) {
    case "Addition":
      console.log(add);
      result.textContent=`Addition of ${a} and ${b} is ${add}`;
      break;

    case "Substraction":
      console.log(sub);
      result.textContent=`Subtraction of ${a} and ${b} is ${sub}`;
      break;

    case "Multiplication":
      console.log(mul);
      result.textContent=`Multiplication of ${a} and ${b} is ${mul}`;
      break;

    case "Division":
      console.log(div);
      result.textContent=`Division of ${a} and ${b} is ${div}`;
      break;

    default:
      console.log("Invalid day");
  }
};
