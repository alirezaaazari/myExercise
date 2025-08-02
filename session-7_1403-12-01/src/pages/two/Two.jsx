import { Link } from "react-router-dom";

export default function Two(){
    return (
        <>
            <h1>Two.jsx</h1>
            <br />
            <a data-discover="true" href="/one">go to one (not SPA)</a>
            <br />
            <Link to='/one' >go to one (SPA)</Link>
            <br />
            <a href="https://code.visualstudio.com/Download">download vs code</a>
        </>
    );
}