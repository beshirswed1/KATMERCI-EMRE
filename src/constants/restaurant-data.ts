// ============================================================
// RESTAURANT DATA CONFIGURATION
// ============================================================
// Bu dosyayı düzenleyerek restoranınızın tüm bilgilerini güncelleyebilirsiniz.
// Edit this file to customize all restaurant information.
// ============================================================

export const RESTAURANT = {
  // ─── Basic Info ──────────────────────────────────
  name: "Katmerci Emre ",
  slogan: "Gaziantep'in Vazgeçilmez Lezzeti",
  shortDescription: "Gaziantep’in vazgeçilmez lezzeti katmeri, geleneksel yöntemlerle taş fırında hazırlayan bir usta.",
  longDescription:
    "Katmerci Emre Kimdir?\nEmre Yılmaz, Gaziantep’in vazgeçilmez lezzeti katmeri, geleneksel yöntemlerle taş fırında hazırlayan bir ustadır. Henüz 10 yaşındayken bu işe gönül veren Emre, 20 yılı aşkın tecrübesiyle şehrin en özgün katmer ustalarından biri haline gelmiştir. Katmerci Emre, Gaziantep’in köklü lezzet kültürünü modern dokunuşlarla buluştururken, her daim geleneksel usüllere sadık kalarak, taş fırının verdiği eşsiz lezzeti sunmaktadır. Ustalığının ve titizliğinin meyvesi olan katmerler, sadece bir tatlı değil, aynı zamanda Gaziantep’in tarihini ve mutfak kültürünü yansıtan bir sanat eseridir.",
  foundedYear: 2004,
  logo: "/logo.png",

  // ─── Contact ─────────────────────────────────────
  phone: "0507 994 86 05",
  // email: "info@katmerciemre.com",
  address: "Millet parkı içi, İncili Pınar, Kamil Ocak Cd., 27090 Şehitkamil/Gaziantep",
  city: "Gaziantep",
  country: "Türkiye",

  // ─── Social Media ────────────────────────────────
  social: {
    instagram: "https://instagram.com/katmerciemre",
    tiktok: "https://tiktok.com/@katmerciemre",
    whatsapp: "https://wa.me/905079948605",
  },

  // ─── Working Hours ───────────────────────────────
  workingHours: [
    { days: "Haftanın 7 Günü", hours: "07:00 - 23:00" }
  ],

  // ─── Hero Section ────────────────────────────────
  hero: {
    title: "Gaziantep'in Gerçek Lezzeti",
    subtitle: "Taş fırının verdiği eşsiz lezzetle geleneksel katmer ve tatlı deneyimi.",
    backgroundImage: "/hero.png",
    ctaPrimary: { text: "Menümüzü Keşfedin", href: "/menu" },
    ctaSecondary: { text: "Bizi Arayın", href: "tel:+905079948605" },
  },

  // ─── Stats ───────────────────────────────────────
  stats: [
    { value: 20, suffix: "+", label: "Yıllık Tecrübe", icon: "award" },
    { value: 5000, suffix: "+", label: "Mutlu Müşteri", icon: "users" },
    { value: 4.7, suffix: "", label: "Müşteri Puanı", icon: "star" },
    { value: 7, suffix: "", label: "Haftanın 7 Günü", icon: "watch" },
  ],

  // ─── About Section ──────────────────────────────
  about: {
    title: "Katmerci Emre Kimdir?",
    subtitle: "Gaziantep'in köklü lezzet kültürünü nesillerdir sürdüren usta.",
    description:
      "Emre Yılmaz, Gaziantep’in vazgeçilmez lezzeti katmeri, geleneksel yöntemlerle taş fırında hazırlayan bir ustadır. Henüz 10 yaşındayken bu işe gönül veren Emre, 20 yılı aşkın tecrübesiyle şehrin en özgün katmer ustalarından biri haline gelmiştir. Ustalığının ve titizliğinin meyvesi olan katmerler, sadece bir tatlı değil, aynı zamanda Gaziantep’in tarihini ve mutfak kültürünü yansıtan bir sanat eseridir.",
    image: "/emre.png",
    features: [
      { title: "Taş Fırın", description: "Lezzetin sırrı olan geleneksel taş fırında pişirme", icon: "flame" },
      { title: "20 Yıllık Ustalık", description: "10 yaşından itibaren süregelen ustalık", icon: "award" },
      { title: "Doğal Malzemeler", description: "Bol Antep fıstığı ve yöresel malzemeler", icon: "leaf" },
    ],
  },

  // ─── Reviews / Testimonials ──────────────────────
  reviews: [
    {
      name: "Gunes Y",
      rating: 5,
      date: "5 ay önce",
      comment: "Eşimle Konya'dan geldik. Sağolsunlar güzel ilgi alaka gösterdiler. Künefeleri çok lezzetli mutlaka tavsiye ediyorum. Sırf adı var diye daha kötü künefecilere gidip sıra beklemeyin. Şov yaptılar resmen.",
      avatar: "GY",
    },
    {
      name: "TndFood",
      rating: 5,
      date: "2 ay önce",
      comment: "Antep'te yediğim en iyi katmer kesinlikle Katmerci Emre. Katmeri çıtır, içi bol fıstıklı ve kaymağı tam kıvamında. Ne aşırı şekerli ne de ağır. Lezzet, sunum ve tazelik mükemmel.",
      avatar: "TF",
    },
    {
      name: "SEMİH KURT",
      rating: 5,
      date: "3 ay önce",
      comment: "Antep’te yediğim en iyi katmer olduğunu çok rahat bir şekilde söyleyebilirim. Antep’teki diğer katmercilere kıyasla fiyat uygun hem de oturma alanları çok şık. Fıstık kalitesi mükemmel resmen ağızda akıp gidiyor.",
      avatar: "SK",
    },
    {
      name: "nuhmete Demir",
      rating: 5,
      date: "2 ay önce",
      comment: "Gaziantep'te bu fiyata yediğim en güzel katmer buradaydı. Millet bahçesi içerisinde yer alıyor, ulaşım gayet kolay. Fiyat çok uygun, lezzet süper. Katmeri direkt gözünüzün önünde açıyorlar.",
      avatar: "ND",
    },
    {
      name: "Damla Coşan",
      rating: 5,
      date: "2 ay önce",
      comment: "Çalışanların ilgisi, güler yüzü harikaydı. Katmerin tadı fevkaladeydi, görsel şölen ve lezzetten çok memnun kaldık. Giderken aileme beş paket aldım, herkese öneririm.",
      avatar: "DC",
    },
    {
      name: "ahmet tarman",
      rating: 5,
      date: "3 hafta önce",
      comment: "Çok başarılıydı. Özel katmeri ben, simidi arkadaşım tercih etti, ikisi de mükemmeldi. Bir sonraki Gaziantep ziyaretimde tekrar geleceğim. Elinize sağlık.",
      avatar: "AT",
    },
  ],

  // ─── Map ─────────────────────────────────────────
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1077.8366985586179!2d37.37866726048394!3d37.068093411826545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1531e15e02ca3307%3A0x303c67802cf0aab8!2sKatmerci%20Emre%20%7C%20Katmer%20-%20K%C3%BCnefe%20-%20Tatl%C4%B1!5e0!3m2!1sar!2str!4v1775345969164!5m2!1sar!2str",

  // ─── SEO ─────────────────────────────────────────
  seo: {
    title: "Katmerci Emre ",
    description:
      "Emre Yılmaz, Gaziantep’in vazgeçilmez lezzeti katmeri, geleneksel yöntemlerle taş fırında hazırlayan bir ustadır. Şimdi keşfedin!",
    keywords: "katmer, künefe, tatlı, gaziantep katmer, katmerci emre, fıstıklı katmer, taş fırın katmer",
    ogImage: "/hero.png",
    siteUrl: "https://katmerciemre.com",
  },

  // ─── Theme Config ────────────────────────────────
  theme: {
    navLinks: [
      { label: "Ana Sayfa", href: "#hero" },
      { label: "Hakkımızda", href: "#about" },
      { label: "Menü", href: "/menu" },
      { label: "Yorumlar", href: "#reviews" },
      { label: "İletişim", href: "#contact" },
    ],
  },
} as const;

export type RestaurantData = typeof RESTAURANT;
