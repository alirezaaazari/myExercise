import { Link, useNavigate } from "react-router-dom";
import "./App.css";
import Card from "./components/card/Card";
import Header from "./components/header/Header";

function App() {
  const navigate = useNavigate();

  const clicked = () => {
    navigate("/testing");
  };

  return (
    <>
      <Header />
      <Card />
      <Link to={"/hi"}>hello</Link>
      <br />

      <button onClick={clicked}>click me</button>
    </>
  );
}

export default App;
