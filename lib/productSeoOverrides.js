const SITE = 'https://www.spacecraftsfurniture.in'

function formatInrPrice(product) {
  const price = product?.discount_price ?? product?.price
  if (price == null || Number.isNaN(Number(price))) return null
  return `₹${Number(price).toLocaleString('en-IN')}`
}

function withPrice(text, product) {
  const price = formatInrPrice(product)
  return text.replace(/\{price\}/g, price ? `from ${price}` : 'at showroom price')
}

const DELTA_FAQS = [
  {
    question: 'What is the Delta bunk bed?',
    answer:
      'Delta is a metal bunk bed (often searched as a bunker bed) with a sturdy frame and safety rails. It is built for kids’ rooms, hostels, and adult use where floor space is tight.',
  },
  {
    question: 'Can I try the Delta bunk bed in Chennai?',
    answer:
      'Yes. Delta bunk bed models are on display at our Ambattur showroom in Chennai. You can check height, rails, and mattress fit before you buy. Pan-India delivery is available when you order online.',
  },
  {
    question: 'Is Delta a bunk bed or a bunker bed?',
    answer:
      'Both names are used in India. Delta is a bunk / bunker bed. Compare it with other bunker cots in our bunk beds collection or in the Ambattur showroom.',
  },
]

const RIO_FAQS = [
  {
    question: 'What is the Rio sofa bed?',
    answer:
      'Rio is a popular sofa cum bed with a smooth fold-flat mechanism — use it as a day sofa and open it into a sleeping surface for guests. It is one of our best-selling sofa beds at Spacecrafts Furniture, Chennai.',
  },
  {
    question: 'Is the Rio sofa cum bed available in Chennai?',
    answer:
      'Yes. Rio sofa cum bed models are on display at our Ambattur showroom in Chennai. You can test the fold mechanism, fabric, and comfort before you buy. Pan-India delivery is available when you order online.',
  },
  {
    question: 'Rio sofa bed vs other sofa cum beds — why choose Rio?',
    answer:
      'Customers choose Rio for its clean look, reliable click-fold action, and value for small flats and guest rooms. Compare Rio with other sofa cum beds in our Ambattur showroom or browse the full sofa cum bed collection online.',
  },
]

