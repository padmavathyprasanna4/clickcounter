import React, { Component } from "react";
import "./Click.css";

class Click extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  incrementCounter = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div className="click-box">
        <h2 className="counter-value">{this.state.count}</h2>
        <button className="click-btn" onClick={this.incrementCounter}>
          Click Me
        </button>
      </div>
    );
  }
}

export default Click;
