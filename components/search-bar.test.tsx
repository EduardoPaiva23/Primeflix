import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBar } from "./search-bar";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("SearchBar", () => {
  it("renders the search input and submit button", () => {
    render(<SearchBar />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /buscar/i })).toBeInTheDocument();
  });

  it("shows validation error when submitting with empty input", async () => {
    render(<SearchBar />);
    await userEvent.click(screen.getByRole("button", { name: /buscar/i }));
    expect(
      await screen.findByText("Digite o nome de um filme")
    ).toBeInTheDocument();
  });

  it("does not navigate when input is empty", async () => {
    render(<SearchBar />);
    await userEvent.click(screen.getByRole("button", { name: /buscar/i }));
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("navigates to search results on valid submission", async () => {
    render(<SearchBar />);
    await userEvent.type(screen.getByRole("searchbox"), "Inception");
    await userEvent.click(screen.getByRole("button", { name: /buscar/i }));
    expect(mockPush).toHaveBeenCalledWith("/busca?q=Inception");
  });

  it("URL-encodes special characters in the query", async () => {
    render(<SearchBar />);
    await userEvent.type(screen.getByRole("searchbox"), "star wars: episode iv");
    await userEvent.click(screen.getByRole("button", { name: /buscar/i }));
    expect(mockPush).toHaveBeenCalledWith(
      "/busca?q=star%20wars%3A%20episode%20iv"
    );
  });
});
