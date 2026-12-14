// Sample products and sample prices (in taka). Replace with real ones before selling.
const PRODUCTS = [
  {
    id: "netflix", name: "Netflix gift card", short: "NF", type: "gift", region: "US",
    about: "Adds balance to a US Netflix account.",
    redeem: "Sign in to Netflix, open the gift card redeem page and enter the code.",
    options: [{ label: "$15", price: 2100 }, { label: "$30", price: 4150 }, { label: "$50", price: 6850 }]
  },
  {
    id: "apple", name: "Apple gift card", short: "AP", type: "gift", region: "US",
    about: "For apps, games and storage on a US Apple Account.",
    redeem: "Open the App Store, tap your picture, choose Redeem gift card and enter the code.",
    options: [{ label: "$5", price: 720 }, { label: "$10", price: 1420 }, { label: "$25", price: 3500 }]
  },
  {
    id: "googleplay", name: "Google Play gift card", short: "GP", type: "gift", region: "US",
    about: "For apps and games on a US Google Play account.",
    redeem: "Open the Play Store, tap your picture, choose Payments and subscriptions, then Redeem code.",
    options: [{ label: "$5", price: 720 }, { label: "$10", price: 1420 }, { label: "$25", price: 3500 }]
  },
  {
    id: "steam", name: "Steam wallet code", short: "ST", type: "gift", region: "US",
    about: "Adds money to your Steam wallet for games.",
    redeem: "In Steam, open Games, choose Redeem a Steam wallet code and enter it.",
    options: [{ label: "$5", price: 730 }, { label: "$10", price: 1440 }, { label: "$20", price: 2850 }]
  },
  {
    id: "youtube", name: "YouTube Premium", short: "YT", type: "subscription", region: "US",
    about: "Ad-free YouTube and YouTube Music.",
    redeem: "Open youtube.com/redeem while signed in and enter the code.",
    options: [{ label: "1 month", price: 1900 }, { label: "3 months", price: 5500 }]
  },
  {
    id: "spotify", name: "Spotify Premium", short: "SP", type: "subscription", region: "US",
    about: "Music without ads, with offline listening.",
    redeem: "Open spotify.com/redeem while signed in and enter the code.",
    options: [{ label: "1 month", price: 1600 }, { label: "3 months", price: 4650 }]
  }
];
