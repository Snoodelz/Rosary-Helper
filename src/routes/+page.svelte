<script>
  import { onMount } from "svelte";
  import { base } from "$app/paths";
  import { createSteps, mysterySets, STORAGE_KEY, suggestedSetByDay } from "$lib/rosary.js";

  const mysteryChoices = [
    { key: "joyful", symbol: "✦", days: "Mon · Sat" },
    { key: "sorrowful", symbol: "✚", days: "Tue · Fri" },
    { key: "glorious", symbol: "☼", days: "Wed · Sun" },
    { key: "luminous", symbol: "◇", days: "Thursday" }
  ];

  let state = { set: suggestedSetByDay(), index: 0, started: false };
  let installPrompt;
  let optionsOpen = false;
  let animationKey = 0;

  $: steps = createSteps(state.set);
  $: safeIndex = Math.min(state.index, steps.length - 1);
  $: current = steps[safeIndex];
  $: decadeMatch = current.bead.match(/Decade (\d)/);
  $: progress = ((safeIndex + 1) / steps.length) * 100;
  $: beadStart = Math.max(0, Math.min(safeIndex - 6, steps.length - 13));
  $: visibleBeads = steps.slice(beadStart, beadStart + 13);
  $: todaySet = suggestedSetByDay();

  onMount(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (mysterySets[saved.set]) {
          state = {
            set: saved.set,
            index: Number.isInteger(saved.index) ? Math.max(0, saved.index) : 0,
            started: saved.started === true
          };
        }
      } catch {
        // Keep the day-based default when stored data is invalid.
      }
    }

    const handleInstallPrompt = (event) => {
      event.preventDefault();
      installPrompt = event;
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register(`${base}/service-worker.js`);
    }

    return () => window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
  });

  function titleCase(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function updateState(patch) {
    state = { ...state, ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function chooseSet(set) {
    updateState({ set, index: 0 });
  }

  function start(set = state.set) {
    updateState({ set, index: 0, started: true });
  }

  function closePrayer() {
    optionsOpen = false;
    updateState({ started: false });
  }

  function reset() {
    optionsOpen = false;
    updateState({ index: 0, started: false });
  }

  function next() {
    if (safeIndex < steps.length - 1) {
      animationKey += 1;
      updateState({ index: safeIndex + 1 });
    }
  }

  function previous() {
    if (safeIndex > 0) updateState({ index: safeIndex - 1 });
  }

  async function install() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  }
</script>

<svelte:head>
  <title>Rosary Companion</title>
</svelte:head>

<main class="app">
  {#if !state.started}
    <div class="view startView">
      <header class="topbar">
        <a class="brand" href={base || "/"} aria-label="Rosary Companion home">
          <span class="brandMark" aria-hidden="true">✦</span>
          <span>Rosary</span>
        </a>
        {#if installPrompt}
          <button class="iconButton" aria-label="Install Rosary Companion" on:click={install}>
            <span aria-hidden="true">↓</span>
          </button>
        {/if}
      </header>

      <section class="welcome">
        <p class="dateLabel">
          {new Intl.DateTimeFormat("en", {
            weekday: "long",
            month: "long",
            day: "numeric"
          }).format(new Date())}
        </p>
        <h1>Make space<br />for <em>prayer.</em></h1>
        <p class="welcomeCopy">A quiet guide through the Holy Rosary, one bead at a time.</p>
      </section>

      <section class="dailyCard" aria-labelledby="dailyTitle">
        <div class="dailyGlow" aria-hidden="true"></div>
        <div class="dailyIcon" aria-hidden="true">✦</div>
        <div class="dailyContent">
          <p>Today’s mysteries</p>
          <h2 id="dailyTitle">{titleCase(todaySet)} Mysteries</h2>
          <span>Suggested for today</span>
        </div>
        <button
          class="roundButton"
          aria-label="Start today’s suggested mysteries"
          on:click={() => start(todaySet)}>→</button
        >
      </section>

      <section class="chooseSection" aria-labelledby="chooseTitle">
        <div class="sectionHeading">
          <h2 id="chooseTitle">Choose mysteries</h2>
          <span>5 decades</span>
        </div>
        <div class="mysteryGrid" role="radiogroup" aria-label="Choose mystery set">
          {#each mysteryChoices as choice}
            <button
              class="mysteryOption {choice.key}"
              role="radio"
              aria-checked={choice.key === state.set}
              tabindex={choice.key === state.set ? 0 : -1}
              on:click={() => chooseSet(choice.key)}
            >
              <span class="mysterySymbol" aria-hidden="true">{choice.symbol}</span>
              <span class="mysteryName">{titleCase(choice.key)}</span>
              <span class="mysteryDays">{choice.days}</span>
            </button>
          {/each}
        </div>
        <p class="visuallyHidden">Suggested for today: {titleCase(todaySet)}.</p>
        <button class="primaryButton" on:click={() => start()}>
          Begin this rosary <span aria-hidden="true">→</span>
        </button>
      </section>
    </div>
  {:else}
    <div class="view prayerView">
      <header class="prayerHeader">
        <button class="iconButton light" aria-label="Return to mystery selection" on:click={closePrayer}
          >←</button
        >
        <div class="prayerHeaderTitle">
          <span>{titleCase(state.set)} mysteries</span>
          <strong>{decadeMatch ? `Decade ${decadeMatch[1]} of 5` : "Opening & closing prayers"}</strong>
        </div>
        <button
          class="iconButton light"
          aria-label="Prayer options"
          aria-expanded={optionsOpen}
          on:click={() => (optionsOpen = !optionsOpen)}>•••</button
        >
      </header>

      <div class="beadRail" aria-hidden="true">
        <div class="beadTrack">
          {#each visibleBeads as _, index}
            {@const absoluteIndex = beadStart + index}
            <span
              class:done={absoluteIndex < safeIndex}
              class:active={absoluteIndex === safeIndex}
              class="bead"
            ></span>
          {/each}
        </div>
      </div>

      <section class="prayerStage">
        <div class="stepPill">{current.bead} · {safeIndex + 1} of {steps.length}</div>
        {#key animationKey}
          <article class:prayer-feedback={animationKey > 0} class="prayer">
            <p class="mysteryKicker">{current.mystery || ""}</p>
            <h1>{current.title}</h1>
            <p class="prayerText">{current.text}</p>
            <div class="mystery">
              {#if current.mystery}
                Mystery: {current.mystery}{current.reflection ? `\n${current.reflection}` : ""}
              {/if}
            </div>
            {#if current.scriptureText}
              <details class="scriptureDetails">
                <summary>
                  {current.scripture
                    ? `Read more from Scripture (${current.scripture})`
                    : "Read more from Scripture"}
                </summary>
                <p>{current.scriptureText}</p>
              </details>
            {/if}
          </article>
        {/key}
      </section>

      {#if optionsOpen}
        <aside class="optionsMenu">
          <button on:click={reset}>Choose another mystery</button>
        </aside>
      {/if}

      <nav class="prayerDock" aria-label="Prayer navigation">
        <button
          class="dockButton secondary"
          aria-label="Previous bead"
          disabled={safeIndex === 0}
          on:click={previous}>←</button
        >
        <div class="progressCenter">
          <strong>{safeIndex + 1} of {steps.length}</strong>
          <div class="progressWrap" aria-hidden="true">
            <div class="progressBar" style:width={`${progress}%`}></div>
          </div>
        </div>
        <button
          class="dockButton primary"
          aria-label="Next bead"
          disabled={safeIndex === steps.length - 1}
          on:click={next}>→</button
        >
      </nav>
    </div>
  {/if}
</main>
