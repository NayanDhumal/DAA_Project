document.getElementById("fetchBtn").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "SCRAPE_PRODUCTS" }, (response) => {
      if (!response || response.products.length === 0) {
        document.getElementById("output").innerHTML = "⚠ No products found. Open a Flipkart search results page.";
      } else {
        document.getElementById("output").textContent = JSON.stringify(response.products, null, 2);
      }
    });
  });
});
