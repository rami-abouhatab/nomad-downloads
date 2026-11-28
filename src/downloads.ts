/**
 * Whether the site offers the apps as installers (Rami, 2026-11-28: "remove all installations from
 * nomad.ax, all apps must not be downloadable"). Off: no Download link, button, card or section
 * anywhere, /download goes home (public/_redirects) and the /dl endpoints refuse (functions/dl,
 * their own DOWNLOADS_ON). The update endpoints stay, so an app already installed keeps updating.
 * To bring downloads back, turn this on, the two in functions/dl, and drop the /download redirects.
 */
export const DOWNLOADS_ON = false;

/** A link that leads to an installer or to the download page. */
export const isDownload = (href?: string) => !!href && /^\/(download|dl)([/#?.]|$)/.test(href);

/** A download link while downloads are off: it is not drawn. */
export const dead = (href?: string) => !DOWNLOADS_ON && isDownload(href);
