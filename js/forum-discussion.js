/**
 * js/forum-discussion.js
 * Forum Discussion Page — MediHub
 * Handles: post rendering, create post, likes, comments,
 *           reposts, bookmarks, follow, and toast notifications.
 */

/* ══════════════════════════════════════════════════════════
   CURRENT USER (from auth.js localStorage)
   ══════════════════════════════════════════════════════════ */
function getForumUser() {
  try {
    const user = JSON.parse(localStorage.getItem('medihub_currentUser'));
    if (user) return user;
  } catch (_) {}
  return { name: 'John Davis', role: 'Community Member', avatar: '' };
}

/* ══════════════════════════════════════════════════════════
   POSTS DATA MODEL
   ══════════════════════════════════════════════════════════ */
const POSTS = [
  {
    id: 'p1',
    author: {
      name: 'Dr. Sarah Wilson',
      role: 'Verified Doctor',
      badgeClass: 'fd-badge-doctor',
      badgeLabel: 'Verified Doctor',
      avatarColor: '#3374FF',
      avatarInitial: 'SW',
      avatarImg: 'assets/avatars/sarah-wilson.jpg',
    },
    time: '1 min ago',
    mediaBadge: '📋 MediHub Expert',
    content: `Important update for patients managing hypertension: recent studies confirm that consistent sleep deprivation (under 6 hours nightly) can increase systolic blood pressure by up to 10 mmHg over time. This is often overlooked in treatment plans. What lifestyle factors are your patients bringing up most often in relation to blood pressure control? Please discuss alongside medication.`,
    quote: `Blood pressure naturally dips 10–20% during sleep. Disrupted sleep patterns can significantly elevate cardiovascular risk over the long term, independent of daytime hypertension control.`,
    tags: ['#hypertension', '#cardiovascular', '#sleep', '#lifestyle'],
    likes: 289, comments: 47, reposts: 12, bookmarks: 8, views: '3.2k',
    replies: [
      {
        id: 'r1',
        author: { name: 'Dr. Sarah Wilson', role: 'Health Expert', badgeClass: 'fd-badge-doctor', badgeLabel: 'Verified Doctor', avatarColor: '#3374FF', avatarInitial: 'SW', avatarImg: 'assets/avatars/sarah-wilson.jpg' },
        time: '3 min ago',
        content: `Totally agree on Sodium reduction! It needs to be culturally adapted for Indonesian patients — soy sauce and salted fish are daily staples that make standard dietary advice very hard to follow.`,
      }
    ],
    hiddenRepliesCount: 10,
  },
  {
    id: 'p2',
    author: {
      name: 'Alex Thompson',
      role: 'Community Member',
      badgeClass: 'fd-badge-member',
      badgeLabel: 'Community Member',
      avatarColor: '#F59E0B',
      avatarInitial: 'AT',
      avatarImg: 'assets/avatars/alex-thompson.jpg',
    },
    time: '15 min ago',
    mediaBadge: null,
    content: `I've been taking Metformin 500mg for Type 2 Diabetes for 3 weeks now and experiencing nausea almost every morning. My doctor said it's normal at first but it's been really affecting my work. Is this something others have gone through? When does it usually get better? Should I take it with food? 🤔`,
    quote: null,
    tags: ['#Diabetes', '#Metformin', '#Metformin', '#Type2Diabetes'],
    likes: 36, comments: 23, reposts: 5, bookmarks: 3, views: '146',
    replies: [
      {
        id: 'r2',
        author: { name: 'Dr. Emily Roberts', role: 'Verified Doctor', badgeClass: 'fd-badge-doctor', badgeLabel: 'Verified Doctor', avatarColor: '#22C55E', avatarInitial: 'ER', avatarImg: 'assets/avatars/emily-roberts.jpg' },
        time: '9 min ago',
        content: `Yes, side effects are very common with Metformin — they typically peak in weeks 1–4. Key tips: always take it with a meal (not before), start the smallest dose, and drink plenty of water. Enteric formulations reduce nausea significantly. If it persists beyond 4 weeks, ask your doctor about switching. You're doing great by persisting! 💪`,
      }
    ],
    hiddenRepliesCount: 12,
  },
  {
    id: 'p3',
    author: {
      name: 'Linda Ramirez, PharmD',
      role: 'Verified Pharmacist',
      badgeClass: 'fd-badge-pharmacist',
      badgeLabel: 'Verified Pharmacist',
      avatarColor: '#059669',
      avatarInitial: 'LR',
      avatarImg: 'assets/avatars/linda-ramirez.jpg',
    },
    time: '45 min ago',
    mediaBadge: '⚠️ Drug Interaction Alert',
    content: `⚠️ Drug Interaction Alert: Two common combinations to avoid — Ibuprofen + Warfarin significantly increases bleeding risk. Also, taking antacids within 2 hours of Levothyroxine (Thyroid medication) reduces absorption by up to 60%. Always tell your pharmacist ALL medications you're taking — including supplements and traditional herbal remedies.`,
    quote: null,
    tags: ['#DrugAlert', '#MedSafe', '#MedSafety', '#Pharmacy'],
    likes: 68, comments: 31, reposts: 11, bookmarks: 14, views: '918',
    replies: [],
    hiddenRepliesCount: 0,
  },
  {
    id: 'p4',
    author: {
      name: 'Aisha Patel',
      role: 'Community Member',
      badgeClass: 'fd-badge-member',
      badgeLabel: 'Community Member',
      avatarColor: '#8B5CF6',
      avatarInitial: 'AP',
      avatarImg: 'assets/avatars/aisha-patel.jpg',
    },
    time: '2 hrs ago',
    mediaBadge: null,
    content: `My 7-year-old has had a persistent dry cough for 13 days now. Not eating well, active but tired post-meal but I'm worried. Could this be early-stage asthma? When a cough in children warrants further investigation beyond just observation? I'm looking for guidance from parents or doctors who've been through this 🙏`,
    quote: null,
    tags: ['#Pediatrics', '#ChildHealth', '#Asthma'],
    likes: 201, comments: 79, reposts: 21, bookmarks: 19, views: '376',
    replies: [
      {
        id: 'r3',
        author: { name: 'Dr. James Wilson', role: 'Verified Doctor', badgeClass: 'fd-badge-doctor', badgeLabel: 'Verified Doctor', avatarColor: '#3374FF', avatarInitial: 'JW', avatarImg: 'assets/avatars/james-wilson.jpg' },
        time: 'Just now',
        content: `Post-viral cough is fairly common in children — very common. Watch specifically for nighttime-predominant cough, exercise-induced wheeze, or cough that responds to bronchodilators. If any appear, call for peak flow measurement or a bronchodilator trial. Otherwise, keep monitoring; happy to consult if you're concerned! 👋`,
      }
    ],
    hiddenRepliesCount: 22,
  },
];

