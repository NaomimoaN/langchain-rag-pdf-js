/**
 * RAG PDF Question Answering System
 * PDFファイルを読み込んで、その内容について質問できるシステム
 */

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { HNSWLib } from "@langchain/community/vectorstores/hnswlib";
import { OllamaEmbeddings, ChatOllama } from "@langchain/ollama";
import { RetrievalQAChain } from "langchain/chains";
import { PromptTemplate } from "@langchain/core/prompts";
import * as readline from "readline";
import * as fs from "fs";

/**
 * PDFファイルを読み込んで、小さなチャンクに分割する
 * @param {string} pdfPath - PDFファイルのパス
 * @returns {Promise<Array>} 分割されたドキュメントチャンクのリスト
 */
async function loadAndSplitPDF(pdfPath) {
  console.log(`📖 loading PDF: ${pdfPath}`);

  // PDFファイルを読み込む
  const loader = new PDFLoader(pdfPath);
  const documents = await loader.load();

  console.log(`✅ loaded ${documents.length} pages`);

  // テキストを小さなチャンクに分割
  // chunkSize: 各チャンクの最大文字数
  // chunkOverlap: チャンク間の重複文字数（文脈を保持するため）
  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
  });

  const chunks = await textSplitter.splitDocuments(documents);

  console.log(`✅ split into ${chunks.length} chunks`);

  return chunks;
}

/**
 * チャンクをベクトル化してベクトルストアに保存する
 * @param {Array} chunks - ドキュメントチャンクのリスト
 * @returns {Promise<HNSWLib>} HNSWLibベクトルストア
 */
async function createVectorStore(chunks) {
  console.log("🔄 creating vector store...");

  // Ollamaの埋め込みモデルを使用
  const embeddings = new OllamaEmbeddings({
    model: "mxbai-embed-large",
    baseUrl: "http://localhost:11434",
    requestOptions: {
      timeout: 300000, // 5分のタイムアウト
    },
  });

  // HNSWLibベクトルストアに保存
  const vectorStore = await HNSWLib.fromDocuments(chunks, embeddings);

  console.log("✅ created vector store");

  return vectorStore;
}

/**
 * 質問応答チェーンを作成する
 * @param {HNSWLib} vectorStore - ベクトルストア
 * @returns {Promise<RetrievalQAChain>} RetrievalQAチェーン
 */
async function createQAChain(vectorStore) {
  // LLMの設定（Ollamaを使用）
  const llm = new ChatOllama({
    model: "llama3.2",
    baseUrl: "http://localhost:11434",
    temperature: 0, // 回答の一貫性を高めるため
  });

  // カスタムプロンプトテンプレート（日本語で回答するように指定）
  const promptTemplate = `Use the following context to answer the question.
If you don't know the answer from the context, say "I cannot answer based on the provided information."
Do not make assumptions or add information that is not in the context.

Context: {context}

Question: {question}

Answer:`;

  const prompt = PromptTemplate.fromTemplate(promptTemplate);

  // QAチェーンの作成
  const chain = RetrievalQAChain.fromLLM(llm, vectorStore.asRetriever(3), {
    prompt: prompt,
    returnSourceDocuments: false,
  });

  return chain;
}

/**
 * ユーザーからの入力を取得する
 * @param {string} question - 質問プロンプト
 * @returns {Promise<string>} ユーザーの入力
 */
function getUserInput(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

/**
 * メイン処理
 */
async function main() {
  console.log("=".repeat(60));
  console.log("🤖 RAG PDF Question Answering System (using Ollama)");
  console.log("=".repeat(60));
  console.log();

  try {
    // PDFファイルのパスを入力
    const pdfPath = await getUserInput("📁 Enter the path to the PDF file: ");

    // ファイルの存在確認
    if (!fs.existsSync(pdfPath)) {
      console.log(`❌ Error: File not found: ${pdfPath}`);
      process.exit(1);
    }

    console.log();

    // ステップ1: PDFを読み込んで分割
    const chunks = await loadAndSplitPDF(pdfPath);
    console.log();

    // ステップ2: ベクトルストアに保存
    const vectorStore = await createVectorStore(chunks);
    console.log();

    // ステップ3: QAチェーンの作成
    const qaChain = await createQAChain(vectorStore);

    // ユーザーに準備完了を通知
    console.log("=".repeat(60));
    console.log("✅ Ready! Ask questions about the PDF");
    console.log("   Type '/bye' to exit");
    console.log("=".repeat(60));
    console.log();

    // Q&Aループ
    while (true) {
      const question = await getUserInput("💬 Question: ");

      // 終了条件
      if (question.toLowerCase() === "/bye") {
        console.log();
        console.log("👋 Thank you! Exiting.");
        break;
      }

      // 空の入力をスキップ
      if (!question) {
        continue;
      }

      // 質問に回答
      console.log("🔍 Searching...");
      const response = await qaChain.call({
        query: question,
      });

      console.log(`💡 Answer: ${response.text}`);
      console.log();
    }
  } catch (error) {
    console.log(`❌ An error occurred: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

// プログラムを実行
main();
