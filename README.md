# Full-Stack PDF Annotator

A feature-rich, full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js). This platform allows users to upload, view, and annotate PDF documents seamlessly. Highlights are persisted in a database, ensuring that a user's work is always saved and available when they reopen a document.

---

## Screenshots

1. **My Library Dashboard**  
   A clean, modern dashboard where users can manage their uploaded PDF files.  
   ![Library Dashboard](assets/dashboard.png)

2. **PDF Viewer & Annotator**  
   An interactive viewer with a full suite of tools for highlighting and navigation.  
   ![PDF Viewer](assets/pdf-viewer.png)

---

## Key Features

-   🔐 **Secure User Authentication:**  
    Full registration and login system using email/password with JWT for session management.

-   📚 **Personal PDF Library:**  
    A central dashboard displays all PDFs uploaded by the logged-in user.

-   📤 **File Management:**  
    Users can upload new PDFs, rename existing ones with an inline editor, and delete files with a confirmation modal.

-   ⚡ **Real-time UI Updates:**  
    The library list automatically refreshes after a new file is uploaded, without needing a page reload.

-   📄 **Interactive PDF Viewer:**  
    A high-fidelity viewer built with `react-pdf` that includes:

    -   Page navigation (Next/Previous)
    -   Zoom in / Zoom out controls

-   🎨 **Advanced Highlighting:**

    -   Multi-line support: Intelligently highlights text that wraps across multiple lines.
    -   Color picker: Users can choose any color for their highlights.
    -   Persistence: Highlights are saved to the database and automatically restored when a PDF is reopened.

-   ✏️ **Annotation Tools:**

    -   Sticky toolbar with controls for saving, clearing, and deleting highlights.
    -   "Back to Library" button for easy navigation.

-   🔍 **Highlight Search:**  
    A search bar in the toolbar allows users to filter and find highlights based on their text content.

---

## Tech Stack

| Category    | Technology                                                                |
| ----------- | ------------------------------------------------------------------------- |
| Frontend    | React, Vite, React Router, Axios, react-pdf, react-hot-toast, CSS Modules |
| Backend     | Node.js, Express.js                                                       |
| Database    | MongoDB with Mongoose                                                     |
| Auth        | JSON Web Tokens (JWT), bcrypt.js                                          |
| File Upload | Multer                                                                    |

---

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

-   Node.js (v18.x or later)
-   npm
-   MongoDB (running locally or a connection string from a service like MongoDB Atlas)

---

### 1. Clone the Repository

```sh
git clone <your-repository-url>
cd <project-directory>
```

---

### 2. Backend Setup

```sh
cd backend
npm install

# Create the environment variables file
cp .env.example .env   # (Linux/macOS)
# or
copy .env.example .env # (Windows)

# Now, open the new .env file and add your secret values
# (see the "Environment Variables" section below)

npm start
```

The backend server will start on [http://localhost:5001](http://localhost:5001) (or the port you specify in your `.env` file).

---

### 3. Frontend Setup

```sh
cd frontend
npm install
npm run dev
```

The application will now be running and accessible at [http://localhost:5173](http://localhost:5173).

---

## Environment Variables

The backend requires a `.env` file with the following variables.  
Create a `.env.example` file in the backend directory to guide users.

**File:** `backend/.env.example`

```ini
PORT=5001
MONGODB_URI="your_mongodb_connection_string_here"
JWT_SECRET="your_super_secret_and_long_string_here"
```

---

## API Endpoints

The backend provides the following RESTful API endpoints:

| Method | Endpoint                   | Description                                  | Protected |
| ------ | -------------------------- | -------------------------------------------- | --------- |
| POST   | `/api/auth/register`       | Register a new user                          | No        |
| POST   | `/api/auth/login`          | Log in a user and get a JWT                  | No        |
| GET    | `/api/pdfs`                | Get all PDFs for the logged-in user          | Yes       |
| POST   | `/api/pdfs/upload`         | Upload a new PDF file                        | Yes       |
| GET    | `/api/pdfs/:id`            | Get details for a single PDF                 | Yes       |
| PUT    | `/api/pdfs/:id`            | Rename a PDF                                 | Yes       |
| DELETE | `/api/pdfs/:id`            | Delete a PDF and its file                    | Yes       |
| PUT    | `/api/pdfs/:id/highlights` | Update the entire highlights array for a PDF | Yes       |

---

## Planned Features

-   Export annotated PDFs
-   Collaborative annotation (multiple users)
-   Text search within PDFs
-   Dark mode for the viewer
-   Mobile-friendly UI
-   More annotation types (shapes, comments, etc.)

Feel free to suggest new features or contribute!

---

## License

This project is licensed under the MIT License.
