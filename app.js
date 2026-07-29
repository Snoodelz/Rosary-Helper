const STORAGE_KEY = "rosary-companion-state-v1";

const mysterySets = {
  joyful: [
    {
      name: "The Annunciation",
      scripture: "Luke 1:26-38",
      fruit: "Humility",
      meditation: "See Mary's trust as she says yes to God's will."
    },
    {
      name: "The Visitation",
      scripture: "Luke 1:39-56",
      fruit: "Love of neighbor",
      meditation: "Walk with Mary in service and charity to Elizabeth."
    },
    {
      name: "The Nativity",
      scripture: "Luke 2:1-20",
      fruit: "Poverty of spirit",
      meditation: "Adore Jesus in the manger with gratitude and wonder."
    },
    {
      name: "The Presentation",
      scripture: "Luke 2:22-38",
      fruit: "Obedience",
      meditation: "Offer your life to God with Mary and Joseph."
    },
    {
      name: "The Finding in the Temple",
      scripture: "Luke 2:41-52",
      fruit: "Zeal for God",
      meditation: "Seek Jesus with perseverance when you feel distant."
    }
  ],
  sorrowful: [
    {
      name: "The Agony in the Garden",
      scripture: "Matthew 26:36-46",
      fruit: "Contrition",
      meditation: "Stay with Jesus in His sorrow and surrender."
    },
    {
      name: "The Scourging at the Pillar",
      scripture: "John 19:1",
      fruit: "Purity",
      meditation: "Contemplate Christ's wounds and ask for inner healing."
    },
    {
      name: "The Crowning with Thorns",
      scripture: "Matthew 27:27-31",
      fruit: "Moral courage",
      meditation: "Honor Christ mocked as king; choose truth over pride."
    },
    {
      name: "The Carrying of the Cross",
      scripture: "Luke 23:26-32",
      fruit: "Patience",
      meditation: "Walk with Jesus under the cross; offer your burdens."
    },
    {
      name: "The Crucifixion",
      scripture: "Luke 23:33-46",
      fruit: "Perseverance in love",
      meditation: "Stand at Calvary and receive Christ's mercy."
    }
  ],
  glorious: [
    {
      name: "The Resurrection",
      scripture: "John 20:1-18",
      fruit: "Faith",
      meditation: "Rejoice in the risen Lord and new life in Him."
    },
    {
      name: "The Ascension",
      scripture: "Acts 1:6-11",
      fruit: "Hope",
      meditation: "Set your heart on heaven while serving on earth."
    },
    {
      name: "The Descent of the Holy Spirit",
      scripture: "Acts 2:1-13",
      fruit: "Zeal",
      meditation: "Ask the Holy Spirit to renew your courage and gifts."
    },
    {
      name: "The Assumption",
      scripture: "Revelation 12:1",
      fruit: "Grace of a holy death",
      meditation: "Look to Mary as mother and model of trust."
    },
    {
      name: "The Coronation of Mary",
      scripture: "Revelation 12:1",
      fruit: "Devotion to Mary",
      meditation: "Honor Mary as queen who leads us to Jesus."
    }
  ],
  luminous: [
    {
      name: "The Baptism of Jesus",
      scripture: "Matthew 3:13-17",
      fruit: "Openness to the Holy Spirit",
      meditation: "Remember your baptism and identity in Christ."
    },
    {
      name: "The Wedding at Cana",
      scripture: "John 2:1-11",
      fruit: "Trust in Mary's intercession",
      meditation: "Hear Mary say: do whatever He tells you."
    },
    {
      name: "The Proclamation of the Kingdom",
      scripture: "Mark 1:14-15",
      fruit: "Repentance",
      meditation: "Receive Christ's call to conversion and mercy."
    },
    {
      name: "The Transfiguration",
      scripture: "Luke 9:28-36",
      fruit: "Desire for holiness",
      meditation: "Gaze on Christ's glory and listen to Him."
    },
    {
      name: "The Institution of the Eucharist",
      scripture: "Luke 22:14-20",
      fruit: "Eucharistic devotion",
      meditation: "Thank Jesus for giving Himself as living bread."
    }
  ]
};

