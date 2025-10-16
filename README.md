# RAG PDF Question Answering System (JavaScript/Node.js)

An AI system that allows you to ask questions about the content of PDF files. This is an implementation of a RAG (Retrieval-Augmented Generation) system using LangChain.js and Ollama.

## 🎯 Features

- ✅ Get PDF file path from user
- ✅ Automatically split PDF into smaller chunks
- ✅ Store in vector database (HNSWLib)
- ✅ Natural question answering about PDF content
- ✅ Exit with `/bye`

## 📋 Requirements

- Node.js 18 or higher
- npm or yarn
- Ollama (for local AI models)

## 🚀 Setup Instructions

### 1. Clone the Repository (or Download)

```bash
git clone https://github.com/NaomimoaN/langchain-rag-pdf-js.git
cd langchain-rag-pdf-js
```

### 2. Install Required Libraries

```bash
npm install
```

Installed libraries:

- `langchain` - RAG framework
- `@langchain/ollama` - Ollama integration
- `@langchain/community` - Community tools
- `pdf-parse` - PDF processing
- `hnswlib-node` - Vector database
- `dotenv` - Environment variable management

### 3. Install and Setup Ollama

**Install Ollama:**

Visit [Ollama website](https://ollama.ai/) and download for your platform.

**Download required models:**

```bash
# Download embedding model
ollama pull mxbai-embed-large

# Download chat model
ollama pull llama3.2
```

**Start Ollama service:**

```bash
ollama serve
```

Or Ollama will start automatically in the background after installation.

## 💻 Usage

### Run the Program

```bash
npm start
```

or

```bash
node index.js
```

### Execution Flow

1. **Enter PDF file path**

   ```
   📁 Enter the path to the PDF file: ./nike-10k-2023.pdf
   ```

2. **System automatically processes**

   - Load PDF
   - Split text into chunks
   - Store in vector store

3. **Ready notification**

   ```
   ✅ Ready! Ask questions about the PDF
   ```

4. **Enter questions**

   ```
   💬 Question: What is the main topic of this document?
   💡 Answer: The main topic is...
   ```

5. **Exit**
   ```
   💬 Question: /bye
   👋 Thank you! Exiting.
   ```

## 📖 Usage Example

```bash
npm start
```

```
============================================================
🤖 RAG PDF Question Answering System (using Ollama)
============================================================

📁 Enter the path to the PDF file: ./nike-10k-2023.pdf

📖 loading PDF: ./nike-10k-2023.pdf
✅ loaded 107 pages
✅ split into 532 chunks

🔄 creating vector store...
✅ created vector store

============================================================
✅ Ready! Ask questions about the PDF
   Type '/bye' to exit
============================================================

💬 Question: What is this document about?
🔍 Searching...
💡 Answer: This is Nike's 10-K annual report for 2023...

💬 Question: What are the main financial highlights?
🔍 Searching...
💡 Answer: The main financial highlights include...

💬 Question: /bye

👋 Thank you! Exiting.
```

## 🔧 Technology Stack

- **LangChain.js**: RAG framework
- **Ollama**: Local AI models (completely free)
  - mxbai-embed-large (embeddings)
  - llama3.2 (chat/answering)
- **HNSWLib**: Vector database
- **pdf-parse**: PDF processing
- **Node.js**: JavaScript runtime environment

## 📂 Project Structure

```
langchain-rag-pdf-js/
├── index.js              # Main program
├── package.json          # Project configuration
├── .gitignore            # Git exclusion settings
├── README.md             # This file
└── node_modules/         # Dependencies (auto-generated)
```

## 🎓 How This System Works

1. **PDF Loading**: Load PDF with PDFLoader
2. **Text Splitting**: Split into chunks using RecursiveCharacterTextSplitter (500 characters)
3. **Generate Embeddings**: Convert text to vectors with Ollama Embeddings (mxbai-embed-large)
4. **Vector Storage**: Store in HNSWLib database
5. **Question Processing**:
   - Convert question to vector
   - Search for similar chunks (top 3)
   - Send context and question to Llama 3.2
   - Generate answer

## ⚙️ Customization

### Change Chunk Size

```javascript
const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 800, // Default: 500
  chunkOverlap: 150, // Default: 100
});
```

### Change Number of Search Results

```javascript
const chain = RetrievalQAChain.fromLLM(llm, vectorStore.asRetriever(5), {
  // Default: 3, changed to 5
  prompt: prompt,
  returnSourceDocuments: false,
});
```

### Change Model

```javascript
const llm = new ChatOllama({
  model: "mistral", // Default: llama3.2
  baseUrl: "http://localhost:11434",
  temperature: 0,
});
```

## 🐛 Troubleshooting

### Ollama Connection Error

```
❌ An error occurred: fetch failed
```

→ Make sure Ollama is running: `ollama serve`

### PDF File Not Found

```
❌ Error: File not found
```

→ Check if the file path is correct (relative or absolute path)

### Module Error

```
Error [ERR_MODULE_NOT_FOUND]
```

→ Run `npm install`

### Context Length Error

```
input exceeds maximum context length
```

→ Reduce `chunkSize` in the code (currently set to 500)

### Ollama Model Not Found

```
Error: model not found
```

→ Download the required models:

```bash
ollama pull mxbai-embed-large
ollama pull llama3.2
```

## 📝 Assignment Requirements Checklist

✅ Get PDF file path from user  
✅ Split PDF into smaller chunks  
✅ Store in vector store  
✅ Notify user when ready  
✅ Repeat Q&A  
✅ Exit with `/bye`

## 💡 Why Ollama?

- **Completely Free**: No API costs
- **Privacy**: Everything runs locally
- **No Internet Required**: Works offline
- **Fast**: Once models are downloaded
- **Open Source**: Community-driven models

## 📚 References

- [LangChain.js Documentation](https://js.langchain.com/)
- [Ollama Documentation](https://ollama.ai/)
- [HNSWLib](https://github.com/nmslib/hnswlib)
- [Reference Repository](https://github.com/Reza-1/LangChain4WMDD/tree/main/langchain-rag-pdf)

## 📄 License

This project was created for educational purposes.

---

**Created for**: WMDD Assignment  
**Date**: 2024  
**Purpose**: Assignment Submission
