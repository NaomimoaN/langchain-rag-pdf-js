# 📝 Setup and Execution Guide (JavaScript/Node.js)

This guide provides detailed instructions from setup to execution.

## 🔧 Step 1: Environment Preparation

### Check Node.js Installation

```bash
node --version
```

Node.js 18 or higher is required. If not installed, download from [Node.js official website](https://nodejs.org/).

### Check npm Installation

```bash
npm --version
```

npm is installed together with Node.js.

## 📦 Step 2: Install Required Libraries

Navigate to the project directory and install required libraries:

```bash
cd langchain-rag-pdf-js
npm install
```

Installed libraries:

- `langchain` - RAG framework
- `@langchain/ollama` - Ollama integration
- `@langchain/community` - Community tools
- `pdf-parse` - PDF processing
- `hnswlib-node` - Vector database
- `dotenv` - Environment variable management
- `readline` - User input processing

## 🤖 Step 3: Ollama Setup

### 3.1 Install Ollama

1. Visit [Ollama website](https://ollama.ai/)
2. Download the installer for your platform (macOS, Linux, Windows)
3. Run the installer
4. Verify installation:

```bash
ollama --version
```

### 3.2 Download Required Models

**Download embedding model:**

```bash
ollama pull mxbai-embed-large
```

**Download chat model:**

```bash
ollama pull llama3.2
```

### 3.3 Start Ollama Service

Ollama usually starts automatically. If not:

```bash
ollama serve
```

Verify it's running:

```bash
curl http://localhost:11434/api/tags
```

## 📚 Step 4: Prepare Sample PDF

### Option 1: Use Sample PDF (Already Downloaded)

```bash
# Check if PDF files exist in project folder
ls -lh *.pdf
```

### Option 2: Use Your Own PDF

Place any PDF file in the project folder.

## 🚀 Step 5: Run the Program

### Basic Execution

```bash
npm start
```

or

```bash
node index.js
```

### Execution Example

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
💡 Answer: This is Nike's annual 10-K report...

💬 Question: /bye

👋 Thank you! Exiting.
```

## 💡 Sample Questions (for Nike 10-K example)

- What is this document about?
- What are the main business segments?
- What were the revenue highlights?
- What are the risk factors mentioned?
- Who are the key competitors?

## ❗️ Common Errors and Solutions

### Error 1: Ollama Not Running

```
❌ An error occurred: fetch failed
```

**Solution:**

```bash
# Start Ollama service
ollama serve

# Or check if it's already running
curl http://localhost:11434/api/tags
```

### Error 2: Model Not Found

```
❌ Error: model not found
```

**Solution:**

```bash
# Download required models
ollama pull mxbai-embed-large
ollama pull llama3.2

# Verify models are installed
ollama list
```

### Error 3: PDF File Not Found

```
❌ Error: File not found
```

**Solution:**

- Check if file path is correct
- Use relative path: `./nike-10k-2023.pdf`
- Or use absolute path:
  ```
  /Users/yourusername/Desktop/MyRepositories/langchain-rag-pdf-js/nike-10k-2023.pdf
  ```

### Error 4: Module Not Found

```
Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'langchain'
```

**Solution:**

```bash
npm install
```

### Error 5: ES Modules Error

```
SyntaxError: Cannot use import statement outside a module
```

**Solution:**

- Check if `package.json` contains `"type": "module"`
- It should already be included

### Error 6: Context Length Exceeded

```
input exceeds maximum context length
```

**Solution:**

- Reduce `chunkSize` in `index.js`:
  ```javascript
  chunkSize: 500; // Current default
  ```

### Error 7: Memory Error

```
JavaScript heap out of memory
```

**Solution:**

- Use smaller PDF files
- Reduce `chunkSize` in the code

## 🎯 Next Steps

1. ✅ Verify the program works
2. ✅ Try with different PDF files
3. ✅ Ask various questions
4. ✅ Push to GitHub
5. ✅ Submit assignment

## 📤 Push to GitHub

### 1. Create GitHub Repository

1. Log in to [GitHub](https://github.com/)
2. Click "New repository"
3. Repository name: `langchain-rag-pdf-js`
4. Choose Public or Private
5. **Don't check "Initialize this repository with"**
6. Click "Create repository"

### 2. Push from Local

```bash
cd ~/Desktop/MyRepositories/langchain-rag-pdf-js

# Stage files
git add .

# Commit
git commit -m "Complete RAG PDF Q&A System with Ollama"

# Add remote repository
git remote add origin https://github.com/NaomimoaN/langchain-rag-pdf-js.git

# Push
git push -u origin main
```

## ✅ Submission Checklist

- [ ] Program runs successfully
- [ ] Tested with sample PDF
- [ ] README.md is complete
- [ ] package.json includes all dependencies
- [ ] PDFs are in .gitignore
- [ ] Pushed to GitHub repository
- [ ] Repository URL confirmed

## 🎓 What You'll Learn from This Assignment

1. **RAG System Basics**: Understanding Retrieval-Augmented Generation
2. **LangChain.js Usage**: Practical LangChain application
3. **Vector Databases**: HNSWLib fundamentals
4. **Local AI Models**: Using Ollama for free, local AI
5. **JavaScript/Node.js**: Async programming and module system
6. **PDF Processing**: Text extraction with pdf-parse

## 💡 Why Ollama?

- **Completely Free**: No API costs
- **Privacy Focused**: Everything runs locally
- **No Internet Required**: Works offline after model download
- **Good Performance**: Fast responses once models are loaded
- **Open Source**: Community-driven development

## 📞 Support

If you have questions:

1. Read error messages carefully
2. Check README and this guide
3. Search on Google/Stack Overflow
4. Ask your instructor or TA

Good luck! 🚀
