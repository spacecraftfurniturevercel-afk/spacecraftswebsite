import ProductsClient from '../../../../components/ProductsClient'
import { notFound } from 'next/navigation'
import { CATALOG_REVALIDATE_SECONDS } from '../../../../lib/catalogCache'
import { getCachedCategoryBySlug, getCachedCategoryListing } from '../../../../lib/catalogData'
import { getPublicSiteUrl } from '../../../../lib/siteUrl'

function resolveCategoryTitle(metaTitle) {
  const cleaned = String(metaTitle || 'Products')
    .replace(/\s*[|—]\s*Spacecrafts[^|]*/gi, '')
    .replace(/\s*-\s*Buy Online at Best Prices.*/i, '')
    .trim()
  return { absolute: `${cleaned} | Spacecrafts Furniture` }
}

export const revalidate = CATALOG_REVALIDATE_SECONDS

// Cross-category collections — matched via tag overlaps regardless of DB category_id
const COLLECTION_TAGS = {
  'space-saving-furniture': [
    'bunk-beds',
    'folding-beds',
    'sofa-cum-beds',
    'foldable-tables',
    'foldable-chairs',
    'folding-dinings',
    'space-saving-furniture',
    'space-saving',
  ],
}

// Sub-categories stored as tags on products — grouped by main category
const SUB_CATEGORIES = [
  { slug: '2-seater', name: '2 Seater', parent: 'Sofa Sets' },
  { slug: '3-1-1-sofas', name: '3+1+1 Sofas', parent: 'Sofa Sets' },
  { slug: 'book-racks', name: 'Book Racks', parent: 'Wardrobe & Racks' },
  { slug: 'book-shelves', name: 'Book Shelves', parent: 'Wardrobe & Racks' },
  { slug: 'bunk-beds', name: 'Bunk Beds', parent: 'Beds' },
  { slug: 'coffee-tables', name: 'Coffee Tables', parent: 'Tables' },
  { slug: 'corner-sofas', name: 'Corner Sofas', parent: 'Sofa Sets' },
  { slug: 'cushion-sofas', name: 'Cushion Sofas', parent: 'Sofa Sets' },
  { slug: 'diwans', name: 'Diwans', parent: 'Sofa Sets' },
  { slug: 'diwan-cum-beds', name: 'Diwan Cum Beds', parent: 'Beds' },
  { slug: 'dining-sets', name: 'Dining Sets', parent: 'Dining Sets' },
  { slug: 'dressing-tables', name: 'Dressing Tables', parent: 'Tables' },
  { slug: 'foldable-chairs', name: 'Foldable Chairs', parent: 'Chairs' },
  { slug: 'foldable-tables', name: 'Foldable Tables', parent: 'Tables' },
  { slug: 'folding-beds', name: 'Folding Beds', parent: 'Beds' },
  { slug: 'folding-dinings', name: 'Folding Dinings', parent: 'Dining Sets' },
  { slug: 'futon-beds', name: 'Futon Beds', parent: 'Beds' },
  { slug: 'lazy-chairs', name: 'Lazy Chairs', parent: 'Chairs' },
  { slug: 'metal-cots', name: 'Metal Cots', parent: 'Beds' },
  { slug: 'office-chairs', name: 'Office Chairs', parent: 'Chairs' },
  { slug: 'recliner-folding-beds', name: 'Recliner Folding Beds', parent: 'Beds' },
  { slug: 'recliner-sofas', name: 'Recliner Sofas', parent: 'Sofa Sets' },
  { slug: 'rocking-chairs', name: 'Rocking Chairs', parent: 'Chairs' },
  { slug: 'shoe-racks', name: 'Shoe Racks', parent: 'Wardrobe & Racks' },
  { slug: 'sofa-beds', name: 'Sofa Beds', parent: 'Beds' },
  { slug: 'sofa-cum-beds', name: 'Sofa Cum Beds', parent: 'Beds' },
  { slug: 'space-saving-furniture', name: 'Space Saving Furniture', parent: 'Space Saving Furniture' },
  { slug: 'study-chairs', name: 'Study Chairs', parent: 'Chairs' },
  { slug: 'study-tables', name: 'Study Tables', parent: 'Tables' },
  { slug: 'study-&-office-tables', name: 'Study & Office Tables', parent: 'Tables' },
  { slug: 'tv-racks', name: 'TV Racks', parent: 'Wardrobe & Racks' },
  { slug: 'wardrobes', name: 'Wardrobes', parent: 'Wardrobe & Racks' },
  { slug: 'wooden-beds', name: 'Wooden Beds', parent: 'Beds' },
  { slug: 'wooden-dinings', name: 'Wooden Dinings', parent: 'Dining Sets' },
]

