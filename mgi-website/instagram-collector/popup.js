const $ = (id) => document.getElementById(id);

function render(state) {
  if (!state) return;
  const posts = state.data?.posts?.length ?? 0;
  const done = state.data?.posts?.filter((p) => p.detailed).length ?? 0;
  $('status').textContent = `${state.message || ''}\nPosts: ${posts}${posts ? ` (detailed: ${done})` : ''}`;
  $('collect').disabled = !!state.running;
  $('stop').disabled = !state.running;
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'state') render(msg.state);
});

chrome.runtime.sendMessage({ type: 'getState' }, render);

$('collect').onclick = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url?.startsWith('https://www.instagram.com/')) {
    $('status').textContent = 'Open the MGI profile page on www.instagram.com first.';
    return;
  }
  chrome.runtime.sendMessage({
    type: 'collect',
    tabId: tab.id,
    profileUrl: tab.url,
    max: Number($('max').value) || 60,
    detail: $('detail').checked,
  });
};

$('stop').onclick = () => chrome.runtime.sendMessage({ type: 'stop' });
$('exportJson').onclick = () => chrome.runtime.sendMessage({ type: 'exportJson' });
$('exportImages').onclick = () => chrome.runtime.sendMessage({ type: 'exportImages' });
$('clear').onclick = () => chrome.runtime.sendMessage({ type: 'clear' });
