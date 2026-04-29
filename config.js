// ============================================================
//  OXIVOS MASTER TEMPLATE — CONFIG FILE
//  শুধু এই file টা edit করুন। বাকি সব automatically বদলাবে।
// ============================================================

const CONFIG = {

  // ── BRAND ────────────────────────────────────────────────
  brandName:    "Oyeli",
  tagline:      "Unique Men's Fashion & Wholesale Manufacture",
  logo:         "assets/images/logo.webp", // logo image path দিন, খালি রাখলে brand name দেখাবে
  favicon:      "assets/images/logo.webp", // favicon path (optional)

  // ── HERO ─────────────────────────────────────────────────
  heroHeading:  "Crafted for the\nModern Gentleman.",
  heroSubtext:  "Step into the world of Oyeli. Experience premium Panjabis and everyday casuals from Bangladesh's largest clothing manufacturer.",
  heroCTA:      "Explore Collection",
  heroCTA2:     "Wholesale Inquiry",
  heroBg:       "assets/images/hero.webp", // hero background image

  // ── COLORS ───────────────────────────────────────────────
primaryColor:     "#000000",   // Deep Black (লোগোর ব্যাকগ্রাউন্ড)
  secondaryColor:   "#D4AF37",   // Premium Gold (লোগোর আইকন এবং টেক্সট)
  accentColor:      "#a8a8a6",   // Platinum/Soft Grey (ক্লিন লুকের জন্য)
  bgColor:          "#FAFAFA",   
  textColor:        "#1A1A1A",   
  mutedColor:       "#6B6B6B",

  // ── FONTS ─────────────────────────────────────────────────
fontHeading:  "Montserrat",    // মডার্ন এবং বোল্ড লুকের জন্য
  fontBody:     "Inter",         // ই-কমার্সের জন্য বেস্ট রিডেবিলিটি
  fontAccent:   "Playfair Display", // এক্সক্লুসিভ বা ফেস্টিভ কালেকশন হাইলাইট করতে

// ── ANNOUNCEMENT BAR ─────────────────────────────────────
  announcementText: "🌙 Eid Exclusive Collection is Live! | Free Shipping on Selected Items",
  showAnnouncement: true,

  // ── NAVIGATION ───────────────────────────────────────────
navLinks: [
    { label: "Home",           href: "#home" },
    { label: "Exclusive Panjabi", href: "#categories" },
    { label: "T-Shirts",       href: "#categories" },
    { label: "Polo Shirts",    href: "#categories" },
    { label: "Wholesale",      href: "#contact" },
  ],

  // ── CATEGORIES ───────────────────────────────────────────
categories: [
    { label: "Festive Panjabis",  image: "assets/images/cat-panjabi.webp",  href: "#" },
    { label: "Premium Polos",     image: "assets/images/cat-polo.webp",     href: "#" },
    { label: "Casual T-Shirts",   image: "assets/images/cat-tshirt.webp",   href: "#" },
    { label: "Wholesale Lots",    image: "assets/images/cat-wholesale.webp",href: "#" },
  ],

  // ── FEATURED PRODUCTS ────────────────────────────────────
featuredProducts: [
    { name: "Eid Exclusive Panjabi 2025", price: "২,৫০০", oldPrice: "৩,০০০", image: "assets/images/p1.webp", badge: "Exclusive", href: "#" },
    { name: "Premium Classic Polo",       price: "১,০০০", oldPrice: "",    image: "assets/images/p2.webp", badge: "Free Shipping", href: "#" },
    { name: "Trendy T-Shirt - NY Print",  price: "৬৪৮",   oldPrice: "৮০০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Solid Basic Cotton Tee",     price: "৫৫8",   oldPrice: "",    image: "assets/images/p4.webp", badge: "Best Seller", href: "#" },
    { name: "Trendy T-Shirt - NY Print",  price: "৬৪৮",   oldPrice: "৮০০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Solid Basic Cotton Tee",     price: "৫৫8",   oldPrice: "",    image: "assets/images/p4.webp", badge: "Best Seller", href: "#" },
  ],

  // ── NEW ARRIVALS ─────────────────────────────────────────
  newArrivals: [
    { name: "Acid Wash Hoodie",     price: "১,৩৯০", image: "assets/images/n1.webp", badge: "New", href: "#" },
    { name: "Wide Leg Cargo",       price: "১,৪৯০", image: "assets/images/n2.webp", badge: "New", href: "#" },
    { name: "Tie-Dye Long Sleeve",  price: "৯৯০",   image: "assets/images/n3.webp", badge: "New", href: "#" },
    { name: "Utility Vest",         price: "১,১৯০", image: "assets/images/n4.webp", badge: "New", href: "#" },
  ],

  // ── USP STRIP ────────────────────────────────────────────
usps: [
    { icon: "🏭", title: "Direct Manufacturer", subtitle: "Largest wholesale company" },
    { icon: "⭐", title: "Premium Quality",     subtitle: "Unique men's fashion" },
    { icon: "📦", title: "Free Shipping",       subtitle: "Available on selected items" },
    { icon: "🤝", title: "Wholesale Support",   subtitle: "Special rates for bulk orders" },
  ],

  // ── PROMO BANNER ─────────────────────────────────────────
  promoBg:      "assets/images/hero.webp",
  promoHeading: "End of Season Sale",
  promoSubtext: "Up to 50% off on selected items. Limited time only.",
  promoCTA:     "Shop the Sale",
  promoHref:    "#featured",

  // ── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    { name: "Rafi Ahmed",    city: "Dhaka",      rating: 5, text: "Quality is insane for the price. The cargo pants fit perfectly and the fabric is super comfortable. Will definitely order again!" },
    { name: "Nusrat Jahan",  city: "Chittagong", rating: 5, text: "Fast delivery and the hoodie looks exactly like the photo. Very impressed with the packaging too. 10/10 would recommend." },
    { name: "Tanvir Hossain",city: "Sylhet",     rating: 5, text: "Finally a Bangladeshi brand that actually delivers on quality. The bomber jacket is my new favorite piece." },
    { name: "Mim Akter",     city: "Rajshahi",   rating: 4, text: "Loved the collection. Sizes are accurate and the material is premium. Customer service was very responsive." },
  ],

  // ── GALLERY / INSTAGRAM ───────────────────────────────────
  galleryImages: [
    "assets/images/g1.webp",
    "assets/images/g2.webp",
    "assets/images/g3.webp",
    "assets/images/g4.webp",
    "assets/images/g5.webp",
    "assets/images/g6.webp",
  ],
  instagramHandle: "@urbanthreadbd",

  // ── NEWSLETTER ───────────────────────────────────────────
  newsletterHeading: "Get 10% Off Your First Order",
  newsletterSubtext: "Subscribe to our newsletter for exclusive deals and new arrivals.",

  // ── CONTACT & SOCIAL ─────────────────────────────────────
whatsapp:   "8801312886601",
  phone:      "01312-886601",
  email:      "abdul.ohab5@gmail.com",
  address:    "Mitali Hawkers Market (Infront of Sha Ali Mazar), Mazar Road, Mirpur-1, Dhaka-1216",
  facebook:   "https://facebook.com/Oyelibd",
  website:    "https://oyelifashion.com/",

  // ── FOOTER ───────────────────────────────────────────────
footerTagline: "Oyeli Fashion Ltd. is a Unique Men's Fashion Brand & largest wholesale clothing manufacture company.",
  copyright:     "© 2026 Oyeli. Developed by Oxivos.",

  footerLinks: [
    { label: "About Us",        href: "#" },
    { label: "Size Guide",      href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy",   href: "#" },
    { label: "Contact Us",      href: "#" },
  ],

  // ── CURRENCY ─────────────────────────────────────────────
  currency: "৳",

};
