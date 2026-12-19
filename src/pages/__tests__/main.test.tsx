import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import MainPage from "../main";

describe("MainPage Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders home page by default and scrolls to top on navigation", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    const homeSection = document.getElementById("home");
    expect(homeSection).toHaveClass("active");
    expect(
      within(homeSection!).getByRole("heading", {
        name: "El laboratorio",
        level: 1,
      }),
    ).toBeInTheDocument();

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    const catalogNavBtn = within(desktopNav).getByRole("button", {
      name: "Catálogo",
    });
    await user.click(catalogNavBtn);

    const catalogSection = document.getElementById("catalog");
    expect(catalogSection).toHaveClass("active");
    expect(homeSection).not.toHaveClass("active");
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });

  it("navigates to detail when a record card is clicked and returns on back click", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    await user.click(
      within(desktopNav).getByRole("button", { name: "Catálogo" }),
    );

    const card = screen.getByRole("button", {
      name: /Ver ficha de Trasluz del Alma/i,
    });
    await user.click(card);

    const detailSection = document.getElementById("detail");
    expect(detailSection).toHaveClass("active");
    expect(screen.getByText(/LPAT \/ UMS_0007/)).toBeInTheDocument();

    const backBtn = screen.getByRole("button", {
      name: "← Volver al catálogo",
    });
    await user.click(backBtn);

    const catalogSection = document.getElementById("catalog");
    expect(catalogSection).toHaveClass("active");
    expect(detailSection).not.toHaveClass("active");
  });

  it("does not expose El laboratorio as a separate view", () => {
    render(<MainPage />);

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    expect(
      within(desktopNav).queryByRole("button", { name: "El laboratorio" }),
    ).not.toBeInTheDocument();
    expect(document.getElementById("about")).not.toBeInTheDocument();
  });

  it("shows the projects section in navigation and lists the project", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    const projectsNavBtn = within(desktopNav).getByRole("button", {
      name: "Proyectos",
    });
    await user.click(projectsNavBtn);

    expect(document.getElementById("projects")).toHaveClass("active");
    expect(projectsNavBtn).toHaveClass("active");
    expect(
      screen.getByRole("button", {
        name: "Ver proyecto Redescubrir la memoria",
      }),
    ).toBeInTheDocument();
  });

  it("opens a project detail from the listing and returns to projects", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    await user.click(
      within(desktopNav).getByRole("button", { name: "Proyectos" }),
    );

    await user.click(
      screen.getByRole("button", {
        name: "Ver proyecto Redescubrir la memoria",
      }),
    );

    const projectSection = document.getElementById("project");
    expect(projectSection).toHaveClass("active");
    expect(
      within(projectSection!).getByText(
        /Redescubrir la memoria es un proyecto del Laboratorio de Patrimonio Audiovisual y Tecnológico/,
      ),
    ).toBeInTheDocument();
    expect(
      within(projectSection!).getByAltText(
        "Ministerio de las Culturas, las Artes y los Saberes",
      ),
    ).toBeInTheDocument();
    expect(
      within(desktopNav).getByRole("button", { name: "Proyectos" }),
    ).toHaveClass("active");

    await user.click(
      screen.getByRole("button", { name: "← Volver a proyectos" }),
    );

    expect(document.getElementById("projects")).toHaveClass("active");
    expect(document.getElementById("project")).not.toHaveClass("active");
  });

  it("navigates to projects from the mobile menu", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    await user.click(
      screen.getByRole("button", { name: "Abrir menú de navegación" }),
    );
    const mobileNav = screen.getByRole("navigation", {
      name: "Navegación móvil",
    });
    await user.click(
      within(mobileNav).getByRole("button", { name: "Proyectos" }),
    );

    expect(document.getElementById("projects")).toHaveClass("active");
  });

  it("handles an invalid project identifier with a fallback", () => {
    render(<MainPage />);

    act(() => {
      window.dispatchEvent(
        new PopStateEvent("popstate", {
          state: {
            page: "project",
            selectedId: null,
            projectSlug: "no-existe",
          },
        }),
      );
    });

    expect(document.getElementById("project")).toHaveClass("active");
    expect(
      screen.getByText(/No encontramos el proyecto solicitado/),
    ).toBeInTheDocument();
  });

  it("restores navigation state on browser back and forward", async () => {
    const user = userEvent.setup();
    render(<MainPage />);

    const desktopNav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    await user.click(
      within(desktopNav).getByRole("button", { name: "Proyectos" }),
    );
    expect(document.getElementById("projects")).toHaveClass("active");

    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate", { state: null }));
    });
    expect(document.getElementById("home")).toHaveClass("active");

    act(() => {
      window.dispatchEvent(
        new PopStateEvent("popstate", {
          state: { page: "projects", selectedId: null, projectSlug: null },
        }),
      );
    });
    expect(document.getElementById("projects")).toHaveClass("active");
  });
});
