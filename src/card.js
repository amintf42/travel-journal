import React from "react";

export default function Card(props) {
  return (
    <div className="main-card">
      <img src={props.imageUrl} />
      <div className="card--stats">
        <div className="card--location">
          <span></span>
          <p>{props.location}</p>
        </div>
        <h1>{props.title}</h1>
        <span>{props.startDate}</span>-<span>{props.endDate}</span>
        <p>{props.description}</p>
      </div>
    </div>
  );
}
