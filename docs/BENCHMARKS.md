# Benchmark summary — FastF1 documentation (faithful)

Linode g8-dedicated-16-4 (4 vCPU, 16 GiB, us-sea), Sphinx 8.2.3, FastF1 upstream 07d83bdc..., docs data 8397bc42..., Nift v4.24.0.

- Upstream Sphinx cold 137.29 s, 1,236.5 MiB peak RSS, 171 HTML pages, 22.2 MB output; warm no-change 6.53 s; one RST edit 6.70 s; restore 6.36 s.
- Nift publication from extracted Sphinx HTML: complete cold 4.60 s (extract 4.45 s, Nift 0.109 s, search 0.038 s), 70 MiB tree RSS; Nift-only full render 0.114 s median (min 0.111 / max 0.124), 15.1 MiB tree RSS. Warm publication (cached extraction) 0.458 s; no-op 26.3 ms; targeted API page 13.0 ms; content edit 26.0 ms; component asset edit 26.7 ms; template edit 0.159 s; batch 27.3 ms. Output 472 files, 14,914,739 bytes.
- Verification: 170/170 routes; 916 ids/anchors; 209 API signatures; 0 mismatches/missing; 0 broken links/fragments; negative controls 6/6. Lighthouse 100/100/100/92 home, 100/100/100/100 session; axe 0.
- Complete docs build including Sphinx ~141.9 s (does not beat 1.80 s); Nift publication 0.11 s and template edits 0.16 s do. Retained Sphinx extraction remains dominant.
- Infrastructure: shared campaign instance, $0.79 total compute.
