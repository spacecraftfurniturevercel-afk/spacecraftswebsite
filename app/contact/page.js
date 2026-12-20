import ContactClient from '../../components/ContactClient'

export const metadata = {
  title: {
    absolute: 'Call Spacecrafts Ambattur | WhatsApp, Hours, Map',
  },
  description:
    'Call or WhatsApp Spacecrafts Ambattur. Open Mon–Fri 9:30 AM–9:30 PM, Sat–Sun 10 AM–10 PM. Enquiry form, map and factory-showroom in Chennai.',
  keywords:
    'contact spacecrafts furniture, spacecrafts ambattur contact, furniture shop Ambattur contact, furniture showroom Chennai hours, space saving furniture Ambattur',
  alternates: {
    canonical: 'https://www.spacecraftsfurniture.in/contact',
  },
  openGraph: {
    title: 'Call Spacecrafts Ambattur | WhatsApp, Hours, Map',
    description:
      'Call or WhatsApp the Ambattur factory-showroom. Open 7 days. Hours, map and enquiry form.',
    url: 'https://www.spacecraftsfurniture.in/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Call Spacecrafts Ambattur | WhatsApp, Hours, Map',
    description: 'Call or WhatsApp. Open 7 days. Ambattur factory-showroom hours and map.',
  },
}

export default function Contact() {
  return <ContactClient />
}
