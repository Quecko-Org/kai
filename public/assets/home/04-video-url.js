/* Returns the URL for a video the page plays.

   In the client handover the clip was 503 KB of base64 inside a
   <script type="text/plain">, decoded here into a blob URL. It is now a real
   file, so this just hands back its path: same clip, but the browser can
   cache it, range-request it, and start playing before it has all of it.
   The function keeps its old name and signature, so callers are unchanged. */
window.__vidURL = function (id) {
  var FILES = { vidTurn: "/assets/home/turn.mp4" };
  return FILES[id] || null;
};
