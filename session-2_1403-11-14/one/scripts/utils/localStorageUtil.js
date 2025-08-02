function getInfoFromStorage(key, defaultValue){
    //ternary operator
    return localStorage.getItem(key) != null ? localStorage.getItem(key) : defaultValue;
}

function sayHello(){
    console.log("hello");
}

export {getInfoFromStorage as gs, sayHello as default};