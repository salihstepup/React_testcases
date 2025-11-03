// import React from "react";

// class Profile extends React.Component {
//   constructor(props) {
//     super(props);
//     // Create State
//     this.state = {
//       userInfo: {
//         name: "Dummy Name",
//         location: "Dummy Location",
//       },
//     };
//     //console.log("Child - Constructor" + this.props.name);
//   }

//   componentDidMount() {
//     this.timer = setInterval(() => {
//       console.log("NAMASTE REACT OP ");
//     }, 1000);

//     //console.log("Child - componentDidMount");
//   }

//   componentDidUpdate(prevProps, prevState) {
//     if (this.state.count !== prevState.count) {
//       //
//     }
//     if (this.state.count2 !== prevState.count2) {
//       // code
//     }
//     console.log("Component Did Update");
//   }
//   componentWillUnmount() {
//     clearInterval(this.timer);
//     //console.log("ComponentWillUnmount");
//   }

//   render() {
//     const { count } = this.state;
//     //console.log("Child - render" + this.props.name);
//     return (
//       <div>
//         <h1> Profile Class Component </h1>
//         <img src={this.state.userInfo.avatar_url} />
//         <h2>Name: {this.state.userInfo.name}</h2>
//         <h2>Location: {this.state.userInfo.location}</h2>
//       </div>
//     );
//   }
// }

// /**
//  *
//  *  child constructor
//  *  child render
//  *  child componentDidMount
//  *
//  *  API call
//  *  Set State
//  *
//  *  <UPDATE CYCLES>
//  *  render
//  *
//  *
//  */

// export default Profile;

//or using TS

import React from "react";

class Profile extends React.Component<any, any> {
  timer: any;

  constructor(props: any) {
    super(props);

    // Initial state
    this.state = {
      count: 0,
      count2: 0,
      userInfo: {
        name: "Dummy Name",
        location: "Dummy Location",
        avatar_url: "https://via.placeholder.com/150", // placeholder image
      },
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      console.log("NAMASTE REACT OP ");
    }, 1000);
  }

  componentDidUpdate(prevProps: any, prevState: any) {
    if (this.state.count !== prevState.count) {
      console.log("Count changed");
    }
    if (this.state.count2 !== prevState.count2) {
      console.log("Count2 changed");
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { userInfo } = this.state;
    return (
      <div>
        <h1>Profile Class Component</h1>
        <img src={userInfo.avatar_url} alt="avatar" />
        <h2>Name: {userInfo.name}</h2>
        <h2>Location: {userInfo.location}</h2>
      </div>
    );
  }
}

export default Profile;
