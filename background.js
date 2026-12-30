chrome.action.onClicked.addListener(async (tab) => {
    await chrome.tabs.sendMessage(tab.id, { action: 'toggle' }, { frameId: 0 });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action == 'injectCSS') {
        chrome.scripting.insertCSS({
            target: { tabId: sender.tab.id, allFrames: true },
            files: ['content_script/content.css']
        });
        sendResponse('successful');
    }
    sendResponse();
});

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.clear();
    chrome.storage.local.set({ allNewGrades: {} });
    chrome.tabs.reload();
});

chrome.commands.onCommand.addListener(command => command == 'reload_extension' && chrome.runtime.reload());