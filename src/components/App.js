import React, { Component } from "react";

import '../styles/App.css';
import { HelloWorld } from "./HelloWorld";
import { SayHello } from "./SayHello";

class App extends Component {
    render() {
        return (
            <div>
                <h1>My React App!</h1>
                <HelloWorld />
                <SayHello name="Dat" age={21}/>
            </div>
        );
    }
}

export default App;