/* ══════════════════════════════════════════════════════════
   CONTRIBUTORS DATA
   ══════════════════════════════════════════════════════════ */
const CONTRIBUTORS = [
  { id: 'c1', name: 'Dr. Alexander Thomas', role: 'Verified Doctor', sub: '4.5k answers', avatarColor: '#3374FF', avatarInitial: 'AT', avatarImg: 'assets/avatars/alex-thomas.jpg', badgeClass: 'fd-badge-doctor', badgeLabel: 'Verified Doctor' },
  { id: 'c2', name: 'Linda Ramirez, PharmD', role: 'Verified Pharmacist', sub: '2.1k answers', avatarColor: '#059669', avatarInitial: 'LR', avatarImg: 'assets/avatars/linda-ramirez.jpg', badgeClass: 'fd-badge-pharmacist', badgeLabel: 'Verified Pharmacist' },
  { id: 'c3', name: 'Maria Garcia', role: 'Top Member', sub: '1.8k posts', avatarColor: '#F59E0B', avatarInitial: 'MG', avatarImg: 'assets/avatars/maria-garcia.jpg', badgeClass: 'fd-badge-member', badgeLabel: 'Community Member' },
  { id: 'c4', name: 'Dr. Emily Roberts', role: 'Verified Doctor', sub: '3.2k answers', avatarColor: '#22C55E', avatarInitial: 'ER', avatarImg: 'assets/avatars/emily-roberts.jpg', badgeClass: 'fd-badge-doctor', badgeLabel: 'Verified Doctor' },
];

/* ══════════════════════════════════════════════════════════
   TRENDING TOPICS DATA
   ══════════════════════════════════════════════════════════ */
const TRENDING = [
  { tag: '#DiabetesManagement', count: '4,832 posts' },
  { tag: '#MentalHealth', count: '3,451 posts' },
  { tag: '#Hypertension', count: '2,901 posts' },
  { tag: '#WomensHealth', count: '2,210 posts' },
  { tag: '#Nutrition', count: '1,984 posts' },
];

/* ══════════════════════════════════════════════════════════
   TOPIC PILLS DATA
   ══════════════════════════════════════════════════════════ */
