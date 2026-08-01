
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Argentine professional footballer widely regarded as one of the greatest players of all time.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/commons/c/c8/Lionel_Messi_WC2022.jpg",
        profession: "Professional Footballer",
      },

      shows: false,
      elapsedTime: 0,
    };
  }

  
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        elapsedTime: this.state.elapsedTime + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleProfile = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    const { person, shows, elapsedTime } = this.state;

    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h1>Profile</h1>

        <button onClick={this.toggleProfile}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              width: "350px",
              margin: "30px auto",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />

            <h2>{person.fullName}</h2>

            <h3>{person.profession}</h3>

            <p>{person.bio}</p>
          </div>
        )}

        <p>
          Component mounted: <strong>{elapsedTime}</strong> seconds ago
        </p>
      </div>
    );
  }
}

export default App;