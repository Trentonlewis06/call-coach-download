(function () {
  var site = window.CALL_COACH_SITE || {};
  var name = typeof site.productName === "string" && site.productName.trim()
    ? site.productName.trim()
    : "Call Coach";
  var windowsUrl = site.windowsUrl || "WINDOWS_URL";
  var macUrl = site.macUrl || "MAC_URL";

  document.querySelectorAll("[data-product]").forEach(function (el) {
    el.textContent = name;
  });
  document.title = name + " — Download";

  var command = document.getElementById("mac-command");
  if (command) command.textContent = 'xattr -cr "/Applications/' + name + '.app"';

  function isReady(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url);
  }

  var note = document.getElementById("link-note");
  var pending = !isReady(windowsUrl) || !isReady(macUrl);

  function bind(id, url) {
    var el = document.getElementById(id);
    if (!el) return;
    if (isReady(url)) {
      el.href = url;
      return;
    }
    el.href = "#download";
    el.setAttribute("aria-disabled", "true");
    el.addEventListener("click", function (event) {
      event.preventDefault();
      if (note) note.hidden = false;
      var target = document.getElementById("download");
      if (target && el.id !== "download-windows") {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  bind("download-windows", windowsUrl);
  bind("download-windows-nav", windowsUrl);
  bind("download-mac", macUrl);

  if (note && pending) note.hidden = false;
})();
