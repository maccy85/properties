// Property listings. Add or remove objects in this array;
// the page numbers itself, starting at 01. Save and refresh (JavaScript on).
//
// Each entry is:
//   {
//     name:        "Full property title",
//     headline:    "Short display name (optional)",
//     subhead:     "Second line of the title (optional)",
//     description: "A short description of the place.",
//     note:        "Optional small note under the description.",
//     icon:        "house" | "cottage" | "cabin" | "land",
//     logo:        ""  or a PNG path such as "assets/img/palm-cove-logo.png",
//     logoWebp:    ""  or a WebP path used as a picture source,
//     photo:       ""  or a path such as "assets/img/property-1.jpg"
//   }
//
// If logo is set, it is shown in the large framed media area.
// Leave photo empty (or null) to keep the "Photo coming soon" placeholder
// when there is no logo.

window.PROPERTIES = [
  {
    name: "Palm Cove Pool Villa",
    headline: "Palm Cove",
    subhead: "Pool Villa",
    description: "A four-bedroom pool villa in Siliguri with Moroccan-style touches.",
    note: "More details coming soon",
    icon: "house",
    logo: "assets/img/palm-cove-logo.png",
    logoWebp: "assets/img/palm-cove-logo.webp",
    photo: ""
  }
];
