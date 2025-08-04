# Contact List App

A modern contact management app built with React, React Hook Form, and Yup.

This project contains two main versions:

- **localStorage version** (`main` branch): Stores data locally in the browser.
- **JSON Server version** (`json-server` branch): Stores contacts using a fake REST API.

Use the appropriate branch depending on which version you want to run.

---

## Features

- Add, edit, and delete contacts
- Bulk delete of selected contacts
- Search contacts by name or email
- Form validation with Yup
- Reusable form components
- Confirmation modals for actions
- Toast notifications for feedback
- Global state management with Context API
- JSON Server integration (`json-server` branch)
- LocalStorage-based version (`main` branch)

---

## Tech Stack

- React
- React Hook Form
- Yup
- Context API
- JSON Server
- localStorage
- CSS Modules
- UUID

---

## Getting Started

To run the app locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/FatemehGhanizadeh/fatemeh-ghanizadeh-week17.git
   cd contact-list-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the app:
   ```bash
   npm run dev
   ```

To run the JSON Server version:

1. Switch to the branch:
   ```bash
   git checkout json-server
   ```

2. Start the fake REST API and the app:
   ```bash
   npm install -g json-server
   json-server --watch db.json --port 3001
   npm run dev
   ```

> Note: The app expects the API to be running at `http://localhost:3001`.

---

## Why This Project Matters

This project demonstrates your ability to build a complete CRUD (Create, Read, Update, Delete) application using modern React practices.

It showcases:

- Scalable architecture using Context API
- Clean, reusable components
- Integration with form libraries and validation tools
- Responsive and user-friendly UI
- Use of real-world dev tools like JSON Server

Perfect for including in a developer portfolio to show your React skills.

---

## License

This project is licensed under the MIT License.
