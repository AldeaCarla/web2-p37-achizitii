# Public data

P37 studies procurement awarded by town halls in Sibiu County in 2024 and 2025, the scope approved in [D-010](docs/agents/DECISIONS.md#d-010--define-the-scope-and-firm-ranking-for-the-sibiu-procurement-analysis) and validated in [the interview](INTERVIEW.md#3-întrebări-și-răspunsuri). The preliminary profile describes the available exports. The ranking and year-over-year totals depend on the rules still open in [Q-002, Q-005 and Q-016](docs/agents/OPEN-QUESTIONS.md).

## Official source inventory

Snapshot `20261210T124558Z` contains **56 original files totaling 3,910,994,334 bytes**. All were downloaded on **10 December 2026 UTC**. The [compact manifest](docs/public-data-manifest.csv), proposed for versioning with this document, records the official direct URL, exact retrieval timestamp, source version, license, real format, byte count and SHA-256 for each resource. The table uses the catalog's license for each selected set. A blank license in the manifest means that the municipal page did not state one explicitly.

| Official set | Publisher | Reference period | Files | Reuse license |
| --- | --- | --- | ---: | --- |
| [Achizitii publice 2024](https://data.gov.ro/dataset/achizitii-publice-2024) | Autoritatea pentru Digitalizarea României (ADR) | SEAP exports, 2024 T1–T4 | 20 | CC BY 4.0 |
| [Achiziții publice 2025](https://data.gov.ro/dataset/achizitii-publice-2025) | ADR | SEAP exports, 2025 T1–T4 | 20 | CC BY 4.0 |
| [SIRUTA 2024](https://data.gov.ro/dataset/siruta-2024) | Institutul Național de Statistică (INS) | 2024 | 1 | CC BY 4.0 |
| [SIRUTA_an 2025](https://data.gov.ro/dataset/siruta_an-2025) | INS | 2025, including the nomenclature legend | 2 | CC BY 4.0 |
| [Lista entităților publice 2024](https://data.gov.ro/dataset/lista-entitatilor-publice-actualizata-la-01-03-2024-898_) | Ministerul Finanțelor Publice (MF) | Snapshot 1 June 2024 | 1 | CC BY 4.0 |
| [Lista entitatilor publice](https://data.gov.ro/dataset/listaentitatipublice) | Ministerul Finanțelor (MF) | Snapshot 1 January 2026, used to check the end of 2025 | 1 | OGL-ROU-1.0 |
| [Date de identificare plătitori actualizate iunie 2024](https://data.gov.ro/dataset/date_de_identificare_platitori_actualizate_iunie_2024) | MF | June 2024 | 1 | CC BY 4.0 |
| [Date de identificare plătitori actualizate iunie 2025](https://data.gov.ro/dataset/date_identificare_062025) | MF | June 2025 | 1 | CC BY 4.0 |
| [Date de identificare plătitori actualizate iunie 2026](https://data.gov.ro/dataset/date_de_identificare_platitori_actualizate_iunie_2026) | MF | June 2026, parts A and B, referenced by the 2025 financial set | 2 | CC BY 4.0 |
| [Situatii financiare 2024 actualizat iunie 2026](https://data.gov.ro/dataset/situatii_financiare_2024_actualizat) | MF | Financial year 2024, updated edition, WEB_UU and dictionary | 2 | CC BY 4.0 |
| [Situatii financiare 2025](https://data.gov.ro/dataset/situatii_financiare_2025) | MF | Financial year 2025, WEB_UU and dictionary | 2 | CC BY 4.0 |
| [Firme înregistrate la Registrul Comerțului până la data de 03.12.2026](https://data.gov.ro/dataset/firme-03-12-2026) | Oficiul Național al Registrului Comerțului (ONRC) | Snapshot 3 December 2026, OD_FIRME | 1 | CC BY 4.0 |
| [Centralizator Achiziții Publice la 31.12.2024](https://www.sibiu.ro/primaria/achizitii_detail/12230) | Primăria Municipiului Sibiu | 2024, for manual reconciliation | 1 | Unspecified |
| [Centralizator Achiziții Publice la 30.12.2025](https://www.sibiu.ro/primaria/achizitii_detail/13240) | Primăria Municipiului Sibiu | 2025, for manual reconciliation | 1 | Unspecified |

The ADR files comprise 16 main contract and direct purchase reports and 24 complementary initiation, award-without-initiation and direct purchase notification reports. The older 2024 T1/T2 catalog entries with repeated filenames were left out in favor of the newer resources. All selected files were available. The MF June 2025 TXT entry has no download URL in CKAN. The selected CSV was available.

[Public SEAP notices](https://www.e-licitatie.ro/) and the [ANAF synchronous public register service](https://static.anaf.ro/static/10/Anaf/Informatii_R/Servicii_web/servicii_sincron.html) are supplementary sources for individual checks. ANAF v9 was documented as a lookup service only, with no bulk file acquired for this snapshot.

## Reproducing acquisition and integrity checks

1. Read the compact manifest, which pins the chosen resource IDs and direct URLs. Capture the official dataset metadata, including CKAN `package_show` responses for the catalog sets. Retain the publisher, catalog version and license alongside each retrieval.
2. Check free space and download via HTTPS to temporary partial files outside the checkout. Use separate directories for each resource ID and keep the original filenames. Resume a transfer only if the server responds with HTTP 206 and the requested byte range. Several probes returned HTTP 200 instead.
3. Record the UTC download timestamp and count actual bytes. Inspect file signatures, verify ZIP and XLSX entries with CRC checks and open Excel files with readers appropriate to the detected format. Compare the size with the catalog entry and record discrepancies.
4. Calculate SHA-256 on the original bytes with `sha256sum`, then compare with the manifest. Recheck all stored originals independently with `sha256sum -c` using a local checksum list rooted at the data directory. Keep a changed upstream payload as a separate version and investigate before updating the recorded hash.
5. Keep original files, full retrieval logs, CKAN snapshots and profiles **outside the repository**. The compact manifest contains only public resource metadata. Retain official source IDs and hashes in any later versioned import.

The snapshot occupied 3.91 GB. Inspection of archive directories reported 3.74 GB of uncompressed ZIP and XLSX entries. Archive checks ran without persistent extraction. All 56 checksums matched on independent verification.

## Preliminary coverage

The profile covered **89 ADR sheets**, **6,404,348 data rows** and **18 legend rows**. A separate scan counted **13,692,293 rows** across fiscal identification snapshots, financial data and ONRC. Row-level counts below are grouped by **export partition year** and use the 62 unambiguous proposed town hall CIF matches.

| ADR category | 2024 export, national data rows | 2025 export, national data rows | 2024, matched town hall rows | 2025, matched town hall rows |
| --- | ---: | ---: | ---: | ---: |
| Contracts | 545,680 | 629,824 | 481 | 430 |
| Direct purchases | 2,349,227 | 2,234,285 | 7,562 | 7,162 |
| Direct purchase notifications | 273,222 | 293,895 | 1,603 | 2,047 |
| Awards without an initiation notice | 9,823 | 9,668 | 13 | 8 |
| Initiation notices | 32,813 | 25,911 | 256 | 141 |

One publication may contain multiple contracts, lots or winners. Notifications and different reports can refer to the same event. Keep these row counts separate from counts of unique contracts or estimates of awarded amounts.

### Sibiu County and pilot town halls

INS lists **64 UATs in each year** at the UAT level for Sibiu County. Compare each SIRUTA entity to the MF public entity name and locality, then use the entity CIF as the candidate buyer identifier. The analysis used **62 unambiguous proposals**. Two candidates are held for manual confirmation and excluded from the counts above.

| UAT | SIRUTA | Candidate CIF | Reason for review |
| --- | --- | --- | --- |
| Cârța | 144508 | 4241249 | MF lists the entity as `COMUNA CARTA` and the locality as `Comuna Cirta` in both selected snapshots. |
| Gura Râului | 144599 | 4240960 | MF lists `COMUNA GURA RAULU` and `Comuna Gura Raului` in both selected snapshots. |

| Town hall | CIF | Contract rows 2024 / 2025 | Direct purchase rows 2024 / 2025 |
| --- | --- | ---: | ---: |
| Comuna Roșia | 4480165 | 6 / 0 | 108 / 116 |
| Municipiul Sibiu | 4270740 | 196 / 272 | 280 / 213 |

The zero for Roșia means that the contract report filter returned zero rows for that CIF in the 2025 exports examined. All 62 included CIFs appear in the direct purchase reports in both export years. County-wide procurement can also include authorities outside the town hall scope, so a geographic match alone cannot select eligible buyers.

### Schema, dates and duplicates

- Contract reports change from 27 to 21 columns. Direct purchase exports use `Data atribuire` or `Data finalizare` and different awarded value labels across partitions. Some contract sheets repeat the heading `Data publicare` for different positions. Map columns by report version and field meaning.
- Both SIRUTA resources labeled CSV were XLSX. The 2025 T2 direct purchase notification title and worksheet identify it as a notification file despite an award-without-initiation filename. It has **9,464,676 bytes** compared with **408,389** reported in CKAN. The municipal 2024 centralizer contains a conflicting date in its PDF header. Check contract rows when using it as reconciliation evidence.
- Of the matched rows in the contract reports, **356 of 481** have a contract date in 2024 and **229 of 430** have a contract date in 2025. Publication, contract date, finalization and performance period require separate fields. Check late publications and the first relevant 2026 partitions before drawing conclusions about completeness.
- There were **178 exact duplicate rows** in the national 2025 contract reports, within the individually profiled files. Cross-report and cross-partition overlap still needs reconciliation. The fiscal text exports also have a small number of atypical line widths that need validation before parsing for import.

### Supplier identifiers and financial coverage

In the four contract and direct purchase categories combined, a numeric supplier CUI could be extracted for **9,655 of 9,659 rows** in the 2024 exports and **9,645 of 9,647** in the 2025 exports. Numeric form is preliminary identifier evidence. Validate the register match, keep suppliers with different CUIs separate and preserve curator confirmations across reimports under [D-001 and D-002](docs/agents/DECISIONS.md).

| Preliminary join | 2024 exports | 2025 exports |
| --- | ---: | ---: |
| Distinct numeric supplier CUIs | 2,044 | 2,119 |
| Found in ONRC by CUI | 1,936 | 2,005 |
| Found in the corresponding year's MF WEB_UU | 1,169 | 1,123 |
| WEB_UU has a nonzero `i20` | 1,037 | 986 |
| WEB_UU has an explicit zero `i20` | 17 | 19 |
| Found in WEB_UU with missing `i20` | 115 | 118 |

ONRC has `CUI` and `DATA_INMATRICULARE`. The match produced 159 additional ONRC rows for already matched CUIs across the combined set. Resolve conflicting rows and date semantics before scoring firm age. WEB_UU `i20` is the annual average number of employees. A firm missing from WEB_UU may use another reporting category. Preserve missing data, an explicit zero and a failed join as separate outcomes.

## Risk signal feasibility

| Signal | Evidence available | Limitation before implementation |
| --- | --- | --- |
| Single bidder | The Municipality of Sibiu centralizer has a bidder count. Published result notices can offer supplementary evidence. | No equivalent field was identified in the 40 ADR reports examined. Verify county-wide coverage and distinguish offers from distinct bidders. A single winner does not establish a single bidder. |
| Same winner in consecutive procedures | Initiation notice ID exists in all 481 / 430 matched contract rows. A numeric winner CUI is present in 480 / 429. | Confirm chronology, comparable procedure scope, treatment of lots, multiple winners and incomplete sequences. |
| Repeated direct purchases below the threshold | Identifier, buyer, supplier, date, CPV, type and RON value are available in the direct purchase reports. | Reconcile notifications, confirm event dates and value basis, and approve applicable rules and windows before calculating the signal. |
| Awarded value versus estimated value | Initiation and award records expose the two measures. Across both years' initiation files, 138 of 248 distinct contract initiation IDs from the 2024 exports and 134 of 165 from the 2025 exports match. | Match at the same procedure or lot grain and confirm currency and VAT basis. Coverage is partial. |
| Recently established firms | ONRC offers the registration date and public procurement reports offer a contract date. | Resolve repeated ONRC entries and missing dates. Q-005 also asks whether award value is part of the trigger. |
| Few employees and high-value contracts | WEB_UU provides a confirmed annual average employee field, populated including zero for 1,054 / 1,005 supplier CUIs. | Availability is partial. Resolve missingness and the reference year and preserve the distinction between annual averages and headcount on the contract date. |

## Conditions before import

- **Q-002:** Confirm the two manual UAT mappings and document coverage across quarters, town halls, report categories and event dates. Measure what late publications add. Reconcile samples from Roșia and Municipiul Sibiu with the official documents.
- **Q-016:** Approve the unit of count and reporting date, duplicate reconciliation rules, the handling of frameworks and call-offs, status handling, currency and VAT normalization, and allocation when several suppliers share an award.
- **Q-005:** Approve eligibility, thresholds, windows, grouping and missing-data behavior after measuring usable coverage for each signal. Explain each result under D-003 and D-012.
- Evaluate batch processing and indexes with representative data volumes. Preserve provenance and curator confirmations across reimports.

**Decision proposal for later review:** require every import to reference a source manifest version and the SHA-256 of every input, and keep the UAT-to-CIF mapping version with the resulting analysis. The current snapshot is research evidence pending approval of the import methodology.
