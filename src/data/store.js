export const store = {
  name: "Tama Supermarket",
  address: "698 Kingsway, Vancouver, BC",
  phone: "(604) 559-9593",
  phoneHref: "tel:+16045599593",
  email: "tamasupermarket@gmail.ca",
  instagram: "https://www.instagram.com/tamasupermarket/",
  facebook: "https://www.facebook.com/profile.php?id=100066806259047",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Tama+Supermarket+Vancouver+BC",
  // Same hours every day, 24h clock, Vancouver time.
  hours: { opens: 10, closes: 20 },
  // Temporary hours for one month. The notice and hours switch off by
  // themselves afterwards. Set to null when there are none.
  specialHours: { year: 2027, month: 1, label: { en: "January", tl: "Enero" }, opens: 10, closes: 21 },
};

export const formatHour = (h) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
export const formatHours = ({ opens, closes }) =>
  `${formatHour(opens)} - ${formatHour(closes)}`;

// Works out Vancouver's date and which hours apply at a given moment.
export function getHours(date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      // BC has been on UTC-7 all year since 2026. Older devices still think
      // Vancouver changes its clocks, so use the fixed offset (sign is inverted).
      timeZone: "Etc/GMT+7",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, Number(p.value)])
  );
  const special = store.specialHours;
  const monthsUntil = special
    ? (special.year - parts.year) * 12 + special.month - parts.month
    : -1;
  const today = monthsUntil === 0 ? special : store.hours;
  return {
    today,
    showNotice: monthsUntil >= 0,
    isOpen: parts.hour >= today.opens && parts.hour < today.closes,
    hour: parts.hour,
  };
}

export const departments = [
  { slug: "produce", image: "/1.jpg", burst: "$1!", cats: ["Vegetables", "Fruit"] },
  { slug: "pantry", image: "/IMG_0667.jpg", cats: ["Canned", "Cooking", "Coconut", "Powders \\ Mix", "Oils", "Legumes", "Baking"] },
  { slug: "rice-noodles", image: "/IMG_7517.jpg", cats: ["Rice \\ Grain", "Noodle", "Pasta"] },
  { slug: "frozen", image: "/IMG_0916.jpg", cats: ["Frozen", "Frozen Treats"] },
  { slug: "snacks-drinks", image: "/IMG_0885.jpg", cats: ["Snacks", "Chips", "Crackers / Cookies", "Candy \\ Chocolate", "Drink", "Juice", "Sody Pops"] },
  { slug: "sauces", image: "/IMG_0639.jpg", cats: ["Sauce \\ Paste", "Herbs \\ Seasonings", "Salsas", "Spreads"] },
  { slug: "body-care", image: "/IMG_0620.jpg", cats: ["Body Care", "Bathroom"] },
  { slug: "fruit", image: "/IMG_8655.jpg", cats: ["Fruit"] },
];

export const brands = [
  { name: "Mama Sita's", q: "mama sita", image: "/mamasitas.png" },
  { name: "Datu Puti", q: "datu puti", image: "/datuputi.jpeg" },
  { name: "Lucky Me!", q: "lucky me", image: "/luckyme.png" },
  { name: "Silver Swan", q: "silver swan", image: "/silverswan.jpeg" },
  { name: "UFC", q: "ufc", image: "/ufc.png" },
  { name: "Philippine Brand", q: "philippine", image: "/philippine.jpg" },
  { name: "Don Chendo", q: "don chendo", image: "/donchendo.png" },
];
