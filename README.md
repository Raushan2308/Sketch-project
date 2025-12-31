
# Web-a-Sketch (Sketch-A-Dev)

Turn your hand-drawn sketches into real, working code using the power of AI.

![Web-a-Sketch](https://images.unsplash.com/photo-1542831371-d531d36971e6?q=80&w=2070&auto=format&fit=crop)

## Overview

Web-a-Sketch is an intelligent design-to-code tool. Simply draw your UI ideas on the digital canvas, or upload a photo of your whiteboard sketch, and let Google Gemini Vision API convert it into clean, responsive HTML/Tailwind code in seconds.

## Features

-   **Interactive Canvas**: Draw rectangles, circles, triangles, and text directly in the browser using Fabric.js.
-   **Image Upload**: Drag & drop or paste images/sketches from your clipboard.
-   **AI Code Generation**: Powered by Google Gemini Vision Pro to interpret visual layouts and generate code.
-   **Real-time Preview**: Instantly view the generated code rendered as a real web page.
-   **User Authentication**: Secure Sign Up and Sign In powered by Firebase Authentication.
-   **Email Verification**: Ensures security by verifying user email addresses access.

## Tech Stack

-   **Frontend**: React, Vite
-   **Styling**: Tailwind CSS, Lucide React (Icons)
-   **Canvas Engine**: Fabric.js (v6)
-   **AI Integration**: Google Generative AI SDK (Gemini)
-   **Authentication**: Firebase Auth
-   **Routing**: React Router DOM

## Prerequisites

Before running the project, ensuring you have:
1.  **Node.js** (v18 or higher) installed.
2.  A **Google Gemini API Key**.
3.  A **Firebase Project** set up with Email/Password authentication enabled.

## Setup & Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env` file in the root directory if you want to store secrets, or update `src/lib/ai.js` and `src/lib/firebase.js` with your specific keys (Note: For production, always use environment variables).

    *   *Currently, keys are hardcoded in the codebase for development convenience, but should be moved to `.env`.*

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1.  **Sign Up**: Create an account and verify your email address via the link sent to your inbox.
2.  **Sign In**: Log in to access the editor.
3.  **Draw/Upload**: Use the sidebar tools to draw shapes or upload a sketch image.
4.  **Generate**: Click "Generate Code" and provide a prompt (optional).
5.  **Preview**: Copy the generated code or view the live preview.

## Project Structure

-   `src/components`: UI components (Header, Sidebar, Canvas, etc.)
-   `src/contexts`: React Context definitions (AuthContext)
-   `src/lib`: Utility libraries (Firebase, AI)
-   `src/pages`: Page views (Editor, SignIn, SignUp, VerifyEmail)

## License

MIT
