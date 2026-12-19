import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import HomeSection from "../HomeSection";

const noop = () => {};

describe("HomeSection", () => {
  it("renders the laboratory content as the home view", () => {
    render(<HomeSection active={true} onNavigate={noop} />);

    expect(
      screen.getByRole("heading", { name: "El laboratorio" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Preservar las huellas de nuestra memoria audiovisual.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Del inventario a la investigación.",
      }),
    ).toBeInTheDocument();
  });

  it("uses the home section id so it is the landing page", () => {
    const { container } = render(
      <HomeSection active={true} onNavigate={noop} />,
    );

    expect(container.querySelector("#home")).toBeInTheDocument();
    expect(container.querySelector("#about")).not.toBeInTheDocument();
  });

  it("navigates to the catalog from the closing action", async () => {
    const user = userEvent.setup();
    const handleNavigate = vi.fn();
    render(<HomeSection active={true} onNavigate={handleNavigate} />);

    await user.click(
      screen.getByRole("button", { name: /Explorar el catálogo/ }),
    );

    expect(handleNavigate).toHaveBeenCalledWith("catalog");
  });
});
