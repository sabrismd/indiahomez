export const SITE = {
  name: "IndiaHomez",
  tagline: "Premium Living",
  phone: "+91 96000 82706",
  phoneHref: "tel:+919600082706",
  whatsapp: "https://wa.me/919600082706",
  email: "sales.indiahomez@gmail.com",
  addressLines: [
    "#5/9B, Micheal Garden, Ramapuram,",
    "Chennai – 600 089",
  ],
  landmark: "Behind MGR Garden",
  mapQuery: "#5/9B Micheal Garden, Ramapuram, Chennai 600089",
  domain: "indiahomez.com",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61598363606438",
    instagram:
      "https://www.instagram.com/indiahomez.com_chennai?utm_source=ig_web_button_share_sheet",
    whatsapp: "https://wa.me/919600082706",
  },
  description:
    "IndiaHomez is India's trusted destination to discover, buy, and sell premium residential properties. Verified apartments, plots, and villas across Chennai and beyond.",
} as const;
