import React, { Component, Fragment } from "react";
import "./trafficlight.css";

class TrafficLight extends Component {
  constructor(props) {
    super(props);
    this.state = {
      position: props.position
    };
  }
  render() {
    let redExtraClass = "";
    this.props.colorLight === "red"
      ? (redExtraClass = "selected")
      : (redExtraClass = "");
    let yellowExtraClass = "";
    this.props.colorLight === "yellow"
      ? (yellowExtraClass = "selected")
      : (yellowExtraClass = "");
    let greenExtraClass = "";
    this.props.colorLight === "green"
      ? (greenExtraClass = "selected")
      : (greenExtraClass = "");
    const { position } = this.state;
    if (position === "left-up" || position === "left-under") {
      return (
        <Fragment>
          <div id="container" className={`${position}`}>
            <div className={`green light ${greenExtraClass}`} />
            <div className={`yellow light ${yellowExtraClass}`} />
            <div className={`red light ${redExtraClass}`} />
          </div>
        </Fragment>
      );
    } else {
      return (
        <Fragment>
          <div id="container" className={`${position}`}>
            <div className={`red light ${redExtraClass}`} />
            <div className={`yellow light ${yellowExtraClass}`} />
            <div className={`green light ${greenExtraClass}`} />
          </div>
        </Fragment>
      );
    }
  }
}

export default TrafficLight;
