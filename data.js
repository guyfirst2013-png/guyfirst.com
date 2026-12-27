// Everything on the site that can change lives here, in one place.
// Leave a value empty ("" or null) and its block disappears from the page.
window.SITE = {
  email: "guyfirst2013@gmail.com",
  phone: "",   // email + phone: music and international pages
  // Shown on /video instead of my own email and phone
  agent: { name: "Dana Dayan", company: "Post Production Talent Agency", site: "https://www.danadayan.com/", phone: "+972-52-279-8882", email: "danadayan@gmail.com" },
  showreel: { vimeo: "1148867726", title: "Guy First Showreel 2025" },

  // Portfolio on /video. id = file name in /work (.mp4 + .jpg). With yt or vimeo, that plays instead of the file.
  portfolio: [],

  // The whole music channel; the newest upload always plays first.
  musicUploads: "UU20hR5EbWFgVXK_W4KXGXIQ",

  // YouTube videos, in page order. by = small line, producer = "הפקה: ..."
  music: [
    { yt: "8m-1RvqP4fo", title: "אכלתי ז", by: "משפחת פמילי", producer: "Benno" },
    { yt: "Gi18iBlQDEw", title: "הבית שלי חכם", by: "גיא פירסט", producer: "ישי סוויסה" },
    { yt: "qEs1Vw9UFE8", title: "על מי אתה צופר", by: "גיא פירסט" },
    { yt: "P0zx5yMjlPQ", title: "איזה זין", by: "גיא פירסט" },
    { yt: "H-I1ahNCUD0", title: "אל תתבאס מהבאסה", by: "גיא פירסט" },
    { yt: "HbQoiOW78sU", title: "חצוצרות ואגינה", by: "גיא פירסט" },
    { yt: "XjUOfzEzk-A", title: "מכות בבצפר", by: "דני וגיא, עם דניאל מורס" },
    { yt: "ol77bei0JLs", title: "זה בסדר", by: "גיא פירסט" },
    { yt: "_im_IsULVQA", title: "קקי קסם", by: "גיא פירסט, עם שאול לוריא" },
    { yt: "viC14vRSksw", title: "זרע", by: "גיא פירסט" },
    { yt: "lboqdJcrWq0", title: "אגודל בתוך התחת", by: "גיא פירסט" },
    { yt: "TqM41i-KQN0", title: "מתכון לכאב לב", by: "גיא פירסט" },
    { yt: "2mis64HbzkE", title: "חצילים הפריקוול", by: "גיא פירסט" },
    { yt: "FP-InLL9yRo", title: "חצילים", by: "גיא פירסט" },
    { yt: "UE6YWrFiiEw", title: "נמאס לי מהחיים", by: "גיא פירסט" },
    { yt: "KAkkckMX_Yk", title: "פסוריאזיס", by: "גיא פירסט" },
    { yt: "NYxWzoZ5040", title: "מחרוזת רבין", by: "גיא פירסט" }
  ],
  tv: [
    { yt: "zOAsFIjPIKA", title: "Das Supertalent, Germany", by: "Golden Buzzer, 2020. 820K+ views" },
    { yt: "30c1WwMlr_k", title: "Bulgaria's Got Talent", by: "Audition, 2021. 75K+ views" }
  ],
  bgt: { yt: "R3GAKlmvgko", title: "Britain's Got Talent", by: "Audition, 2019. 2.3M+ views" },
  fart: [
    { yt: "8U1QIH53tbc", title: "Ghostbusters", by: "505K+ views" },
    { yt: "JUsinr3PhYQ", title: "Farts for Behemoth", by: "Performed to the band's faces. 358K+ views" },
    { yt: "snoe0OHKTfQ", title: "Never Gonna Give You Up", by: "322K+ views" },
    { yt: "NF4BfDzkyi8", title: "Toto: Africa", by: "251K+ views" },
    { yt: "NSaNvLbUQa4", title: "Pokémon theme", by: "116K+ views" },
    { yt: "mYWKZtJyuxM", title: "System of a Down: Chop Suey", by: "87K+ views" },
    { yt: "tozxHeylplE", title: "Anal of Death (Slayer parody)", by: "82K+ views" },
    { yt: "57zTM4meXzo", title: "Aladdin: A Whole New World", by: "53K+ views" },
    { yt: "qwRneAxSwOk", title: "Flying Farts", by: "53K+ views" }
  ]
};
