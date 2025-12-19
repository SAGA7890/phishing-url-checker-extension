function calculateRisk(url) {
  let score = 0;
  const lowerUrl = url.toLowerCase();

  // HTTPS check
  if (!lowerUrl.startsWith("https://")) score += 30;

  // IP address check
  if (/\b\d{1,3}(\.\d{1,3}){3}\b/.test(lowerUrl)) score += 25;

  // Suspicious keywords
  const keywords = ["login", "verify", "secure", "update", "reward", "free"];
  keywords.forEach(word => {
    if (lowerUrl.includes(word)) score += 20;
  });

  // Long URL
  if (lowerUrl.length > 75) score += 15;

  // URL shorteners
  const shorteners = ["bit.ly", "tinyurl", "t.co"];
  shorteners.forEach(s => {
    if (lowerUrl.includes(s)) score += 10;
  });

  return Math.min(score, 100);
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {

    const score = calculateRisk(tab.url);

    let level = "Low Risk";
    if (score > 60) level = "High Risk";
    else if (score > 30) level = "Medium Risk";

    if (score > 30) {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: "Website Risk Alert",
        message: `Risk Score: ${score}/100 (${level})`
      });

      setTimeout(() => {
        chrome.notifications.clearAll();
      }, 2000);
    }
  }
});
