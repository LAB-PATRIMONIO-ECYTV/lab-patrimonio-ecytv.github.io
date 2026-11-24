import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import HomeSection from "../HomeSection";

const noop = () => {};

describe("HomeSection", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_ENABLE_PROJECTS", "false");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("presents the Redescubrir la memoria project as the landing page", () => {
    render(<HomeSection active={true} onNavigate={noop} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Redescubrir la memoria",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Archivo de trabajos de grado de la Escuela de Cine y Televisión",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Un proyecto de organización, preservación/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Preservación y catalogación de archivo audiovisual"),
    ).toBeInTheDocument();
  });

  it("renders the project description and scope", () => {
    render(<HomeSection active={true} onNavigate={noop} />);

    expect(
      screen.getByText(
        /Redescubrir la memoria es un proyecto del Laboratorio/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /A través de la identificación, conservación y catalogación/i,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Alcance", level: 2 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Identificación y organización de los trabajos de grado de la Escuela de Cine y Televisión.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Conservación y catalogación de la colección audiovisual.",
      ),
    ).toBeInTheDocument();
  });

  it("shows the funding acknowledgment and its logo", () => {
    render(<HomeSection active={true} onNavigate={noop} />);

    expect(
      screen.getByRole("heading", { name: "Con el apoyo de" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/cuenta con el apoyo del Ministerio de las Culturas/i),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(
        "Ministerio de las Culturas, las Artes y los Saberes",
      ),
    ).toBeInTheDocument();
  });

  it("navigates to the catalog from the hero", async () => {
    const user = userEvent.setup();
    const handleNavigate = vi.fn();
    render(<HomeSection active={true} onNavigate={handleNavigate} />);

    await user.click(
      screen.getByRole("button", { name: "Explorar el catálogo ↗" }),
    );

    expect(handleNavigate).toHaveBeenCalledWith("catalog");
  });

  it("navigates to the laboratory page from the hero", async () => {
    const user = userEvent.setup();
    const handleNavigate = vi.fn();
    render(<HomeSection active={true} onNavigate={handleNavigate} />);

    await user.click(
      screen.getByRole("button", { name: "Conocer el laboratorio" }),
    );

    expect(handleNavigate).toHaveBeenCalledWith("about");
  });

  it("does not expose links to the hidden Projects section", () => {
    render(<HomeSection active={true} onNavigate={noop} />);

    expect(
      screen.queryByRole("button", { name: "Ver todos los proyectos ↗" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Conocer el proyecto ↗" }),
    ).not.toBeInTheDocument();
  });
});
