/* =========================================================
   Epsiloop Games — catalog data
   Each game is its own separate project (own repo / own subdomain).
   To add a game: append an entry below. Nothing else to change.

   id        unique slug (also the default subdomain: <id>.games.epsiloop.io)
   title     display name
   tagline   one-line pitch (shown on the card)
   genres    array of strings — they become the filter chips
   status    "live" | "beta" | "soon"; omit for no badge (card links to url, else privacy.url)
   url       where the game project is hosted (omit while status is "soon")
   cover     optional image path, e.g. "covers/my-game.png"
   hue       optional 0–360, tints the generated cover when there is no image
   year      optional release year
   privacy   per-game privacy info shown on privacy.html:
             { url:  "/privacy/<id>/",  // the game's full policy (optional)
               data: ["What the game collects, one short line each"],  // plain-language summary
               updated: "2026-11-04" }
             Leave it out (no url and no data) while the game is "soon" — the page says so.
   ========================================================= */
window.GAMES = [
  {
    id: "zuvy",
    title: "Zuvy",
    tagline: "One phone, six party games: Crocodile, Who Am I?, Mafia, Spy, Forbidden Words and Two Truths and a Lie.",
    genres: ["Party"],
    cover: "covers/zuvy.png",
    confetti: true,
    hue: 345,
    year: 2026,
    privacy: {
      url: "/privacy/zuvy/",
      updated: "2026-11-09"
    }
  }
];
