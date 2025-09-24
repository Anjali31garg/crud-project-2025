# React User Management App

This is a simple React web application to **view, add, edit, and delete users** from a mock backend API. The app also supports **search, sort, filter, and pagination**. It uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) as the mock backend API.

---

## Features

- Display a list of users with ID, First Name, Last Name, Email, and Department.
- Add a new user via a form.
- Edit an existing user.
- Delete users with confirmation.
- Search users across all fields.
- Sort users by ID, First Name, Last Name, Email, or Department.
- Filter users by First Name, Last Name, Email, and Department.
- Pagination with options: 10, 25, 50, 100 rows per page.
- Responsive UI for desktop and mobile.
- Error handling for API failures.
- Client-side validation for forms.

---

## Tech Stack

- React.js
- Axios (for API calls)
- CSS (for styling)
- JSONPlaceholder API

---

## Setup & Run Instructions

1. **Clone the repository**

```bash
https://github.com/Anjali31garg/crud-project-2025
cd user-crud-app


Challenges

Responsive table layout: Ensuring the table looks good on mobile devices.
Combining search, filter, sort, and pagination: Made sure all operations worked together correctly.

Improvements for Future

Connect to a real backend (Node.js + MongoDB) for persistent data.

Implement infinite scrolling instead of pagination.

Enhance UI with Tailwind CSS or Material-UI.

Add unit and integration tests for components.

Implement role-based access control for user actions.
