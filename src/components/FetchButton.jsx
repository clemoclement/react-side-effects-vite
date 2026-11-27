// // Step 1: Accept `fetchJoke` as a prop

// const FetchButton = ({ fetchJoke }) => {
//   return (
//     // Step 2: Add an onClick event that calls `fetchJoke`
//     <button className="fetch-button">Get a New Joke</button>

function FetchButton({ onClick, disabled }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      Get a New Joke
    </button>
  )
}

export default FetchButton
