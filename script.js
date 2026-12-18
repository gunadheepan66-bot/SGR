const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


/* PMK official Blogger feed: load every published post in paginated batches. */
(() => {
  const feedRoot = 'https://pmkoff.blogspot.com/feeds/posts/default';
  const pageSize = 150;
  const feedNode = document.getElementById('newsFeed');
  const statusNode = document.getElementById('newsStatus');
  const countNode = document.getElementById('newsCount');
  if (!feedNode || !statusNode || !countNode) return;

  const setStatus = (message, error = false) => {
    statusNode.textContent = message;
    statusNode.classList.toggle('is-error', error);
  };

  const requestFeedPage = (startIndex) => new Promise((resolve, reject) => {
    const callbackName = '__sgrBloggerFeedCallback';
    const script = document.createElement('script');
    const timer = window.setTimeout(() => finish(new Error('Feed request timed out')), 18000);
    let settled = false;
    const finish = (error, data) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      if (error) reject(error);
      else resolve(data);
    };
    window[callbackName] = data => finish(null, data);
    script.onerror = () => finish(new Error('Could not load Blogger feed'));
    const url = new URL(feedRoot);
    url.searchParams.set('alt', 'json-in-script');
    url.searchParams.set('callback', callbackName);
    url.searchParams.set('max-results', String(pageSize));
    url.searchParams.set('start-index', String(startIndex));
    script.src = url.toString();
    document.head.appendChild(script);
  });

  const safeDate = value => {
    const date = new Date(value || '');
    if (Number.isNaN(date.getTime())) return 'தேதி குறிப்பிடப்படவில்லை';
    return new Intl.DateTimeFormat('ta-IN', {day:'numeric', month:'short', year:'numeric'}).format(date);
  };

  const getPostData = entry => {
    const links = entry.link || [];
    const articleLink = (links.find(link => link.rel === 'alternate') || {}).href || 'https://pmkoff.blogspot.com/';
    const rawHtml = (entry.content && entry.content.$t) || (entry.summary && entry.summary.$t) || '';
    const parsed = new DOMParser().parseFromString(rawHtml, 'text/html');
    const contentImage = parsed.querySelector('img') && (parsed.querySelector('img').getAttribute('data-src') || parsed.querySelector('img').getAttribute('src'));
    const thumbnailImage = entry.media$thumbnail && entry.media$thumbnail.url;
    // Blogger's media$thumbnail is usually only 72px wide. Upgrade its size,
    // and prefer the original image embedded in the full post content.
    const upgradeImage = value => value ? value
      .replace(/\\/s\\d+(?:-c)?\\//, '/s1600/')
      .replace(/=s\\d+(?:-c)?$/, '=s1600') : '';
    const image = upgradeImage(contentImage) || upgradeImage(thumbnailImage) || '';
    const excerpt = (parsed.body.textContent || '').replace(/\s+/g, ' ').trim();
    const labels = (entry.category || []).map(item => item.term).filter(Boolean);
    return {
      title: (entry.title && entry.title.$t) || 'தலைப்பில்லாத செய்தி',
      url: articleLink,
      date: safeDate((entry.published && entry.published.$t) || (entry.updated && entry.updated.$t)),
      excerpt: excerpt.length > 230 ? excerpt.slice(0, 227) + '…' : excerpt,
      image,
      label: labels[0] || 'செய்தி'
    };
  };

  const makeCard = post => {
    const card = document.createElement('article');
    card.className = 'news-card';
    if (post.image) {
      const image = document.createElement('img');
      image.className = 'news-card-image';
      image.src = post.image;
      image.alt = '';
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.onerror = () => image.remove();
      card.appendChild(image);
    } else {
      const placeholder = document.createElement('div');
      placeholder.className = 'news-card-image is-empty';
      placeholder.setAttribute('aria-hidden', 'true');
      placeholder.textContent = 'செய்தி';
      card.appendChild(placeholder);
    }
    const body = document.createElement('div');
    body.className = 'news-card-body';
    const meta = document.createElement('div');
    meta.className = 'news-card-meta';
    meta.textContent = post.date + ' · ' + post.label;
    const title = document.createElement('h3');
    title.textContent = post.title;
    body.append(meta, title);
    if (post.excerpt) {
      const excerpt = document.createElement('p');
      excerpt.textContent = post.excerpt;
      body.appendChild(excerpt);
    }
    const link = document.createElement('a');
    link.className = 'news-card-link';
    link.href = post.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append('முழுச் செய்தியைப் படிக்க ');
    const arrow = document.createElement('span');
    arrow.textContent = '↗';
    link.appendChild(arrow);
    body.appendChild(link);
    card.appendChild(body);
    return card;
  };

  const loadAllPosts = async () => {
    try {
      let startIndex = 1;
      let total = Infinity;
      let loaded = 0;
      const seen = new Set();
      while (startIndex <= total) {
        setStatus(loaded ? loaded + ' செய்திகள் ஏற்றப்பட்டுள்ளன...' : 'செய்திகள் ஏற்றப்படுகின்றன...');
        const data = await requestFeedPage(startIndex);
        const feed = data && data.feed;
        if (!feed) throw new Error('Invalid Blogger feed response');
        const entries = feed.entry || [];
        const totalValue = Number(feed.openSearch$totalResults && feed.openSearch$totalResults.$t);
        if (Number.isFinite(totalValue)) total = totalValue;
        if (!entries.length) break;
        const fragment = document.createDocumentFragment();
        for (const entry of entries) {
          const post = getPostData(entry);
          if (seen.has(post.url)) continue;
          seen.add(post.url);
          fragment.appendChild(makeCard(post));
          loaded++;
        }
        feedNode.appendChild(fragment);
        startIndex += entries.length;
        if (entries.length < pageSize) break;
      }
      if (!loaded) {
        setStatus('தற்போது வலைப்பதிவில் செய்திகள் இல்லை. அதிகாரப்பூர்வ வலைப்பதிவைப் பாருங்கள்.', true);
      } else {
        setStatus('அதிகாரப்பூர்வ வலைப்பதிவிலிருந்து செய்திகள் தானாகப் புதுப்பிக்கப்படுகின்றன.');
      }
      countNode.textContent = loaded ? loaded + ' செய்திகள்' : '';
    } catch (error) {
      console.error('Blogger news feed error:', error);
      setStatus('செய்திகளை இப்போது ஏற்ற முடியவில்லை. அதிகாரப்பூர்வ வலைப்பதிவில் நேரடியாகப் பார்க்கலாம்.', true);
      const fallback = document.createElement('a');
      fallback.className = 'news-card-link';
      fallback.href = 'https://pmkoff.blogspot.com/';
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      fallback.textContent = 'PMK அதிகாரப்பூர்வ வலைப்பதிவைத் திறக்க ↗';
      feedNode.appendChild(fallback);
    }
  };

  loadAllPosts();
})();
