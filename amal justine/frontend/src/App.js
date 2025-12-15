import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import { useState } from "react";

function App() {
  const [refresh, setRefresh] = useState(false);
  return (
    <div className="container">
      <h1>Movie Collection</h1>
      <MovieForm refresh={() => setRefresh(!refresh)} />
      <MovieList refreshTrigger={refresh} />
    </div>
  );
}
export default App;