# Infinity | Engineering & QA Portfolio

**Practical business software, independently checked workflows, and privacy-conscious software development.**

Infinity is an AI-assisted personal software project for small trade and service businesses. It grew out of the owner's everyday operational needs: customer management, job scheduling, time tracking, equipment and invoicing. The operating application uses React/TypeScript, Android/Kotlin and a lean local-first architecture.

This repository is a deliberately isolated **portfolio edition**, not the production application or its deployment history. It contains selected standalone business-logic modules adapted from Infinity, synthetic test cases, and a documented QA case study. No live services, customer records, production credentials, or signed production packages are included.

## What you can inspect

- [Scheduling and conflict detection](src/appointmentConflict.ts): practical overlap and time-slot logic.
- [Search and relevance ranking](src/searchUtils.ts): normalization of German terms, identifiers, dates and amounts.
- [Automated tests](tests/): reproducible, synthetic test cases covering normal and edge cases.
- [QA case study](docs/QA_CASE_STUDY.md): defect discovery, acceptance criteria, risk boundaries and regression strategy.
- [Security policy](SECURITY.md): responsible disclosure, privacy and release safeguards.

## Run locally

Node.js 24 or later; no external dependencies, API keys, or network access required.

```bash
npm test
```

The CI workflow runs the same tests with read-only repository permissions. Successful tests cover this curated sample, not the complete production Android application.

## Development approach

1. Understand the business requirement and define the expected result.
2. Keep the implementation simple and independently testable.
3. Investigate discrepancies, document findings and verify corrections.
4. Distinguish source review, automated tests and real-device acceptance.
5. Protect private data and separate demonstration code from production systems.

The implementation and documentation are AI-assisted; project direction, practical requirements and judgement come from the human owner.

## Deutsch

Infinity ist ein KI-unterstützt entwickeltes Eigenprojekt für den betrieblichen Arbeitsalltag. Diese öffentliche Referenzversion zeigt ausgewählte, isolierte Logik und QA-Arbeit mit ausschließlich synthetischen Testdaten. Die produktive Anwendung, ihre private Historie und Live-Konfiguration sind bewusst nicht Teil dieses Repositorys.
