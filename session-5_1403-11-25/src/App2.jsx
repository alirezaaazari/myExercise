import { useState } from "react";

function App2(){

    const [themeIndex, setThemeIndex] = useState(0);
    let [isVisible, setIsVisible] = useState(true);

    let themes = [
        {color: 'white', bgColor: 'red'},
        {color: 'red', bgColor: 'green'},
        {color: 'green', bgColor: 'gray'},
        {color: 'black', bgColor: 'blue'},
    ];


    function toggle(){
        if(isVisible){
            return <h1>a text that is about to be toggled without ternary operator</h1>;
        }
    }

    return (
        <>
        <h1 style={{color: 'red', backgroundColor: 'black'}} >hello world</h1>
        <button style={
            {border: 'none', 
            padding: '10px 30px', 
            color: themes[themeIndex].color, 
            backgroundColor: themes[themeIndex].bgColor}
        } onClick={() => {
            if(themeIndex == themes.length-1){
                setThemeIndex(0);
            }else{
                setThemeIndex(themeIndex + 1);
            }
        }}>click me to change my style</button>
        <hr />
        <button onClick={() => {setIsVisible(!isVisible);}}>toggle below text</button>
        {
            isVisible 
            ?
            <h1>a text that is about to be toggled using ternary operator</h1>
            :
            null
        }
        <br />
        {toggle()}
        </>
    );
}


export default App2;