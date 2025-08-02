import { useEffect, useState } from 'react'

import './App.css'

function App() {

  function test(a:number) :number{
    return a * 2;
    
  }

  function toNumber(a:string) : number{
    return parseInt(a);
  }

  function print(a) :void{
    console.log(a);
  }
  

  useEffect(() => {
    // console.log(test(12));

    // console.log(test('hello'));

    // console.log(toNumber('123') + 1);

    /*
    print('hello world');
    print(12)
    print([1,4,6]);
    */


    // union
    /*
    let a: number | string ;
    a = 100;

    console.log(a);
    */


    /*
    type Person = {
      name: string;
      age: number;
    };
    
    let person: Person = {
      name: 'John',
      age: 25
    };

    person.name = 'hi';
    console.log(person);
    */
    

    
    
  }, []);

  return (
    <>
      
    </>
  )
}

export default App
