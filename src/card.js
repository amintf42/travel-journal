import React from "react";
// import { ReactComponent as IconTest } from './2091007-200.png';
import Image from './aaa.png';

export default function Card(props) {



  return (
    <div className="main-card">
      <img src={Image} />
      {/* <IconTest /> */}
      {/* <img src={props.ima geUrl} /> */}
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
