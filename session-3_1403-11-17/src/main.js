import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'));



/*
let numbers = [20, 10, 40];
// let a = numbers[0];
// let b = numbers[1];
let [a , , b] = numbers;
console.log(a, b);
*/


/*
let student = {
  firstName: 'Gholi',
  lastName: 'Gholipour',
  age: 20
};
console.log(student);

// let firstName = student.firstName;
// let lastName = student.lastName;
let {firstName : fn , lastName : ln} = student;
// console.log(firstName, lastName);
console.log(fn, ln);
*/




/*
let student = {
  firstName: 'Gholi',
  lastName: 'Gholipour',
  age: 20
};

test(student);
test2(student);

function test(input) {
  console.log(input.firstName);
}

function test2({firstName}){
  console.log(firstName);
}
*/




/*
let numbers = [50, 10, 20, 30];
let numbers2 = [3, 10, ...numbers, 20];
console.log(numbers);
console.log(numbers2);
*/



/*
let student = {
  firstName: 'Gholi',
  lastName: 'Gholipour',
  age: 20
};

let test = {...student};

student.firstName = 'ali';

console.log(student.firstName);
console.log(test.firstName);

console.log(student);
console.log(test);
*/




/*
console.log(sum(2, 5));

function sum(...a){
  let result = 0;
  a.forEach((item) => {
    result+=item;
  });
  return result;
}
*/




