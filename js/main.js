(function () {
  var PHOTO_ICON = '<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm1.6 11.4 3.9-5.1 2.7 3.3 2.1-2.7 4.5 4.5H5.6zM8.4 9.3a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z"/></svg>';

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function padNum(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function safeSrc(value) {
    if (value == null) return "";
    var src = String(value).trim();
    if (!src) return "";
    if (/^(placeholder|TODO|TBD|changeme)$/i.test(src)) return "";
    if (/^\s*(javascript|data|vbscript):/i.test(src)) return "";
    return src;
  }

  function displayParts(item) {
    var headline = item && item.headline ? String(item.headline).trim() : "";
    var subhead = item && item.subhead ? String(item.subhead).trim() : "";
    var name = item && item.name ? String(item.name).trim() : "Untitled property";
    if (!headline) headline = name;
    return { name: name, headline: headline, subhead: subhead };
  }

  function renderMedia(item, name) {
    var photo = safeSrc(item && item.photo);
    var logo = safeSrc(item && item.logo);
    var webp = safeSrc(item && item.logoWebp);

    if (photo) {
      return (
        '<div class="frame frame-photo">' +
        '<img src="' + escapeHtml(photo) + '" alt="' + escapeHtml(name) + '">' +
        "</div>"
      );
    }

    if (logo) {
      var img =
        '<img src="' +
        escapeHtml(logo) +
        '" alt="' +
        escapeHtml(name + " logo") +
        '" width="800" height="800">';
      var inner = webp
        ? '<picture><source type="image/webp" srcset="' + escapeHtml(webp) + '">' + img + "</picture>"
        : img;
      return '<div class="frame frame-logo">' + inner + "</div>";
    }

    return (
      '<div class="frame frame-placeholder" role="img" aria-label="Photo coming soon">' +
      PHOTO_ICON +
      "<span>Photo coming soon</span></div>"
    );
  }

  function renderCard(item, index) {
    var n = padNum(index + 1);
    var parts = displayParts(item);
    var name = escapeHtml(parts.name);
    var headline = escapeHtml(parts.headline);
    var subhead = escapeHtml(parts.subhead);
    var desc = item && item.description ? escapeHtml(item.description) : "";
    var note = item && item.note ? escapeHtml(item.note) : "";
    var titleInner = headline;
    if (subhead) {
      titleInner += ' <span class="subhead">' + subhead + "</span>";
    }

    return (
      "<li>" +
      '<article class="listing">' +
      '<div class="listing-copy">' +
      '<p class="kicker">Properties</p>' +
      '<div class="listing-text">' +
      "<h2>" +
      '<span class="num" aria-hidden="true">' +
      n +
      "</span>" +
      titleInner +
      "</h2>" +
      (desc ? '<p class="desc">' + desc + "</p>" : "") +
      "</div>" +
      (note ? '<p class="note">' + note + "</p>" : "") +
      "</div>" +
      '<div class="listing-media">' +
      renderMedia(item, parts.name) +
      "</div>" +
      "</article></li>"
    );
  }

  var list = document.getElementById("properties");
  var data = window.PROPERTIES;
  if (list && Array.isArray(data) && data.length) {
    list.innerHTML = data.map(renderCard).join("");
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
