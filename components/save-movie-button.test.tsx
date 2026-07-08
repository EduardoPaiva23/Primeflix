import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SaveMovieButton } from "./save-movie-button";
import { makeMovie } from "@/tests/fixtures/movie";

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    warning: jest.fn(),
  },
}));

jest.mock("../lib/favorites", () => ({
  addFavorite: jest.fn(),
}));

import { addFavorite } from "../lib/favorites";
import { toast } from "sonner";

const mockAddFavorite = addFavorite as jest.Mock;
const mockToast = toast as { success: jest.Mock; warning: jest.Mock };

beforeEach(() => {
  jest.clearAllMocks();
});

describe("SaveMovieButton", () => {
  it("calls addFavorite with the movie on click", async () => {
    mockAddFavorite.mockReturnValue(true);
    const movie = makeMovie();
    render(<SaveMovieButton movie={movie} />);
    await userEvent.click(screen.getByRole("button"));
    expect(mockAddFavorite).toHaveBeenCalledWith(movie);
  });

  it("shows success toast when movie is saved", async () => {
    mockAddFavorite.mockReturnValue(true);
    render(<SaveMovieButton movie={makeMovie()} />);
    await userEvent.click(screen.getByRole("button"));
    expect(mockToast.success).toHaveBeenCalledWith("Filme salvo nos favoritos");
  });

  it("shows warning toast when movie already exists", async () => {
    mockAddFavorite.mockReturnValue(false);
    render(<SaveMovieButton movie={makeMovie()} />);
    await userEvent.click(screen.getByRole("button"));
    expect(mockToast.warning).toHaveBeenCalledWith(
      "Esse filme já está nos favoritos"
    );
  });
});
