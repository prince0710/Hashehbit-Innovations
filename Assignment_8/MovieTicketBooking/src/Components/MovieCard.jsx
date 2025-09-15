import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold">{movie.title}</h2>
        <p className="text-sm text-gray-600">{movie.year}</p>
        <p className="text-sm text-yellow-600 font-semibold">⭐ {movie.rating}</p>
        <Link
          to={`/movie/${movie.id}`}
          className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
