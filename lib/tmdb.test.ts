import { imageUrl } from "./tmdb";
import {
  movieSchema,
  movieDetailsSchema,
  movieListSchema,
  searchSchema,
} from "@/types/movie";

describe("imageUrl", () => {
  it("constructs a valid TMDB image URL with default size", () => {
    expect(imageUrl("/abc.jpg")).toBe("https://image.tmdb.org/t/p/w500/abc.jpg");
  });

  it("uses the specified size", () => {
    expect(imageUrl("/abc.jpg", "original")).toBe(
      "https://image.tmdb.org/t/p/original/abc.jpg"
    );
  });

  it("returns null for null path", () => {
    expect(imageUrl(null)).toBeNull();
  });

  it("returns null for undefined path", () => {
    expect(imageUrl(undefined)).toBeNull();
  });

  it("returns null for empty string", () => {
    expect(imageUrl("")).toBeNull();
  });
});

describe("movieSchema", () => {
  it("parses valid minimal movie data", () => {
    const result = movieSchema.safeParse({ id: 1, title: "Inception" });
    expect(result.success).toBe(true);
  });

  it("accepts optional fields", () => {
    const result = movieSchema.safeParse({
      id: 1,
      title: "Inception",
      poster_path: "/poster.jpg",
      vote_average: 8.8,
    });
    expect(result.success).toBe(true);
  });

  it("fails when id is missing", () => {
    expect(movieSchema.safeParse({ title: "Inception" }).success).toBe(false);
  });

  it("fails when title is missing", () => {
    expect(movieSchema.safeParse({ id: 1 }).success).toBe(false);
  });
});

describe("movieDetailsSchema", () => {
  it("parses valid movie details", () => {
    const result = movieDetailsSchema.safeParse({
      id: 1,
      title: "Inception",
      overview: "A dream within a dream",
      vote_average: 8.8,
    });
    expect(result.success).toBe(true);
  });

  it("fails when overview is missing", () => {
    expect(
      movieDetailsSchema.safeParse({ id: 1, title: "Inception", vote_average: 8 }).success
    ).toBe(false);
  });
});

describe("movieListSchema", () => {
  it("parses a valid list response", () => {
    const result = movieListSchema.safeParse({
      page: 1,
      results: [{ id: 1, title: "Movie" }],
      total_pages: 10,
      total_results: 200,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.results).toHaveLength(1);
    }
  });

  it("fails when page is missing", () => {
    expect(movieListSchema.safeParse({ results: [] }).success).toBe(false);
  });
});

describe("searchSchema", () => {
  it("passes with a valid query", () => {
    expect(searchSchema.safeParse({ query: "Inception" }).success).toBe(true);
  });

  it("fails with empty string", () => {
    expect(searchSchema.safeParse({ query: "" }).success).toBe(false);
  });

  it("fails with whitespace-only string", () => {
    expect(searchSchema.safeParse({ query: "   " }).success).toBe(false);
  });

  it("fails with query longer than 100 chars", () => {
    expect(searchSchema.safeParse({ query: "a".repeat(101) }).success).toBe(false);
  });

  it("passes with exactly 100 chars", () => {
    expect(searchSchema.safeParse({ query: "a".repeat(100) }).success).toBe(true);
  });
});
