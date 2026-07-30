/* =========================================================================
   MEGAPHONE FITNESS — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Megaphone Fitness",
    shortName: "MF",
    tagline: "AMPLIFY+ and FREQUENCY, in Baltic",
  },

  contact: {
    venueName: "Megaphone Fitness",
    address: "156 Willimantic Rd, Baltic, CT 06330",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Megaphone+Fitness+Baltic+CT",
    phone: "(860) 969-0006",
    phoneHref: "tel:+18609690006",
    email: "hello@megaphonefitness.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.megaphone-fitness.example/schedule",
      title: "Book a Class",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "hello@megaphonefitness.com",
        subject: "Book a Class",
        body: "Hi Megaphone Fitness,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    frequency: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.megaphone-fitness.example/schedule",
      title: "FREQUENCY",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "hello@megaphonefitness.com",
        subject: "FREQUENCY",
        body: "Hi,\n\nI'd like to register for FREQUENCY.\n\nThank you!",
      },
    },

    pt: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.megaphone-fitness.example/schedule",
      title: "Book Training",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "hello@megaphonefitness.com",
        subject: "Book Training",
        body: "Hi,\n\nI'd like to register for Book Training.\n\nThank you!",
      },
    },

    classes: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.megaphone-fitness.example/schedule",
      title: "Class Schedule",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "hello@megaphonefitness.com",
        subject: "Class Schedule",
        body: "Hi,\n\nI'd like to register for Class Schedule.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.megaphone-fitness.example/schedule",
      title: "Two Decades In",
      subtitle: "Competitive running, triathlon and top ten national bikini finishes behind the coaching.",
      services: [{"name": "Free class", "meta": "Try one on us"}, {"name": "Group class", "meta": "50 min \u00b7 all levels"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "hello@megaphonefitness.com",
        subject: "Two Decades In",
        body: "Hi Megaphone Fitness,\n\nI'm interested in Two Decades In.\n\nThank you!",
      },
    },
  },
};
