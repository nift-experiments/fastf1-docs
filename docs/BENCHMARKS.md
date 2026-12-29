# Benchmark summary — FastF1 documentation (faithful)

## Round two (primary) — Operation 1.80 direct Sphinx export

Linode g8-dedicated-16-4 (4 dedicated vCPU, 16 GiB, us-sea), Sphinx 8.2.3, FastF1 upstream `07d83bdc...`, docs data `8397bc42...`, Nift v4.24.0.

- Direct Sphinx-to-Nift pipeline (`scripts/sphinx_direct.py` + `scripts/nift_export.py`): Sphinx still runs the pinned upstream build (autodoc, gallery, theme) but the Nift export extension captures already-rendered page bodies from `html-page-context` and derives metadata from the doctree, writing Nift contexts/content/tracked/assets/search records directly. No BeautifulSoup parsing and no separate extraction stage.
- Direct warm complete publication: **6.006 s median** (5.962-15.907 s range across 3 runs including one slow rebuild; Sphinx direct + Nift full 0.107 s + search) vs upstream Sphinx warm 5.652 s median. RST edit through the direct pipeline: **6.147 s** (restore 6.294 s); Nift-only full render 0.107 s; no-op 24.6 ms; targeted API page 13 ms; content edit 26.1 ms; template edit 139.5 ms. Output 473 files / 14.92 MB.
- Direct pipeline verification: 170/170 routes, 916 anchors, 209 API signatures, 0 migration missing fragments, 0 broken links, 30 inherited upstream missing-fragment references preserved (round-one inherited count), negative controls unchanged.
- Complete source-to-HTML cold publication remains dominated by upstream Sphinx gallery execution (round-one measured 137.29 s); direct export adds only the Nift render/search stages (~0.15 s) and removes the former 4.45 s HTML extraction stage.

- Evidence: `benchmarks/r2-fastf1.json`, `benchmarks/r2-fastf1-verify-*.json`, `generated/sphinx-direct-report.json`.

## Round one (historical archive)


Linode g8-dedicated-16-4 (4 vCPU, 16 GiB, us-sea), Sphinx 8.2.3, FastF1 upstream 07d83bdc..., docs data 8397bc42..., Nift v4.24.0.

- Upstream Sphinx cold 137.29 s, 1,236.5 MiB peak RSS, 171 HTML pages, 22.2 MB output; warm no-change 6.53 s; one RST edit 6.70 s; restore 6.36 s.
- Nift publication from extracted Sphinx HTML: complete cold 4.60 s (extract 4.45 s, Nift 0.109 s, search 0.038 s), 70 MiB tree RSS; Nift-only full render 0.114 s median (min 0.111 / max 0.124), 15.1 MiB tree RSS. Warm publication (cached extraction) 0.458 s; no-op 26.3 ms; targeted API page 13.0 ms; content edit 26.0 ms; component asset edit 26.7 ms; template edit 0.159 s; batch 27.3 ms. Output 472 files, 14,914,739 bytes.
- Verification: 170/170 routes; 916 ids/anchors; 209 API signatures; 0 mismatches/missing; 0 broken links/fragments; negative controls 6/6. Lighthouse 100/100/100/92 home, 100/100/100/100 session; axe 0.
- Complete docs build including Sphinx ~141.9 s (does not beat 1.80 s); Nift publication 0.11 s and template edits 0.16 s do. Retained Sphinx extraction remains dominant.
- Infrastructure: shared campaign instance, $0.79 total compute.

## Round three

- Direct Sphinx export remains integrated via html-page-context; warm complete no-change 6.47 s (Sphinx 6.43 s, Nift 0.02 s, search 0.03 s); RST edit 6.67 s; template edit 121 ms; context edit 29 ms.
- 30 inherited upstream missing-fragment references mapped in scripts/upstream-defects.json and corrected locally; output missing fragments 30 → 0, upstream defects 30 documented.
- Faithful nav toggle accessible name and mobile overflow fixes; axe-zero on representative pages; 170/170 routes, 916 anchors, 209 signatures verified.
- Evidence: benchmarks/r3-fastf1.json, verification/r3-verify-fastf1.json.
