import React, { Component } from "react";
import Movies from "./movieComponent/Movies";
import "./App.css";

class App extends Component {
  state = { movies: [], isLoading: true, error: null };

  componentDidMount() {
    this.getMovies();
  }

  getMovies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/movies"); // FULL URL

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();

      const updatedMovies = data.data.map((each) => ({
        id: each.id,
        title: each.title,
        year: each.year,
        rating: each.rating,
        poster: each.poster,
        actors: each.actors,
        awards: each.awards,
        plot: each.plot,
        writer: each.writer,
      }));

      this.setState({ movies: updatedMovies, isLoading: false });
    } catch (err) {
      this.setState({ error: err.message, isLoading: false });
    }
  };

  render() {
    const { movies, isLoading, error } = this.state;

    if (isLoading) return <h2>Loading movies...</h2>;
    if (error) return <h2>Error: {error}</h2>;

    return (
      <div>
        <h1>Srinivasan’s Movie List 🎬</h1>
        <ul className="bg-movies">
          {movies.map((movie) => (
            <Movies movieDetails={movie} key={movie.id} />
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
