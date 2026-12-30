import React, { Component } from "react";
import Websocket from 'react-websocket';
import "./junction.css";

import Pavement from "./road-elements/pavement";
import Nzroad from "./road-elements/nz-road";
import Owroad from "./road-elements/ow-road";
// import Prius from "./cars/prius";

const STATE_1 = { ewgroup: "red", grayCode: "0001", nsgroup: "green" };
const STATE_2 = { ewgroup: "red", grayCode: "0011", nsgroup: "yellow" };
const STATE_3 = { ewgroup: "green", grayCode: "0010", nsgroup: "red" };
const STATE_4 = { ewgroup: "yellow", grayCode: "0110", nsgroup: "red" };

class Junction extends Component {
  constructor() {
    super();
    this.state = {
      xCoord: 950,
      yCoord: 425,
      lightState: STATE_1,
    };
    this.changeLightonWS = this.changeLightonWS.bind(this);
    this.runAnimation = this.runAnimation.bind(this);
    this.handleData = this.handleData.bind(this);
    this.handleOpen = this.handleOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
  }

  changeLightonWS(trafficLightState) {
    switch(trafficLightState) {
      case 'STATE_1':
        this.setState({ lightState: STATE_1 });
        break;
      case 'STATE_2':
        this.setState({ lightState: STATE_2 });
        break;
      case 'STATE_3':
        this.setState({ lightState: STATE_3 });
        break;
      case 'STATE_4':
        this.setState({ lightState: STATE_4 });
        break;
      default:
        console.log('Nothing todo.....')
      }
  }

  handleData(data) {
    alert("Sensor data");
    this.setState({ sensorData: data });
    console.log(data)
    this.changeLightonWS(data)
  }

  handleOpen()  {
    console.log("connected:)");
  }

  handleClose() {
    console.log("disconnected:(");
  }

  runAnimation() {
    let newXCoord = this.state.xCoord;
    let endXCoord = -1900;
    let xPos = 0;
    let yPos = this.state.yCoord;
    // for (xPos = newXCoord; xPos > endXCoord; xPos -= 10) {
    //   return <Prius xCoord={xPos} yCoord={yPos} />;
    // }
  }

  render() {
    const { lightState } = this.state;
    debugger;
    return (
      <div className="background">
        <Websocket
          url="ws://192.168.178.72:5050"
          onMessage={this.handleData}
          onOpen={this.handleOpen} 
          onClose={this.handleClose}
          reconnect={true} 
          debug={true}
        />
        <button>Hi there!!!!!</button>
        {/* Verkeerslicht voor noord-zuid verkeer, groep 1 */}
        <Pavement
          classNames="pavement pos-nw"
          lightPos="left-up"
          lightColor={lightState.nsgroup}
        />
        {/* Verkeerslicht voor oost-west verkeer, groep 2 */}
        <Pavement
          classNames="pavement pos-no"
          lightPos="right-up"
          lightColor={lightState.ewgroup}
        />
        {/* Verkeerslicht voor west-oost verkeer, groep 2 */}
        <Pavement
          classNames="pavement pos-zw"
          lightPos="left-under"
          lightColor={lightState.ewgroup}
        />
        {/* Verkeerslicht voor zuid-hoord verkeer, groep 1 */}
        <Pavement
          classNames="pavement pos-zo"
          lightPos="right-under"
          lightColor={lightState.nsgroup}
        />
        <Nzroad classNames="nz-road" />
        <Owroad classNames="ow-road" />

      </div>
    );
  }
}

export default Junction;
