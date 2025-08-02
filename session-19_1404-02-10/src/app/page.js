"use client"  

import Image from "next/image";
import Link from "next/link";


export default function Home() {
  
  async function test(){
    let promise = await new Promise((resolve, reject)=>{
      setTimeout(() => {
        resolve("every thing is ok");
      }, 2000);
    });

    console.log(promise);
    

  }

  return (
    <div>      
      <button onClick={test} className="bg-black text-white px-4 py-2 rounded">click me</button>
      <br />
      <Link href='/login' className="bg-green-700 text-white px-4 py-2 rounded">go to login</Link>
      <Link href='/orders' className="bg-green-700 text-white px-4 py-2 rounded">go to orders</Link>
    </div>
  );
}
