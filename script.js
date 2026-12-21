function checkPhishing() {
  let text = document.getElementById("emailText").value.toLowerCase();
  let result = document.getElementById("emailResult");

  let phishingKeywords = [
    "urgent", "verify", "account suspended",
    "click here", "login now",
    "password", "bank", "free", "winner"
  ];

  let score = 0;
  phishingKeywords.forEach(word => {
    if (text.includes(word)) score++;
  });

  if (score >= 3) {
    result.style.color = "red";
    result.innerText = "⚠️ High Risk: This email looks like PHISHING!";
  } else if (score === 2) {
    result.style.color = "orange";
    result.innerText = "⚠️ Medium Risk: Be cautious.";
  } else {
    result.style.color = "lightgreen";
    result.innerText = "✅ Low Risk: Email seems safe.";
  }
}

function checkSSL() {
  let url = document.getElementById("urlInput").value;
  let result = document.getElementById("sslResult");

  if (url.startsWith("https://")) {
    result.style.color = "lightgreen";
    result.innerText = "✅ SSL Certificate Detected (HTTPS enabled)";
  } else if (url.startsWith("http://")) {
    result.style.color = "red";
    result.innerText = "❌ No SSL Certificate (HTTP only)";
  } else {
    result.style.color = "orange";
    result.innerText = "⚠️ Please enter a valid URL starting with http:// or https://";
  }
}
