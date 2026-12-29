# Migration status

- Status: **complete** (implementation, verification, Linode benchmarks, report publication; 2026-12-29/30).
- Upstream pinned; Nift v4.24.0 SHA-256 43f8c7767b05923360f1ea9abf7c6754eb75179188ad608fa379af79aa637b92.
- Experiment D faithful: 170/170 routes, 916 anchors, 209 API signatures verified; upstream Sphinx cold 137.29 s; Nift full render 0.114 s; template edit 0.159 s; negative controls 6/6; report https://lab.nift.dev/sites/fastf1-docs/.
- Reproduce: see README.md, docs/BENCHMARKS.md and scripts/; verification reports are in verification/ and benchmarks/.
- Infrastructure: shared Linode deleted; total estimated campaign compute $0.79.
- Round two (Operation 1.80): direct Sphinx export extension; warm complete 6.006 s median, Nift full 0.107 s, RST edit 6.147 s; verify 170/170 routes, 30 inherited upstream fragments, 0 migration fragments; evidence benchmarks/r2-fastf1*.json.
