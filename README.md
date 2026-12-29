# BookNook

A small online library where neighbours can add a book, borrow a book and return a book.

**Live site:** https://booknook-client-wine.vercel.app

**Server repository:** https://github.com/Ashik756/booknook-server

## Features

- Register and log in with email and password, or continue with Google
- Add books with a cover image upload, category and number of copies
- Edit or delete your own books, with a confirmation before deleting
- Borrow a book for 7 days and return it from the My Borrows page
- Live copy count, with no double borrowing and no borrowing your own book
- Private pages and a JWT protected API
- Home page slider and the six newest arrivals
- Dark and light theme, responsive on mobile, tablet and desktop

## Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, DaisyUI, Swiper
- **Authentication:** Better Auth, MongoDB Adapter, JWT
- **Backend:** Express.js, MongoDB

## Run Locally

```bash
git clone https://github.com/Ashik756/booknook-client
cd booknook-client
npm install
npm run dev
```

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_IMGBB_KEY=
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

The server must also be running for books to load.