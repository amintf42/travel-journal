import React from "react";
import Card from "./card";
import data from "./data";
import Navbar from "./navbar";

export default function App() {
  const Cards = data.map((item) => {
    return <Card key={item.id} {...item} />;
  });
  return (
    <div>
      <Navbar />
      <section className="page">{Cards}</section>
    </div>
  );
}