const TOPICS = [
  { label: 'Fitness',    cls: 'fd-topic-pill-blue' },
  { label: 'Symptoms',   cls: 'fd-topic-pill-green' },
  { label: 'Medicines',  cls: 'fd-topic-pill-amber' },
  { label: 'Vaccines',   cls: 'fd-topic-pill-purple' },
  { label: 'Pediatrics', cls: 'fd-topic-pill-pink' },
  { label: 'Allergy',    cls: 'fd-topic-pill-teal' },
  { label: 'Sleep',      cls: 'fd-topic-pill-blue' },
  { label: 'Diet',       cls: 'fd-topic-pill-green' },
];

/* ══════════════════════════════════════════════════════════
   STATE — bookmarks, follows, likes
   ══════════════════════════════════════════════════════════ */
function getBookmarks()  { try { return JSON.parse(localStorage.getItem('medihub_bookmarks')  || '{}'); } catch { return {}; } }
function getFollowing()  { try { return JSON.parse(localStorage.getItem('medihub_following')  || '{}'); } catch { return {}; } }
function getLikes()      { try { return JSON.parse(localStorage.getItem('medihub_likes')      || '{}'); } catch { return {}; } }

function saveBookmarks(b) { localStorage.setItem('medihub_bookmarks', JSON.stringify(b)); }
function saveFollowing(f)  { localStorage.setItem('medihub_following', JSON.stringify(f)); }
function saveLikes(l)      { localStorage.setItem('medihub_likes', JSON.stringify(l)); }

/* ══════════════════════════════════════════════════════════
   TOAST
   ══════════════════════════════════════════════════════════ */
