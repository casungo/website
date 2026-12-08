<script lang="ts">
  import { getNestedValue, type UiTranslationKey } from "@i18n/utils";
  import type { Artist, NowPlayingData, Track } from "@lib/spotify-types";
  import Icon from "@iconify/svelte";
  import { onDestroy, onMount, tick } from "svelte";
  import { fly } from "svelte/transition";

  let { translations, defaultTranslations } = $props<{
    translations: Record<string, unknown>;
    defaultTranslations: Record<string, unknown>;
  }>();

  let nowPlaying = $state<NowPlayingData | null>(null);
  let isLoading = $state(true);
  let isDropdownOpen = $state(false);
  let fetchFailed = $state(false);
  let toastMessage = $state<string | null>(null);
  let currentProgressMs = $state(0);
  let toggleButton: HTMLButtonElement;
  let dialog: HTMLDivElement;

  let isPlaying = $derived(nowPlaying?.IsUserListeningToSomething ?? false);
  let artists: Artist[] = $derived(nowPlaying?.NowPlayingArtists ?? []);
  let recentTracks: Track[] = $derived(nowPlaying?.recentTracks ?? []);
  let songDuration = $derived(nowPlaying?.NowPlayingDuration ?? 0);
  let progressPercentage = $derived(songDuration > 0 ? (currentProgressMs / songDuration) * 100 : 0);

  const POLLING_RATE_MS = 15_000;
  let pollingInterval: number | undefined;
  let toastTimeout: number | undefined;
  let progressAnimationId: number | undefined;
  let playbackReceivedAt = -Infinity;
  let pendingRequest: AbortController | undefined;

  function t(key: UiTranslationKey): string {
    return getNestedValue(translations, key) ?? getNestedValue(defaultTranslations, key) ?? key;
  }

  function formatTime(ms: number) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function clearToast() {
    clearTimeout(toastTimeout);
    toastTimeout = undefined;
    toastMessage = null;
  }

  function showToast(message: string) {
    clearToast();
    toastMessage = message;
    toastTimeout = window.setTimeout(clearToast, 5000);
  }

  function stopProgressAnimation() {
    if (progressAnimationId !== undefined) {
      cancelAnimationFrame(progressAnimationId);
      progressAnimationId = undefined;
    }
  }

  function updateProgress(data: NowPlayingData) {
    stopProgressAnimation();
    if (!(data.IsUserListeningToSomething && typeof data.NowPlayingProgress === "number" && typeof data.NowPlayingDuration === "number" && data.NowPlayingDuration > 0)) {
      currentProgressMs = 0;
      return;
    }

    const { NowPlayingProgress, NowPlayingDuration } = data;
    const animate = () => {
      currentProgressMs = Math.min(NowPlayingProgress + performance.now() - playbackReceivedAt, NowPlayingDuration);
      progressAnimationId = currentProgressMs < NowPlayingDuration ? requestAnimationFrame(animate) : undefined;
    };
    animate();
  }

  async function fetchNowPlaying() {
    if (pendingRequest || document.visibilityState === "hidden") return;

    const request = new AbortController();
    pendingRequest = request;
    try {
      const response = await fetch("/api/spotifynowplaying.json", { signal: request.signal });
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);

      const data: NowPlayingData = await response.json();
      if (request.signal.aborted) return;
      if (data.error) throw new Error(data.error);

      if (fetchFailed && isDropdownOpen && dialog?.contains(document.activeElement)) dialog.focus();
      nowPlaying = data;
      playbackReceivedAt = performance.now();
      fetchFailed = false;
      clearToast();
      if (isDropdownOpen && document.visibilityState === "visible") updateProgress(data);
    } catch (error) {
      if (request.signal.aborted) return;
      console.error(error);
      if (!fetchFailed) showToast(t("nowPlaying.errorToast"));
      fetchFailed = true;
      nowPlaying = null;
      stopProgressAnimation();
    } finally {
      if (pendingRequest === request) {
        pendingRequest = undefined;
        isLoading = false;
      }
    }
  }

  function startPolling() {
    if (pollingInterval !== undefined || document.visibilityState === "hidden") return;

    if (nowPlaying) updateProgress(nowPlaying);
    if (!fetchFailed && performance.now() - playbackReceivedAt >= POLLING_RATE_MS) void fetchNowPlaying();
    pollingInterval = window.setInterval(fetchNowPlaying, POLLING_RATE_MS);
  }

  function stopPolling() {
    clearInterval(pollingInterval);
    pollingInterval = undefined;
    stopProgressAnimation();
  }

  function handleVisibilityChange() {
    if (document.visibilityState === "hidden") {
      stopPolling();
    } else if (isDropdownOpen) {
      startPolling();
    } else if (isLoading) {
      void fetchNowPlaying();
    }
  }

  function closeDropdown() {
    isDropdownOpen = false;
    stopPolling();
  }

  async function toggleDropdown() {
    if (isDropdownOpen) {
      closeDropdown();
    } else {
      isDropdownOpen = true;
      startPolling();
      await tick();
      if (isDropdownOpen) dialog.focus();
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && isDropdownOpen && !event.defaultPrevented) {
      event.preventDefault();
      closeDropdown();
      toggleButton.focus();
    }
  }

  function handleClickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (isDropdownOpen && !node.contains(event.target as Node) && !event.defaultPrevented) closeDropdown();
    };
    document.addEventListener("click", handleClick, true);
    return {
      destroy() {
        document.removeEventListener("click", handleClick, true);
      },
    };
  }

  onMount(() => {
    void fetchNowPlaying();
  });

  onDestroy(() => {
    pendingRequest?.abort();
    pendingRequest = undefined;
    stopPolling();
    clearToast();
  });