const prayers = {
  signOfCross: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
  apostlesCreed:
    "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead.\n\nI believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
  ourFather:
    "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
  hailMary:
    "Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
  gloryBe:
    "Glory be to the Father, and to the Son, and to the Holy Spirit: as it was in the beginning, is now, and ever shall be, world without end. Amen.",
  fatima:
    "O my Jesus, forgive us our sins, save us from the fires of hell; lead all souls to heaven, especially those who are most in need of thy mercy.",
  hailHolyQueen:
    "Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.",
  closingPrayer:
    "Let us pray. O God, whose only begotten Son, by his life, death, and resurrection, has purchased for us the rewards of eternal life. Grant, we beseech thee, that meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen."
};

const scriptureReadMore = {
  "The Annunciation":
    "The angel Gabriel greets Mary and tells her she will conceive Jesus by the Holy Spirit. Mary asks how this can be, then offers her free and total yes: \"Let it be done to me according to your word.\" In this mystery, rest in trustful obedience to God.",
  "The Visitation":
    "Mary quickly visits Elizabeth, and John the Baptist leaps in Elizabeth's womb. Elizabeth blesses Mary for believing God's promise, and Mary responds with the Magnificat, praising God's mercy. Pray for joyful charity and readiness to serve.",
  "The Nativity":
    "Jesus is born in Bethlehem and laid in a manger because there is no room at the inn. Angels announce good news to shepherds, who come in haste and adore the child. Meditate on God's humility and nearness to the poor.",
  "The Presentation":
    "Mary and Joseph present Jesus in the temple according to the Law. Simeon recognizes Him as the light for all nations and foretells that a sword will pierce Mary's soul. Offer your life to God with faithful obedience.",
  "The Finding in the Temple":
    "After three days of searching, Mary and Joseph find Jesus teaching in the temple. He reveals His deep union with the Father while returning home in obedience. Ask for perseverance in seeking Christ and wisdom to listen.",
  "The Agony in the Garden":
    "In Gethsemane, Jesus is sorrowful unto death and prays, \"Not my will, but yours be done.\" He asks the disciples to watch with Him, yet they fall asleep. Bring your fears to God and ask for surrender in trials.",
  "The Scourging at the Pillar":
    "Jesus is condemned and brutally scourged by soldiers. He silently accepts suffering out of love for sinners and for the healing of the world. Pray for purity, healing, and mercy for all who suffer violence.",
  "The Crowning with Thorns":
    "Soldiers mock Jesus as king, placing thorns on His head and striking Him. In humiliation, Christ reveals the truth of divine kingship rooted in love, not power. Ask for humility and courage when mocked or misunderstood.",
  "The Carrying of the Cross":
    "Jesus carries the cross toward Calvary, weakened yet steadfast. Simon helps carry it, and faithful followers remain near in compassion. Offer your daily burdens in union with Christ and pray for strength to endure.",
  "The Crucifixion":
    "Jesus is nailed to the cross and forgives His persecutors. He entrusts Mary and John to one another, then gives His life for the salvation of the world. Stand at the foot of the cross and receive His mercy.",
  "The Resurrection":
    "On the third day, the tomb is found empty and Christ appears alive to His disciples. Death is conquered and hope is restored to all creation. Pray for faith in God's victory even in darkness.",
  "The Ascension":
    "Jesus blesses His disciples and ascends to the Father, promising the Holy Spirit. The disciples return with joy, ready for mission. Ask for hope in heaven and fidelity to your vocation on earth.",
  "The Descent of the Holy Spirit":
    "At Pentecost, the Holy Spirit comes upon Mary and the apostles with wind and fire. Fear is transformed into bold witness and unity in the Church. Pray for the Spirit's gifts in your words, decisions, and service.",
  "The Assumption":
    "The Church contemplates Mary taken body and soul into heavenly glory by God's grace. Her Assumption reveals the destiny prepared for the faithful in Christ. Entrust your life and death to God with confidence.",
  "The Coronation of Mary":
    "Mary is honored as Queen of Heaven because she perfectly followed Christ. Her queenship is maternal, always leading souls to her Son. Ask for deeper devotion to Mary and greater love for Jesus.",
  "The Baptism of Jesus":
    "Jesus enters the Jordan, though sinless, to fulfill all righteousness. The Father declares Him beloved Son and the Spirit descends like a dove. Remember your baptismal identity and ask for renewal in grace.",
  "The Wedding at Cana":
    "At Mary's intercession, Jesus performs His first sign by turning water into wine. The disciples begin to believe more deeply in Him. Bring your needs to Mary and trust Christ's transforming power.",
  "The Proclamation of the Kingdom":
    "Jesus announces: \"Repent, and believe in the Gospel.\" He preaches, heals, and calls people into conversion, mercy, and communion with God. Pray for repentance and courage to live the Gospel daily.",
  "The Transfiguration":
    "On the mountain, Jesus is transfigured in glory before Peter, James, and John. The Father's voice commands: \"Listen to him.\" Ask for a contemplative heart that listens to Christ and seeks holiness.",
  "The Institution of the Eucharist":
    "At the Last Supper, Jesus gives His Body and Blood under bread and wine. He commands: \"Do this in memory of me,\" establishing the Eucharist as perpetual gift. Pray for reverence, gratitude, and love for the Mass."
};

