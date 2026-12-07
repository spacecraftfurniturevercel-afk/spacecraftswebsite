import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#222', margin: 0 }}>404</h1>
      <p style={{ fontSize: '1.125rem', color: '#555', marginTop: '0.75rem' }}>
        This page could not be found.
      </p>
      <p style={{ fontSize: '0.95rem', color: '#666', marginTop: '0.5rem', maxWidth: '28rem' }}>
        The product or page may have moved. Try the showroom catalogue instead.
      </p>
      <p style={{ marginTop: '1.5rem', fontSize: '0.95rem', lineHeight: 1.8 }}>
        <Link href="/products">All products</Link>
        {' · '}
        <Link href="/products/category/space-saving-furniture">Space saving furniture</Link>
        {' · '}
        <Link href="/products/category/bunk-beds">Bunker beds</Link>
        {' · '}
        <Link href="/products/category/sofa-cum-beds">Sofa cum beds</Link>
        {' · '}
        <Link href="/store-locator">Ambattur showroom</Link>
      </p>
    </div>
  )
}
