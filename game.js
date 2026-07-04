const state = {
  name: 'Rowan',
  handle: '@newtosalem',
  gender: 'guy',
  style: 'clean-cut',
  angle: 'cozy',
  avatar: '👨‍💼',
  stats: {
    Followers: 0,
    'Tourist Pull': 0,
    'Local Trust': 0,
    Reverence: 1,
    Truth: 0,
    Appetite: 3,
    Dread: 0,
    Cringe: 0,
  },
  flags: {},
  clues: [],
  scene: 'move_in',
};

const avatarMap = {
  'guy-clean-cut': '👨‍💼',
  'girl-clean-cut': '👩‍💼',
  'guy-goth': '🧛‍♂️',
  'girl-goth': '🧛‍♀️',
};

const angleBoosts = {
  cozy: { Reverence: 1, 'Local Trust': 1, Cringe: -1 },
  truth: { Truth: 1, Dread: 1 },
  chaos: { 'Tourist Pull': 2, Cringe: 2, 'Local Trust': -1 },
  history: { Reverence: 2, Truth: 1, Followers: -5 },
};

const scenes = {
  move_in: {
    title: 'Move-In Day',
    location: 'Salem Station',
    art: 'harbor-art',
    text: () => [
      `You move to Salem with three suitcases, a ring light, and the private belief that a city can become a personality if you film it correctly.`,
      `You have no job offer. No local friends. No audience. Your TikTok account has exactly <strong>${state.stats.Followers}</strong> followers, which means even your mother has not found it yet.`,
      `The town is bright and clean when you arrive: flower boxes, harbor air, old brick, cheerful broomsticks in shop windows. It looks like possibility had a tourism board.`
    ],
    voices: [
      ['APPETITE', 'Zero followers is not failure. It is origin story.'],
      ['PERFORMANCE', 'Smile like you already belong here. The camera will believe it first.']
    ],
    choices: [
      {
        text: 'Film your arrival as a hopeful first post.',
        effects: { Followers: 8, Appetite: 1, 'Tourist Pull': 1 },
        flags: ['filmed_arrival'],
        next: 'first_post'
      },
      {
        text: 'Put your phone away and walk through town without recording.',
        effects: { Reverence: 1, 'Local Trust': 1, Dread: 1 },
        flags: ['stayed_present'],
        next: 'first_post'
      },
      {
        text: 'Record three takes until the arrival feels effortless.',
        effects: { Followers: 16, Cringe: 1, Appetite: 2, 'Local Trust': -1 },
        flags: ['staged_arrival'],
        next: 'first_post'
      }
    ]
  },

  first_post: {
    title: 'Your First Question',
    location: 'Essex Street',
    art: 'street-art',
    text: () => [
      `You open TikTok on a bench near a shop selling candles, postcards, and broomsticks that look a little too pleased with themselves.`,
      `You type: <em>“Just moved to Salem with 0 followers. I want to learn the real city, not just the tourist version. Where should I go first?”</em>`,
      `You hover over POST. A clean-cut newcomer can look earnest. A goth newcomer can look destined. Either way, Salem is watching to see what you do with the costume.`
    ],
    voices: [
      ['THE ALGORITHM', 'First posts with vulnerability perform 31% better when paired with place-based identity.'],
      ['PIETY', 'Ask as if the city owes you nothing. That would be a beginning.']
    ],
    choices: [
      {
        text: 'Post it sincerely: “I’m here to listen.”',
        effects: { Followers: 5, Reverence: 1, 'Local Trust': 1, Truth: 1 },
        flags: ['sincere_first_post'],
        next: 'comment_flood'
      },
      {
        text: 'Make it hookier: “Can Salem make me famous before Halloween?”',
        effects: { Followers: 45, Cringe: 2, Appetite: 2, 'Tourist Pull': 2, 'Local Trust': -2 },
        flags: ['cringe_first_post'],
        next: 'comment_flood'
      },
      {
        text: 'Make it spooky: “I’m here to find the Salem beneath Salem.”',
        effects: { Followers: 22, Dread: 1, Truth: 1, Appetite: 1 },
        flags: ['spooky_first_post'],
        next: 'comment_flood'
      }
    ]
  },

  comment_flood: {
    title: 'The Comments Arrive',
    location: 'Online',
    art: 'street-art',
    text: () => [
      `At first, nothing. Then one like. Then six. Then strangers start answering like they have been waiting for someone exactly this new.`,
      `<strong>@wickedlocalboy77:</strong> witch city mall bathroom lol<br>
       <strong>@northshorecryptid:</strong> third stall<br>
       <strong>@notyourtourguide:</strong> bring boots<br>
       <strong>@salem_mom_1983:</strong> please do not film people without asking<br>
       <strong>@account_deleted:</strong> not all graves are given grass`,
      `The last comment vanishes before the screen finishes refreshing.`
    ],
    voices: [
      ['WITNESS', 'A joke repeated by many people is no longer only a joke.'],
      ['APPETITE', 'Bathroom content. Disgust plus mystery. The math is excellent.']
    ],
    choices: [
      {
        text: 'Laugh with them and promise to visit the bathroom.',
        effects: { Followers: 60, Cringe: 1, Appetite: 1, 'Tourist Pull': 1 },
        flags: ['accepted_bathroom_dare'],
        next: 'beautiful_salem'
      },
      {
        text: 'Screenshot the deleted comment.',
        effects: { Truth: 2, Dread: 1 },
        flags: ['screenshotted_deleted_comment'],
        clue: 'Screenshot: “not all graves are given grass”',
        next: 'beautiful_salem'
      },
      {
        text: 'Ask, “Wait, why is everyone saying bathroom?”',
        effects: { Dread: 1, 'Local Trust': -1, Followers: 12 },
        flags: ['pushed_bathroom_question'],
        next: 'beautiful_salem'
      }
    ]
  },

  beautiful_salem: {
    title: 'Beautiful Salem',
    location: 'Downtown Salem',
    art: 'harbor-art',
    text: () => [
      `For a while, the game is exactly what it promised to be. Salem shines. Brick sidewalks. Sea air. White steeples. A harbor that looks professionally arranged. Every storefront seems to say: <em>you can be new here</em>.`,
      `The more you film, the more the tourists smile. The more the tourists smile, the more the locals look away.`,
      `You feel the first rule of the city: visitors reward the version of Salem that performs. Locals test whether you can notice what is not performing.`
    ],
    voices: [
      ['PERFORMANCE', 'The town knows its angles. Respect that. Steal them gently.'],
      ['THE REAL YOU', 'You said you wanted to learn the city. You meant you wanted the city to learn you.']
    ],
    choices: [
      {
        text: 'Make a sunny montage: harbor, broomstick, coffee, cobblestones.',
        effects: { Followers: 90, 'Tourist Pull': 2, Appetite: 1 },
        flags: ['sunny_montage'],
        next: 'identity_choices'
      },
      {
        text: 'Ask a shop worker for permission before filming inside.',
        effects: { 'Local Trust': 2, Reverence: 1, Followers: 8 },
        flags: ['asked_permission'],
        next: 'identity_choices'
      },
      {
        text: 'Make a video called “Things Salem Locals Don’t Want Tourists To Know.”',
        effects: { Followers: 180, Cringe: 3, Appetite: 2, 'Tourist Pull': 2, 'Local Trust': -3, Reverence: -1 },
        flags: ['locals_dont_want_video'],
        next: 'identity_choices'
      }
    ]
  },

  identity_choices: {
    title: 'Becoming More Salem',
    location: 'Personal Brand Crisis',
    art: 'street-art',
    text: () => [
      `By afternoon, your feed has opinions about who you should become. Some followers want you cleaner, brighter, more family-friendly. Others want you darker, stranger, more Salem.`,
      `A local barista with a sleeve tattoo says, “You’re trying too hard, but at least you’re trying.” A tourist asks if you can recommend a “real witchy vegan place.”`,
      `Identity arrives as a menu. That should worry you. Instead, it gives you content ideas.`
    ],
    voices: [
      ['APPETITE', 'Become legible. Become marketable. Become whatever gets shared.'],
      ['PIETY', 'A self is not a costume rack. But here you are, reaching.']
    ],
    choices: [
      {
        text: 'Get a small Salem tattoo: a broomstick, tasteful, but visible.',
        effects: { 'Local Trust': 1, Followers: 75, Appetite: 1, Cringe: 1 },
        flags: ['got_tattoo'],
        clue: 'Identity: small broomstick tattoo',
        next: 'mall_exterior'
      },
      {
        text: 'Become vegan and post “Eating my way ethically through Witch City.”',
        effects: { 'Local Trust': 2, Reverence: 1, Followers: 45, 'Tourist Pull': 1 },
        flags: ['became_vegan'],
        clue: 'Identity: vegan Salem era',
        next: 'mall_exterior'
      },
      {
        text: 'Do both: tattoo reveal plus vegan Salem food crawl.',
        effects: { Followers: 160, 'Tourist Pull': 2, 'Local Trust': 1, Cringe: 2, Appetite: 2 },
        flags: ['got_tattoo', 'became_vegan', 'identity_speedrun'],
        clue: 'Identity: tattooed vegan Salem arc',
        next: 'mall_exterior'
      },
      {
        text: 'Refuse the makeover. Learn the city before branding yourself with it.',
        effects: { 'Local Trust': 2, Truth: 1, Reverence: 2, Followers: 4, Appetite: -1 },
        flags: ['refused_makeover'],
        next: 'mall_exterior'
      }
    ]
  },

  mall_exterior: {
    title: 'Witch City Mall',
    location: 'Witch City Mall',
    art: 'mall-art',
    text: () => {
      const localLine = state.stats['Local Trust'] < 0
        ? `A teenager near the entrance recognizes you and says, “Yo, it’s the tourist bait account.” His friends laugh, but they keep watching.`
        : `An older woman holding a grocery bag sees your phone lowered at your side and nods once, as if restraint is the first language you have spoken correctly.`;
      return [
        `The Witch City Mall is not frightening. Not at first. It is worse than frightening: it is disappointing. Empty storefronts. Old tile. A seasonal costume shop with a sun-faded vampire in the window. A food court smell that belongs to a restaurant no longer alive.`,
        localLine,
        `The bathroom sign points down a corridor where the cheerful version of Salem gives up.`
      ];
    },
    voices: [
      ['THE ALGORITHM', 'Dying mall content has strong nostalgia-disgust crossover. Continue.'],
      ['DREAD', 'The building is ordinary. That is the part that does not fit.']
    ],
    choices: [
      {
        text: 'Film the mall entrance ironically.',
        effects: { Followers: 130, Cringe: 2, Appetite: 1, 'Local Trust': -1 },
        flags: ['filmed_mall'],
        next: 'bathroom'
      },
      {
        text: 'Go in without filming.',
        effects: { Truth: 1, Reverence: 1, Dread: 1, 'Local Trust': 1 },
        flags: ['entered_mall_private'],
        next: 'bathroom'
      },
      {
        text: 'Ask a janitor why people keep mentioning the bathroom.',
        effects: { Truth: 1, Dread: 2, 'Local Trust': 1 },
        flags: ['asked_janitor'],
        next: 'bathroom'
      }
    ]
  },

  bathroom: {
    title: 'The Bathroom',
    location: 'Witch City Mall Bathroom',
    art: 'bathroom-art',
    text: () => [
      `The Witch City Mall bathroom is exactly as bad as promised. Not memorably bad. Not theatrically bad. Municipally bad. A place made ugly by everyone agreeing, day after day, that it was not worth improving.`,
      `The light above the sinks flickers with the tired rhythm of an old argument. One stall is locked. One stall has no door. The hand dryer wears the ghost of a peeled-off sticker.`,
      `A smell rises from the drain. Not sewage. Earth. Wet stone. Cold air from a place that has never seen morning.`
    ],
    voices: [
      ['APPETITE', 'Post it. This is gold.'],
      ['PIETY', 'Do not laugh in here.'],
      ['DREAD', 'The air is coming from below.']
    ],
    choices: [
      {
        text: 'Film the bathroom as a joke.',
        effects: { Followers: 1692, Cringe: 3, Appetite: 2, Reverence: -2, 'Local Trust': -2, Dread: 1 },
        flags: ['filmed_bathroom'],
        next: 'apartment_night'
      },
      {
        text: 'Put your phone away and inspect the drain.',
        effects: { Truth: 3, Dread: 3, Reverence: 2, Followers: 0 },
        flags: ['inspected_drain'],
        clue: 'Cold air beneath the bathroom drain',
        next: 'apartment_night'
      },
      {
        text: 'Read the scratches in the mirror.',
        effects: { Truth: 1, Dread: 2, Cringe: -1 },
        flags: ['read_mirror'],
        clue: 'Mirror scratches: “third stall”',
        next: 'apartment_night'
      },
      {
        text: 'Go live and ask your followers what to do next.',
        effects: { Followers: 650, 'Tourist Pull': 3, Cringe: 4, Appetite: 2, 'Local Trust': -3, Reverence: -2, Dread: 2 },
        flags: ['went_live_bathroom'],
        next: 'apartment_night'
      }
    ]
  },

  apartment_night: {
    title: 'One Bar of Service',
    location: 'Your Apartment',
    art: 'night-art',
    text: () => {
      const lines = [
        `That night, your apartment is too quiet. The bright title-screen version of Salem is gone. Outside the window, the streetlamp makes the sidewalk look staged.`,
      ];
      if (state.flags.filmed_bathroom || state.flags.went_live_bathroom) {
        lines.push(`Your bathroom video is moving. Comments multiply faster than you can read them. <strong>“You stood right over them.”</strong> <strong>“Third stall next.”</strong> <strong>“Not all graves are given grass.”</strong>`);
      } else if (state.flags.inspected_drain) {
        lines.push(`You gained no followers from the bathroom. Nothing to post. Nothing to show. But your hands still smell like wet stone, even after washing them twice.`);
      } else {
        lines.push(`You did not get much content. The algorithm is disappointed. The mirror scratches rearrange in your memory anyway.`);
      }
      if (state.flags.got_tattoo) lines.push(`Your new tattoo itches. For a second, the broomstick looks less like a broomstick and more like a key.`);
      if (state.flags.became_vegan) lines.push(`Your vegan Salem food post gets a few kind comments from locals. One of them says: “If you want the real city, learn what not to use.”`);
      lines.push(`Your phone finds one bar of service. Enough.`);
      return lines;
    },
    voices: [
      ['THE ALGORITHM', 'Momentum detected. Return to the source.'],
      ['THE REAL YOU', 'You wanted people to look. Now something is looking back.']
    ],
    choices: [
      {
        text: 'Post a follow-up: “The bathroom is not just a joke.”',
        effects: { Followers: 900, Cringe: 2, Appetite: 2, Truth: 1, 'Local Trust': -2, Dread: 1 },
        flags: ['posted_followup'],
        next: 'chapter_end'
      },
      {
        text: 'Do not post. Search old maps of the mall instead.',
        effects: { Truth: 3, Reverence: 1, Followers: 0, Dread: 1 },
        flags: ['searched_old_maps'],
        clue: 'Old mall map: blank space behind service lavatory',
        next: 'chapter_end'
      },
      {
        text: 'Delete the bathroom footage.',
        effects: { Reverence: 3, 'Local Trust': 1, Appetite: -2, Followers: -100, Dread: 2 },
        flags: ['deleted_footage'],
        next: 'chapter_end'
      }
    ]
  },

  chapter_end: {
    title: 'End of Chapter One',
    location: 'The Joke Has Been Received',
    art: 'night-art',
    text: () => {
      const followers = state.stats.Followers;
      const local = state.stats['Local Trust'];
      const tone = followers > 1500 && local < 0
        ? `You are becoming visible to everyone except the people who might have told you the truth.`
        : local > 3
          ? `You are not famous yet. But Salem has started to answer in quieter ways.`
          : `You are somewhere between being seen and being trusted. Salem has not decided what you are.`;
      return [
        `Chapter One ends with ${followers} followers.`,
        tone,
        `Tomorrow, the comments will ask for the third stall. The locals will pretend not to know why. And beneath the bathroom, if there is a beneath, the cold air will keep rising.`
      ];
    },
    voices: [
      ['WITNESS', 'The joke was a door. You laughed at the handle.'],
      ['DREAD', 'Do not go back alone. You will go back alone.']
    ],
    choices: [
      {
        text: 'Restart Chapter One',
        effects: {},
        reset: true,
        next: 'move_in'
      }
    ]
  }
};