function suggestedSetByDay(date = new Date()) {
  const day = date.getDay();
  if (day === 0 || day === 3) return "glorious";
  if (day === 1 || day === 6) return "joyful";
  if (day === 2 || day === 5) return "sorrowful";
  return "luminous";
}

function createSteps(setKey) {
  const mysteries = mysterySets[setKey];
  const steps = [
    { bead: "Crucifix", title: "Sign of the Cross", text: prayers.signOfCross },
    { bead: "Crucifix", title: "Apostles' Creed", text: prayers.apostlesCreed },
    { bead: "Large bead", title: "Our Father", text: prayers.ourFather },
    { bead: "Small bead", title: "Hail Mary (for faith)", text: prayers.hailMary },
    { bead: "Small bead", title: "Hail Mary (for hope)", text: prayers.hailMary },
    { bead: "Small bead", title: "Hail Mary (for charity)", text: prayers.hailMary },
    { bead: "Connector", title: "Glory Be", text: prayers.gloryBe }
  ];

  for (let d = 0; d < 5; d++) {
    const mystery = mysteries[d];
    const scriptureText = scriptureReadMore[mystery.name] || "";
    const reflection = [
      `${mystery.name} (${mystery.scripture})`,
      `Fruit: ${mystery.fruit}`,
      mystery.meditation
    ].join("\n");
    steps.push({
      bead: `Decade ${d + 1} announcement`,
      title: `Announce the ${ordinal(d + 1)} Mystery`,
      text: `Take a moment to contemplate: ${mystery.name}.`,
      mystery: mystery.name,
      reflection,
      scripture: mystery.scripture,
      scriptureText
    });
    steps.push({
      bead: `Decade ${d + 1} large bead`,
      title: "Our Father",
      text: prayers.ourFather,
      mystery: mystery.name,
      reflection,
      scripture: mystery.scripture,
      scriptureText
    });
    for (let i = 0; i < 10; i++) {
      steps.push({
        bead: `Decade ${d + 1} small bead ${i + 1}`,
        title: "Hail Mary",
        text: prayers.hailMary,
        mystery: mystery.name,
        reflection,
        scripture: mystery.scripture,
        scriptureText
      });
    }
    steps.push({
      bead: `Decade ${d + 1} connector`,
      title: "Glory Be",
      text: prayers.gloryBe,
      mystery: mystery.name,
      reflection,
      scripture: mystery.scripture,
      scriptureText
    });
    steps.push({
      bead: `Decade ${d + 1} connector`,
      title: "Fatima Prayer",
      text: prayers.fatima,
      mystery: mystery.name,
      reflection,
      scripture: mystery.scripture,
      scriptureText
    });
  }

  steps.push({ bead: "Pendant", title: "Hail Holy Queen", text: prayers.hailHolyQueen });
  steps.push({ bead: "Pendant", title: "Closing Prayer", text: prayers.closingPrayer });
  steps.push({ bead: "Crucifix", title: "Sign of the Cross", text: prayers.signOfCross });

  return steps;
}

