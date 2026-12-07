import ContactClient from '../../components/ContactClient'

export const metadata = {
  title: {
    absolute: 'Contact Ambattur Showroom | Call, WhatsApp & Hours',
  },
  description:
    'Contact Spacecrafts - Ambattur. Call, WhatsApp or enquiry form. Open Mon–Fri 9:30 AM–9:30 PM, Sat–Sun 10 AM–10 PM. Space-saving furniture factory in Chennai.',
  keywords:
    'contact spacecrafts furniture, furniture shop Ambattur contact, furniture showroom Chennai, space saving furniture Ambattur, bulk order enquiry',
  alternates: {
    canonical: 'https://www.spacecraftsfurniture.in/contact',
  },
  openGraph: {
    title: 'Contact Ambattur Showroom | Call, WhatsApp & Hours',
    description:
      'Call, WhatsApp or send an enquiry. Ambattur factory-showroom, open 7 days. Space-saving furniture, sold direct.',
    url: 'https://www.spacecraftsfurniture.in/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Ambattur Showroom | Call, WhatsApp & Hours',
    description: 'Call, WhatsApp or enquiry form. Open 7 days. Ambattur, Chennai factory-showroom.',
  },
}

export default function Contact() {
  return <ContactClient />
}