/** Per-slug CTR-focused SEO (title is without site suffix — page adds | Spacecrafts Furniture). */
const productSeoOverrides = {
  'zhang-foldable-study-chair': {
    title: 'Foldable Chair for Study | Zhang Folding Chair',
    description:
      'Foldable chair for study {price}. Folding chair for study tables, hostels and small rooms — fold flat after homework. Try Zhang in Ambattur or order pan-India.',
    h1: 'Foldable Chair for Study — Zhang Folding Study Chair',
    subtitle:
      'Zhang is a foldable chair for study: sit at the desk, then fold it out of the aisle. Fold it in our Ambattur showroom before you buy.',
    keywords:
      'foldable chair for study, foldable study chair, folding chair for study, folding study chair, zhang foldable study chair, study chair Chennai',
    faqs: [
      {
        question: 'Is Zhang a foldable chair for study?',
        answer:
          'Yes. Zhang is a foldable chair for study and a folding study chair — use it at a study table, then fold it for storage. It suits small Chennai flats, hostels, and extra seating.',
      },
      {
        question: 'Foldable chair for study vs a fixed office chair?',
        answer:
          'A foldable chair for study packs away when homework is done. A fixed office chair stays in the room. Fold Zhang in Ambattur and check the folded width against your cupboard.',
      },
      {
        question: 'Can I try the foldable study chair in Chennai?',
        answer:
          'Yes. Foldable chairs for study including Zhang are on display at Spacecrafts Furniture in Ambattur, Chennai. Test the fold and seat before you buy. Pan-India delivery is available online.',
      },
    ],
    relatedLinks: [
      { href: '/products/category/foldable-chairs', label: 'All foldable chairs' },
      { href: '/products/category/study-chair', label: 'Study chairs' },
      { href: '/blog/foldable-study-chair-small-rooms-chennai', label: 'Foldable study chair guide' },
    ],
  },
  'delta-bunk-bed': {
    title: 'Delta Bunk Bed | Bunker Bed Chennai Factory',
    description:
      'Delta bunk bed {price}. Metal bunker bed with safety rails — space-saving for kids, hostels and adults. Made in Ambattur, sold direct. Try in Chennai or order pan-India.',
    h1: 'Delta Bunk Bed — Metal Bunker Bed',
    subtitle:
      'Delta metal bunk / bunker bed with safety rails. Factory-direct from Ambattur Industrial Estate. Climb it in the showroom or buy online.',
    keywords:
      'delta bunk bed, delta beds, bunker bed, bunk beds Chennai, bunker beds, bunk bed online',
    faqs: DELTA_FAQS,
    relatedLinks: [
      { href: '/products/category/bunk-beds', label: 'All bunker beds & bunk beds' },
      { href: '/blog/bunk-beds-bunker-beds-chennai-near-me', label: 'Bunker beds in Chennai' },
    ],
  },
  'fontanka-bunker-cot-jf-9090': {
    title: 'Fontanka Bunker Cot | Bunker Bed in Chennai',
    description:
      'Fontanka bunker cot {price}. Heavy metal bunker bed with safety rails. Space-saving bunk from our Ambattur factory. Try in Chennai or order pan-India.',
    h1: 'Fontanka Bunker Cot — Metal Bunker Bed',
    subtitle:
      'Fontanka metal bunker cot / bunk bed. Factory-direct from Ambattur. Climb it in the showroom before you order.',
    keywords:
      'fontanka bunker cot, bunker cot, bunker bed, bunk beds Chennai, metal bunk bed',
    faqs: [
      {
        question: 'What is a Fontanka bunker cot?',
        answer:
          'Fontanka is a metal bunker cot (bunk / bunker bed) with a strong frame and rails. It is built as space-saving furniture for kids’ rooms, hostels and PGs.',
      },
    ],
    relatedLinks: [
      { href: '/products/category/bunk-beds', label: 'All bunker beds & bunk beds' },
      { href: '/products/delta-bunk-bed', label: 'Delta bunk / bunker bed' },
    ],
  },
  'rio-sofa-cum-bed-grey': {
    title: 'Rio Sofa Bed Grey | Fold-Flat Sofa Cum Bed',
    description:
      'Rio sofa bed in grey {price}. Best-selling sofa cum bed with smooth fold-flat mechanism. Try it in Ambattur, Chennai or order online with pan-India delivery.',
    h1: 'Rio Sofa Bed — Grey Sofa Cum Bed',
    subtitle:
      'Best-selling Rio sofa cum bed in grey. Fold-flat sofa bed for living rooms & guest use — see it in our Ambattur showroom or buy online with pan-India delivery.',
    keywords:
      'rio sofa bed, rio sofa cum bed, rio sofa, sofa cum bed Chennai, sofa bed grey, sofa cum bed near me',
    faqs: RIO_FAQS,
    relatedLinks: [
      { href: '/products/category/sofa-cum-beds', label: 'All sofa cum beds' },
      { href: '/blog/sofa-cum-bed-near-me-chennai-guide', label: 'Sofa cum bed guide — Chennai' },
    ],
  },
  'rio-sofa-cum-bed-brown': {
    title: 'Rio Sofa Bed Brown | Fold-Flat Sofa Cum Bed',
    description:
      'Rio sofa bed in brown {price}. Convertible sofa cum bed with easy fold. Try it in Ambattur, Chennai or order online with pan-India delivery.',
    h1: 'Rio Sofa Bed — Brown Sofa Cum Bed',
    subtitle:
      'Rio sofa cum bed in brown — compact sofa-to-bed for apartments and guest rooms. On display at our Ambattur showroom.',
    keywords: 'rio sofa bed, rio sofa cum bed brown, sofa cum bed Chennai, rio sofa set',
    faqs: RIO_FAQS,
    relatedLinks: [
      { href: '/products/rio-sofa-cum-bed-grey', label: 'Rio sofa cum bed — grey' },
      { href: '/products/category/sofa-cum-beds', label: 'All sofa cum beds' },
    ],
  },
  'metal-leg-single-cot': {
    title: 'Metal Cot Single | Steel Cot Factory Price',
    description:
      'Metal cot (single) {price}. Steel cot for humid Chennai homes, PGs and hostels. Heavy-gauge frame. Try in Ambattur or order pan-India.',
    h1: 'Metal Cot — Single Steel Cot',
    subtitle:
      'Single metal cot / steel cot. Sit on the frame in Ambattur before you buy.',
    keywords: 'metal cot, metal cots, steel cot, steel cots, single metal cot, metal cot Chennai',
    relatedLinks: [
      { href: '/products/category/metal-cots', label: 'All metal cots' },
      { href: '/blog/steel-cot-vs-wooden-bed-which-is-better-india', label: 'Steel cot vs wooden bed' },
    ],
  },
  'metal-leg-single-cot-75-x-36': {
    title: 'Metal Cot 75x36 | Single Steel Cot',
    description:
      'Metal cot 75×36 {price}. Single steel cot for small rooms and PGs. Factory-direct from Ambattur. Try in Chennai or order pan-India.',
    h1: 'Metal Cot 75×36 — Single Steel Cot',
    subtitle:
      '75×36 metal cot / steel cot. Measure the wall, then sit on the frame in Ambattur.',
    keywords: 'metal cot, steel cot, single cot, metal cot 75x36, metal cots Chennai',
    relatedLinks: [
      { href: '/products/category/metal-cots', label: 'All metal cots' },
      { href: '/products/metal-leg-single-cot', label: 'Metal leg single cot' },
    ],
  },
  'metal-leg-double-cot-jf-5555': {
    title: 'Metal Cot Double | Steel Cot JF-5555',
    description:
      'Double metal cot {price}. Steel cot for two sleepers in humid Chennai. Factory-direct. Try in Ambattur or order pan-India.',
    h1: 'Metal Cot Double — Steel Cot JF-5555',
    subtitle:
      'Double metal cot / steel cot. Check width in the Ambattur showroom.',
    keywords: 'metal cot, double metal cot, steel cot, metal cots, steel cots Chennai',
    relatedLinks: [
      { href: '/products/category/metal-cots', label: 'All metal cots' },
      { href: '/blog/steel-cot-vs-wooden-bed-which-is-better-india', label: 'Steel cot vs wooden bed' },
    ],
  },
  'ariel-folding-cot-with-6-inch-mattress': {
    title: 'Folding Cot with Mattress | Ariel Metal Folding Cot',
    description:
      'Folding cot with 6-inch mattress {price}. Metal folding cot for guests — fold it away after the visit. Try in Ambattur or order pan-India.',
    h1: 'Ariel Folding Cot with 6-Inch Mattress',
    subtitle:
      'Guest folding cot, not a daily metal cot. Fold it in Ambattur before you buy.',
    keywords: 'folding cot, foldable cot, folding cot with mattress, metal folding cot, guest cot',
    relatedLinks: [
      { href: '/products/category/folding-beds', label: 'Folding cots' },
      { href: '/products/category/metal-cots', label: 'Metal cots for daily sleep' },
    ],
  },
}

export function getProductSeoOverride(slug) {
  return productSeoOverrides[slug] || null
}

/** Resolved SEO fields for metadata + product page UI. */
export function resolveProductPageSeo(slug, product) {
  const base = getProductSeoOverride(slug)
  if (!base) return null

  return {
    title: base.title,
    description: withPrice(base.description, product),
    keywords: base.keywords,
    h1: base.h1,
    subtitle: base.subtitle,
    faqs: base.faqs,
    relatedLinks: base.relatedLinks,
  }
}

export function buildProductFaqJsonLd(slug, product) {
  const seo = resolveProductPageSeo(slug, product)
  if (!seo?.faqs?.length) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: seo.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export { SITE as PRODUCT_SEO_SITE }
