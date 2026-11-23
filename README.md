# RizzChatzz — Real-Time Chat Application
RizzChatzz is a real-time messaging web application built to provide an interactive chat experience with a modern frontend and a dedicated backend.
The application uses React and Vite for the frontend, with Socket.IO for real-time communication. This repository contains the **frontend client** of RizzChatzz.
🔗 **Live Demo:** https://rizzchatzz.web.app  
💻 **Frontend Repository:** https://github.com/aradhyasalve18/RizzChat-FE  
⚙️ **Backend Repository:** https://github.com/aradhyasalve18/RizzChat-BE

## Features
- Real-time messaging using Socket.IO
- Interactive chat interface
- Frontend integration with backend APIs
- User authentication and protected application flows
- Chat and conversation management
- Responsive web interface
- Integration with backend services for application functionality

## Tech Stack
Technology and its Purpose 
React.js for Frontend UI development 
Vite for Development server and build tool
JavaScript for Application logic 
Tailwind CSS for Styling and responsive layouts
Axios for HTTP requests to backend APIs
Socket.IO Client for Real-time communication

## Project Architecture
RizzChatzz follows a frontend-backend architecture.
```text
RizzChatzz
│
├── RizzChat-FE
│   ├── React
│   ├── Vite
│   ├── Tailwind CSS
│   ├── Axios
│   └── Socket.IO Client
│
└── RizzChat-BE
    ├── Node.js
    ├── Express.js
    ├── MongoDB
    ├── Socket.IO
    ├── JWT
    └── Cloudinary
```
The frontend handles the user interface and communicates with the backend through HTTP APIs and real-time socket connections.
The backend manages application logic, authentication, data storage and messaging functionality.

## Getting Started
### Prerequisites
Make sure you have the following installed:
- Node.js
- npm
- Git
### Installation
Clone the frontend repository:
```bash
git clone https://github.com/aradhyasalve18/RizzChat-FE.git
```
Navigate to the project directory:
```bash
cd RizzChat-FE
```
Install dependencies:
```bash
npm install
```
Start the development server:
```bash
npm run dev
```
Open the local URL provided by Vite in your terminal.
### Backend Configuration
The frontend requires the backend services to be available for complete application functionality.
Clone and configure the backend separately:
https://github.com/aradhyasalve18/RizzChat-BE
Configure the required API and socket connection settings using the environment variables expected by the frontend source code.
Do not commit environment files containing private credentials or secrets.
## Available Scripts
Command and its Description 

`npm run dev` Start the development server
`npm run build` Build the production application
`npm run preview` Preview the production build
`npm run lint` Run ESLint

## Deployment
The frontend is deployed on Firebase Hosting.
Live application:
https://rizzchatzz.web.app
The production frontend communicates with the deployed backend services to provide the application's functionality.
## What I Learned
Building RizzChatzz helped me gain practical experience with:
- Developing component-based interfaces using React
- Integrating frontend applications with REST APIs
- Implementing real-time communication using Socket.IO
- Managing frontend application state
- Working with authentication flows
- Connecting frontend and backend services
- Deploying a web application
## Future Improvements
- Improve chat interface responsiveness and accessibility
- Add enhanced message search and filtering
- Improve loading, error and connection states
- Refine the overall user experience

**Developed as a full-stack web development project.**
