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


/* Accessible Tamil / English language switch */
(() => {
  const copy = {
    '.brand-name strong':['மக்கள் இயக்கம்','Makkal Iyakkam'],
    'header .brand-name small':['பெயர் மற்றும் அடையாளம் விரைவில் அறிவிக்கப்படும்','Name and identity to be announced'],
    '.nav a:nth-child(1)':['அறிமுகம்','About'],
    '.nav a:nth-child(2)':['செய்திகள்','News'],
    '.nav a:nth-child(3)':['கொள்கைகள்','Principles'],
    '.nav a:nth-child(4)':['செயல்பாடுகள்','Activities'],
    '.nav a:nth-child(5)':['அமைப்பு','Organisation'],
    '.nav-join':['உறுப்பினராக இணையுங்கள் <span>↗</span>','Become a Member <span>↗</span>'],
    '.eyebrow':['<i></i> மக்கள் இயக்கம் · அதிகாரப்பூர்வ தளம்','<i></i> MAKKAL IYAKKAM · OFFICIAL WEBSITE'],
        '.hero h1':['மக்களுடன்<br><em>ஒரு புதிய பயணம்.</em>','A NEW JOURNEY<br><em>WITH THE PEOPLE.</em>'],
    '.signature-wrap>span':['அதிகாரப்பூர்வ கையொப்பம்','OFFICIAL SIGNATURE'],
        '.button-primary':['இயக்கத்தை அறியுங்கள் <span>↗</span>','Explore the Movement <span>↗</span>'],
    '.button-secondary':['உறுப்பினராக இணையுங்கள்','Become a Member'],
        '.photo-caption span':['மக்கள் இயக்கம்','MAKKAL IYAKKAM'],
    '.photo-caption strong':['மக்களுடன். மக்களுக்காக.','WITH THE PEOPLE. FOR THE PEOPLE.'],
    '.visual-index small':['ஸ்ரீ காந்தி இரமாதஸ்','Sri Gandhi Ramadoss'],
    '.section-tag':['01 <span>இயக்கம் பற்றி</span>','01 <span>ABOUT THE MOVEMENT</span>'],
    '.intro-grid h2':['ஒரு அமைப்பு.<br><em>பல குரல்கள்.</em>','ONE MOVEMENT.<br><em>MANY VOICES.</em>'],
    '.intro-grid>div>p':['இந்தப் பகுதி இயக்கத்தின் தோற்றம், நோக்கம், வரலாறு மற்றும் பொதுப் பணிகளை அறிமுகப்படுத்தும். உறுதிப்படுத்தப்பட்ட விவரங்கள் கிடைத்ததும் இங்கு வெளியிடப்படும்.','This section introduces the movement’s origins, purpose, history and public work. Verified details will be published here.'],
    '.text-link':['அமைப்பைப் பாருங்கள் <span>↗</span>','Explore the Organisation <span>↗</span>'],
    '.principle-strip':['<span>மக்கள் பங்கேற்பு</span><span>வெளிப்படைத்தன்மை</span><span>பொது பொறுப்பு</span><span>அமைப்பு வளர்ச்சி</span>','<span>Public Participation</span><span>Transparency</span><span>Public Responsibility</span><span>Organisational Growth</span>'],
    '.news-heading h2':['அதிகாரப்பூர்வ<br><em>தகவல்கள்.</em>','OFFICIAL<br><em>UPDATES.</em>'],
    '.news-heading>div>p':['கட்சியின் அதிகாரப்பூர்வ வலைப்பதிவில் வெளியாகும் செய்திகள் இங்கு தானாகப் புதுப்பிக்கப்படும்.','News published on the official blog will automatically appear here.'],
    '.news-source-link':['அதிகாரப்பூர்வ வலைப்பதிவு ↗','Official Blog ↗'],
    '.principles .section-heading h2':['கொள்கைகள் & முயற்சிகள்','POLICIES & INITIATIVES'],
    '.activities .section-heading h2':['களச் செயல்பாடுகள்','ACTIVITIES & GALLERY'],
    '.principles .section-heading p':['அதிகாரப்பூர்வ ஆவணங்கள் மற்றும் பொதுத் திட்டங்கள்.','Official documents and public initiatives.'],
    '.activities .section-heading p':['கூட்டங்கள், மக்கள் சந்திப்புகள் மற்றும் நிகழ்வுகள்.','Meetings, public interactions and events.'],
    '.principle-card:nth-child(1) h3':['கொள்கை ஆவணங்கள்','Policy Documents'],
    '.principle-card:nth-child(1) p':['இயக்கத்தின் கொள்கைகள், நிலைப்பாடுகள் மற்றும் விளக்கங்கள்.','The movement’s principles, positions and explanations.'],
    '.principle-card:nth-child(2) h3':['பொது திட்டங்கள்','Public Initiatives'],
    '.principle-card:nth-child(2) p':['முன்மொழிவுகள், திட்டங்கள் மற்றும் அவற்றின் விவரங்கள்.','Proposals, initiatives and their details.'],
    '.principle-card:nth-child(3) h3':['அறிக்கைகள்','Reports'],
    '.principle-card:nth-child(3) p':['அறிக்கைகள், தீர்மானங்கள் மற்றும் பொதுப் பதிவுகள்.','Reports, resolutions and public records.'],
    '.principle-card small':['விரைவில் வெளியிடப்படும்','Coming soon'],
    '.activity-placeholder strong':['செயல்பாட்டு பதிவுகள் விரைவில்','Activity updates coming soon'],
    '.activity-placeholder p':['கூட்டங்கள், மக்கள் சந்திப்புகள், நிகழ்ச்சிகள் மற்றும் சமூகச் செயல்பாடுகளின் பதிவுகள் இங்கு வெளியிடப்படும்.','Records of meetings, public interactions, events and community activities will be published here.'],
    '.organisation-grid h2':['அமைப்பின்<br><em>கட்டமைப்பு.</em>','ORGANISATIONAL<br><em>STRUCTURE.</em>'],
    '.organisation-grid>div>p':['மாநிலம், மாவட்டம், ஒன்றியம் மற்றும் உள்ளூர் அளவிலான அமைப்பு விவரங்கள் உறுதிசெய்யப்பட்ட பின்னர் இங்கு சேர்க்கப்படும்.','State, district, union and local-level organisational details will be added after verification.'],
    '.org-list>div:nth-child(1) strong':['மாநில அமைப்பு','State Organisation'],
    '.org-list>div:nth-child(2) strong':['மாவட்ட அமைப்பு','District Organisation'],
    '.org-list>div:nth-child(3) strong':['உள்ளூர் அமைப்புகள்','Local Units'],
    '.org-list small':['விவரங்கள் விரைவில்','Details coming soon'],
    '.join-band>div>span':['மக்கள் பங்கேற்பு','PUBLIC PARTICIPATION'],
    '.join-band h2':['இயக்கத்தில் இணைய விரும்புகிறீர்களா?','WOULD YOU LIKE TO JOIN THE MOVEMENT?'],
    '.join-band p':['உறுப்பினர் சேர்க்கை தொடர்பான தகவல்களைப் பாருங்கள்.','Find information about membership.'],
    '.join-band>a':['உறுப்பினர் பக்கம் <span>↗</span>','Membership <span>↗</span>'],
    '.contact h2':['தொடர்பில்<br><em>இருங்கள்.</em>','STAY<br><em>CONNECTED.</em>'],
    '.contact>div>p':['அதிகாரப்பூர்வ தொடர்பு விவரங்கள் உறுதிசெய்யப்பட்டதும் இங்கு வெளியிடப்படும்.','Official contact details will be published here once verified.'],
    '.contact-placeholder strong':['தொடர்பு விவரங்கள் விரைவில் அறிவிக்கப்படும்','Contact details will be announced soon'],
    '.contact-placeholder small':['தவறான அல்லது உறுதிப்படுத்தப்படாத தொடர்பு விவரங்கள் வெளியிடப்படாது.','Unverified contact information will not be published.'],
    '.footer-brand .brand-name small':['அதிகாரப்பூர்வ இணையதளம்','OFFICIAL WEBSITE'],
    '.footer-note':['பெயர் மற்றும் அதிகாரப்பூர்வ அடையாளம் பின்னர் புதுப்பிக்கப்படும்.','The name and official identity will be updated later.'],
    '.copyright':['© <span id="year"></span> மக்கள் இயக்கம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.','© <span id="year"></span> Makkal Iyakkam. All rights reserved.']
  };
  const sectionTags = [
    ['01 <span>இயக்கம் பற்றி</span>','01 <span>ABOUT THE MOVEMENT</span>'],
    ['02 <span>செய்திகள் மற்றும் அறிவிப்புகள்</span>','02 <span>NEWS & ANNOUNCEMENTS</span>'],
    ['03 <span>கொள்கைகள் மற்றும் நோக்கங்கள்</span>','03 <span>PRINCIPLES & OBJECTIVES</span>'],
    ['04 <span>பொதுச் செயல்பாடுகள்</span>','04 <span>PUBLIC ACTIVITIES</span>'],
    ['05 <span>அமைப்பு</span>','05 <span>ORGANISATION</span>'],
    ['06 <span>தொடர்பு</span>','06 <span>CONTACT</span>']
  ];
  const apply = lang => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.language = lang;
    Object.entries(copy).forEach(([selector, values]) => {
      document.querySelectorAll(selector).forEach((node, index) => {
        node.innerHTML = values[lang === 'ta' ? 0 : 1];
      });
    });
    document.querySelectorAll('.section-tag').forEach((node,index) => {
      node.innerHTML = sectionTags[index][lang === 'ta' ? 0 : 1];
    });
    document.querySelectorAll('[data-language]').forEach(button => {
      const active = button.dataset.language === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.title = lang === 'ta' ? 'மக்கள் இயக்கம் | அதிகாரப்பூர்வ இணையதளம்' : 'Makkal Iyakkam | Official Website';
    const nav = document.querySelector('.nav');
    if (nav) nav.setAttribute('aria-label', lang === 'ta' ? 'முக்கிய வழிசெலுத்தல்' : 'Main navigation');
    document.querySelectorAll('.news-card-link').forEach(link => { if (link.firstChild) link.firstChild.textContent = lang === 'ta' ? 'முழுச் செய்தியைப் படிக்க ' : 'Read full story '; });
    const count = document.getElementById('newsCount');
    if (count && count.textContent) { const number = count.textContent.match(/[0-9,]+/); if (number) count.textContent = number[0] + (lang === 'ta' ? ' செய்திகள்' : ' posts'); }
    window.__sgrLanguage = lang;
    try { localStorage.setItem('sgr-language', lang); } catch (_) {}
  };
  document.querySelectorAll('.language-option').forEach(button => {
    button.addEventListener('click', () => apply(button.dataset.language));
  });
  let initial = 'ta';
  try { initial = localStorage.getItem('sgr-language') || 'ta'; } catch (_) {}
  apply(initial);
})();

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
    const callbackName = '__sgrBloggerFeedCallback_' + startIndex + '_' + Math.random().toString(36).slice(2);
    const script = document.createElement('script');
    const timer = window.setTimeout(() => finish(new Error('Feed request timed out')), 18000);
    let settled = false;
    const finish = (error, data) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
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
    return new Intl.DateTimeFormat(window.__sgrLanguage === 'en' ? 'en-IN' : 'ta-IN', {day:'numeric', month:'short', year:'numeric'}).format(date);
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
      .replace(/\/s\d+(?:-c)?\//, '/s1600/')
      .replace(/=s\d+(?:-c)?$/, '=s1600') : '';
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
    const card = document.createElement('a');
    card.className = 'news-card';
    card.href = post.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', (window.__sgrLanguage === 'en' ? 'Read news: ' : 'செய்தியைப் படிக்க: ') + post.title);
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
    const link = document.createElement('span');
    link.className = 'news-card-link';
    link.append(window.__sgrLanguage === 'en' ? 'Read full story ' : 'முழுச் செய்தியைப் படிக்க ');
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
        setStatus(loaded ? loaded + (window.__sgrLanguage === 'en' ? ' posts loaded...' : ' செய்திகள் ஏற்றப்பட்டுள்ளன...') : (window.__sgrLanguage === 'en' ? 'Loading news...' : 'செய்திகள் ஏற்றப்படுகின்றன...'));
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
        setStatus(window.__sgrLanguage === 'en' ? 'There are no posts available right now. Visit the official blog.' : 'தற்போது வலைப்பதிவில் செய்திகள் இல்லை. அதிகாரப்பூர்வ வலைப்பதிவைப் பாருங்கள்.', true);
      } else {
        setStatus(window.__sgrLanguage === 'en' ? 'News updates automatically from the official blog.' : 'அதிகாரப்பூர்வ வலைப்பதிவிலிருந்து செய்திகள் தானாகப் புதுப்பிக்கப்படுகின்றன.');
      }
      countNode.textContent = loaded ? loaded + (window.__sgrLanguage === 'en' ? ' posts' : ' செய்திகள்') : '';
    } catch (error) {
      console.error('Blogger news feed error:', error);
      setStatus(window.__sgrLanguage === 'en' ? 'News could not be loaded. You can visit the official blog directly.' : 'செய்திகளை இப்போது ஏற்ற முடியவில்லை. அதிகாரப்பூர்வ வலைப்பதிவில் நேரடியாகப் பார்க்கலாம்.', true);
      const fallback = document.createElement('a');
      fallback.className = 'news-card-link';
      fallback.href = 'https://pmkoff.blogspot.com/';
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      fallback.textContent = window.__sgrLanguage === 'en' ? 'Open the official blog ↗' : 'PMK அதிகாரப்பூர்வ வலைப்பதிவைத் திறக்க ↗';
      feedNode.appendChild(fallback);
    }
  };

  loadAllPosts();
})();




