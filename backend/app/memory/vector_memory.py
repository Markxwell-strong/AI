import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

class VectorMemory:
    def __init__(self):
        self.model = None
        self.memories = []
    
    def load_model(self):
        if self.model is None:
            self.model =SentenceTransformer(
                "sentence-transformers/all-MiniLM-L6-v2"
            )
    def add(self, content:str, metadata: dict = None):
        self.load_model()
        
        embedding = self.model.encode([content])[0]
        
        memory = {
            "content": content,
            "metadata": metadata or {},
            "embedding": embedding
        }
        
        self.memories.append(memory)
        
        return {
            "content": content,
            "metadata": metadata or {}
        }
    def search(self, query: str, limit: int =5):
        if not self.memories:
            return []
        self.load_model()
        
        query_embedding = self.model.encode([query])[0]
        embedding = np.array([
            memory["embedding"]
            for memory in self.memories
        ])
        
        scores = cosine_similarity(
            [query_embedding],
            embedding
        )[0]
        
        ranked = sorted(
            zip(self.memories,scores),
            key=lambda item: item[1],
            reverse=True
        )
        
        return[
            {
                "content": memory["content"],
                "metadata": memory["metadata"],
                "score": float(score)
            }
            for memory, score in ranked[:limit]
        ]
    def clear(self):
        self.memories.clear()
vector_memory = VectorMemory()