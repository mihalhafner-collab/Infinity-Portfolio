# Practical Quality Assurance Case Study

## Context

Infinity provides practical business workflow software for a self-employed service business. Its design and QA approach were developed through real requirements, AI-assisted iteration and independent checking. This document contains no real records or sensitive security-reproduction details.

## Case A: scheduling input validation

**Requirement:** time inputs must represent valid local times; adjacent appointments are permitted, while overlaps are flagged.

**Finding:** during preparation of this portfolio, the extracted scheduling parser was found to accept malformed or out-of-range clock values.

**Corrected portfolio behaviour:** strict hours/minutes validation; invalid values return null. The sample retains the original conflict and slot logic.

**Acceptance criteria:** normal and boundary times parse; malformed values are rejected; adjacent appointments do not conflict; overlapping appointments identify both affected records; the proposed slot avoids occupied intervals.

**Evidence:** automated synthetic tests in `tests/appointmentConflict.test.ts`. This correction is in the portfolio sample; no claim is made that it was deployed to the original Android application.

## Case B: billing regression analysis

A historical review of the operating project identified issues such as stale selections and totals changing when an invoice draft was reopened. The professional QA approach is to use fixed synthetic inputs, compare saved and reopened totals, and verify rounding and mode changes. These full-application scenarios are not executed by the standalone sample.

## Case C: confidentiality and release hygiene

A previous static review distinguished repository exposure from production exposure. The production repository was separated from this curated public history. Acceptance requires checking source, generated artifacts and version history for unintended data disclosure, and restricting build credentials to the production environment.

## Evidence and limits

The sample includes deterministic tests for scheduling rules and the extracted multilingual search engine. The original full application, Android device behavior, deployment security and accounting compliance are outside the tested scope. No claim of professional employment, complete product certification, or exhaustive security coverage is made.
