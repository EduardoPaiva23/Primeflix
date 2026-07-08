import React from "react";
import { render, screen } from "@testing-library/react";
import { MovieCard } from "./movie-card";
import { makeMovie } from "@/tests/fixtures/movie";

describe("MovieCard", () => {
  it("renders the movie title", () => {
    render(<MovieCard movie={makeMovie({ title: "Inception" })} />);
    expect(screen.getByText("Inception")).toBeInTheDocument();
  });

  it("renders vote average formatted to one decimal", () => {
    render(<MovieCard movie={makeMovie({ vote_average: 8.756 })} />);
    expect(screen.getByText("8.8")).toBeInTheDocument();
  });

  it("does not render rating when vote_average is absent", () => {
    render(<MovieCard movie={makeMovie({ vote_average: undefined })} />);
    expect(screen.queryByText(/\d+\.\d/)).toBeNull();
  });

  it("links to the correct movie detail page", () => {
    render(<MovieCard movie={makeMovie({ id: 42 })} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/filme/42");
  });

  it("renders an image when poster_path is present", () => {
    render(<MovieCard movie={makeMovie({ poster_path: "/poster.jpg" })} />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("shows movie title as text fallback when poster_path is null", () => {
    render(
      <MovieCard movie={makeMovie({ title: "No Poster", poster_path: null })} />
    );
    // Image is absent; the fallback div with the title should be rendered
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getAllByText("No Poster").length).toBeGreaterThan(0);
  });
});
