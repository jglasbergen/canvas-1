import React, { Component } from "react";
import { TweenLite } from "gsap/TweenMax";
import "./prius.css";

class Prius extends Component {
  constructor(props) {
    super(props);
    // reference to the DOM node
    this.myElement = null;
    // reference to the animation
    this.myTween = null;
    this.animate = this.animate.bind(this);
  }

  componentDidMount() {
    // use the node ref to create the animation
    this.animate();
  }
  // TweenLite.to(element, 1, {css:{top:"100px", left:"50px", backgroundColor:"#ff0000", fontSize:"12px"}, delay:0.5});
  animate() {
    let startXCoord = this.props.xCoord;
    // let startYCoord = this.props.yCoord;
    let endXCoord = -1900;
    let endYCoord = this.props.yCoord;
    let xCoord = 0;
    for (xCoord = startXCoord; xCoord > endXCoord; xCoord = xCoord - 10)
      this.myTween = TweenLite.to(this.myElement, 1, {
        x: xCoord,
        y: endYCoord,
        delay: 1
      });
  }
  render() {
    return (
      <div ref={div => (this.myElement = div)}>
        <div className="toyota-prius" style={{ zIndex: 10 }}>
          <img src="/assets/toyota-prius.png" alt="" />
        </div>
      </div>
    );
  }
}

export default Prius;
