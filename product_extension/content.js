function extractProducts() {
  let products = [];

  // Layout 1: Search results normal cards
  document.querySelectorAll("div._13oc-S").forEach(card => {
    let name = card.querySelector("a.s1Q9rs, a.IRpwTa, div._4rR01T")?.innerText?.trim();
    let price = card.querySelector("div._30jeq3")?.innerText?.replace(/[₹,]/g, "").trim();
    let link = card.querySelector("a")?.href;

    if (name && price) {
      products.push({
        name,
        price: parseInt(price),
        link: link.startsWith("http") ? link : "https://www.flipkart.com" + link
      });
    }
  });

  // Layout 2: Large product cards (Laptops / Mobiles)
  document.querySelectorAll("a._1fQZEK").forEach(card => {
    let name = card.querySelector("div._4rR01T")?.innerText?.trim();
    let price = card.querySelector("div._30jeq3")?.innerText?.replace(/[₹,]/g, "").trim();
    let link = card.href;

    if (name && price) {
      products.push({
        name,
        price: parseInt(price),
        link
      });
    }
  });

  // Layout 3: Sponsored items (optional but useful)
  document.querySelectorAll("a.s1Q9rs").forEach(card => {
    let name = card.innerText.trim();
    let link = "https://www.flipkart.com" + card.getAttribute("href");
    let price = card.closest("div").parentElement.querySelector("div._30jeq3")?.innerText?.replace(/[₹,]/g, "").trim();

    if (name && price) {
      products.push({
        name,
        price: parseInt(price),
        link
      });
    }
  });

  return products;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "SCRAPE_PRODUCTS") {
    sendResponse({ products: extractProducts() });
  }
});
