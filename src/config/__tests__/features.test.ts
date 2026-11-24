import { describe, it, expect, vi, afterEach } from "vitest";
import { isProjectsEnabled } from "../features";

describe("feature flags", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each(["", "false", "0", "yes"])(
    "keeps projects disabled for %s",
    (value) => {
      vi.stubEnv("VITE_ENABLE_PROJECTS", value);
      expect(isProjectsEnabled()).toBe(false);
    },
  );

  it.each(["true", "TRUE", "1", " true "])(
    "enables projects for %s",
    (value) => {
      vi.stubEnv("VITE_ENABLE_PROJECTS", value);
      expect(isProjectsEnabled()).toBe(true);
    },
  );
});
