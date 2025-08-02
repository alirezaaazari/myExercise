import { Link } from "react-router-dom";

export default function One(){
    return(
        <>
        <h1>One.jsx</h1>
        <br />
        <Link to='/two' >go to two (SPA)</Link>
        </>
    );
}