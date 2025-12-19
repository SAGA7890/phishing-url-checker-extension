chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  const url = tabs[0].url.toLowerCase();
  const result = document.getElementById("result");

  let score = 0;

  function add(pass, text) {
    result.innerHTML += `<li class="${pass ? 'pass' : 'fail'}">
      ${pass ? '✔' : '❌'} ${text}
    </li>`;
  }

  if (!url.startsWith("https://")) {
    score += 30;
    add(false, "HTTPS not enabled");
  } else {
    add(true, "HTTPS enabled");
  }

  if (/\b\d{1,3}(\.\d{1,3}){3}\b/.test(url)) {
    score += 25;
    add(false, "IP address used");
  } else {
    add(true, "Domain name used");
  }

  const keywords = ["login", "verify", "secure", "update", "reward", "free"];
  let found = false;
  keywords.forEach(word => {
    if (url.includes(word)) found = true;
  });

  if (found) {
    score += 20;
    add(false, "Suspicious keywords found");
  } else {
    add(true, "No suspicious keywords");
  }

  if (url.length > 75) {
    score += 15;
    add(false, "URL is very long");
  } else {
    add(true, "URL length looks normal");
  }

  score = Math.min(score, 100);

  let level = "Low Risk";
  if (score > 60) level = "High Risk";
  else if (score > 30) level = "Medium Risk";

  document.getElementById("risk").innerText =
    `Risk Score: ${score}/100 (${level})`;
});
