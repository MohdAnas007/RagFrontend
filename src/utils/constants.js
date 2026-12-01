// ───────── Sample / Constants ─────────

export const SAMPLE_SOURCES = [
  {
    id: 1,
    file: "research-paper.pdf",
    type: "pdf",
    page: "Page 12",
    text: 'The multimodal approach leverages both <mark>visual and textual features</mark> to create richer embeddings that capture cross-modal relationships...',
  },
  {
    id: 2,
    file: "architecture-diagram.png",
    type: "image",
    page: "Figure 3",
    text: "System architecture showing the retrieval pipeline with <mark>cross-attention fusion</mark> between modalities.",
    hasImage: true,
  },
  {
    id: 3,
    file: "technical-specs.pdf",
    type: "pdf",
    page: "Page 45",
    text: 'Vector similarity search using <mark>cosine distance</mark> in the embedding space enables efficient retrieval across document types...',
  },
];

export function generateDemoResponse(query) {
  const q = query.toLowerCase();
  if (q.includes("summarize") || q.includes("summary")) {
    return "Based on the uploaded documents, here's a comprehensive summary:\n\nThe research focuses on a multimodal retrieval-augmented generation system that combines visual and textual information for more accurate responses. Key findings include improved accuracy by 23% when using cross-modal attention mechanisms, and the architecture supports both PDF documents and images as knowledge sources.\n\nThe system uses a two-stage retrieval pipeline: first identifying relevant chunks through semantic search, then re-ranking using cross-modal features.";
  }
  if (q.includes("compare") || q.includes("difference")) {
    return "Comparing the information across your uploaded documents:\n\n**Document 1** focuses primarily on the theoretical framework and mathematical foundations of the approach, introducing novel embedding techniques.\n\n**Document 2** provides empirical results and benchmarks, showing performance improvements across multiple datasets.\n\nBoth documents agree on the importance of cross-attention mechanisms but differ in their implementation approaches — one using late fusion while the other proposes early fusion strategies.";
  }
  if (q.includes("image") || q.includes("figure") || q.includes("diagram")) {
    return "Looking at the visual content in your documents:\n\nThe architecture diagram (Figure 3) shows a pipeline with three main stages:\n1. **Encoding** — separate encoders for text and image modalities\n2. **Retrieval** — vector similarity search with cross-modal alignment\n3. **Generation** — context-augmented LLM generation with source attribution\n\nThe diagram indicates that the cross-attention layer is the critical component connecting the retrieval and generation stages.";
  }
  return "I've analyzed your query across all uploaded documents. Here's what I found:\n\nThe documents contain relevant information about multimodal RAG systems, specifically covering embedding strategies, retrieval mechanisms, and generation pipelines. The key insight is that combining visual and textual features through cross-attention mechanisms significantly improves the quality of retrieved context.\n\nWould you like me to dive deeper into any specific aspect, or would you like to see the source passages that informed this response?";
}
