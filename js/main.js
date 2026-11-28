(function () {
  var ICONS = {
    house: '<path d="M12 3.2 2.8 11.1a1 1 0 0 0-.3.7v8.5A1.7 1.7 0 0 0 4.2 22h5.2v-6.5h5.2V22h5.2a1.7 1.7 0 0 0 1.7-1.7v-8.5a1 1 0 0 0-.3-.7L12 3.2z"/>',
    cottage: '<path d="M18.2 3.2v4.4L12 2.8 2.8 11.1a1 1 0 0 0-.3.7v8.5A1.7 1.7 0 0 0 4.2 22h15.6a1.7 1.7 0 0 0 1.7-1.7v-8.5a1 1 0 0 0-.3-.7l-1.5-1.3V3.2h-1.5zM9.4 15.6V22H7.2v-6.4h2.2zm7.4 0V22h-2.2v-6.4h2.2z"/>',
    cabin: '<path d="M12 2.6 2.5 12h2.3v8.5A1.5 1.5 0 0 0 6.3 22h11.4a1.5 1.5 0 0 0 1.5-1.5V12h2.3L12 2.6zM9 20.4H7.2V14H9v6.4zm7.8 0H15V14h1.8v6.4z"/>',
    land: '<path d="M8.2 13.2C8.2 9.8 10 7 12 7s3.8 2.8 3.8 6.2H8.2zm7.1-1.6C15.5 9 16.9 7.2 18.4 7.2c1.6 0 3 2 3.1 4.6h-6.2zM3.2 19.4c2.6-2.4 5.7-3.6 8.8-3.6s6.2 1.2 8.8 3.6H3.2zM4.6 14.6c.2-2.2 1.6-3.8 3-3.8.6 0 1.2.3 1.7.8-.6 1.2-1 2.6-1 4.2H4.7c0-.4 0-.8-.1-1.2z"/>'
  };

  var PHOTO_ICON = '<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm1.6 11.4 3.9-5.1 2.7 3.3 2.1-2.7 4.5 4.5H5.6zM8.4 9.3a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z"/></svg>';

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function iconName(value) {
    var key = String(value || "").trim().toLowerCase();
    return ICONS[key] ? key : "house";
  }

  function iconSvg(name) {
    return '<svg viewBox="0 0 24 24" focusable="false">' + ICONS[iconName(name)] + "</svg>";
  }

  function safeSrc(value) {
    if (value == null) return "";
    var src = String(value).trim();
    if (!src) return "";
    if (/^(placeholder|TODO|TBD|changeme)$/i.test(src)) return "";
    if (/^\s*(javascript|data|vbscript):/i.test(src)) return "";
    return src;
  }

  function renderLogo(item, name) {
    var logo = safeSrc(item && item.logo);
    if (!logo) return "";
    var webp = safeSrc(item && item.logoWebp);
    var alt = escapeHtml(name + " logo");
    var src = escapeHtml(logo);
    var img =
      '<img src="' +
      src +
      '" alt="' +
      alt +
      '" width="800" height="800">';
    if (webp) {
      return (
        '<picture class="brand">' +
        '<source type="image/webp" srcset="' +
        escapeHtml(webp) +
        '">' +
        img +
        "</picture>"
      );
    }
    return '<div class="brand">' + img + "</div>";
  }

  function renderCard(item, index) {
    var n = index + 1;
    var name = escapeHtml(item && item.name ? item.name : "Untitled property");
    var desc = escapeHtml(item && item.description ? item.description : "");
    var note = escapeHtml(item && item.note ? item.note : "");
    var icon = iconName(item && item.icon);
    var logoHtml = renderLogo(item, item && item.name ? item.name : "Untitled property");
    var photo = safeSrc(item && item.photo);
    var media;
    var hasLogo = Boolean(logoHtml);

    if (photo) {
      media =
        '<img class="photo" src="' +
        escapeHtml(photo) +
        '" alt="' +
        name +
        '">';
    } else {
      media =
        '<div class="photo-placeholder" role="img" aria-label="Photo coming soon">' +
        PHOTO_ICON +
        "<span>Photo coming soon</span></div>";
    }

    var iconHtml = hasLogo
      ? ""
      : '<span class="icon" aria-hidden="true">' + iconSvg(icon) + "</span>";

    return (
      "<li>" +
      '<article class="card card-' +
      icon +
      (hasLogo ? " card-has-logo" : "") +
      '">' +
      '<header class="card-head">' +
      '<span class="num" aria-hidden="true">' +
      n +
      "</span>" +
      iconHtml +
      "<h2>" +
      name +
      "</h2></header>" +
      logoHtml +
      (desc ? '<p class="desc">' + desc + "</p>" : "") +
      (note ? '<p class="note">' + note + "</p>" : "") +
      media +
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