function showToast(msg) {
  const toast = document.getElementById('fdToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */
function formatCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'k';
  return n.toString();
}

function avatarHTML(a, cls, sizeClass) {
  const img = a.avatarImg
    ? `<img src="${a.avatarImg}" alt="${a.name}" onerror="this.style.display='none'" />`
    : '';
  const style = a.avatarImg ? '' : `style="background:${a.avatarColor}"`;
  const initial = a.avatarImg ? '' : a.avatarInitial;
  return `<div class="${cls} ${sizeClass || ''}" ${style}>${img}${initial}</div>`;
}

/* ══════════════════════════════════════════════════════════
   RENDER: Single Reply
   ══════════════════════════════════════════════════════════ */
function renderReply(reply) {
  const a = reply.author;
  return `
    <div class="fd-reply" id="reply-${reply.id}">
      <div class="fd-reply-author">
        ${avatarHTML(a, 'fd-reply-avatar')}
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="fd-reply-name">${a.name}</span>
            <span class="fd-badge ${a.badgeClass}">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              ${a.badgeLabel}
            </span>
            <span style="font-size:11px;color:#9CA3AF;margin-left:auto;">${reply.time}</span>
          </div>
          <div class="fd-reply-body">${reply.content}</div>
        </div>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════════════════════
   RENDER: Single Post
   ══════════════════════════════════════════════════════════ */
function renderPost(post, bookmarks, likes) {
  const a = post.author;
  const isLiked     = !!likes[post.id];
  const isBookmarked = !!bookmarks[post.id];
  const likeCount    = post.likes + (isLiked ? 1 : 0);

  const mediaBadgeHTML = post.mediaBadge
    ? `<div class="fd-post-media-badge">${post.mediaBadge}</div>`
    : '';

  const quoteHTML = post.quote
    ? `<div class="fd-post-quote">${post.quote}</div>`
    : '';

  const tagsHTML = post.tags.length
    ? `<div class="fd-tags">${post.tags.map(t => `<span class="fd-tag">${t}</span>`).join('')}</div>`
    : '';

  const repliesHTML = post.replies.map(renderReply).join('');
  const viewMoreHTML = post.hiddenRepliesCount > 0
    ? `<button class="fd-view-more-replies">View ${post.hiddenRepliesCount} more replies
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
       </button>`
    : '';

  return `
    <article class="fd-post" id="post-${post.id}" aria-label="Forum post by ${a.name}">
      <!-- Author Row -->
      <div class="fd-post-author">
        ${avatarHTML(a, 'fd-post-avatar')}
        <div class="fd-author-info">
          <div class="fd-author-name-row">
            <span class="fd-author-name">${a.name}</span>
            <span class="fd-badge ${a.badgeClass}">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              ${a.badgeLabel}
            </span>
          </div>
          <div class="fd-author-role">${a.role}</div>
        </div>
        <span class="fd-post-time">${post.time}</span>
      </div>

      <!-- Body -->
      ${mediaBadgeHTML}
      <div class="fd-post-body">${post.content}${quoteHTML}</div>
      ${tagsHTML}

      <!-- Action Bar -->
      <div class="fd-post-actions">
        <button class="fd-action-btn ${isLiked ? 'liked' : ''}" id="like-${post.id}" onclick="toggleLike('${post.id}')" aria-label="Like post">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="${isLiked ? '#EF4444' : 'none'}" stroke="${isLiked ? '#EF4444' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span id="like-count-${post.id}">${formatCount(likeCount)}</span>
        </button>
        <button class="fd-action-btn" onclick="toggleComment('${post.id}')" aria-label="Comment">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span id="comment-count-${post.id}">${formatCount(post.comments)}</span>
        </button>
        <button class="fd-action-btn" id="repost-${post.id}" onclick="doRepost('${post.id}')" aria-label="Repost">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
          <span id="repost-count-${post.id}">${formatCount(post.reposts)}</span>
        </button>
        <button class="fd-action-btn ${isBookmarked ? 'bookmarked' : ''}" id="bookmark-${post.id}" onclick="toggleBookmark('${post.id}')" aria-label="Bookmark">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
        <div class="fd-views-count">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          ${post.views}
        </div>
      </div>

      <!-- Comment Section (hidden by default) -->
      <div class="fd-comments" id="comments-${post.id}">
        <div class="fd-comment-input-row">
          ${avatarHTML(getForumUser(), 'fd-create-avatar')}
          <input
            type="text"
            class="fd-comment-input"
            id="comment-input-${post.id}"
            placeholder="Write a comment..."
            onkeydown="if(event.key==='Enter') submitComment('${post.id}')"
          />
          <button class="fd-comment-submit" onclick="submitComment('${post.id}')">Reply</button>
        </div>
        <div id="replies-${post.id}">
          ${repliesHTML}
        </div>
        ${viewMoreHTML}
      </div>
    </article>
  `;
}

/* ══════════════════════════════════════════════════════════
   RENDER: Contributors
   ══════════════════════════════════════════════════════════ */
function renderContributors() {
  const following = getFollowing();
  const container = document.getElementById('fdContributors');
  if (!container) return;

  container.innerHTML = CONTRIBUTORS.map(c => {
    const isFollowing = !!following[c.id];
    return `
      <div class="fd-contributor">
        ${avatarHTML(c, 'fd-contrib-avatar')}
        <div class="fd-contrib-info">
          <div class="fd-contrib-name">${c.name}</div>
          <div class="fd-contrib-role">
            <span class="fd-badge ${c.badgeClass}" style="font-size:9.5px;padding:1px 6px;">${c.badgeLabel}</span>
          </div>
          <div class="fd-contrib-role" style="margin-top:2px;">${c.sub}</div>
        </div>
        <button
          class="fd-follow-btn ${isFollowing ? 'following' : ''}"
          id="follow-${c.id}"
          onclick="toggleFollow('${c.id}')"
        >${isFollowing ? 'Following' : 'Follow'}</button>
      </div>
    `;
  }).join('');
}

/* ══════════════════════════════════════════════════════════
   RENDER: Feed
   ══════════════════════════════════════════════════════════ */
function renderFeed() {
  const container = document.getElementById('fdPostsContainer');
  if (!container) return;
  const bookmarks = getBookmarks();
  const likes     = getLikes();
  container.innerHTML = POSTS.map(p => renderPost(p, bookmarks, likes)).join('');
}

/* ══════════════════════════════════════════════════════════
   ACTION: Like
   ══════════════════════════════════════════════════════════ */
function toggleLike(postId) {
  const likes = getLikes();
  const post  = POSTS.find(p => p.id === postId);
  if (!post) return;

  if (likes[postId]) {
    delete likes[postId];
  } else {
    likes[postId] = true;
  }
  saveLikes(likes);

  const btn       = document.getElementById(`like-${postId}`);
  const countEl   = document.getElementById(`like-count-${postId}`);
  const isLiked   = !!likes[postId];
  const count     = post.likes + (isLiked ? 1 : 0);

  if (btn) {
    btn.classList.toggle('liked', isLiked);
    const svg = btn.querySelector('svg');
    if (svg) {
      svg.setAttribute('fill', isLiked ? '#EF4444' : 'none');
      svg.setAttribute('stroke', isLiked ? '#EF4444' : 'currentColor');
    }
  }
  if (countEl) countEl.textContent = formatCount(count);
}

/* ══════════════════════════════════════════════════════════
   ACTION: Repost
   ══════════════════════════════════════════════════════════ */
function doRepost(postId) {
  const post = POSTS.find(p => p.id === postId);
  if (!post) return;
  post.reposts++;
  const countEl = document.getElementById(`repost-count-${postId}`);
  if (countEl) countEl.textContent = formatCount(post.reposts);
  const btn = document.getElementById(`repost-${postId}`);
  if (btn) btn.classList.add('reposted');
  showToast('✅ Reposted successfully!');
}

/* ══════════════════════════════════════════════════════════
   ACTION: Bookmark
   ══════════════════════════════════════════════════════════ */
function toggleBookmark(postId) {
  const bookmarks = getBookmarks();
  if (bookmarks[postId]) {
    delete bookmarks[postId];
    showToast('Bookmark removed');
  } else {
    bookmarks[postId] = true;
    showToast('🔖 Post saved to bookmarks!');
  }
  saveBookmarks(bookmarks);

  const btn = document.getElementById(`bookmark-${postId}`);
  if (btn) {
    const isBookmarked = !!bookmarks[postId];
    btn.classList.toggle('bookmarked', isBookmarked);
    const svg = btn.querySelector('svg');
    if (svg) svg.setAttribute('fill', isBookmarked ? 'currentColor' : 'none');
  }
}

/* ══════════════════════════════════════════════════════════
   ACTION: Toggle Comment Section
   ══════════════════════════════════════════════════════════ */
function toggleComment(postId) {
  const section = document.getElementById(`comments-${postId}`);
  if (!section) return;
  section.classList.toggle('open');
  if (section.classList.contains('open')) {
    const input = document.getElementById(`comment-input-${postId}`);
    if (input) input.focus();
  }
}

/* ══════════════════════════════════════════════════════════
   ACTION: Submit Comment
   ══════════════════════════════════════════════════════════ */
function submitComment(postId) {
  const input   = document.getElementById(`comment-input-${postId}`);
  const text    = input ? input.value.trim() : '';
  if (!text) return;

  const post    = POSTS.find(p => p.id === postId);
  const user    = getForumUser();
  const replyId = 'r' + Date.now();

  const newReply = {
    id: replyId,
    author: {
      name: user.name,
      role: 'Community Member',
      badgeClass: 'fd-badge-member',
      badgeLabel: 'Community Member',
      avatarColor: '#3374FF',
      avatarInitial: user.name.charAt(0).toUpperCase(),
      avatarImg: '',
    },
    time: 'Just now',
    content: text,
  };

  if (post) post.replies.push(newReply);

  // Append new reply to the DOM
  const repliesContainer = document.getElementById(`replies-${postId}`);
  if (repliesContainer) {
    const div = document.createElement('div');
    div.innerHTML = renderReply(newReply);
    repliesContainer.appendChild(div.firstElementChild);
  }

  // Update comment count
  if (post) post.comments++;
  const countEl = document.getElementById(`comment-count-${postId}`);
  if (countEl && post) countEl.textContent = formatCount(post.comments);

  if (input) input.value = '';
  showToast('💬 Comment posted!');
}

/* ══════════════════════════════════════════════════════════
   ACTION: Follow
   ══════════════════════════════════════════════════════════ */
function toggleFollow(contributorId) {
  const following = getFollowing();
  if (following[contributorId]) {
    delete following[contributorId];
  } else {
    following[contributorId] = true;
  }
  saveFollowing(following);

  const btn         = document.getElementById(`follow-${contributorId}`);
  const isFollowing = !!following[contributorId];
  if (btn) {
    btn.textContent = isFollowing ? 'Following' : 'Follow';
    btn.classList.toggle('following', isFollowing);
  }
  showToast(isFollowing ? '✅ Following!' : 'Unfollowed');
}

/* ══════════════════════════════════════════════════════════
   ACTION: Create New Post
   ══════════════════════════════════════════════════════════ */
function createPost() {
  const textarea = document.getElementById('fdCreateTextarea');
  const text     = textarea ? textarea.value.trim() : '';
  if (!text) { showToast('⚠️ Please write something before posting.'); return; }

  const user = getForumUser();

  const newPost = {
    id:     'p' + Date.now(),
    author: {
      name:         user.name,
      role:         user.role || 'Community Member',
      badgeClass:   'fd-badge-member',
      badgeLabel:   'Community Member',
      avatarColor:  '#3374FF',
      avatarInitial: user.name.charAt(0).toUpperCase(),
      avatarImg:    '',
    },
    time:              'Just now',
    mediaBadge:        null,
    content:           text,
    quote:             null,
    tags:              [],
    likes:             0,
    comments:          0,
    reposts:           0,
    bookmarks:         0,
    views:             '0',
    replies:           [],
    hiddenRepliesCount: 0,
  };

  POSTS.unshift(newPost);

  const container = document.getElementById('fdPostsContainer');
  if (container) {
    const div = document.createElement('div');
    div.innerHTML = renderPost(newPost, getBookmarks(), getLikes());
    const firstChild = div.firstElementChild;
    firstChild.style.animation = 'fd-fade-in 0.4s ease both';
    container.prepend(firstChild);
  }

  if (textarea) textarea.value = '';
  showToast('🎉 Post published!');
}

/* ══════════════════════════════════════════════════════════
   RENDER: Left Sidebar User Info
   ══════════════════════════════════════════════════════════ */
function renderUserSidebar() {
  const user = getForumUser();

  const nameEl = document.getElementById('fdSidebarName');
  const roleEl = document.getElementById('fdSidebarRole');
  const avatarEl = document.getElementById('fdSidebarAvatar');

  if (nameEl) nameEl.textContent = user.name;
  if (roleEl) roleEl.textContent = user.role || 'Community Member';
  if (avatarEl) {
    avatarEl.textContent = user.name.charAt(0).toUpperCase();
    if (user.avatar) {
      avatarEl.innerHTML = `<img src="${user.avatar}" alt="${user.name}" onerror="this.style.display='none'" />`;
    }
  }

  // Create post avatar
  const createAvatar = document.getElementById('fdCreateAvatar');
  if (createAvatar) createAvatar.textContent = user.name.charAt(0).toUpperCase();

  // Navbar profile
  const navName  = document.getElementById('fdNavProfileName');
  const navInit  = document.getElementById('fdNavProfileInitial');
  if (navName)  navName.textContent  = user.name;
  if (navInit)  navInit.textContent  = user.name.charAt(0).toUpperCase();
}

/* ══════════════════════════════════════════════════════════
   RENDER: Trending Topics
   ══════════════════════════════════════════════════════════ */
function renderTrending() {
  const el = document.getElementById('fdTrending');
  if (!el) return;
  el.innerHTML = TRENDING.map((t, i) => `
    <li class="fd-trending-item">
      <div class="fd-trend-rank">${i + 1}</div>
      <div class="fd-trend-info">
        <span class="fd-trend-tag">${t.tag}</span>
        <span class="fd-trend-count">${t.count}</span>
      </div>
    </li>
  `).join('');
}

/* ══════════════════════════════════════════════════════════
   RENDER: Topics Cloud
   ══════════════════════════════════════════════════════════ */
function renderTopics() {
  const el = document.getElementById('fdTopics');
  if (!el) return;
  el.innerHTML = TOPICS.map(t =>
    `<span class="fd-topic-pill ${t.cls}" onclick="showToast('Filtering: ${t.label}')">${t.label}</span>`
  ).join('');
}

/* ══════════════════════════════════════════════════════════
   NAVBAR: Hamburger + Dropdown
   ══════════════════════════════════════════════════════════ */
function initNavbar() {
  const hamburger  = document.getElementById('fdHamburger');
  const mobileNav  = document.getElementById('fdMobileNav');
  const profileBtn = document.getElementById('fdProfileBtn');
  const profileMenu = document.getElementById('fdProfileMenu');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }

  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', e => { e.stopPropagation(); profileMenu.classList.toggle('open'); });
    document.addEventListener('click', () => profileMenu.classList.remove('open'));
  }

  const logoutBtn = document.getElementById('fdLogoutBtn');
  const mobileLogout = document.getElementById('fdMobileLogout');

  const doLogout = () => {
    if (typeof logoutUser === 'function') logoutUser();
    else { localStorage.removeItem('medihub_isLoggedIn'); localStorage.removeItem('medihub_currentUser'); window.location.href = 'index.html'; }
  };
  if (logoutBtn)    logoutBtn.addEventListener('click', doLogout);
  if (mobileLogout) mobileLogout.addEventListener('click', doLogout);
}

/* ══════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderUserSidebar();
  renderFeed();
  renderTrending();
  renderTopics();
  renderContributors();
  initNavbar();
});
