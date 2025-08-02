/*
let student = {
    "fullName": 'Reza Rezapour',
    average: 19.5,
    age: 18
};

let scores = [20, 14, 12, 16, 17];


console.log(scores[1]);
console.log(student["fullName"]);
console.log(student['age']);


let result = Object.keys(student);
console.log(result);
for(let i=0; i<result.length; i++){
    console.log(`${result[i]} : ${student[result[i]]}`);
}
*/


/*
let response = {
    'car': 'ماشین',
    'want': 'خواستن',
    'house': 'خانه',
    'job': 'شغل',
    'phone': 'تلفن همراه',
}

let keys = Object.keys(response);

console.log(keys);
let sorted = keys.sort();
let reversed = keys.reverse();
console.log(sorted);
console.log(reversed);
console.log(keys);
*/


/*
let numbers = [1, 10, 6, 15, 45, 20];
let sorted = numbers.sort((first, second) => {
    return first - second;
    // if(first > second)
    //     return 100;
    // if(first == second)
    //     return 0;
    // return -65;
});
console.log(sorted);
*/



/*
let numbers = [1, 10, 6, 15, 45, 20];
let sorted = numbers.sort((first, second) => first - second );
console.log(sorted);
*/





/*
let car1 = {brand: 'bmw', model: 'M4', price: 1000};
let car2 = {brand: 'audi', model: 'S5', price: 500};
let car3 = {brand: 'peugeot', model: '405', price: 700};

let cars = [car1, car2, car3];
let sortedCars = cars.sort((a, b) => {
    return a.price - b.price;
});
console.log(cars);
*/




/*
let car1 = {
    brand: 'bmw', 
    model: 'M4', 
    price: 1000
};

let values = Object.values(car1);
console.log(values);
*/



/*
let numbers = [30, 40, 20, 10, 60, 30];
let result = numbers.map((num) => {
    return num * 2;
}).map((a) => a + 2).sort((a, b) => a-b);
console.log(numbers);
console.log(result);
*/


// sayHello();

a = 12;
console.log(a);