const $ = (id) => document.getElementById(id);

function clampStats() {
  for (const key in state.stats) {
    if (key === 'Followers') state.stats[key] = Math.max(0, Math.round(state.stats[key]));
    else state.stats[key] = Math.max(-5, Math.min(10, state.stats[key]));
  }
}

function applyEffects(effects = {}) {
  Object.entries(effects).forEach(([key, value]) => {
    if (!(key in state.stats)) state.stats[key] = 0;
    state.stats[key] += value;
  });
  clampStats();
}

function addFlags(flags = []) {
  flags.forEach(flag => state.flags[flag] = true);
}

function addClue(clue) {
  if (clue && !state.clues.includes(clue)) state.clues.push(clue);
}

function effectSummary(effects = {}) {
  const entries = Object.entries(effects);
  if (!entries.length) return '';
  return entries.map(([k,v]) => `${v > 0 ? '+' : ''}${v} ${k}`).join(' · ');
}

function renderStats() {
  const list = $('statsList');
  list.innerHTML = '';
  Object.entries(state.stats).forEach(([key, value]) => {
    const row = document.createElement('div');
    row.className = 'stat-row';
    const normalized = key === 'Followers' ? Math.min(100, value / 30) : Math.max(0, Math.min(100, (value + 5) / 15 * 100));
    row.innerHTML = `
      <div class="stat-top"><span>${key}</span><strong>${value}</strong></div>
      <div class="stat-bar"><div class="stat-fill" style="width:${normalized}%"></div></div>
    `;
    list.appendChild(row);
  });
}

