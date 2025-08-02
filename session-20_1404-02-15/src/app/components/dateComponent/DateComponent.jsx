'use client'

import * as jalaali from "jalaali-js";
import { useState } from "react";

export default function DateComponent(){

    const [time, setTime] = useState({h: 0, m: 0, s: 0});

    let data = jalaali.toJalaali(2025, 1, 5);
    // console.log(data);

    let gdata = jalaali.toGregorian(1404, 2, 15);
    // console.log(gdata);
    

    let today = new Date();

    console.log(today.getHours(), today.getMinutes(), today.getSeconds());

    setInterval(() => {
        let todayTime = new Date();
        setTime({
            h: todayTime.getHours(),
            m: todayTime.getMinutes(),
            s: todayTime.getSeconds()
        })
    }, 1000);
    
    console.log('year : ' + today.getFullYear());
    console.log('month : ' + today.getMonth());
    console.log('day : ' + today.getDate());
    
    

    console.log(today);

    // let jToday  = jalaali.toJalaali(today);
    let jToday = jalaali.toJalaali(today.getFullYear(), today.getMonth() + 1, today.getDate());
    console.log(jToday);
    
    

    return (
        <div>
            <h1 className="p-2 bg-green-700 text-white text-center">{` ${jToday.jy} / ${jToday.jm} / ${jToday.jd}`}</h1>
            {/* <span>{`${data.jy} / ${data.jm} / ${data.jd}`}</span> */}
            <h2 className="p-2 bg-orange-600 text-white text-center">{` ${time.h} : ${time.m} : ${time.s}`}</h2>
        </div>
    );
}