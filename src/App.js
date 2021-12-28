import React, { Component } from "react";
import "./App.css";

import Junction from "./components/junction";
class App extends Component {
  render() {
    return (
      <div className="App">
        <header className="App-header">
          <Junction />
        </header>
      </div>
    );
  }
}

export default App;
