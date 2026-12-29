# Known divergences

Faithful Nift publication of the FastF1 Sphinx documentation, retaining Python sources, Sphinx autodoc/sphinx-gallery extraction, anchors, signatures, examples and search.

Documented divergences:
- Nift publishes static pages and shells; live data still requires an authorised data service (retained upstream backend or synthetic fixture server for testing).
- Upstream theme-specific JavaScript/CSS is replaced by a smaller shared Nift publication shell; article/documentation content, anchors, signatures, code examples and links are preserved and verified.
- Any additional divergence discovered during verification is recorded here with inherited/migration classification. Upstream inherited issues are not presented as migration-induced regressions.
- Round two direct Sphinx extension keeps Sphinx as the authoritative source and still produces upstream HTML, but skips BeautifulSoup extraction; `nift_export.py` reads already-rendered page bodies from `html-page-context`. This is a direct-in-build export, not a custom Sphinx builder replacing HTML output.
- 30 inherited upstream missing-fragment references exist in the pinned upstream documentation and are catalogued with exact source links/targets in `scripts/upstream-defects.json`. `scripts/nift_export.py` applies conservative local fragment-alias corrections from the manifest, reducing output missing-fragment references to 0 with 0 migration-introduced fragments while preserving ids and text.