/* Smooth in-page navigation with sticky-header offset */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'start'});
    if (history.pushState) history.pushState(null, '', hash);
  });
})();


/* Premium but restrained page motion */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let ticking = false;

  const updateProgress = () => {
    const max = root.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty('--sgr-scroll-progress', progress);
    ticking = false;
  };

  const requestProgressUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  };

  updateProgress();
  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate, { passive: true });

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const revealItems = document.querySelectorAll(
    '.intro-grid, .principle-strip, .news-heading, .news-status, .section-heading, .principle-card, .activity-placeholder, .organisation-grid, .join-band, .contact-placeholder'
  );
  revealItems.forEach((item, index) => {
    item.classList.add('sgr-reveal');
    if (item.classList.contains('principle-card')) {
      item.style.setProperty('--sgr-reveal-delay', (index % 3) * 75 + 'ms');
    }
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));

  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = navLinks
    .map(link => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter(item => item.section);

  if (sections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sections.forEach(item => {
          if (item.section === entry.target) item.link.setAttribute('aria-current', 'location');
          else item.link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-22% 0px -62% 0px', threshold: 0 });
    sections.forEach(item => navObserver.observe(item.section));
  }
})();


/* Pointer tilt for cards, and scroll-triggered title mask reveal. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reduceMotion && finePointer) {
    document.querySelectorAll('.principle-card,.news-card,.hero-photo-frame').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - .5) * 9;
        const rotateX = (.5 - y) * 7;
        card.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-3px)';
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
      card.addEventListener('pointercancel', () => {
        card.style.transform = '';
      });
    });
  }

  const titles = document.querySelectorAll('.hero h1,.section h2,.news-heading h2,.principle-card h3,.join-band h2');
  titles.forEach(title => title.classList.add('sgr-title-mask'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    titles.forEach(title => title.classList.add('is-unmasked'));
    return;
  }

  const titleObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-unmasked');
      observer.unobserve(entry.target);
    });
  }, {threshold:0.18,rootMargin:'0px 0px -24px 0px'});

  titles.forEach(title => titleObserver.observe(title));
})();
