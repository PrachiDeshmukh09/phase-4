const API_KEY = "AIzaSyCVZasbyIB8LehmjgWH-eIflfUFjGZ0VrM";

const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

async function getAI(prompt) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({              
      contents: [  
        { parts: [{ text: prompt }] }
      ]
    })
  });

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
}


document.getElementById("askBtn").addEventListener("click", async () => {
  let input = document.getElementById("askInput").value;
  let output = document.getElementById("askOutput");

  if (!input) return output.innerText = "Enter question!";
  output.innerText = "Loading...";

  output.innerText = await getAI("Answer in 2-3 short lines only: " + input);
});


document.getElementById("askInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("askBtn").click();
  }
});


document.getElementById("summaryBtn").addEventListener("click", async () => {
  let input = document.getElementById("summaryInput").value;
  let output = document.getElementById("summaryOutput");

  if (!input) return output.innerText = "Enter text!";
  output.innerText = "Loading...";

  output.innerText = await getAI("Summarize in 3 short points only: " + input);
});


document.getElementById("summaryInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("summaryBtn").click();
  }
});



document.getElementById("ideaBtn").addEventListener("click", async () => {
  let input = document.getElementById("ideaInput").value;
  let output = document.getElementById("ideaOutput");

  if (!input) return output.innerText = "Enter topic!";
  output.innerText = "Loading...";

  output.innerText = await getAI("Give 5 short ideas only: " + input);
});


document.getElementById("ideaInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("ideaBtn").click();
  }
});



document.getElementById("defineBtn").addEventListener("click", async () => {
  let input = document.getElementById("defineInput").value;
  let output = document.getElementById("defineOutput");

  if (!input) return output.innerText = "Enter word!";
  output.innerText = "Loading...";

  output.innerText = await getAI("Define in 1-2 lines only: " + input);
});


document.getElementById("defineInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("defineBtn").click();
  }
});