const el = {
  startView: document.getElementById("startView"),
  prayerView: document.getElementById("prayerView"),
  set: document.getElementById("mysterySet"),
  start: document.getElementById("startBtn"),
  hint: document.getElementById("mysteryHint"),
  mysteryOptions: [...document.querySelectorAll(".mysteryOption")],
  todayLabel: document.getElementById("todayLabel"),
  dailyTitle: document.getElementById("dailyTitle"),
  dailyStart: document.getElementById("dailyStartBtn"),
  stepMeta: document.getElementById("stepMeta"),
  mysteryKicker: document.getElementById("mysteryKicker"),
  headerSet: document.getElementById("headerSet"),
  headerDecade: document.getElementById("headerDecade"),
  beadTrack: document.getElementById("beadTrack"),
  title: document.getElementById("prayerTitle"),
  text: document.getElementById("prayerText"),
  mysteryText: document.getElementById("mysteryText"),
  scriptureDetails: document.getElementById("scriptureDetails"),
  scriptureSummary: document.getElementById("scriptureSummary"),
  scriptureBody: document.getElementById("scriptureBody"),
  prayerCard: document.querySelector(".prayer"),
  progressText: document.getElementById("progressText"),
  progressBar: document.getElementById("progressBar"),
  next: document.getElementById("nextBtn"),
  prev: document.getElementById("prevBtn"),
  reset: document.getElementById("resetBtn"),
  closePrayer: document.getElementById("closePrayerBtn"),
  more: document.getElementById("moreBtn"),
  optionsMenu: document.getElementById("optionsMenu"),
  install: document.getElementById("installBtn")
};

let deferredInstallPrompt;
let state = loadState();
let steps = createSteps(state.set);

function loadState() {
  const fallback = { set: suggestedSetByDay(), index: 0, started: false };
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (!mysterySets[parsed.set]) return fallback;
    const index = Number.isInteger(parsed.index) ? parsed.index : 0;
    return {
      set: parsed.set,
      index: Math.max(0, index),
      started: parsed.started === true
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  el.startView.hidden = state.started;
  el.prayerView.hidden = !state.started;

  const total = steps.length;
  const safeIndex = Math.min(state.index, total - 1);
  state.index = safeIndex;
  const current = steps[safeIndex];
  const suggested = suggestedSetByDay();
  const decadeMatch = current.bead.match(/Decade (\d)/);

  el.set.value = state.set;
  el.hint.textContent = `Suggested for today: ${titleCase(suggestedSetByDay())}.`;
  el.todayLabel.textContent = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());
  el.dailyTitle.textContent = `${titleCase(suggested)} Mysteries`;
  el.mysteryOptions.forEach((option) => {
    const selected = option.dataset.set === state.set;
    option.setAttribute("aria-checked", String(selected));
    option.tabIndex = selected ? 0 : -1;
  });
  el.stepMeta.textContent = `${current.bead} · ${safeIndex + 1} of ${total}`;
  el.headerSet.textContent = `${titleCase(state.set)} mysteries`;
  el.headerDecade.textContent = decadeMatch ? `Decade ${decadeMatch[1]} of 5` : "Opening & closing prayers";
  el.mysteryKicker.textContent = current.mystery || "";
  el.title.textContent = current.title;
  el.text.textContent = current.text;
  el.mysteryText.textContent = current.mystery
    ? `Mystery: ${current.mystery}${current.reflection ? `\n${current.reflection}` : ""}`
    : "";
  if (current.scriptureText) {
    el.scriptureDetails.hidden = false;
    el.scriptureSummary.textContent = current.scripture
      ? `Read more from Scripture (${current.scripture})`
      : "Read more from Scripture";
    el.scriptureBody.textContent = current.scriptureText;
  } else {
    el.scriptureDetails.hidden = true;
    el.scriptureDetails.open = false;
    el.scriptureBody.textContent = "";
  }
  el.progressText.textContent = `${safeIndex + 1} of ${total}`;
  el.progressBar.style.width = `${((safeIndex + 1) / total) * 100}%`;
  renderBeads(safeIndex, total);

  el.prev.disabled = safeIndex === 0;
  el.next.disabled = safeIndex === total - 1;
}

