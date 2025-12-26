import React, { useState } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { products } from './products';

const genAI = new GoogleGenerativeAI("AIzaSyDp16UI1aGiJ7R9YNGn5Wh3eDAP5b4Yb-8");

function App() {
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    setLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const prompt = `
        You are a shopping assistant. Based on this product list: ${JSON.stringify(products)}
        The user wants: "${query}"
        Return ONLY a JSON array of product IDs that match the request. 
        Example: [1, 3]
      `;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      
      
      const ids = JSON.parse(responseText.replace(/```json|```/g, ""));
      
      const filtered = products.filter(p => ids.includes(p.id));
      setRecommendations(filtered);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>AI Product Advisor</h1>
      <input 
        type="text" 
        placeholder="e.g. A phone under $500" 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '300px', padding: '10px' }}
      />
      <button onClick={getRecommendations} disabled={loading} style={{ padding: '10px 20px', marginLeft: '10px' }}>
        {loading ? "Searching..." : "Get Recommendations"}
      </button>

      <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {(recommendations.length > 0 ? recommendations : products).map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{product.name}</h3>
            <p><strong>Price:</strong> ${product.price}</p>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;