async function askGemini(userText, products) {
  const response = await fetch("http://localhost:5000/recommend", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userText,
      products,
    }),
  });

  if (!response.ok) {
    return ""; 
  }

  const data = await response.json();
  return data.result || ""; 
}

export default askGemini;
