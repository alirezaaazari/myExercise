export function sayHello(){
    console.log('Hello Developers!');
}

export function sayGoodBye(){
    console.log("Bye Developers...!");
}

export let numbers = [10, 49, 20];

export function multiply(x, y){
    return x * y;
}

export default function askQuestion(){
    console.log("Seriously, you name yourself a DEVELOPER???");
}


export function createFab(){ // Floating Action Button
    let div = document.createElement('div');
    div.style.backgroundColor = 'red';
    div.style.width = '100px';
    div.style.height = '100px';
    div.style.borderRadius = '50%';
    div.style.position = 'fixed';
    div.style.bottom = '10px';
    div.style.right = '10px';
    document.documentElement.appendChild(div);
}