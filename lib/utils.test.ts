import { cn } from "./utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("resolves Tailwind conflicts — last value wins", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("returns empty string with no args", () => {
    expect(cn()).toBe("");
  });

  it("ignores falsy conditional classes", () => {
    expect(cn("foo", false && "bar", "baz")).toBe("foo baz");
  });

  it("handles array of classes", () => {
    expect(cn(["px-2", "py-1"])).toBe("px-2 py-1");
  });
});
