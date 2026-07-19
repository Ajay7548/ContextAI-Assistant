# ContextAI Assistant

ContextAI Assistant is a modern, responsive web application that provides a smart chat interface to interact with AI models using the Groq API. It uses Hugging Face for document embeddings and Pinecone for vector storage, and now supports uploading PDFs directly into the knowledge base. The app features an optimized user interface built for a seamless chatting experience, complete with intelligent scrolling, dynamic layout management, and an organized component architecture.

## AI Concepts Covered
- Retrieval-Augmented Generation (RAG)
- Vector Embeddings (HuggingFace all-MiniLM-L6-v2)
- Semantic Search with Cosine Similarity
- LLM Inference (Groq — llama-3.1-8b-instant)
- In-memory Vector Store (no external DB needed)
- Pre-computed Embeddings at startup
  
Live Site : [LIVE](https://context-ai-assistant.vercel.app/)

## Project Structure

This project adopts a decoupled client-server architecture:

- **`frontend/`**: A React single-page application built with Vite and styled using Tailwind CSS.
- **`backend/`**: An Express.js Node server that securely handles communication with AI APIs (Groq for chat completions and Hugging Face Inference API for embeddings).

## Technologies Used

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- Lucide React (for icons)
- Axios

### Backend
- Node.js & Express.js
- Groq API (for fast LLM inference)
- Hugging Face Inference API (for sentence embeddings)
- Pinecone (for persistent vector search)
- Multer + pdf-parse (for PDF upload and parsing)
- Axios, Cors & Dotenv

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn
- Valid API keys for [Groq](https://console.groq.com/), [Hugging Face](https://huggingface.co/settings/tokens), and [Pinecone](https://app.pinecone.io/)

## Setup & Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd "ContextAI Assistant"
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```

## Configuration

In the `backend/` directory, locate or create a `.env` file and configure your API credentials and environment variables:

```env
GROQ_API_KEY=your_groq_api_key_here
HF_API_KEY=your_hugging_face_api_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_INDEX_HOST=your_index_host_here
PINECONE_NAMESPACE=default
PORT=5000
```
*(Make sure not to commit your actual `.env` file to version control.)*

Important:
- The Pinecone index should use dimension `384` to match the `sentence-transformers/all-MiniLM-L6-v2` embedding model used by the backend.
- `PINECONE_INDEX_HOST` should be the index host shown in the Pinecone console, not just the index name.

## Running the Application

You'll need two separate terminal windows/tabs to run the frontend and backend simultaneously.

### 1. Start the Backend Server

```bash
cd backend
node index.js
```
The server will start and typically listen on port `5000`.

### 2. Start the Frontend Server

```bash
cd frontend
npm run dev
```
Vite will launch the development server, usually available at `http://localhost:5173`. Open this URL in your browser to view the application.

## Key Features & AI Concepts Used

- **Retrieval-Augmented Generation (RAG)**: The assistant uses a RAG architecture to answer questions accurately by fetching relevant context from its knowledge base before generating a response with the LLM.
- **Vector Embeddings & Semantic Search**: Utilizes the Hugging Face Inference API (Sentence Transformers) to convert documents and user queries into vector embeddings. This allows the system to find the most contextually relevant documents via similarity scoring.
- **High-Speed AI Inference**: Leverages the Groq API and the `llama-3.1-8b-instant` model to provide extremely fast, context-aware chat completions based on the retrieved documents.
- **Optimized Frontend Architecture**: Modularized React components to eliminate prop drilling and provide a highly maintainable code structure.
- **Intelligent Chat Interface**: Features auto-scrolling to keep the latest messages in view, as well as automatic input focusing after receiving an AI response for a seamless user experience.
