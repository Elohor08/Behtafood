import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

export type Store = "google" | "apple";

export function StoreIcon({ store, className }: { store: Store; className: string }) {
  return store === "google" ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#34a853" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
      <path fill="#fbbc04" d="m16.8 8.6 3.4 2c.9.5.9 1.8 0 2.4l-3.4 2L13.4 12Z" />
      <path fill="#4285f4" d="M3.6 1.8c.4-.2.9-.2 1.4.1l11.8 6.7-3.4 3.4Z" />
      <path fill="#ea4335" d="m13.4 12 3.4 3.4L5 22.1c-.5.3-1 .3-1.4.1Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.3 3-2.5 1-1.4 1.4-2.7 1.4-2.8 0 0-2.5-1-2.5-4.2ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4Z" />
    </svg>
  );
}

export const storeLabel = (store: Store) => `Download on ${store === "google" ? "Google Play" : "App Store"}`;
export const storeHref = (store: Store) => (store === "google" ? PLAY_STORE_URL : APP_STORE_URL);

/** Full-width labelled button (stacked on mobile, side by side on desktop). */
export function StoreButton({ store }: { store: Store }) {
  return (
    <a
      href={storeHref(store)}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2.5 h-[60px] rounded-md bg-forest px-5 text-base font-medium text-white transition hover:bg-[#02603a] md:h-[84px] md:min-w-[356px] md:gap-3 md:rounded-lg md:text-[19px]"
    >
      <StoreIcon store={store} className="h-5 w-5 md:h-7 md:w-7" />
      {storeLabel(store)}
    </a>
  );
}

/** Round icon-only button. */
export function StoreButtonRound({ store }: { store: Store }) {
  return (
    <a
      href={storeHref(store)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={storeLabel(store)}
      className="grid h-[62px] w-[62px] place-items-center rounded-full bg-forest text-white shadow-[0_0_0_2px_#fff] transition hover:scale-105 hover:bg-[#02603a] md:h-[104px] md:w-[104px] md:shadow-[0_0_0_3px_#fff]"
    >
      <StoreIcon store={store} className="h-7 w-7 md:h-11 md:w-11" />
    </a>
  );
}
