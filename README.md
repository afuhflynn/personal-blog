# Full-Stack Personal Blog & CMS

This project is a full-featured personal blog created with Next.js and Payload CMS. It serves as a practical demonstration of content management, publication workflows, and full-stack development patterns. The application includes a complete CMS for managing posts, categories, and media, alongside a polished, user-facing frontend.

This project was built to demonstrate proficiency in:
- Content delivery patterns
- Full-stack application architecture
- Automated email and content workflows
- Scalable content API design

## Features

This blog comes with a rich set of features designed to provide a comprehensive and modern content platform.

### Frontend
- **Article Listing:** Paginated home page to browse all articles.
- **Dynamic Article Pages:** SEO-friendly URLs and dynamically rendered content for each post.
- **Category & Tag Filtering:** Sort and find articles based on categories and tags.
- **Responsive Design:** Fully responsive layouts for optimal viewing on any device.
- **Newsletter Subscription:** Integrated newsletter sign-up form with email validation.
- **Color Theme Selection:** Light and dark mode support.

### Backend (CMS)
- **Content Management:** Full CMS functionality to create, edit, and delete posts, categories, and tags.
- **Rich Text Editor:** A modern, block-based editor for writing content.
- **Image & Media Uploads:** Integrated media library for handling images and other assets.
- **Draft & Publish Workflow:** Manage content with `draft` and `published` statuses.
- **Content API:** A robust API for delivering content to the frontend.
- **User Roles & Authentication:** Secure access for administrators and editors.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **CMS & Backend:** [Payload CMS](https://payloadcms.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (or standard CSS)
- **Editor:** [Lexical](https://lexical.dev/)
- **Deployment:** [Vercel](https://vercel.com/)

## Getting Started

Follow these instructions to get the project running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) (for running a local PostgreSQL instance)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/personal-blog.git
    cd personal-blog
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add the following variables.

    ```env
    DATABASE_URI=postgres://youruser:yourpassword@localhost:5432/blogdb
    PAYLOAD_SECRET=your-super-secret-key
    NEXT_PUBLIC_SERVER_URL=http://localhost:3000
    ```

4.  **Run the database:**
    If you have Docker installed, you can easily start a PostgreSQL instance:
    ```bash
    docker run --name blog-db -e POSTGRES_DB=blogdb -e POSTGRES_USER=youruser -e POSTGRES_PASSWORD=yourpassword -p 5432:5432 -d postgres
    ```

5.  **Run the development server:**
    ```bash
    pnpm dev
    ```

The application will be available at `http://localhost:3000`. The Payload admin panel can be accessed at `http://localhost:3000/admin`.

## How to Present This Project

"Created a full-featured blog with a custom CMS, commenting, and newsletter integration. This project demonstrates modern content delivery patterns and automated email workflows, showcasing skills in both frontend and backend development."