chrome.action.onClicked.addListener(async tab => {
  try {
    const url = new URL(tab.url);
    if (url.protocol !== 'https:' || !/^(www\.)?(instagram\.com|youtube\.com)$/.test(url.hostname)) {
      throw Error('Unsupported website');
    }
    await chrome.scripting.executeScript({target: {tabId: tab.id}, files: ['watch.js']});
    await chrome.action.setBadgeText({tabId: tab.id, text: ''});
  } catch {
    await chrome.action.setBadgeText({tabId: tab.id, text: 'N/A'});
  }
});
