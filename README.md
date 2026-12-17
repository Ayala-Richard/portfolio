# Personal Portfolio Website

A multi-page personal portfolio built with Next.js (App Router) and Tailwind CSS. It was made as the final project for ADV101 and shows who I am, what I have built and how to contact me.

**Live site:** https://portfolio-ayala-richard.vercel.app

## Features

- Home page with a hero section, avatar and call-to-action buttons
- About page with education, grouped skills and career goals
- Projects page with reusable project cards and a category filter
- Resume page that can be saved as a PDF with the print button
- Contact form with controlled inputs, validation for empty fields and email format, and success and error messages
- Dark and light theme toggle that remembers the visitor's choice
- Responsive layout (mobile, tablet and desktop) with a hamburger menu on small screens
- Shared navbar and footer with an active-link highlight

## Tech Stack

- Next.js (App Router, JavaScript)
- React (hooks: `useState`, `useEffect`, `useContext`, `useCallback`)
- Tailwind CSS
- Git and GitHub for version control
- Vercel for hosting

## Project Structure

```
app/            pages and the root layout (about, projects, contact, resume)
components/     reusable components (Navbar, Footer, ProjectCard, SkillBadge, ...)
data/           projects, skills and resume data
hooks/          custom hooks (reserved for future use)
public/         images and screenshots
```

## Screenshots

### Home
![Home page of the portfolio](public/screenshots/home.png)

### Projects
![Projects page with category filter](public/screenshots/projects.png)

### Contact
![Contact form with validation](public/screenshots/contact.png)

### Dark mode
![Portfolio in dark mode](public/screenshots/dark-mode.png)

## Setup and Run

You need [Node.js](https://nodejs.org) (LTS) and npm installed.

1. Clone the repository: