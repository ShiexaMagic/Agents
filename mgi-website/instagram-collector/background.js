// MGI Instagram Collector — background service worker.
// Collects a profile's info and posts from the tab you are viewing, keeps the
// result in chrome.storage.local, and exports it as JSON + image files into
// your Downloads folder under "MGI-instagram/".

const EXPORT_DIR = 'MGI-instagram';
let state = { running: false, message: 'Ready.', data: null };
let stopRequested = false;

chrome.storage.local.get('data').then(({ data }) => {
  if (data) state.data = data;
});

function setState(patch) {
  state = { ...state, ...patch };
  if ('data' in patch) chrome.storage.local.set({ data: state.data });
  chrome.runtime.sendMessage({ type: 'state', state }).catch(() => {});
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jitter = (base) => base + Math.floor(Math.random() * 1500);

chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  switch (msg.type) {
    case 'getState':
      reply(state);
      return;
    case 'collect':
      if (!state.running) collect(msg).catch((e) => setState({ running: false, message: `Error: ${e.message}` }));
      return;
    case 'stop':
      stopRequested = true;
      setState({ message: 'Stopping after the current post…' });
      return;
    case 'exportJson':
      exportJson();
      return;
    case 'exportImages':
      exportImages().catch((e) => setState({ message: `Error: ${e.message}` }));
      return;
    case 'clear':
      setState({ data: null, message: 'Cleared.' });
      return;
  }
});

// ---------- orchestration ----------

async function collect({ tabId, profileUrl, max, detail }) {
  stopRequested = false;
  setState({ running: true, message: 'Reading profile and scrolling the grid…' });

  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: extractProfile,
    args: [max],
  });
  if (!result?.posts?.length) {
    setState({ running: false, message: 'No posts found. Is this a profile page, and are you signed in?' });
    return;
  }

  const data = { source: profileUrl, collectedAt: new Date().toISOString(), profile: result.profile, posts: result.posts };
  setState({ data, message: `Found ${data.posts.length} posts.` });

  if (detail) {
    for (let i = 0; i < data.posts.length; i++) {
      if (stopRequested) break;
      const post = data.posts[i];
      if (post.detailed) continue;
      setState({ message: `Opening post ${i + 1} of ${data.posts.length}…` });
      try {
        await navigate(tabId, post.url);
        await sleep(jitter(2000));
        const [{ result: info }] = await chrome.scripting.executeScript({ target: { tabId }, func: extractPost });
        Object.assign(post, info, { detailed: true });
      } catch (e) {
        post.error = String(e.message || e);
      }
      setState({ data });
      await sleep(jitter(1500)); // be gentle with Instagram
    }
    await navigate(tabId, profileUrl).catch(() => {});
  }

  assignFileNames(data);
  setState({ running: false, data, message: stopRequested ? 'Stopped. Partial data saved.' : 'Done. Now download the data and images.' });
}

function navigate(tabId, url) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      chrome.tabs.onUpdated.removeListener(listener);
      reject(new Error('Page load timed out'));
    }, 25000);
    function listener(id, info) {
      if (id === tabId && info.status === 'complete') {
        clearTimeout(timer);
        chrome.tabs.onUpdated.removeListener(listener);
        resolve();
      }
    }
    chrome.tabs.onUpdated.addListener(listener);
    chrome.tabs.update(tabId, { url });
  });
}

// Deterministic local file names so the website importer can find each image.
function assignFileNames(data) {
  if (data.profile?.avatar) data.profile.avatarFile = 'images/profile.jpg';
  for (const post of data.posts) {
    const urls = post.images?.length ? post.images : post.thumbnail ? [post.thumbnail] : [];
    post.files = urls.map((_, n) => `images/${post.shortcode}-${n + 1}.jpg`);
  }
}

// ---------- export ----------

function exportJson() {
  if (!state.data) return setState({ message: 'Nothing collected yet.' });
  assignFileNames(state.data);
  const json = JSON.stringify(state.data, null, 2);
  chrome.downloads.download({
    url: 'data:application/json;charset=utf-8,' + encodeURIComponent(json),
    filename: `${EXPORT_DIR}/instagram.json`,
    conflictAction: 'overwrite',
    saveAs: false,
  });
  setState({ message: `Saved Downloads/${EXPORT_DIR}/instagram.json` });
}

async function exportImages() {
  const data = state.data;
  if (!data) return setState({ message: 'Nothing collected yet.' });
  assignFileNames(data);
  const jobs = [];
  if (data.profile?.avatar) jobs.push([data.profile.avatar, data.profile.avatarFile]);
  for (const post of data.posts) {
    const urls = post.images?.length ? post.images : post.thumbnail ? [post.thumbnail] : [];
    urls.forEach((u, n) => jobs.push([u, post.files[n]]));
  }
  for (let i = 0; i < jobs.length; i++) {
    const [url, file] = jobs[i];
    setState({ message: `Downloading image ${i + 1} of ${jobs.length}…` });
    try {
      await chrome.downloads.download({ url, filename: `${EXPORT_DIR}/${file}`, conflictAction: 'overwrite', saveAs: false });
    } catch (e) {
      console.warn('Download failed', url, e);
    }
    await sleep(300);
  }
  setState({ message: `Saved ${jobs.length} images to Downloads/${EXPORT_DIR}/images/` });
}

// ---------- page extractors (run inside the Instagram tab; must be self-contained) ----------

async function extractProfile(max) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const meta = (p) => document.querySelector(`meta[property="${p}"], meta[name="${p}"]`)?.content || '';
  const bestSrc = (img) => {
    if (!img) return '';
    const set = (img.getAttribute('srcset') || '')
      .split(',')
      .map((s) => s.trim().split(/\s+/))
      .filter((p) => p[0])
      .map(([u, w]) => ({ u, w: parseInt(w) || 0 }))
      .sort((a, b) => b.w - a.w);
    return set[0]?.u || img.currentSrc || img.src || '';
  };

  const username = location.pathname.split('/').filter(Boolean)[0] || '';
  const header = document.querySelector('header');
  const avatarImg = header?.querySelector('img');
  const links = [...(header?.querySelectorAll('a[href]') || [])]
    .map((a) => ({ text: a.innerText.trim(), href: a.href }))
    .filter((l) => l.text && !/\/(followers|following|explore|accounts)\b/.test(l.href) && !l.href.endsWith(`/${username}/`));

  const profile = {
    username,
    title: meta('og:title'),
    summary: meta('og:description'), // e.g. "1,234 Followers, 56 Following, 78 Posts - …"
    headerText: header?.innerText?.trim() || '', // name, category, bio, link as shown on the page
    links,
    avatar: bestSrc(avatarImg) || meta('og:image'),
  };

  const found = new Map();
  const grab = () => {
    document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]').forEach((a) => {
      const m = a.getAttribute('href').match(/\/(p|reel)\/([^/?#]+)/);
      if (!m || found.has(m[2])) return;
      const img = a.querySelector('img');
      found.set(m[2], {
        shortcode: m[2],
        kind: m[1] === 'reel' ? 'reel' : 'post',
        url: `https://www.instagram.com/${m[1]}/${m[2]}/`,
        thumbnail: bestSrc(img),
        alt: img?.alt || '',
      });
    });
  };

  let last = -1;
  let stable = 0;
  while (found.size < max && stable < 4) {
    grab();
    window.scrollTo(0, document.body.scrollHeight);
    await sleep(1500);
    grab();
    if (found.size === last) stable++;
    else {
      stable = 0;
      last = found.size;
    }
  }
  window.scrollTo(0, 0);
  return { profile, posts: [...found.values()].slice(0, max) };
}

async function extractPost() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const meta = (p) => document.querySelector(`meta[property="${p}"]`)?.content || '';
  const bestSrc = (img) => {
    const set = (img.getAttribute('srcset') || '')
      .split(',')
      .map((s) => s.trim().split(/\s+/))
      .filter((p) => p[0])
      .map(([u, w]) => ({ u, w: parseInt(w) || 0 }))
      .sort((a, b) => b.w - a.w);
    return set[0]?.u || img.currentSrc || img.src || '';
  };

  for (let i = 0; i < 20 && !document.querySelector('main time[datetime], article time[datetime]'); i++) await sleep(400);
  const root = document.querySelector('article') || document.querySelector('main') || document.body;

  const images = new Set();
  const grabImages = () => {
    root.querySelectorAll('img').forEach((img) => {
      if (img.closest('a[href*="/p/"], a[href*="/reel/"]')) return; // "more posts" thumbnails
      if (/profile picture/i.test(img.alt)) return;
      if (img.getBoundingClientRect().width < 200) return; // icons, avatars
      const src = bestSrc(img);
      if (src) images.add(src);
    });
  };
  grabImages();
  for (let i = 0; i < 20; i++) {
    const next = root.querySelector('button[aria-label="Next"]');
    if (!next) break;
    next.click();
    await sleep(800);
    grabImages();
  }

  const videos = [...root.querySelectorAll('video')];
  let caption = root.querySelector('h1')?.innerText?.trim() || '';
  if (!caption) {
    const m = meta('og:description').match(/:\s*"([\s\S]*)"\s*$/);
    caption = m ? m[1] : '';
  }

  return {
    caption,
    date: root.querySelector('time[datetime]')?.getAttribute('datetime') || '',
    location: root.querySelector('a[href*="/explore/locations/"]')?.innerText?.trim() || '',
    isVideo: videos.length > 0,
    images: images.size ? [...images] : [videos[0]?.poster || meta('og:image')].filter(Boolean),
    summary: meta('og:description'),
  };
}
