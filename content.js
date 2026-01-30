chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "togglePrices") {
    togglePrices(request.hidePrice);
    sendResponse({ success: true });
  }
});

function togglePrices(hidePrice) {
  if (window.location.pathname.includes("/listing")) {
    return;
  }

  const priceElements = document.querySelectorAll(
    '[data-testid="Current"], [data-testid="Original"]',
  );

  priceElements.forEach((element) => {
    if (hidePrice) {
      element.style.visibility = "hidden";
    } else {
      element.style.visibility = "visible";
    }
  });
}

chrome.storage.sync.get(["pricesHidden"], (result) => {
  const hidePrice = result.pricesHidden || false;
  togglePrices(hidePrice);
});
