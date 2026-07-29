<script>
  import { base } from "$app/paths";
  import "../app.css";
</script>

<svelte:head>
  <meta
    name="description"
    content="A calm, mobile-first rosary prayer companion you can install and use offline."
  />
  <link rel="manifest" href="{base}/manifest.webmanifest" />
  <link rel="icon" href="{base}/icons/icon-192.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="{base}/icons/icon-192.svg" />
</svelte:head>

<slot />
