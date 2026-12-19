import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import FilterSidebar from "../FilterSidebar";
import type { CatalogFilters } from "../../../types/catalog";

describe("FilterSidebar", () => {
  const initialFilters: CatalogFilters = {
    support: "",
    type: "",
    genre: "",
    period: "",
    trabajosGrado: false,
  };

  it("renders all filter groups and clear button", () => {
    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={() => {}}
        onClear={() => {}}
      />,
    );

    expect(screen.getByText("Refinar búsqueda")).toBeInTheDocument();
    expect(screen.getByLabelText("Soporte")).toBeInTheDocument();
    expect(screen.getByLabelText("Tipo de documento")).toBeInTheDocument();
    expect(screen.getByLabelText("Tipo de obra")).toBeInTheDocument();
    expect(screen.getByLabelText("Periodo")).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Trabajos de grado" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Limpiar filtros" }),
    ).toBeInTheDocument();
  });

  it("calls onChange when the Trabajos de grado checkbox is toggled", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={handleChange}
        onClear={() => {}}
      />,
    );

    await user.click(
      screen.getByRole("checkbox", { name: "Trabajos de grado" }),
    );

    expect(handleChange).toHaveBeenCalledWith("trabajosGrado", true);
  });

  it("calls onChange when selecting a support option", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={handleChange}
        onClear={() => {}}
      />,
    );

    const supportSelect = screen.getByLabelText("Soporte");
    await user.selectOptions(supportSelect, "VHS");

    expect(handleChange).toHaveBeenCalledWith("support", "VHS");
  });

  it("calls onChange when selecting a document type option", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={handleChange}
        onClear={() => {}}
      />,
    );

    const documentSelect = screen.getByLabelText("Tipo de documento");
    await user.selectOptions(documentSelect, "Audiovisual");

    expect(handleChange).toHaveBeenCalledWith("type", "Audiovisual");
  });

  it("calls onChange when selecting a genre option", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={handleChange}
        onClear={() => {}}
      />,
    );

    const genreSelect = screen.getByLabelText("Tipo de obra");
    await user.selectOptions(genreSelect, "Experimental");

    expect(handleChange).toHaveBeenCalledWith("genre", "Experimental");
  });

  it("offers only the expected genre options", () => {
    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={() => {}}
        onClear={() => {}}
      />,
    );

    const genreSelect = screen.getByLabelText(
      "Tipo de obra",
    ) as HTMLSelectElement;
    expect(
      Array.from(genreSelect.options).map((option) => option.value),
    ).toEqual([
      "",
      "Ficción",
      "Documental",
      "Serie web",
      "Experimental",
      "Otro",
    ]);
  });

  it("offers only document types with results", () => {
    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={() => {}}
        onClear={() => {}}
      />,
    );

    const documentSelect = screen.getByLabelText(
      "Tipo de documento",
    ) as HTMLSelectElement;
    expect(
      Array.from(documentSelect.options).map((option) => option.value),
    ).toEqual([
      "",
      "Audiovisual",
      "Escrito",
      "Memorias",
      "Ensayo",
      "Documento",
    ]);
  });

  it("calls onChange when selecting a period option", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FilterSidebar
        filters={initialFilters}
        onChange={handleChange}
        onClear={() => {}}
      />,
    );

    const periodSelect = screen.getByLabelText("Periodo");
    await user.selectOptions(periodSelect, "1980");

    expect(handleChange).toHaveBeenCalledWith("period", "1980");
  });

  it("calls onClear when clear button is clicked", async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();

    render(
      <FilterSidebar
        filters={{
          support: "VHS",
          type: "Audiovisual",
          genre: "Documental",
          period: "1990",
          trabajosGrado: false,
        }}
        onChange={() => {}}
        onClear={handleClear}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(handleClear).toHaveBeenCalledTimes(1);
  });
});
