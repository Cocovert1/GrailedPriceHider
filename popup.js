const toggleBtn = document.getElementById("toggleBtn");

chrome.storage.sync.get(["pricesHidden"], (result) => {
  const pricesHidden = result.pricesHidden || false;
  updateButton(pricesHidden);
});

toggleBtn.addEventListener("click", () => {
  chrome.storage.sync.get(["pricesHidden"], (result) => {
    const pricesHidden = result.pricesHidden || false;
    const newState = !pricesHidden;

    chrome.storage.sync.set({ pricesHidden: newState }, () => {
      updateButton(newState);

      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: "togglePrices",
          hidePrice: newState,
        });
      });
    });
  });
});

function updateButton(pricesHidden) {
  if (pricesHidden) {
    toggleBtn.textContent = "Show Prices";
    toggleBtn.classList.add("hide");
  } else {
    toggleBtn.textContent = "Hide Prices";
    toggleBtn.classList.remove("hide");
  }
}
