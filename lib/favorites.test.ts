import type { Movie } from "@/types/movie";
import { makeMovie } from "@/tests/fixtures/movie";

// Re-import the module fresh before each test so the module-level cache is reset.
type FavoritesModule = typeof import("./favorites");

describe("favorites", () => {
  let mod: FavoritesModule;

  beforeEach(async () => {
    localStorage.clear();
    jest.resetModules();
    mod = await import("./favorites");
  });

  describe("getFavorites", () => {
    it("returns an empty array when localStorage is empty", () => {
      expect(mod.getFavorites()).toEqual([]);
    });

    it("returns saved movies from localStorage", () => {
      const movie = makeMovie();
      localStorage.setItem("@primeFlix", JSON.stringify([movie]));
      jest.resetModules();
      mod = require("./favorites");
      expect(mod.getFavorites()).toContainEqual(movie);
    });

    it("returns empty array when localStorage contains corrupted JSON", () => {
      localStorage.setItem("@primeFlix", "invalid{json");
      jest.resetModules();
      mod = require("./favorites");
      expect(mod.getFavorites()).toEqual([]);
    });

    it("returns empty array when localStorage contains invalid schema data", () => {
      localStorage.setItem("@primeFlix", JSON.stringify([{ not: "a movie" }]));
      jest.resetModules();
      mod = require("./favorites");
      expect(mod.getFavorites()).toEqual([]);
    });
  });

  describe("addFavorite", () => {
    it("adds a movie and returns true", () => {
      const movie = makeMovie();
      expect(mod.addFavorite(movie)).toBe(true);
      expect(mod.getFavorites()).toContainEqual(movie);
    });

    it("returns false when the same movie is added twice", () => {
      const movie = makeMovie();
      mod.addFavorite(movie);
      expect(mod.addFavorite(movie)).toBe(false);
    });

    it("persists the movie to localStorage", () => {
      const movie = makeMovie({ id: 99, title: "Persisted" });
      mod.addFavorite(movie);
      const stored = JSON.parse(localStorage.getItem("@primeFlix") ?? "[]") as Movie[];
      expect(stored.some((m) => m.id === 99)).toBe(true);
    });

    it("allows adding different movies", () => {
      mod.addFavorite(makeMovie({ id: 1 }));
      mod.addFavorite(makeMovie({ id: 2 }));
      expect(mod.getFavorites()).toHaveLength(2);
    });
  });

  describe("removeFavorite", () => {
    it("removes a movie by id", () => {
      const movie = makeMovie({ id: 1 });
      mod.addFavorite(movie);
      mod.removeFavorite(1);
      expect(mod.getFavorites()).toEqual([]);
    });

    it("does not affect other movies", () => {
      mod.addFavorite(makeMovie({ id: 1 }));
      mod.addFavorite(makeMovie({ id: 2 }));
      mod.removeFavorite(1);
      expect(mod.getFavorites()).toHaveLength(1);
      expect(mod.getFavorites()[0].id).toBe(2);
    });

    it("does nothing when id does not exist", () => {
      mod.addFavorite(makeMovie({ id: 1 }));
      mod.removeFavorite(999);
      expect(mod.getFavorites()).toHaveLength(1);
    });
  });

  describe("subscribeFavorites", () => {
    it("calls listener when a favorite is added", () => {
      const listener = jest.fn();
      mod.subscribeFavorites(listener);
      mod.addFavorite(makeMovie());
      expect(listener).toHaveBeenCalledTimes(1);
    });

    it("calls listener when a favorite is removed", () => {
      const movie = makeMovie();
      mod.addFavorite(movie);
      const listener = jest.fn();
      mod.subscribeFavorites(listener);
      mod.removeFavorite(movie.id);
      expect(listener).toHaveBeenCalledTimes(1);
    });

    it("stops calling listener after unsubscribe", () => {
      const listener = jest.fn();
      const unsubscribe = mod.subscribeFavorites(listener);
      unsubscribe();
      mod.addFavorite(makeMovie());
      expect(listener).not.toHaveBeenCalled();
    });
  });
});