// SEO-friendly category descriptions
const categoryMeta = {
  'bunk-beds': {
    title: 'Bunker Cot & Bunker Bed | Adults, Kids, from ₹16,999',
    description:
      'Bunker cot and bunker bed from ₹16,999 — metal rails for adults, PGs, hostels and kids. Climb it in Ambattur, Chennai or order pan-India.',
    h1: 'Bunker Cots, Bunker Beds & Bunk Beds in Chennai',
    subtitle:
      'Adult bunker cot and kids bunk from the Ambattur factory. Check rail height and ladder on the floor, or order pan-India.',
    ogImage: '/blogs/jf-9090-1.avif',
    keywords:
      'bunker bed, bunker beds, bunker cot, bunkar bed, bunk beds, bunk beds in Chennai, bunk beds near me, delta bunk bed, taman bunker cot, metal bunk bed',
    relatedLinks: [
      { href: '/products/category/space-saving-furniture', label: 'All space saving furniture' },
      { href: '/blog/kids-bunker-bed-two-children-one-room-chennai', label: 'Kids bunk for two children' },
      { href: '/blog/adult-metal-bunker-cot-pg-hostel-chennai', label: 'Adult bunker cot for PG' },
    ],
  },
  'futon-beds': {
    title: 'Futon Beds in Chennai — Sofa-to-Bed Furniture',
    description: 'Buy futon beds in Chennai. Versatile sofa-to-bed furniture, compact and stylish for guest rooms and small flats. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Futon Beds'
  },
  'diwan-cum-beds': {
    title: 'Diwan Cum Beds — Multipurpose Daybed with Storage',
    description: 'Shop diwan cum beds. Multipurpose daybed furniture with storage for living rooms and bedrooms. Elegant designs. Spacecrafts Furniture, Chennai. Pan-India delivery.',
    h1: 'Diwan Cum Beds'
  },
  'folding-beds': {
    title: 'Folding Beds',
    description: 'Buy folding beds online — portable, foldable bed designs for small apartments & guest use. Easy storage, strong frames. Free delivery.',
    h1: 'Folding Beds'
  },
  'metal-cots': {
    title: 'Metal Cot in Chennai | Steel Cots, Factory Price',
    description:
      'Metal cot and steel cot in Chennai — single and double, heavy-gauge frames for humidity. Factory price, 12-month warranty. Sit on it in Ambattur or order pan-India.',
    h1: 'Metal Cots & Steel Cots in Chennai',
    subtitle:
      'Metal cot for daily sleep in humid Chennai homes and PGs. Not a folding guest cot. Try the frame in Ambattur.',
    keywords: 'metal cot, metal cots, steel cot, steel cots, single metal cot, metal cot Chennai',
    relatedLinks: [
      { href: '/blog/steel-cot-vs-wooden-bed-which-is-better-india', label: 'Steel cot vs wooden bed' },
      { href: '/blog/adult-metal-bunker-cot-pg-hostel-chennai', label: 'Adult bunker cot for PG' },
      { href: '/products/category/wooden-beds', label: 'Wooden beds' },
    ],
  },
  'recliner-folding-beds': {
    title: 'Recliner Folding Beds',
    description: 'Buy recliner folding beds — adjustable recliner beds that fold for easy storage. Premium comfort meets space-saving design.',
    h1: 'Recliner Folding Beds'
  },
  'sofa-cum-beds': {
    title: 'Sofa Cum Bed in Chennai | With & Without Storage',
    description:
      'Sofa cum bed in Chennai from ₹18,999, with or without storage. Space-saving sofa beds for 1BHK and guests. Try in Ambattur or order pan-India.',
    h1: 'Sofa Cum Beds in Chennai',
    subtitle:
      'Convertible sofa cum beds for small flats and guest use. Sit and fold them in our Ambattur showroom, or buy online.',
    keywords:
      'sofa cum bed chennai, sofa cum bed in chennai, sofa cum bed shop near me, sofa cum bed near me, rio sofa bed, sofa bed Chennai',
    relatedLinks: [
      { href: '/products/category/space-saving-furniture', label: 'All space saving furniture' },
      { href: '/blog/sofa-cum-bed-with-storage-chennai-1bhk', label: 'Sofa cum bed with storage story' },
      { href: '/blog/sofa-cum-bed-guest-parents-visit-chennai', label: 'Guest bed when parents visit' },
      { href: '/blog/custom-size-sofa-cum-bed-odd-wall-chennai', label: 'Custom size for a short wall' },
    ],
  },
  'wooden-beds': {
    title: 'Wooden Beds in Chennai — Solid Wood & Engineered Wood',
    description: 'Buy wooden beds in Chennai. Solid sheesham, teak and engineered wood bed frames. King, queen and single sizes. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Wooden Beds'
  },
  'foldable-chairs': {
    title: 'Foldable Chair for Study | Folding Chair for Study',
    description:
      'Foldable chair for study and folding chair for study tables — Zhang and other chairs that fold after homework. Fold them in Ambattur, Chennai or order pan-India.',
    h1: 'Foldable Chair for Study — Folding Study Chairs',
    subtitle:
      'Foldable chair for study, folding study chair and compact folding chairs. Fold Zhang on the Ambattur floor before you buy.',
    keywords:
      'foldable chair for study, foldable study chair, folding chair for study, folding study chair, study chair foldable, Zhang foldable study chair',
    relatedLinks: [
      { href: '/products/zhang-foldable-study-chair', label: 'Zhang foldable chair for study' },
      { href: '/blog/foldable-study-chair-small-rooms-chennai', label: 'Foldable study chair guide' },
      { href: '/products/category/space-saving-furniture', label: 'Space saving furniture' },
    ],
  },
  'lazy-chairs': {
    title: 'Lazy Chairs',
    description: 'Buy lazy chairs online — ultra-comfortable lounge chairs & bean bags. Perfect for reading, gaming & relaxing. Premium comfort.',
    h1: 'Lazy Chairs'
  },
  'office-chairs': {
    title: 'Office Chairs',
    description: 'Shop ergonomic office chairs — adjustable height, lumbar support & breathable mesh. Work-from-home & office seating solutions.',
    h1: 'Office Chairs'
  },
  'relax-chair': {
    title: 'Relax Chairs',
    description: 'Buy relax chairs online — comfortable reclining & relaxation chairs. Cushioned seating for ultimate comfort at home.',
    h1: 'Relax Chairs'
  },
  'rocking-chairs': {
    title: 'Rocking Chairs',
    description: 'Shop rocking chairs — classic wooden & modern rocking chairs for balcony, living room & nursery. Handcrafted quality.',
    h1: 'Rocking Chairs'
  },
  'study-chair': {
    title: 'Foldable Chair for Study | Study Chairs',
    description:
      'Study chairs and foldable chair for study. Zhang folding study chairs for hostels and small rooms. Try in Ambattur or order pan-India.',
    h1: 'Study Chairs & Foldable Chair for Study',
    tagSlug: 'study-chairs',
    relatedLinks: [
      { href: '/products/zhang-foldable-study-chair', label: 'Zhang foldable chair for study' },
      { href: '/products/category/foldable-chairs', label: 'All foldable chairs' },
    ],
  },
  'dining-tables': {
    title: 'Dining Tables',
    description: 'Shop dining tables — 2, 4, 6 & 8 seater dining tables in wood, glass & marble. Modern & classic designs for every home.',
    h1: 'Dining Tables'
  },
  'dining-chairs': {
    title: 'Dining Chairs',
    description: 'Buy dining chairs online — stylish & comfortable dining room chairs. Wood, metal & upholstered options. Best prices.',
    h1: 'Dining Chairs'
  },
  'folding-dinings': {
    title: 'Folding Dining Sets in Chennai — Space-Saving Dining Tables',
    description: 'Buy folding dining sets in Chennai. Space-saving foldable dining tables and chairs for small apartments and kitchens. Visit Ambattur showroom or order online.',
    h1: 'Folding Dining Sets',
    relatedLinks: [
      { href: '/blog/foldable-dining-table-small-hall-chennai', label: 'Foldable dining in a small hall' },
      { href: '/products/category/space-saving-furniture', label: 'All space saving furniture' },
    ],
  },
  'shoe-racks': {
    title: 'Shoe Racks — Metal & Wooden Shoe Organisers',
    description: 'Buy shoe racks online. Metal, wooden and foldable shoe stands in multiple tiers. Organise your footwear neatly. Best prices, pan-India delivery from Chennai.',
    h1: 'Shoe Racks'
  },
  '2-seater': {
    title: '2 Seater Sofas',
    description: 'Shop 2 seater sofas — compact loveseats perfect for small living rooms. Fabric & leatherette options. Premium comfort.',
    h1: '2 Seater Sofas'
  },
  '3-1-1-sofas': {
    title: '3+1+1 Sofa Sets in Chennai — Complete Living Room Sets',
    description: 'Buy 3+1+1 sofa sets in Chennai. Complete living room sofa sets with 3-seater and two single seats. Fabric and leatherette options. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: '3+1+1 Sofa Sets'
  },
  'corner-sofas': {
    title: 'Corner Sofas in Chennai — L-Shaped Sectional Sofas',
    description: 'Shop corner sofas in Chennai. L-shaped sectional sofas for living rooms. Space-efficient designs with premium cushioning and fabrics. Ambattur showroom. Pan-India delivery.',
    h1: 'Corner Sofas'
  },
  'cushion-sofas': {
    title: 'Cushion Sofas — Extra-Soft Sofa Sets',
    description: 'Buy cushion sofas online. Extra-soft cushioned sofa sets for ultimate comfort. Modern designs at affordable prices. Pan-India delivery from Spacecrafts Furniture, Chennai.',
    h1: 'Cushion Sofas'
  },
  'diwans': {
    title: 'Diwans in Chennai — Traditional & Modern Diwan Sets',
    description: 'Shop diwans in Chennai. Traditional and modern diwan sets with mattress and cushions. Perfect for living rooms and guest rooms. Spacecrafts Furniture, Ambattur.',
    h1: 'Diwans'
  },
  'recliner-sofas': {
    title: 'Recliner Sofas in Chennai — Manual & Motorized Recliners',
    description: 'Buy recliner sofas in Chennai. Manual and motorized recliner sofa sets with footrest and adjustable backrest. Test in our Ambattur showroom. Pan-India delivery.',
    h1: 'Recliner Sofas'
  },
  'coffee-tables': {
    title: 'Coffee Tables & Centre Tables — Chennai',
    description: 'Shop coffee tables and centre tables in Chennai. Modern glass, wooden and marble top designs for living rooms. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Coffee Tables'
  },
  'dressing-tables': {
    title: 'Dressing Tables in Chennai — Vanity Tables with Mirror',
    description: 'Buy dressing tables in Chennai. Vanity tables with mirror and storage. Modern and classic designs for bedrooms. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Dressing Tables'
  },
  'foldable-tables': {
    title: 'Foldable Tables',
    description: 'Shop foldable tables — portable folding tables for study, dining & multipurpose use. Space-saving & easy to store.',
    h1: 'Foldable Tables',
    relatedLinks: [
      { href: '/blog/foldable-dining-table-small-hall-chennai', label: 'Foldable dining in a small hall' },
    ],
  },
  'study-office-tables': {
    title: 'Study & Office Tables in Chennai — Work Desks & Computer Tables',
    description: 'Buy study and office tables in Chennai. Work desks, computer tables and writing desks for home and office. Ergonomic designs. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Study & Office Tables',
    tagSlug: 'study-&-office-tables'
  },
  'wardrobes': {
    title: 'Wardrobes in Chennai — Single, Double & Triple Door',
    description: 'Shop wardrobes in Chennai. Single, double and triple door wardrobes in wood and engineered wood with mirror and drawers. Spacecrafts Furniture, Ambattur showroom. Pan-India delivery.',
    h1: 'Wardrobes'
  },
  'book-shelves': {
    title: 'Book Shelves — Open & Ladder Bookshelves',
    description: 'Buy book shelves online. Open, wall-mounted and ladder bookshelves. Organise your books in style. Modern designs from Spacecrafts Furniture. Pan-India delivery.',
    h1: 'Book Shelves'
  },
  'book-racks': {
    title: 'Book Racks — Compact Book Storage',
    description: 'Shop book racks. Compact and freestanding book storage solutions. Metal and wooden options for home and office. Spacecrafts Furniture, Chennai. Pan-India delivery.',
    h1: 'Book Racks'
  },
  'tv-racks': {
    title: 'TV Racks',
    description: 'Buy TV racks & entertainment units online — TV stands with storage for modern living rooms. Wall-mounted & floor options.',
    h1: 'TV Racks'
  },
  'study-chairs': {
    title: 'Foldable Chair for Study | Folding Study Chairs',
    description:
      'Foldable chair for study and folding study chairs. Sit and fold Zhang in Ambattur, or order pan-India.',
    h1: 'Study Chairs — Foldable Chair for Study',
    relatedLinks: [
      { href: '/products/zhang-foldable-study-chair', label: 'Zhang foldable chair for study' },
      { href: '/products/category/foldable-chairs', label: 'All foldable chairs' },
    ],
  },
  'study-tables': {
    title: 'Study Tables',
    description: 'Shop study tables online — sturdy study desks for students & home offices. Compact, foldable & modern designs.',
    h1: 'Study Tables'
  },
  'sofa-beds': {
    title: 'Sofa Beds in Chennai — Convertible Sofa-to-Bed',
    description: 'Buy sofa beds in Chennai. Convertible sofa-to-bed furniture for small apartments. Space-saving and multipurpose designs. Spacecrafts Furniture, Ambattur. Pan-India delivery.',
    h1: 'Sofa Beds'
  },
  'wooden-dinings': {
    title: 'Wooden Dining Sets',
    description: 'Shop wooden dining sets — solid wood dining tables & chairs. Classic & contemporary dining furniture at best prices.',
    h1: 'Wooden Dining Sets'
  },
  // Main category slugs
  'beds': {
    title: 'Beds',
    description: 'Shop all beds online — bunk beds, wooden beds, metal cots, folding beds, sofa cum beds & more. Premium quality at best prices.',
    h1: 'All Beds'
  },
  'chairs': {
    title: 'Chairs Online India — Office, Study, Rocking & Foldable',
    description: 'Buy chairs online. Ergonomic office chairs, study chairs, rocking chairs and foldable chairs at best prices. Showroom in Chennai, pan-India delivery.',
    h1: 'All Chairs'
  },
  'dining-sets': {
    title: 'Dining Sets in Chennai — 4, 6 & 8 Seater Dining Tables',
    description: 'Shop dining sets in Chennai. Dining tables and chairs in 4, 6 and 8 seater options. Wood, glass and marble finishes. Spacecrafts Furniture, Ambattur showroom. Pan-India delivery.',
    h1: 'All Dining Sets'
  },
  'sofa-sets': {
    title: '3+1+1 Sofa Sets in Chennai | Ambattur Factory',
    description:
      '3+1+1, corner and compact sofa sets from our Ambattur factory. Sit in the Chennai showroom, custom sizes for 1BHK halls, factory-direct prices. Pan-India delivery.',
    h1: 'Sofa Sets in Chennai — 3+1+1, Corner & Compact',
    subtitle:
      'Space-saving sofa sets made in Ambattur Industrial Estate. Try 3+1+1 and corner sets on the floor, or order online with no middleman.',
    keywords:
      'sofa sets Chennai, 3+1+1 sofa set, sofa set Ambattur, compact sofa Chennai, corner sofa Chennai, factory sofa sets',
  },
  'tables': {
    title: 'Tables',
    description: 'Shop tables online — study tables, coffee tables, dressing tables & foldable tables. Modern designs for every room.',
    h1: 'All Tables'
  },
  'wardrobe-racks': {
    title: 'Wardrobe & Racks',
    description: 'Shop wardrobes, book racks, shoe racks & TV racks online. Smart storage solutions for organized living.',
    h1: 'Wardrobe & Racks'
  },
  'space-saving-furniture': {
    title: 'Space Saving Furniture in Chennai | Factory Ambattur',
    description:
      'Space saving furniture in Chennai — sofa cum beds, bunker cots, foldable chairs for study, folding dining. Made in Ambattur. Try on the floor or order pan-India.',
    h1: 'Space Saving Furniture in Chennai — Factory in Ambattur',
    subtitle:
      'Factory-direct sofa cum beds, bunker beds, folding cots and compact dining. Custom sizes for 1BHK and 2BHK. Showroom in Ambattur Industrial Estate; delivery across India.',
    ogImage: '/blogs/nov/ss-1bhk-hero.jpg',
    keywords:
      'space saving furniture Chennai, space saving furniture in Chennai, space saving furniture near me, space saver furniture, sofa cum bed Chennai, bunk beds Chennai, folding furniture Ambattur, factory direct',
    relatedLinks: [
      { href: '/products/category/sofa-cum-beds', label: 'Sofa cum beds' },
      { href: '/products/category/bunk-beds', label: 'Bunker beds & bunks' },
      { href: '/products/zhang-foldable-study-chair', label: 'Foldable chair for study' },
      { href: '/products/category/folding-beds', label: 'Folding cots' },
      { href: '/blog/space-saving-furniture-1bhk-2bhk-chennai', label: '1BHK and 2BHK guide' },
      { href: '/blog/sofa-cum-bed-with-storage-chennai-1bhk', label: 'Sofa cum bed with storage story' },
      { href: '/blog/kids-bunker-bed-two-children-one-room-chennai', label: 'Kids bunk for two children' },
      { href: '/blog/adult-metal-bunker-cot-pg-hostel-chennai', label: 'Adult bunker cot for PG' },
      { href: '/blog/foldable-dining-table-small-hall-chennai', label: 'Foldable dining in a small hall' },
      { href: '/blog/sofa-cum-bed-guest-parents-visit-chennai', label: 'Guest bed when parents visit' },
      { href: '/blog/custom-size-sofa-cum-bed-odd-wall-chennai', label: 'Custom size for a short wall' },
      { href: '/store-locator', label: 'Ambattur showroom' },
    ],
  },
}

