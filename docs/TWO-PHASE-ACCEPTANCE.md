# Two-phase acceptance register
Baseline: full website responsive assurance run 48412084569: 56 routes, 280/280 passed. This suite covered HTTP, h1, overflow, mobile navigation and JS runtime errors, not visual quality.

Phase 1: P1.01–P1.15: mobile, tablet, final stylesheet, navigation, overflow, diagrams, touch, header/footer, local links/assets, customer logos, interactions, accessibility, performance, regression, deployed verification. Final stylesheet migrated to all 56 routes at b421170. Strict audit added; current results pending. Performance timings local only. Real-device usability, contrast and visual legibility require review. Contact uses mailto, not server-side lead capture.

Phase 2: P2.01–P2.15: brand art direction, typography, individual compositions, plain B2B prose, technical depth, EmphoraSoft narrative, architecture illustrations, customer evidence, homepage below hero, photography, methodologies, intelligence, industry differentiation, publications, visual review. Prior V12–V19 work is baseline, not final acceptance. No production deployment. No claim of full completion until all gates evidenced.

## Reopened visual acceptance
Reviewed actual screenshot artifacts 16338947694 (main) and 16339466396 (Phase 2) at 390, 768 and 1024 pixels, including home, OCI, NetSuite ERP and Knowledge Centre. User rejected both visual experiences. Automated passes are functional evidence only. Key defects: forced single-column tablet hero with unused width, first-screen architecture cutoff, oversized inner page headings, small logo and menu, crowded diagrams, inconsistent research filter layout. Corrective responsive patch restores tablet two-column home and suitable practice heroes; compacts mobile, enlarges logo, improves form/filter structure and readable architecture nodes. Visual review must be repeated on new screenshots before closure. Phase 2 remains unaccepted.

## Detailed acceptance ledger (reopened)
| ID | Workstream | Status | Evidence / open condition |
|---|---|---|---|
| P1.01 | Mobile 320–430px | OPEN | 390/320 browser tests passed; screenshot review revealed excessive first-screen height. Compact layout implemented; 430 and real-device acceptance outstanding. |
| P1.02 | Tablet portrait and landscape | OPEN | 768/1024 before-and-after screenshots inspected; restored side-by-side composition. User visual acceptance outstanding. |
| P1.03 | Final responsive CSS | PASS (implementation) | 56/56 pages load responsive-v19.css last; strict audit verifies. |
| P1.04 | Navigation | PASS (tested scope) | Menu open, submenu and Escape tested across 56 routes and supported widths; real-device touch remains open. |
| P1.05 | Page overflow | PASS (tested scope) | 280/280 route/viewport tests on main 64a75e4; not a visual-quality guarantee. |
| P1.06 | Technical visual readability | OPEN | Reviewed mobile diagrams; text too small in the hero illustration. Native controls and compact diagram are present; further diagram readability review required. |
| P1.07 | Touch targets | OPEN | Minimum control sizes revised; all targets and actual touch use not yet verified. |
| P1.08 | Header/footer | PASS (source/function) | 56 routes strict audit; original logo, 4 phone numbers and email retained. Visual refinement remains open. |
| P1.09 | Internal links/assets | PASS (tested scope) | Latest main strict audit passed; no claim of every external site availability. |
| P1.10 | 39 customer logos | PASS (function) | Expanded logo decode checks passed at three widths; customer-wall visual acceptance open. |
| P1.11 | Interactive controls | PASS (tested scope) | 21 test cases pass; other workbenches need expanded case coverage. |
| P1.12 | Accessibility | OPEN | 18 representative automated scans pass; full-site and assistive-technology review outstanding. |
| P1.13 | Performance | OPEN | Local timings available; deployed LCP/CLS and constrained-network tests outstanding. |
| P1.14 | Regression | PASS (tested scope) | Main run 48415811850 passed; strict audit 48415811666 passed. |
| P1.15 | Deployment verification | OPEN | Pages run 48415809954 successful; actual production-origin/real-device visual signoff outstanding. Production domain unchanged. |
| P2.01 | Distinctive art direction | OPEN | User rejected prior design; new candidate is not approved. |
| P2.02 | Editorial typography | OPEN | Shorter headlines, improved spacing and readable tablet type; still needs professional design review. |
| P2.03 | Individual composition | OPEN | 35 detailed practice/product/service/industry pages have new scenario/navigation treatment on review branch; distinct composition and remaining pages not accepted. |
| P2.04 | Natural B2B language | OPEN | Four flagship headings rewritten; all-page editorial revision and SME review outstanding. |
| P2.05 | Technical depth | OPEN | 35 subject-specific illustrative scenarios added; depth, accuracy and scope still require review. |
| P2.06 | EmphoraSoft narrative | OPEN | Consulting-led material and no public Oracle documentation blocks in practice pages; company capability verification pending. |
| P2.07 | Architecture illustrations | OPEN | Existing architecture diagrams retained; professional visualisation quality and mobile readability not accepted. |
| P2.08 | Customer evidence | OPEN | 39 logo artwork preserved; verified customer stories and permissions remain pending. |
| P2.09 | Homepage below hero | OPEN | Candidate portfolio, products, logo wall and research sections revised; visual rejection remains open. |
| P2.10 | Photography | OPEN | No approved new photographic assets integrated; do not fabricate company images. |
| P2.11 | Consulting methodology | OPEN | Engagement examples and acceptance evidence added; client technical and delivery validation pending. |
| P2.12 | Executive intelligence | OPEN | Core calculator/simulation tests pass; complete tool coverage and executive experience review outstanding. |
| P2.13 | Industry differentiation | OPEN | Nine industry-specific scenarios added to candidate; sector technical review required. |
| P2.14 | Intellectual capital | OPEN | Seven publications and filter retained; content depth and SME review outstanding. |
| P2.15 | Visual acceptance | OPEN | Old and new top-of-page screenshots manually inspected; full-page/component and physical-device review outstanding. Phase 2 not promoted. |

Neither phase is formally closed. A functional pass does not establish aesthetic acceptance. Phase 2 is isolated on phase2-editorial-review; no production change.
