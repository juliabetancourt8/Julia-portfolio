export default {
  slug: 'paper-weight',
  order: 6,
  title: 'Paper Weight',
  what: 'Product communication',
  context: 'Fedrigoni Self-Adhesives',
  kind: 'Professional',
  year: '[[years]]',
  categories: ['brand', 'campaign'],
  line: 'Showing what a self-adhesive paper can do, with the paper and the finish as part of the message.',
  notice: null,
  approval: 'Confirm which pieces are originals. Anything recreated must say "Reconstructed" in its caption.',
  facts: [
    ['My part', 'Design of flyers and printed pieces [[confirm which]]'],
    ['Papers & finishes', '[[papers, textures, finishes]]'],
  ],
  // TEST IMAGE ONLY: generated paper swatches to try the colour-on-hover effect. Replace with real photos.
  cover: { src: 'images/sample/paper-swatches.jpg', sample: true, alt: 'Sample image: coloured paper sheets (test, not real work)', note: 'Printed pieces in raking light, texture visible' },
  // How the idea came together: shown as four numbered steps on the project page.
  process: [
    ['Insight', '[[What clients did not see in a technical product sheet]]'],
    ['Research', '[[Papers, textures and finishes you chose to show, and why]]'],
    ['Concept', '[[The idea behind the pieces: let the material speak for itself?]]'],
    ['Development', 'Product sheets, newsletters and trade fair pieces, from layout to production [[confirm which pieces are shown]].'],
  ],
  story: [
    {
      pair: [
        { src: null, alt: '', ratio: '3/4', note: 'Flyer, front', caption: '[[Piece]] · [[Original / Reconstructed]]' },
        { src: null, alt: '', ratio: '3/4', note: 'Flyer, back or second piece', caption: '[[Piece]] · [[Original / Reconstructed]]' },
      ],
    },
    { image: { src: null, alt: '', ratio: '16/9', note: 'Macro of a finish: texture, foil, varnish or emboss' }, caption: '[[Paper and finish used.]]', size: 'wide' },
    { text: '[[Optional: one sentence on what the paper choice added.]]' },
  ],
};