</script>

<svelte:document onvisibilitychange={handleVisibilityChange} />
<svelte:window onkeydown={handleKeydown} />

<div class="fixed bottom-6 right-6 z-50 flex flex-col items-end" use:handleClickOutside>
  <!-- Toast Notif -->
  {#if toastMessage && !isDropdownOpen}
    <div transition:fly={{ y: 20, duration: 300 }} class="toast toast-bottom toast-end z-50 mb-20 mr-0">
      <div class="alert alert-error shadow-xl rounded-xl">
        <Icon icon="material-symbols:error-rounded" class="text-xl" />
        <span>{toastMessage}</span>
      </div>
    </div>
  {/if}

  <!-- Dropdown Content -->
  {#if isDropdownOpen}
    <div
      transition:fly={{ y: 10, duration: 250, opacity: 0 }}
      id="now-playing-dropdown"
      bind:this={dialog}
      tabindex="-1"
      class="mb-4 w-96 max-w-[calc(100vw-3rem)] origin-bottom-right"
      role="dialog"
      aria-labelledby="now-playing-title"
    >
      <div class="card bg-base-100/95 backdrop-blur-xl shadow-2xl border border-white/5 overflow-hidden">
        <!-- Loading State -->
        {#if fetchFailed}
          <div class="card-body p-5">
            <h2 id="now-playing-title" class="font-bold text-lg">{t("nowPlaying.errorToast")}</h2>
            <div class="card-actions">
              <button type="button" class="btn btn-sm" onclick={fetchNowPlaying}>{t("nowPlaying.retry")}</button>
            </div>
          </div>
        {:else if isLoading}
          <div class="card-body p-5">
            <h2 id="now-playing-title" class="sr-only">{t("nowPlaying.loading")}</h2>
            <div class="skeleton h-6 w-32 mb-4 bg-base-300/50"></div>
            <div class="flex items-center gap-4">
              <div class="skeleton w-20 h-20 shrink-0 rounded-lg bg-base-300/50"></div>
              <div class="flex-1 space-y-2">
                <div class="skeleton h-5 w-3/4 bg-base-300/50"></div>
                <div class="skeleton h-4 w-1/2 bg-base-300/50"></div>
              </div>
            </div>
          </div>
          <!-- Playing State -->
        {:else if isPlaying && nowPlaying}
          <div class="relative">
            <!-- Background blur effect from album art -->
            <div class="absolute inset-0 opacity-10 blur-3xl pointer-events-none" style="background-image: url('{nowPlaying.NowPlayingAlbumArt}'); background-size: cover; background-position: center;"></div>

            <div class="card-body p-5 relative z-10">
              <div class="flex items-start justify-between mb-3">
                <h2 class="text-sm font-bold uppercase tracking-wider opacity-70 flex items-center gap-2" id="now-playing-title">
                  <Icon icon="svg-spinners:bars-scale-middle" class="text-accent" />
                  {t("nowPlaying.title")}
                </h2>
                <a href={nowPlaying.NowPlayingUrl} target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-ghost btn-circle opacity-50 hover:opacity-100" aria-label={t("a11y.openInSpotify")}>
                  <Icon icon="mdi:spotify" class="text-xl" />
                </a>
              </div>

              <div class="flex items-center gap-4 group">
                <figure class="w-20 h-20 shrink-0 relative overflow-hidden rounded-lg shadow-lg">
                  <a href={nowPlaying.NowPlayingAlbumUrl} target="_blank" rel="noopener noreferrer">
                    <img src={nowPlaying.NowPlayingAlbumArt} alt={nowPlaying.NowPlayingAlbum} class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </a>
                </figure>

                <div class="min-w-0 flex-1">
                  <div class="font-bold text-lg leading-tight truncate">
                    <a class="hover:text-accent transition-colors" href={nowPlaying.NowPlayingUrl} target="_blank" rel="noopener noreferrer">{nowPlaying.NowPlayingName}</a>
                  </div>
                  <div class="text-sm opacity-75 truncate mt-1">
                    <a class="hover:underline" href={nowPlaying.NowPlayingAlbumUrl} target="_blank" rel="noopener noreferrer">{nowPlaying.NowPlayingAlbum}</a>
                  </div>
                  <div class="text-xs opacity-60 truncate mt-0.5">
                    {#each artists as artist, i}
                      <a class="hover:text-accent transition-colors" href={artist.url} target="_blank" rel="noopener noreferrer">{artist.name}</a>
                      {#if i < artists.length - 1},
                      {/if}
                    {/each}
                  </div>
                </div>
              </div>

              <!-- Progress Bar -->
              <div class="mt-4 space-y-1">
                <div class="w-full bg-base-content/10 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-accent h-full rounded-full transition-all duration-300 ease-linear" style="width: {progressPercentage}%"></div>
                </div>
                <div class="flex justify-between text-[10px] font-medium opacity-50 font-mono">
                  <span>{formatTime(currentProgressMs)}</span>
                  <span>{formatTime(songDuration)}</span>
                </div>
              </div>

              <!-- Recent Tracks (Mini) -->
              {#if recentTracks.length > 0}
                <div class="divider my-2 opacity-10"></div>
                <div class="space-y-2">
                  <p class="text-xs font-bold opacity-50 uppercase tracking-widest">{t("nowPlaying.lastPlayedText")}</p>
                  {#each recentTracks.slice(0, 2) as track}
                    <a href={track.url} target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 hover:bg-white/5 p-1 rounded-lg transition-colors group/track">
                      <img src={track.albumArt} class="w-8 h-8 rounded object-cover shadow-sm grayscale group-hover/track:grayscale-0 transition-all" alt={track.name} />
                      <div class="min-w-0 overflow-hidden">
                        <div class="text-xs font-semibold truncate group-hover/track:text-accent transition-colors">{track.name}</div>
                        <div class="text-[10px] opacity-60 truncate">
                          {#each track.artists as artist, j}{artist.name}{#if j < track.artists.length - 1},
                            {/if}{/each}
                        </div>
                      </div>
                    </a>
                  {/each}
                </div>
              {/if}
            </div>
          </div>

          <!-- Not Playing State -->
        {:else}
          <div class="card-body p-5">
            <h2 id="now-playing-title" class="font-bold text-lg mb-2 flex items-center gap-2">
              <Icon icon="material-symbols:music-off-rounded" class="opacity-50" />
              {t("nowPlaying.notPlayingSomethingText")}
            </h2>

            {#if recentTracks.length > 0}
              <div class="space-y-3 mt-2">
                <p class="text-xs font-bold opacity-50 uppercase tracking-widest">{t("nowPlaying.lastPlayedText")}</p>
                {#each recentTracks.slice(0, 4) as track}
                  <div class="flex items-center gap-3">
                    <img src={track.albumArt} class="w-10 h-10 rounded-md object-cover shadow-sm opacity-80" alt={track.name} />
                    <div class="min-w-0 flex-1">
                      <a href={track.url} target="_blank" rel="noopener noreferrer" class="text-sm font-semibold hover:text-accent truncate block">{track.name}</a>
                      <div class="text-xs opacity-60 truncate">
                        {#each track.artists as artist, j}{artist.name}{#if j < track.artists.length - 1},
                          {/if}{/each}
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  {/if}

  <!-- Main Toggle Button -->
  <button
    class="btn btn-circle btn-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative border-4 border-base-100
    {isPlaying ? 'dancing bg-accent hover:bg-accent-focus text-accent-content' : 'bg-base-200 text-base-content'}"
    type="button"
    bind:this={toggleButton}
    onclick={toggleDropdown}
    aria-expanded={isDropdownOpen}
    aria-label={t("a11y.toggleNowPlaying")}
  >
    {#if isLoading && nowPlaying === null}
      <span class="loading loading-spinner loading-md"></span>
    {:else}
      <Icon class="text-3xl" icon="material-symbols:music-cast-rounded" />
    {/if}

    {#if isPlaying}
      <span class="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full ring-2 ring-base-100 motion-safe:animate-pulse"></span>
    {/if}
  </button>
</div>

<style>
  @keyframes dance {
    0%,
    100% {
      transform: translateY(0) rotate(0);
    }
    33% {
      transform: translateY(-4px) rotate(-3deg);
    }
    66% {
      transform: translateY(2px) rotate(3deg);
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .dancing {
      animation: dance 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
  }
</style>
