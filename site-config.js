// All King Cutter details in one place. Change here, the whole site updates.
// Anything marked TBC must be confirmed by the owner before this becomes the real site.
window.SITE = {
  name: "King Cutter",
  short: "King Cutter",
  phone: "084 550 7248",
  phoneIntl: "+27845507248",
  whatsapp: "27845507248", // TBC: is this number on WhatsApp?
  address: "1446 Pilane St, Molapo, Soweto, 1818",
  // Legal page details. "To be confirmed" items need the owner's answer before this becomes King Cutter's real site.
  concept: true, // shows "sample" labels. Set to false once the owner confirms everything.
  tradingName: "King Cutter",
  legalName: "To be confirmed (sole trader or registered company)",
  regNo: "To be confirmed",
  email: "To be confirmed",
  infoOfficer: "the owner (name to be confirmed)",
  hoursText: "To be confirmed. Google shows Saturday opening at 10:00.",
  payment: "Payment methods to be confirmed",
  deposit: "Whether a deposit is needed is still to be confirmed. If one is needed, King Cutter tells you the amount and how it's refunded before you pay.",
  lateRule: "Late-arrival and no-show rules are still to be confirmed.",
  claimDays: "7 days",
  chatRetention: "1 year",
  rating: 4.6,
  reviewCount: 74,
  ratingDate: "18 December 2026",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=King%20Cutter%20Molapo",
  // TBC: Google only shows "opens 10 am Sat". 0 = Sunday ... 6 = Saturday. null = closed.
  hours: [
    ["Sunday", "10:00", "15:00"],
    ["Monday", null, null],
    ["Tuesday", "09:00", "19:00"],
    ["Wednesday", "09:00", "19:00"],
    ["Thursday", "09:00", "19:00"],
    ["Friday", "09:00", "20:00"],
    ["Saturday", "10:00", "20:00"]
  ],
  // TBC: sample services and prices, to be replaced with King Cutter's real list.
  menu: [
    { cat: "Cuts", items: [
      ["Haircut (clipper cut)", "from R60", "20 min"],
      ["Fade (low, mid, high or skin)", "from R80", "30 min"],
      ["Chiskop / clean shave head", "from R50", "15 min"],
      ["Kids' cut (under 12)", "from R50", "20 min"]
    ]},
    { cat: "Beard & extras", items: [
      ["Beard trim & line-up", "from R40", "15 min"],
      ["Cut + beard combo", "from R110", "40 min"],
      ["Hair design / part", "from R20", "10 min"]
    ]},
    { cat: "Colour & care", items: [
      ["Black dye", "from R60", "20 min"],
      ["Blonde / colour", "from R150", "1 hr"],
      ["Wash & treatment", "from R50", "15 min"]
    ]}
  ]
};
