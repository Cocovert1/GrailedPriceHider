chrome.action.onClicked.addListener((tab) => {
  if (!tab.url || !tab.url.includes("grailed.com")) {
    return;
  }

  chrome.storage.sync.get(["pricesHidden"], (result) => {
    const pricesHidden = result.pricesHidden || false;
    const newState = !pricesHidden;

    chrome.storage.sync.set({ pricesHidden: newState }, () => {
      chrome.tabs
        .sendMessage(tab.id, {
          action: "togglePrices",
          hidePrice: newState,
        })
        .catch(() => {});
    });
  });
});
