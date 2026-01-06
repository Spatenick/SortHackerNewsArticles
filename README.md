# QA Wolf Automation Assignment – Hacker News Sorting Validation

## Overview

This project is an end-to-end automation script built using **Playwright** and **JavaScript** to validate that the **latest 100 articles on Hacker News** are correctly sorted from **newest to oldest**.

The goal of the assignment is to demonstrate practical automation skills, reliable test design, and ownership of test logic rather than relying on fragile UI-based assumptions.

---

## What This Script Does

- Navigates to the **Hacker News – Newest** page
- Collects articles across **multiple paginated pages** until **exactly 100 articles** are gathered
- Extracts the **exact timestamp** from each article’s `.age` element using the `title` attribute
- Converts timestamps into `Date` objects for precise comparison
- Validates that articles are sorted from **newest to oldest**
- Fails immediately with a **clear, descriptive error** if the order is incorrect
- Logs a concise **success summary** when validation passes

This approach avoids flaky checks based on relative UI text such as *“5 minutes ago”* and ensures deterministic, CI-friendly execution.

---

## Tech Stack

- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- Git


---


---

## How to Run the Project

### Prerequisites

- Node.js (v16 or later recommended)
- npm

### Installation

```bash
npm i

