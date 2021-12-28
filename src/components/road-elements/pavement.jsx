import React from "react";
import TrafficLight from "../TrafficLight/trafficlight";

const Pavement = props => {
  return (
    <div className={props.classNames} onClick={props.onClick}>
      <TrafficLight position={props.lightPos} colorLight={props.lightColor} />
    </div>
  );
};

export default Pavement;
