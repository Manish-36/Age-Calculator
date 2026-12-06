# Age Calculator

A clean, responsive Age Calculator web application built with vanilla HTML, CSS, and JavaScript that calculates a user's exact age in years from their selected date of birth.

## Preview

<img width="1917" height="867" alt="Screenshot 2026-12-06 193629" src="https://github.com/user-attachments/assets/2d123609-f09a-4ae7-bc54-b338f2680000" />

## Features

* **Accurate Age Calculation:** Computes exact age by comparing the selected birth year, month, and day against the current date (`new Date()`), adjusting automatically if the birthday has not yet occurred in the current year.
* **Input & Future-Date Validation:** Alerts the user if the date field is left empty (`"Please enter your birthday!"`) or if a future date is entered (`"Enter a valid birthday!!!"`).
* **Dynamic Pluralization:** Formats the result grammatically using `"year"` or `"years"` based on the calculated age (e.g., `"Your age is 4 years old"`).
* **Clean Card Interface:** Styled with a centered white card container, subtle box shadow, native `<input type="date">` picker, and smooth hover transitions.

---

## Project Structure

```text
├── index.html      # Date input form, calculate button, and result display
├── style.css       # Card layout, form alignment, button hover states, and typography
├── index.js        # Date comparison logic, validation checks, and click event handler
└── preview.png     # Application screenshot for the README
