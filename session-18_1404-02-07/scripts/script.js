/*
let student1 = {
    firstName: 'gholi',
    lastName: 'gholipour',
    age: 20,
    average: 18 
};

let student2 = {
    firstName: 'reza',
    lastName: 'rezapour',
    age: 25,
    average: 14 
};

console.log(student1);
console.log(student2);
*/

// console.log('hi')
// console.warn('hi')
// console.info('hi');
// console.error('hi')


/*
class Student{
    constructor(fn, ln, age, average){
        this.firstName = fn;
        this.lastName = ln;
        if(age < 15){
            console.log('set the age automatically to 15');
            this.age = 15;
        }else{
            this.age = age;
        }
        this.average = average;
    }

    isOld(){
        if(this.age > 27){
            return true;
        }else{
            return false;
        }
    }
}

let st1 = new Student('reza', 'rezapour', 29, 19);
let st2 = new Student('gholi', 'gholipour', 15, 20);
console.log(st1);
console.log(st2);
console.log(st1.isOld());
console.log(st2.isOld());
*/



/*
let promise = new Promise((resolve, reject) => {
    console.log('start of promise');
    setTimeout(()=>{
        resolve(12);
        // reject("gholi");
    }, 2000);
    console.log('end of promise');
});
// promise.then(response => {
//     console.log(response);
// });

promise.then(r => {
    return r * 10;
}).then(r => {
    return r * 10;
}).then(r => {
    console.log(r);
})

promise.catch((error) => {
    console.log(error);
});

console.log('doing my business');
*/




function test1(a){
    return a;
}

async function test2(a){
    return a;
}


console.log(test1(10));
console.log(test2(100));
test2(100).then(r => {
    console.log(r);
})

// https://codepen.io/ZachWhitener/pen/QNeOej

