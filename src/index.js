import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import Navbar from "./navbar";
function test() {
  return <Navbar />;
}
ReactDOM.render(test(), document.getElementById("root"));
