// // Step 1: Accept `joke` and `loading` as props

// const JokeDisplay = ({ joke, loading }) => {
//   return (
//     <div className="joke-container">
//       {/* Step 2: If `loading` is true, display "Loading..." */}
//       {/* Step 3: Otherwise, display the joke */}
//     </div>
//   )
function JokeDisplay({ joke, loading, error }) {
  // The loading and error messages are not <p> tags, so the joke stays
  // the only paragraph on the page.
  if (loading) return <div role="status">Loading...</div>;
  if (error) return <div role="alert">Could not load a joke: {error}</div>;
  return <p>{joke}</p>;
}

export default JokeDisplay