export async function generateMetadata({ params }) {
  const { slug } = params
  const meta = categoryMeta[slug]
  const siteName = 'Spacecrafts Furniture'
  const baseUrl = getPublicSiteUrl()
  const ogImage = {
    url: '/aboutus/exterior1.webp',
    width: 1200,
    height: 630,
    alt: siteName,
  }

  if (meta) {
    const title = resolveCategoryTitle(meta.title)
    const shareImage = meta.ogImage
      ? { url: meta.ogImage, width: 1200, height: 630, alt: meta.h1 || meta.title }
      : ogImage
    return {
      title,
      description: meta.description,
      keywords: meta.keywords,
      alternates: {
        canonical: `${baseUrl}/products/category/${encodeURI(slug)}`,
      },
      openGraph: {
        title: title.absolute,
        description: meta.description,
        url: `${baseUrl}/products/category/${slug}`,
        siteName,
        type: 'website',
        images: [shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: title.absolute,
        description: meta.description,
        images: [shareImage.url],
      },
    }
  }

  // Fallback: fetch category name from DB
  try {
    const cat = await getCachedCategoryBySlug(slug)

    if (cat) {
      const title = resolveCategoryTitle(cat.name)
      const description = `Shop ${cat.name} online at ${siteName}. Browse our curated collection with best prices, premium quality and free delivery across India.`
      return {
        title,
        description,
        alternates: {
          canonical: `${baseUrl}/products/category/${encodeURI(slug)}`,
        },
        openGraph: {
          title: title.absolute,
          description,
          url: `${baseUrl}/products/category/${slug}`,
          siteName,
          type: 'website',
          images: [ogImage],
        },
        twitter: {
          card: 'summary_large_image',
          title: title.absolute,
          description,
          images: [ogImage.url],
        },
      }
    }
  } catch (e) {
    // fall through
  }

  return {
    title: { absolute: `Products | ${siteName}` },
    description: `Shop furniture online at ${siteName}`,
  }
}

export default async function CategoryPage({ params, searchParams }) {
  const { slug } = params
  let products = []
  let categories = []
  let brands = []
  let currentCategory = null
  let isSubCategory = false
  let totalCount = 0
  const PRODUCTS_PER_PAGE = 16

  try {
    const catData = await getCachedCategoryBySlug(slug)

    // If no DB category found, treat as sub-category tag filter
    if (!catData) {
      // Check if we have SEO metadata for this sub-category slug
      const meta = categoryMeta[slug]
      if (meta) {
        currentCategory = { id: null, name: meta.h1 || meta.title, slug }
        isSubCategory = true
      } else {
        notFound()
      }
    } else {
      currentCategory = catData
    }

    const meta = categoryMeta[slug]
    const subCatMatch = SUB_CATEGORIES.find((sc) => sc.slug === slug)
    const tagToFilter = meta?.tagSlug || subCatMatch?.slug || slug

    const listing = await getCachedCategoryListing(
      slug,
      {
        page: searchParams?.page || '1',
        perPage: PRODUCTS_PER_PAGE,
        brands: searchParams?.brands || '',
        subcategories: searchParams?.subcategories || '',
        tags: searchParams?.tags || searchParams?.tag || '',
        minPrice: searchParams?.minPrice || '',
        maxPrice: searchParams?.maxPrice || '',
        sort: searchParams?.sort || 'rating-desc',
      },
      {
        collectionTags: slug in COLLECTION_TAGS ? COLLECTION_TAGS[slug] : null,
        isSubCategory,
        tagToFilter: isSubCategory ? tagToFilter : null,
        categoryId: !isSubCategory && !(slug in COLLECTION_TAGS) ? currentCategory.id : null,
      }
    )

    products = listing.products
    categories = listing.categories
    brands = listing.brands
    totalCount = listing.totalCount
  } catch (error) {
    if (
      error?.digest === 'DYNAMIC_SERVER_USAGE' ||
      String(error?.message || '').includes('Dynamic server usage')
    ) {
      throw error
    }
    console.error('Error fetching category products:', error)
  }

  if (!currentCategory) {
    notFound()
  }

  const meta = categoryMeta[slug]
  const categoryTitle = meta?.h1 || currentCategory.name
  const currentPage = parseInt(searchParams?.page || '1', 10)
  const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE)

  // Filter sub-categories to show only relevant ones for the current category
  const meta2 = categoryMeta[slug]
  const tagSlugResolved = meta2?.tagSlug || slug
  const currentSubCat = isSubCategory ? SUB_CATEGORIES.find(sc => sc.slug === slug || sc.slug === tagSlugResolved) : null
  const relevantSubCategories = SUB_CATEGORIES

  const collectionJsonLd =
    (slug === 'bunk-beds' || slug === 'space-saving-furniture') && meta
      ? {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: meta.h1,
          description: meta.description,
          url: `${getPublicSiteUrl()}/products/category/${slug}`,
          isPartOf: {
            '@type': 'WebSite',
            name: 'Spacecrafts Furniture',
            url: getPublicSiteUrl(),
          },
        }
      : null

  return (
    <>
      {collectionJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
        />
      )}
    <ProductsClient 
      initialProducts={products}
      categories={categories}
      brands={brands}
      subCategories={relevantSubCategories}
      searchParams={{
        ...searchParams,
        categories: slug
      }}
      categoryPage={{
        slug: currentCategory.slug,
        tagSlug: meta2?.tagSlug || currentCategory.slug,
        name: categoryTitle,
        description: meta?.description || `Browse our collection of ${currentCategory.name}`,
        subtitle: meta?.subtitle,
        relatedLinks: meta?.relatedLinks,
        isSubCategory: isSubCategory
      }}
      currentPage={currentPage}
      totalPages={totalPages}
      totalCount={totalCount}
    />
    </>
  )
}
