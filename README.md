# 📧 E-Mail Validator

A full-stack, comprehensive E-Mail Validation solution that allows users to verify email addresses individually or in bulk. This project provides a complete ecosystem consisting of a robust backend API, a modern React web frontend, and a convenient browser extension.

## 🌟 Features
- **Accurate Validation:** Verifies the format, domain, and SMTP availability of email addresses.
- **Bulk Processing:** Supports validating multiple emails at once through the `/validate-bulk` API endpoint.
- **Disposable Email Detection:** Checks emails against a list of disposable/temporary email providers.
- **Cross-Platform Accessibility:** Access the tool via the web interface or directly from your browser via the extension.

## 🏗️ Architecture

The repository is structured as a monorepo containing three distinct parts:

### 1. Backend API (`/backend`)
A high-performance Node.js REST API built with Express.
- **Tech Stack:** Node.js, Express, Axios
- **Key Capabilities:**
  - Fast bulk email validation (`POST /validate-bulk`).
  - Integration with `smtp-client` for deep mailbox existence checks.
  - Disposable email domain blocking using `disposable-email-domains`.

### 2. Web Frontend (`/frontend`)
A blazing fast, responsive web application for users to interact with the email validator.
- **Tech Stack:** React 19, Vite, TailwindCSS (for modern UI), Axios
- **Highlights:** Clean, minimal, and user-friendly interface optimized with Vite's fast build system.

### 3. Browser Extension (`/extension`)
A lightweight browser extension designed to bring email validation right to your active tabs without needing to switch context.
- **Tech Stack:** React 18, Plasmo Framework, TailwindCSS
- **Highlights:** Easily deployable as a Chrome extension via Manifest V3. Developed seamlessly with Plasmo's powerful extension engine.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- `npm` or `pnpm`

### Setup Intructions

#### 1. Start the Backend API
Navigate to the `backend` directory, install dependencies, and start the development server:
```bash
cd backend
npm install
npm run dev
```
*The backend will be running on `http://localhost:3000`.*

#### 2. Start the Frontend App
Open a new terminal, navigate to the `frontend` directory, install dependencies, and run Vite:
```bash
cd frontend
npm install
npm run dev
```

#### 3. Run the Browser Extension
Open another terminal, navigate to the `extension` directory, and start the Plasmo dev server:
```bash
cd extension
npm install
npm run dev
```
Follow the instructions to load the unpacked extension in your browser (`build/chrome-mv3-dev`).

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is licensed under the ISC License.
