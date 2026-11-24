# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-11-23

### Added

- Institutional SEO metadata in `index.html`, including OpenGraph tags, with per-page title and description updates in `main.tsx`.
- `VITE_ENABLE_PROJECTS` feature flag to enable the implemented Projects section on demand. The section is hidden by default and can be turned on without removing or rewriting code.
- `.env.example` documenting the new environment variable, plus tests for the flag parsing.
- Catalog dataset expanded from six sample records to 610 records migrated from the source spreadsheet.

### Changed

- Landing page now presents the "Redescubrir la memoria" project, using the content already defined in `src/features/projects/projects.ts`.
- About section redesigned as a presentation of the audiovisual archive.
- Projects navigation, listing and detail pages stay hidden while the feature flag is off; `projects` / `project` history states are sanitized back to home.
- Catalog tests updated to exercise the migrated 610-record dataset.
- Dependencies updated, including a `jsdom` downgrade for compatibility with the installed Node version.

### Fixed

- Test runner startup on Node 22.14 by pinning `jsdom` to a version whose `undici` dependency does not require `zlib.createZstdDecompress`.

## [0.0.2] - 2026-11-15

### Added

- Projects section with institutional landing page enhancements.
- Comprehensive mobile responsiveness improvements.
- JSON dataset migration for audiovisual records.

### Changed

- CSS code refactored into separate files for better maintainability.

### Fixed

- Minor content and styling adjustments per user feedback.

## [0.0.1] - 2026-11-08

### Added

- Catalog dataset with six example audiovisual records.
- Search and filters by support, work type, and period.
- Dynamic catalog grid with result count and empty state.
- Detail view with metadata table, topics, and access notice.
- Reusable components for layout, home, catalog, detail, and about sections.
- Shared `DataTable`, `PageSection`, `FeatureCard`, and `RecordCard` components.

## [0.0.0] - 2026-11-08

### Added

- Initial Vite + React + TypeScript scaffolding.
- Base layout and visual styles for the Laboratorio de Patrimonio portal.
