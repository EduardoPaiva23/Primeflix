import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RemoveFavoriteButton } from "./remove-favorite-button";

describe("RemoveFavoriteButton", () => {
  it("renders a button", () => {
    render(<RemoveFavoriteButton id={1} onRemove={jest.fn()} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("calls onRemove with the correct id when clicked", async () => {
    const onRemove = jest.fn();
    render(<RemoveFavoriteButton id={42} onRemove={onRemove} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith(42);
  });

  it("does not call onRemove before clicking", () => {
    const onRemove = jest.fn();
    render(<RemoveFavoriteButton id={1} onRemove={onRemove} />);
    expect(onRemove).not.toHaveBeenCalled();
  });
});
