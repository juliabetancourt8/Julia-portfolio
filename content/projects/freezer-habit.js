export default {
  slug: 'freezer-habit',
  order: 2.5,
  title: 'Freezer Habit',
  what: 'Concept and packaging for a frozen Danonino',
  context: 'La Llotja · competition organised by Danone',
  kind: 'Academic',
  categories: ['campaign', 'product'],
  line: 'Danonino, the petit suisse we all froze as kids, sold as a push-up ice lolly.',
  notice: 'Academic project, entered in an awards competition organised by Danone. Not a Danone product.',
  approval: null,
  facts: [
    ['Stage', 'Concept and renders'],
  ],
  preview: 'images/freezer-habit/card.webp',
  card: { src: 'images/freezer-habit/card.webp', cutout: true },
  coverSize: 'inset',
  cover: { src: 'images/freezer-habit/render-pack.jpg', alt: 'Render of the push-up pack floating on a pale blue background: square pink lid, tapered white body with pink and yellow drips, banana and strawberry, refréscate con Danone, current Danone logo', ratio: '4/5', note: 'Updated 3D study, built in Blender from the original design' },
  // Cut-out pack above the one-line description, and the four views first on the page (Júlia, 2026-12-28).
  headImage: { src: 'images/freezer-habit/pack-cutout.png', alt: 'The push-up pack, cut out: pink Danonino lid, drips, strawberry and banana' },
  top:
  { views: [
      { src: 'images/freezer-habit/view-front.webp', key: 'A', label: 'Front', alt: 'The pack from the front: drips, strawberry and banana, refréscate con Danone' },
      { src: 'images/freezer-habit/view-side.webp', key: 'B', label: 'Side', alt: 'The pack from the side, showing the taper' },
      { src: 'images/freezer-habit/view-back.webp', key: 'C', label: 'Back', alt: 'The back of the pack: the Danonino dino’s face in relief on the fluted body, no colour' },
      { src: 'images/freezer-habit/view-top.webp', key: 'D', label: 'Top', alt: 'The square pink lid from above: Danonino, fresa y plátano, 300 g', w: 1.15 },
    ], caption: 'The pack from every side. 3D study.' },
  // How the idea came together: shown as four numbered steps on the project page.
  process: [
    ['Insight', 'Lots of us froze our Danonino as kids and ate it like an ice lolly. The habit was already there.'],
    ['Concept', 'Turn the habit into the product: a Danonino made to be frozen and eaten as a push-up.'],
    ['Development', 'A tall, tapered push-up pack in pink and white, shown in renders.'],
  ],
  story: [
    // Why the push-up: the petit suisse pot next to the new pack, with line drawings over the render.
    { image: { src: 'images/freezer-habit/pot-to-push-up.jpg', alt: 'Four pink fluted petit suisse pots next to the push-up pack, with blue line drawings: a spoon in a pot, a dashed arrow with a snowflake to the push-up, an arrow pushing up from below, and labels for the lid, flutes and taper', ratio: '2400/1500' }, caption: 'Why this shape: from a pot eaten with a spoon to a push-up a child holds in one hand. Generic pots, sketches over the render. Reconstructed.', size: 'full' },
    { spec: {
      title: 'Exploded view',
      image: { src: 'images/freezer-habit/view-explode.webp', alt: 'The lid lifted off the pack, showing the open square top of the body' },
      items: [
        ['Lid', 'Square and pink: Danonino, fresa y plátano, 300 g.'],
        ['Body', 'Tapered: wide under the lid, narrow at the base for a child’s hand.'],
        ['Flutes', 'Vertical ribs all round, like the petit suisse pot.'],
        ['Front', 'Drips running down from the lid, strawberry and banana, refréscate con Danone.'],
        ['Back', 'No print: the Danonino dino’s face in relief, like on the petit suisse pot.'],
        ['Use', 'Freeze, open, push up from the base.'],
      ],
      swatches: [
        { hex: '#F082C0', name: 'Lid pink' }, { hex: '#C9507A', name: 'Strawberry' }, { hex: '#E2AD2C', name: 'Banana' }, { hex: '#F6F2EC', name: 'White' },
      ],
    }, caption: 'Parts of the 3D study. Reconstructed.' },
    { image: { src: 'images/freezer-habit/label-unrolled.jpg', alt: 'The label unrolled flat: a wide-topped trapezoid with the drips along the top, the front print and the face centres marked', ratio: '2400/1000' }, caption: 'The label unrolled. Approximate, from the 3D study.', size: 'full' },
    // Line drawings straight on the page grid, drawn after the renders (not the original sketches).
    { drawing: 'freezer-habit', caption: 'The pack from the front and side, and the lid from above. Reconstructed.' },
    { collage: [
      { image: { src: 'images/freezer-habit/render-lid.jpg', alt: 'The push-up pack tilted towards the camera, showing the pink lid with Danonino, fresa y plátano and 300 g', ratio: '2400/1500' }, caption: 'The lid from above.', col: '1 / 8', row: '1' },
      { image: { src: 'images/freezer-habit/render-scale.jpg', alt: 'A smooth, faceless clay figure the size of a young child holding the pack in one hand, to show its size', ratio: '4/5' }, caption: 'Scale: the pack in a child’s hand. Stylised figure, about 1.1 m tall.', col: '8 / 13', row: '1 / 3' },
      { image: { src: 'images/freezer-habit/render-pair.jpg', alt: 'Two push-up packs, one showing the printed front and one the back, where the Danonino dino’s face is pressed into the plastic in relief', ratio: '2400/1500' }, caption: 'Front and back: the dino’s face in relief, like on the pot.', col: '2 / 8', row: '2' },
    ] },
    { image: { src: 'images/freezer-habit/use-steps.webp', bare: true, alt: 'How it is used in three steps: freeze the pack upright, open the lid, push from the bottom so the ice cream rises', ratio: '24/13' }, caption: 'How it is used: freeze, open, push up. Updated 3D study in Blender based on the original pack design; academic project, not a Danone product.', size: 'full' },
  ],
};