function renderClues() {
  const list = $('clueList');
  list.innerHTML = '';
  if (!state.clues.length) {
    const li = document.createElement('li');
    li.textContent = 'No clues yet.';
    list.appendChild(li);
    return;
  }
  state.clues.forEach(clue => {
    const li = document.createElement('li');
    li.textContent = clue;
    list.appendChild(li);
  });
}

function renderProfile() {
  $('avatarIcon').textContent = state.avatar;
  $('profileName').textContent = state.name;
  $('profileHandle').textContent = state.handle;
  $('profileStyle').textContent = `${state.style} ${state.gender} · ${state.angle}`;
}

function renderScene() {
  clampStats();
  const scene = scenes[state.scene];
  $('sceneTitle').textContent = scene.title;
  $('locationLabel').textContent = scene.location;
  $('chapterLabel').textContent = 'Chapter One · Zero Followers';
  $('sceneArt').className = `scene-art ${scene.art || 'harbor-art'}`;

  const text = typeof scene.text === 'function' ? scene.text() : scene.text;
  $('sceneBody').innerHTML = text.map(p => `<p>${p}</p>`).join('');

  $('voiceBox').innerHTML = (scene.voices || []).map(([voice, line]) => `
    <div class="voice"><strong>${voice}</strong><br>${line}</div>
  `).join('');

  const choiceBox = $('choices');
  choiceBox.innerHTML = '';
  scene.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    const summary = effectSummary(choice.effects);
    btn.innerHTML = `${choice.text}${summary ? `<span class="choice-effects">${summary}</span>` : ''}`;
    btn.addEventListener('click', () => choose(choice));
    choiceBox.appendChild(btn);
  });

  renderStats();
  renderClues();
  renderProfile();
}

