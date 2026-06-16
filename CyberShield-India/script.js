function analyzeURL() {

  let url = document.getElementById("urlInput").value;

  if (url === "") {
    alert("Please enter a URL first!");
    return;
  }

  let resultBox = document.getElementById("urlResult");
  resultBox.style.display = "block";
  resultBox.innerHTML = "⏳ Analyzing... please wait";

  let API_KEY = "YOUR_GROQ_API_KEY_HERE";

  let prompt = "You are a cybersecurity expert for Indian users. Analyze this URL: " + url +
    ". Respond ONLY in this JSON format with no extra text: " +
    '{"verdict": "SAFE", "title": "short title", "explanation": "2 sentence explanation"}' +
    " verdict must be exactly SAFE or SUSPICIOUS or DANGEROUS";

  
  fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + API_KEY
  },
  body: JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "user", content: prompt }
    ]
  })
})
.then(function(response) {
  return response.json();
})
.then(function(data) {
  console.log("Full response:", JSON.stringify(data, null, 2));

  if (!data.choices || data.choices.length === 0) {
    resultBox.innerHTML = "❌ No result returned. Raw response: " + JSON.stringify(data);
    return;
  }

  let text = data.choices[0].message.content;
  text = text.replace(/```json|```/g, "").trim();
  let result = JSON.parse(text);

  if (result.verdict === "SAFE") {
    resultBox.style.borderColor = "#22c55e";
    resultBox.innerHTML = "✅ <strong>SAFE</strong> — " + result.title + "<br><br>" + result.explanation;
  } else if (result.verdict === "SUSPICIOUS") {
    resultBox.style.borderColor = "#eab308";
    resultBox.innerHTML = "⚠️ <strong>SUSPICIOUS</strong> — " + result.title + "<br><br>" + result.explanation;
  } else {
    resultBox.style.borderColor = "#ef4444";
    resultBox.innerHTML = "🚨 <strong>DANGEROUS</strong> — " + result.title + "<br><br>" + result.explanation;
  }
})
.catch(function(error) {
  console.log("Error:", error);
  resultBox.innerHTML = "❌ Something went wrong. Please try again.";
});

} 