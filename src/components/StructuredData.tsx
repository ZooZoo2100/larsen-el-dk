import React from 'react';

export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: 'Larsen El ApS',
    image: 'https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png',
    url: 'https://larsen-el.dk/',
    telephone: '+4522157359',
    email: 'elektriker@larsen-el.dk',
    vatID: 'DK38255827',
    taxID: 'DK38255827',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Egernæs 10',
      postalCode: '4390',
      addressLocality: 'Vipperød',
      addressCountry: 'DK'
    },
    description: 'Din lokale elektriker i Holbæk og omegn. Alt elarbejde udføres - STORT som småt.',
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 55.6669,
        longitude: 11.7583
      },
      geoRadius: '50000'
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
