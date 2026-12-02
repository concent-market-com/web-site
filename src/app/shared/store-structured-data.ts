const origin = 'https://concent-market.com';
const company = {
  '@type': 'Organization',
  '@id': origin + '/#organization',
  name: '株式会社Ｓａｕｄｅ',
  url: origin + '/',
};

function bakery(
  id: string,
  name: string,
  telephone: string,
  postalCode: string,
  addressLocality: string,
  streetAddress: string,
) {
  return {
    '@type': 'Bakery',
    '@id': origin + '/#' + id,
    url: origin + '/#' + id,
    name,
    telephone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'JP',
      addressRegion: '兵庫県',
      addressLocality,
      streetAddress,
      postalCode,
    },
    parentOrganization: { '@id': company['@id'] },
    openingHours: 'We-Su 09:00-18:00',
  };
}

export const stores = {
  shukugawa: bakery('shukugawa', 'コンセントマーケット 夙川本店', '0798-23-0707', '662-0047', '西宮市', '寿町5-15'),
  takarazuka: bakery(
    'takarazuka',
    'コンセントマーケット to table 宝塚店',
    '0797-85-0208',
    '665-0844',
    '宝塚市',
    '武庫川町4-10',
  ),
};

export function setStoreStructuredData(document: Document, page: '/' | '/recruit/') {
  const url = origin + page;
  const graph =
    page === '/'
      ? [company, stores.shukugawa, stores.takarazuka]
      : [
          {
            '@type': 'WebPage',
            '@id': url + '#webpage',
            url,
            name: 'コンセントマーケット 採用情報',
            publisher: { '@id': company['@id'], name: company.name, '@type': 'Organization' },
            inLanguage: 'ja',
          },
        ];
  const script = document.getElementById('store-structured-data') ?? document.createElement('script');
  script.id = 'store-structured-data';
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  document.head.appendChild(script);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
}