function renderBeads(activeIndex, total) {
  const visibleCount = 13;
  const start = Math.max(0, Math.min(activeIndex - 6, total - visibleCount));
  const end = Math.min(total, start + visibleCount);
  el.beadTrack.replaceChildren();
  for (let index = start; index < end; index++) {
    const bead = document.createElement("span");
    bead.className = `bead${index < activeIndex ? " done" : ""}${index === activeIndex ? " active" : ""}`;
    el.beadTrack.appendChild(bead);
  }
}

function titleCase(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function ordinal(n) {
  if (n === 1) return "First";
  if (n === 2) return "Second";
  if (n === 3) return "Third";
  if (n === 4) return "Fourth";
  return "Fifth";
}

function restartAnimation(node, className) {
  if (!node) return;
  node.classList.remove(className);
  void node.offsetWidth;
  node.classList.add(className);
}

function triggerNextFeedback() {
  restartAnimation(el.next, "next-feedback");
  restartAnimation(el.prayerCard, "prayer-feedback");
  setTimeout(() => {
    el.next.classList.remove("next-feedback");
    el.prayerCard?.classList.remove("prayer-feedback");
  }, 320);
}

el.set.addEventListener("change", () => {
  state.set = el.set.value;
  state.index = 0;
  steps = createSteps(state.set);
  saveState();
  render();
});

el.mysteryOptions.forEach((option) => {
  option.addEventListener("click", () => {
    el.set.value = option.dataset.set;
    el.set.dispatchEvent(new Event("change"));
  });
});

el.start.addEventListener("click", () => {
  state.started = true;
  state.index = 0;
  steps = createSteps(state.set);
  saveState();
  render();
});

el.dailyStart.addEventListener("click", () => {
  state.set = suggestedSetByDay();
  state.started = true;
  state.index = 0;
  steps = createSteps(state.set);
  saveState();
  render();
});

el.next.addEventListener("click", () => {
  if (state.index < steps.length - 1) state.index += 1;
  saveState();
  render();
  triggerNextFeedback();
});

el.prev.addEventListener("click", () => {
  if (state.index > 0) state.index -= 1;
  saveState();
  render();
});

el.reset.addEventListener("click", () => {
  state.index = 0;
  state.started = false;
  saveState();
  render();
});

el.closePrayer.addEventListener("click", () => {
  state.started = false;
  saveState();
  el.optionsMenu.hidden = true;
  render();
});

el.more.addEventListener("click", () => {
  const willOpen = el.optionsMenu.hidden;
  el.optionsMenu.hidden = !willOpen;
  el.more.setAttribute("aria-expanded", String(willOpen));
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  el.install.hidden = false;
});

el.install.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  el.install.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}

render();
