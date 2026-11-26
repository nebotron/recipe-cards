// Keeps the screen awake while a recipe is open, so it doesn't dim mid-cook.
// The browser drops the lock whenever the page is hidden, so it is
// re-requested each time the page becomes visible again.
(function () {
  if (!("wakeLock" in navigator)) return;
  var lock = null;
  function request() {
    if (lock || document.visibilityState !== "visible") return;
    navigator.wakeLock.request("screen").then(function (l) {
      lock = l;
      lock.addEventListener("release", function () { lock = null; });
    }).catch(function () {});
  }
  document.addEventListener("visibilitychange", request);
  // Some browsers require a user gesture before granting the lock.
  document.addEventListener("click", request);
  document.addEventListener("touchend", request);
  request();
})();
