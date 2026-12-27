/* FesnuK — Client-side state & helpers (localStorage) */
(function (global) {
  'use strict';

  const KEYS = {
    USERS: 'fesnuk_users_v2',
    SESSION: 'fesnuk_session_v2',
    POSTS: 'fesnuk_posts_v2',
    NOTIFS: 'fesnuk_notifs_v2',
    FRIENDS: 'fesnuk_friends_v2',
    GROUPS: 'fesnuk_groups_v2',
  };

  const AVATAR_COLORS = [
    '#1e90ff',
    '#0284c7',
    '#2563eb',
    '#0f766e',
    '#4f7086',
    '#3b5998',
    '#b45309',
    '#be185d',
  ];

  const COVER_COLORS = [
    'linear-gradient(135deg, #1e90ff 0%, #56b4e9 100%)',
    'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
    'linear-gradient(135deg, #0f766e 0%, #38bdf8 100%)',
    'linear-gradient(135deg, #3b5998 0%, #60a5fa 100%)',
    'linear-gradient(135deg, #4f7086 0%, #7fb5d5 100%)',
  ];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPostText(str) {
    const safe = esc(str);
    return safe.replace(/(^|\s)(#[a-zA-Z0-9_]{2,30})/g, '$1<span class="text-fesnuk-accent font-medium">$2</span>');
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function initials(name) {
    const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function avatarHTML(user, sizePx, extraClass) {
    const size = sizePx || 40;
    const name = (user && (user.name || user.username)) || 'Pengguna';
    const color = (user && user.avatarColor) || '#4f7086';
    const src = user && user.avatarUrl;
    const fontSize = Math.max(11, Math.round(size * 0.37));
    const cls = extraClass ? ' ' + extraClass : '';
    const init = esc(initials(name));

    if (src) {
      return (
        '<span class="relative inline-flex shrink-0 rounded-full overflow-hidden items-center justify-center text-white font-semibold select-none ring-1 ring-black/5' +
        cls +
        '" style="width:' +
        size +
        'px;height:' +
        size +
        'px;background:' +
        esc(color) +
        ';font-size:' +
        fontSize +
        'px;">' +
        '<span aria-hidden="true">' +
        init +
        '</span>' +
        '<img src="' +
        esc(src) +
        '" alt="' +
        esc(name) +
        '" class="absolute inset-0 w-full h-full object-cover" onerror="this.style.display=\'none\'">' +
        '</span>'
      );
    }

    return (
      '<span class="inline-flex shrink-0 rounded-full items-center justify-center text-white font-semibold select-none ring-1 ring-black/5' +
      cls +
      '" style="width:' +
      size +
      'px;height:' +
      size +
      'px;background:' +
      esc(color) +
      ';font-size:' +
      fontSize +
      'px;">' +
      init +
      '</span>'
    );
  }

  function timeAgo(ts) {
    const diff = Math.max(0, Date.now() - Number(ts || 0));
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return 'Baru saja';
    const min = Math.floor(sec / 60);
    if (min < 60) return min + ' mnt lalu';
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr + ' jam lalu';
    const day = Math.floor(hr / 24);
    if (day < 30) return day + ' hari lalu';
    const d = new Date(ts);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function seedIfNeeded() {
    const now = Date.now();
    if (!localStorage.getItem(KEYS.USERS)) {
      writeJSON(KEYS.USERS, [
        {
          id: 'u_andi',
          username: 'andi_pratama',
          name: 'Andi Pratama',
          password: 'password123',
          bio: 'Suka ngopi sore, moto langit, dan ngobrol santai.',
          location: 'Bandung',
          avatarColor: '#1e90ff',
          coverColor: COVER_COLORS[0],
          avatarUrl: '',
          joinedAt: now - 86400000 * 42,
        },
        {
          id: 'u_funix',
          username: 'Funix92',
          name: 'Funix92',
          password: 'password123',
          bio: 'Ngopi dulu baru ngoding.',
          location: 'Bandung',
          avatarColor: '#4f7086',
          coverColor: COVER_COLORS[4],
          avatarUrl: 'https://picsum.photos/seed/user1/120/120',
          joinedAt: now - 86400000 * 30,
        },
        {
          id: 'u_budi',
          username: 'budi_santoso',
          name: 'Budi Santoso',
          password: 'password123',
          bio: 'Suka motret jalanan dan jalan sore keliling kota.',
          location: 'Yogyakarta',
          avatarColor: '#0f766e',
          coverColor: COVER_COLORS[2],
          avatarUrl: 'https://picsum.photos/seed/kontak1/120/120',
          joinedAt: now - 86400000 * 21,
        },
        {
          id: 'u_sari',
          username: 'sari_w',
          name: 'Sari Wulandari',
          password: 'password123',
          bio: 'Desain antarmuka yang bersih, nyaman, dan mudah dipakai.',
          location: 'Surabaya',
          avatarColor: '#be185d',
          coverColor: COVER_COLORS[1],
          avatarUrl: 'https://picsum.photos/seed/sari99/120/120',
          joinedAt: now - 86400000 * 14,
        },
        {
          id: 'u_rizky',
          username: 'rizky_p',
          name: 'Rizky Pratama',
          password: 'password123',
          bio: 'Kolektor keyboard mekanikal dan penggemar musik lo-fi.',
          location: 'Jakarta',
          avatarColor: '#b45309',
          coverColor: COVER_COLORS[3],
          avatarUrl: 'https://picsum.photos/seed/rizky77/120/120',
          joinedAt: now - 86400000 * 10,
        },
        {
          id: 'u_nadia',
          username: 'nadia_k',
          name: 'Nadia Kusuma',
          password: 'password123',
          bio: 'Pecinta buku fiksi dan hujan di sore hari.',
          location: 'Malang',
          avatarColor: '#0284c7',
          coverColor: COVER_COLORS[0],
          avatarUrl: 'https://picsum.photos/seed/nadia55/120/120',
          joinedAt: now - 86400000 * 6,
        },
      ]);
    }

    if (!localStorage.getItem(KEYS.POSTS)) {
      writeJSON(KEYS.POSTS, [
        {
          id: 'p_1',
          authorId: 'u_funix',
          text: 'Salam kenal semuanya! Cuaca hari ini adem banget cocok buat nongkrong sambil ngobrol santai. #santai #bandung',
          imageUrl: 'https://picsum.photos/seed/post1/720/420',
          groupId: 'g_santai',
          createdAt: now - 3600000 * 2,
          likes: ['u_budi', 'u_sari', 'u_nadia'],
          shares: 1,
          comments: [
            {
              id: 'c_1',
              authorId: 'u_budi',
              text: 'Salam kenal juga! Di Jogja juga lagi cerah nih.',
              createdAt: now - 3600000 * 1.4,
            },
          ],
        },
        {
          id: 'p_2',
          authorId: 'u_budi',
          text: 'Sore ini langit biru banget, enak buat jalan kaki sambil bawa kamera atau beresin bacaan yang sempat tertunda. #sore #yogyakarta',
          imageUrl: '',
          groupId: 'g_lokal',
          createdAt: now - 3600000 * 5.5,
          likes: ['u_sari', 'u_andi'],
          shares: 0,
          comments: [],
        },
        {
          id: 'p_3',
          authorId: 'u_sari',
          text: 'Catatan kecil buat yang lagi belajar desain web: kurangi warna berlebih, perhatikan jarak antar elemen, dan pakai kontras teks yang jelas. Tampilan langsung terasa jauh lebih nyaman. #desain #webdev',
          imageUrl: 'https://picsum.photos/seed/minimaldesk/720/420',
          groupId: 'g_web',
          createdAt: now - 86400000,
          likes: ['u_funix', 'u_rizky', 'u_budi', 'u_andi'],
          shares: 3,
          comments: [
            {
              id: 'c_2',
              authorId: 'u_rizky',
              text: 'Setuju banget, yang rapi dan simpel malah tahan lama dilihatnya.',
              createdAt: now - 3600000 * 18,
            },
            {
              id: 'c_3',
              authorId: 'u_nadia',
              text: 'Simpan dulu ah buat referensi tugas kuliah!',
              createdAt: now - 3600000 * 12,
            },
          ],
        },
        {
          id: 'p_4',
          authorId: 'u_nadia',
          text: 'Ada rekomendasi kedai kopi yang tenang buat baca buku di akhir pekan? Boleh banget share di komentar ya. #kopi #rekomendasi',
          imageUrl: '',
          groupId: 'g_santai',
          createdAt: now - 86400000 * 2,
          likes: ['u_andi', 'u_budi'],
          shares: 1,
          comments: [],
        },
      ]);
    }

    if (!localStorage.getItem(KEYS.FRIENDS)) {
      writeJSON(KEYS.FRIENDS, {
        u_andi: ['u_funix', 'u_budi', 'u_sari'],
      });
    }

    if (!localStorage.getItem(KEYS.GROUPS)) {
      writeJSON(KEYS.GROUPS, [
        {
          id: 'g_santai',
          name: 'Obrolan Santai',
          desc: 'Tempat nyapa, cerita harian, dan kenalan baru tanpa ribet.',
          color: '#1e90ff',
          members: ['u_andi', 'u_funix', 'u_budi', 'u_nadia'],
        },
        {
          id: 'g_web',
          name: 'Belajar Web Bareng',
          desc: 'Diskusi HTML, CSS, JavaScript, dan desain antarmuka.',
          color: '#0f766e',
          members: ['u_andi', 'u_sari', 'u_rizky'],
        },
        {
          id: 'g_lokal',
          name: 'Info & Sekitar',
          desc: 'Berbagi rekomendasi tempat, foto sore, dan kabar sekitar.',
          color: '#0284c7',
          members: ['u_budi', 'u_funix', 'u_nadia'],
        },
      ]);
    }

    if (!localStorage.getItem(KEYS.NOTIFS)) {
      writeJSON(KEYS.NOTIFS, [
        {
          id: 'n_1',
          userId: 'u_andi',
          text: 'Sari Wulandari membagikan tips baru di Belajar Web Bareng.',
          createdAt: now - 3600000 * 3,
          read: false,
        },
      ]);
    }
  }

  function getUsers() {
    seedIfNeeded();
    return readJSON(KEYS.USERS, []);
  }

  function saveUsers(users) {
    return writeJSON(KEYS.USERS, users);
  }

  function getUserById(id) {
    return getUsers().find((u) => u.id === id) || null;
  }

  function findUserByUsername(username) {
    const clean = String(username || '').trim().toLowerCase();
    return getUsers().find((u) => u.username.toLowerCase() === clean) || null;
  }

  function getSessionUser() {
    seedIfNeeded();
    const sid = localStorage.getItem(KEYS.SESSION) || sessionStorage.getItem(KEYS.SESSION);
    if (!sid) return null;
    return getUserById(sid);
  }

  function setSession(userId, remember) {
    if (remember === false) {
      localStorage.removeItem(KEYS.SESSION);
      sessionStorage.setItem(KEYS.SESSION, userId);
    } else {
      sessionStorage.removeItem(KEYS.SESSION);
      localStorage.setItem(KEYS.SESSION, userId);
    }
  }

  function clearSession() {
    localStorage.removeItem(KEYS.SESSION);
    sessionStorage.removeItem(KEYS.SESSION);
  }

  function createUser(data) {
    const users = getUsers();
    const cleanUsername = String(data.username || '').trim();
    if (findUserByUsername(cleanUsername)) {
      return { ok: false, error: 'Username sudah dipakai.' };
    }
    const user = {
      id: uid('u'),
      username: cleanUsername,
      name: String(data.name || cleanUsername).trim(),
      password: String(data.password || ''),
      bio: String(data.bio || '').trim(),
      location: String(data.location || '').trim(),
      avatarColor: data.avatarColor || AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      coverColor: data.coverColor || COVER_COLORS[0],
      avatarUrl: String(data.avatarUrl || '').trim(),
      joinedAt: Date.now(),
    };
    users.push(user);
    if (!saveUsers(users)) {
      return { ok: false, error: 'Penyimpanan penuh. Coba gunakan foto berukuran lebih kecil.' };
    }

    addNotification(user.id, 'Akun berhasil dibuat. Selamat datang di FesnuK!');
    const friendsMap = readJSON(KEYS.FRIENDS, {});
    friendsMap[user.id] = ['u_funix', 'u_budi'];
    writeJSON(KEYS.FRIENDS, friendsMap);

    setSession(user.id, true);
    return { ok: true, user };
  }

  function updateUser(userId, patch) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) return { ok: false, error: 'Pengguna tidak ditemukan.' };

    if (patch.username !== undefined) {
      const clean = String(patch.username).trim();
      const dup = users.find(
        (u) => u.id !== userId && u.username.toLowerCase() === clean.toLowerCase()
      );
      if (dup) return { ok: false, error: 'Username sudah dipakai akun lain.' };
      users[idx].username = clean;
    }
    if (patch.name !== undefined) users[idx].name = String(patch.name).trim();
    if (patch.bio !== undefined) users[idx].bio = String(patch.bio).trim();
    if (patch.location !== undefined) users[idx].location = String(patch.location).trim();
    if (patch.avatarColor !== undefined) users[idx].avatarColor = patch.avatarColor;
    if (patch.coverColor !== undefined) users[idx].coverColor = patch.coverColor;
    if (patch.avatarUrl !== undefined) users[idx].avatarUrl = String(patch.avatarUrl).trim();
    if (patch.password !== undefined) users[idx].password = String(patch.password);

    if (!saveUsers(users)) {
      return { ok: false, error: 'Penyimpanan penuh. Coba gambar berukuran lebih kecil.' };
    }
    return { ok: true, user: users[idx] };
  }

  function getPosts() {
    seedIfNeeded();
    return readJSON(KEYS.POSTS, []).sort((a, b) => b.createdAt - a.createdAt);
  }

  function savePosts(posts) {
    return writeJSON(KEYS.POSTS, posts);
  }

  function getFriends(userId) {
    seedIfNeeded();
    const map = readJSON(KEYS.FRIENDS, {});
    return Array.isArray(map[userId]) ? map[userId] : [];
  }

  function toggleFriend(userId, targetId) {
    const map = readJSON(KEYS.FRIENDS, {});
    const list = Array.isArray(map[userId]) ? map[userId] : [];
    const idx = list.indexOf(targetId);
    let added = false;
    if (idx === -1) {
      list.push(targetId);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    map[userId] = list;
    writeJSON(KEYS.FRIENDS, map);
    return added;
  }

  function getGroups() {
    seedIfNeeded();
    return readJSON(KEYS.GROUPS, []);
  }

  function toggleGroupMember(groupId, userId) {
    const groups = getGroups();
    const g = groups.find((x) => x.id === groupId);
    if (!g) return false;
    const idx = g.members.indexOf(userId);
    let joined = false;
    if (idx === -1) {
      g.members.push(userId);
      joined = true;
    } else {
      g.members.splice(idx, 1);
    }
    writeJSON(KEYS.GROUPS, groups);
    return joined;
  }

  function getNotifications(userId) {
    seedIfNeeded();
    return readJSON(KEYS.NOTIFS, [])
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function addNotification(userId, text) {
    if (!userId) return;
    const all = readJSON(KEYS.NOTIFS, []);
    all.unshift({
      id: uid('n'),
      userId,
      text: String(text || ''),
      createdAt: Date.now(),
      read: false,
    });
    writeJSON(KEYS.NOTIFS, all.slice(0, 60));
  }

  function markNotificationsRead(userId) {
    const all = readJSON(KEYS.NOTIFS, []);
    let changed = false;
    for (const n of all) {
      if (n.userId === userId && !n.read) {
        n.read = true;
        changed = true;
      }
    }
    if (changed) writeJSON(KEYS.NOTIFS, all);
  }

  function clearNotifications(userId) {
    const all = readJSON(KEYS.NOTIFS, []).filter((n) => n.userId !== userId);
    writeJSON(KEYS.NOTIFS, all);
  }

  function fileToDataURL(file, maxSize) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('File harus berupa gambar.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Gambar tidak valid.'));
        img.onload = () => {
          const cap = maxSize || 760;
          let w = img.width;
          let h = img.height;
          if (w > cap || h > cap) {
            if (w >= h) {
              h = Math.round((h * cap) / w);
              w = cap;
            } else {
              w = Math.round((w * cap) / h);
              h = cap;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL('image/jpeg', 0.82));
          } catch {
            reject(new Error('Gagal memproses gambar.'));
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  global.FesnuK = {
    AVATAR_COLORS,
    COVER_COLORS,
    esc,
    formatPostText,
    uid,
    initials,
    avatarHTML,
    timeAgo,
    seedIfNeeded,
    getUsers,
    getUserById,
    findUserByUsername,
    getSessionUser,
    setSession,
    clearSession,
    createUser,
    updateUser,
    getPosts,
    savePosts,
    getFriends,
    toggleFriend,
    getGroups,
    toggleGroupMember,
    getNotifications,
    addNotification,
    markNotificationsRead,
    clearNotifications,
    fileToDataURL,
  };
})(window);
