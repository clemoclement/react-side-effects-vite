// import { useState, useEffect } from 'react'
// import JokeDisplay from './components/JokeDisplay'
// import FetchButton from './components/FetchButton'

// function App() {
//   // Step 1: Create state variables for `joke` and `loading`

//   // Step 2: Use `useEffect` to call a function that fetches a joke when the component mounts

//   // Step 3: Define a function that fetches a programming joke from an API
//   // - Start by setting `loading` to true
//   // - Fetch a joke from "https://v2.jokeapi.dev/joke/Programming?type=single"
//   // - Update the `joke` state with the fetched joke
//   // - Set `loading` to false once the joke is loaded
//   // - Handle any errors in the `.catch` block

//   return (
//     <div className="app">
//       <h1>Programming Jokes</h1>
//       {/* Step 4: Pass the necessary props to JokeDisplay */}
//       <JokeDisplay />
//       {/* Step 5: Pass the function to FetchButton so it can fetch a new joke on click */}
//       <FetchButton />
//     </div>
//   )
// }

// export default App

import { useState, useEffect } from "react";
import FetchButton from "./components/FetchButton";
import JokeDisplay from "./components/JokeDisplay";
import "./App.css";

const JOKE_URL = "https://v2.jokeapi.dev/joke/Programming?type=single";

async function requestJoke() {
  const response = await fetch(JOKE_URL);
  const data = await response.json();
  // Check the data itself, not response.ok: JokeAPI reports errors in the body.
  if (!data.joke) throw new Error(data.message || "No joke returned");
  return data.joke;
}

function App() {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Side effect: fetch the first joke when the component first renders.
  useEffect(() => {
    let ignore = false; // avoids setting state if the component unmounts first

    requestJoke()
      .then((text) => {
        if (!ignore) setJoke(text);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Event handler: fetch a new joke when the button is clicked.
  async function handleNewJoke() {
    setLoading(true);
    setError("");
    try {
      setJoke(await requestJoke());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <h1>Programming Jokes</h1>
      <JokeDisplay joke={joke} loading={loading} error={error} />
      <FetchButton onClick={handleNewJoke} disabled={loading} />
    </div>
  );
}

export default App;
