export default {
  slug: 'smell-first',
  order: 4,
  title: 'Smell First',
  what: 'Scented sticker for point of sale',
  context: 'Natulim',
  kind: 'Professional',
  year: '[[year]]',
  categories: ['campaign', 'product'],
  line: 'Letting customers smell a shampoo before they buy it.',
  notice: null,
  approval: 'Confirm with Natulim that this can be shown, and how far it got.',
  facts: [
    ['My part', '[[your part]]'],
    ['Stage', '[[idea / prototype / produced]]'],
  ],
  cover: { src: null, alt: 'Close-up of the scented sticker', note: 'Macro shot of the sticker' },
  // How the idea came together: shown as four numbered steps on the project page.
  process: [
    ['Insight', 'Fragrance matters when choosing a shampoo, but it usually stays sealed until after purchase.'],
    ['Research', '[[What you looked at: how other brands let people try a scent in store, what customers asked]]'],
    ['Concept', 'Let people smell it before they buy it: a scented sticker right at the point of sale.'],
    ['Development', '[[Format, where it sits, who produced it, how far it got]]'],
  ],
  story: [
    { text: 'Fragrance matters when choosing a shampoo, but it usually stays sealed until after purchase.' },
    { image: { src: null, alt: '', ratio: '4/3', note: 'A hand trying the sticker' }, caption: '[[Where the sticker sits: pack, shelf or display.]]', size: 'wide' },
    {
      pair: [
        { src: null, alt: '', ratio: '4/5', note: 'Sticker format or print detail', caption: '[[Format.]]' },
        { src: null, alt: '', ratio: '4/5', note: 'The sticker in its retail context', caption: '[[In store.]]' },
      ],
    },
  ],
};
