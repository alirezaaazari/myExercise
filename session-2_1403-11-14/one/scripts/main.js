/*
import { gs } from "./utils/localStorageUtil.js";
console.log(gs('age', 12));
*/

/*
import sayHello from "./utils/localStorageUtil.js";
sayHello();
*/


/*
import * as i from './utils/localStorageUtil.js';
i.default();hh
*/


/*
let a = () => {
    console.log('testing');
};

const call = (phoneNumber) => {
    console.log(`calling to ${phoneNumber} ...`);
}

a();
call('09123456789');
*/


/*
let a = {
    fullName: 'gholi gholipour',
    age: 12
};

const b = a;
a.age = 20;
console.log(a.age);
console.log(b.age);
*/




/*
let a = {
    fullName: 'gholi gholipour',
    age: 12,
    average: 19
};

let b = {};

['fullName', 'age', 'average']
Object.keys(a).forEach((item) => {
    b[item] = a[item];
});
b['extra'] = 'extra data';
console.log(a);
console.log(b);
a.age = 20;
console.log(a.age);
console.log(b.age);
*/


/*
let a = {
    fullName: 'gholi gholipour',
    age: 12,
    average: 19
};

let b = JSON.parse(JSON.stringify(a));

console.log(a);
console.log(b);

a.age = 20;

console.log(a.age);
console.log(b.age);
*/

