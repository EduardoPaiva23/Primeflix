import type { Movie, MovieDetails } from "@/types/movie";

export function makeMovie(overrides?: Partial<Movie>): Movie {
  return {
    id: 1,
    title: "Test Movie",
    poster_path: "/test.jpg",
    vote_average: 7.5,
    ...overrides,
  };
}

export function makeMovieDetails(overrides?: Partial<MovieDetails>): MovieDetails {
  return {
    id: 1,
    title: "Test Movie",
    poster_path: "/test.jpg",
    vote_average: 7.5,
    overview: "Test overview",
    release_date: "2024-01-01",
    genres: [{ id: 28, name: "Action" }],
    ...overrides,
  };
}