function choose(choice) {
  if (choice.reset) {
    resetGame();
    return;
  }
  applyEffects(choice.effects);
  addFlags(choice.flags);
  addClue(choice.clue);
  state.scene = choice.next;
  renderScene();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetGame() {
  const preserved = {
    name: state.name,
    handle: state.handle,
    gender: state.gender,
    style: state.style,
    angle: state.angle,
    avatar: state.avatar,
  };
  Object.assign(state, {
    ...preserved,
    stats: {
      Followers: 0,
      'Tourist Pull': 0,
      'Local Trust': 0,
      Reverence: 1,
      Truth: 0,
      Appetite: 3,
      Dread: 0,
      Cringe: 0,
    },
    flags: {},
    clues: [],
    scene: 'move_in',
  });
  applyEffects(angleBoosts[state.angle] || {});
  renderScene();
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(screenId).classList.add('active');
}

function initCreatorControls() {
  document.querySelectorAll('.avatar-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.avatar-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.gender = card.dataset.gender;
      state.style = card.dataset.style;
      state.avatar = avatarMap[`${state.gender}-${state.style}`];
    });
  });
  document.querySelectorAll('.option-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.option-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      state.angle = pill.dataset.angle;
    });
  });
}

$('beginBtn').addEventListener('click', () => showScreen('creatorScreen'));
$('createBtn').addEventListener('click', () => {
  state.name = $('playerName').value.trim() || 'Rowan';
  let handle = $('playerHandle').value.trim() || '@newtosalem';
  if (!handle.startsWith('@')) handle = '@' + handle;
  state.handle = handle;
  resetGame();
  showScreen('gameScreen');
});

initCreatorControls();
