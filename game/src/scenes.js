// scenes.js — the four pictures of Twin Lanterns and every difference
// hidden in them. Coordinates are in the 560×420 scene space; `r` is
// the generous click radius around each change, `label` is what the
// game congratulates you with when you find it.

import { paintHarbor } from './paint-harbor.js';
import { paintMarket } from './paint-market.js';
import { paintGreenhouse } from './paint-greenhouse.js';
import { paintSquare } from './paint-square.js';

export const SCENES = [
  {
    id: 'harbor',
    name: 'Lantern Cove at Dusk',
    subtitle: 'Scene 1 · the harbor',
    paint: paintHarbor,
    time: 120,
    differences: [
      { id: 'moon-shape', x: 66, y: 58, r: 34, label: 'The moon filled itself in' },
      { id: 'missing-gull', x: 322, y: 74, r: 30, label: 'A gull flew away' },
      { id: 'lighthouse-lamp', x: 494, y: 104, r: 34, label: 'The lighthouse lamp went out' },
      { id: 'sail-stripes', x: 178, y: 288, r: 42, label: 'The sail gained coral stripes' },
      { id: 'sign-word', x: 74, y: 350, r: 40, label: 'The fish sign now sells crab' },
      { id: 'dock-cat', x: 268, y: 388, r: 36, label: 'The dock cat slipped away' },
      { id: 'crate-star', x: 469, y: 403, r: 30, label: 'The painted star vanished' },
    ],
  },
  {
    id: 'market',
    name: 'The Night Market',
    subtitle: 'Scene 2 · lanterns and spice',
    paint: paintMarket,
    time: 135,
    differences: [
      { id: 'market-moon', x: 48, y: 48, r: 30, label: 'The moon is whole tonight' },
      { id: 'big-lantern', x: 280, y: 86, r: 32, label: 'The great lantern is missing' },
      { id: 'awning-colour', x: 110, y: 148, r: 44, label: 'The fruit stall changed its awning' },
      { id: 'flag-colour', x: 375, y: 133, r: 28, label: 'The stall flag turned gold' },
      { id: 'roof-cat', x: 478, y: 118, r: 32, label: 'The roof cat wandered off' },
      { id: 'tea-sign', x: 280, y: 205, r: 38, label: 'Tea became pie' },
      { id: 'fruit-colour', x: 82, y: 282, r: 40, label: 'Oranges ripened into limes' },
      { id: 'hat-colour', x: 205, y: 312, r: 32, label: 'A shopper swapped her hat' },
      { id: 'jar-colour', x: 452, y: 300, r: 34, label: 'The honey jar turned violet' },
    ],
  },
  {
    id: 'greenhouse',
    name: 'The Glasshouse',
    subtitle: 'Scene 3 · ferns and sunlight',
    paint: paintGreenhouse,
    time: 150,
    differences: [
      { id: 'glass-cloud', x: 118, y: 66, r: 42, label: 'A cloud drifted away' },
      { id: 'fern-sign', x: 280, y: 83, r: 44, label: 'Ferns became herbs' },
      { id: 'hanging-pot', x: 196, y: 122, r: 34, label: 'A hanging fern was taken down' },
      { id: 'butterfly', x: 420, y: 140, r: 32, label: 'The butterfly changed its wings' },
      { id: 'bloom-colour', x: 58, y: 196, r: 30, label: 'The pink bloom turned yellow' },
      { id: 'branch-bird', x: 488, y: 196, r: 34, label: 'The bluebird flew off' },
      { id: 'mushroom-colour', x: 424, y: 252, r: 36, label: 'The mushrooms turned teal' },
      { id: 'snail', x: 150, y: 288, r: 30, label: 'The snail slid away' },
      { id: 'pot-stripe', x: 280, y: 330, r: 38, label: 'The monstera pot changed its stripe' },
      { id: 'can-colour', x: 104, y: 380, r: 40, label: 'The watering can was repainted' },
      { id: 'sun-cat', x: 452, y: 380, r: 38, label: 'The sun-patch cat moved on' },
    ],
  },
  {
    id: 'square',
    name: 'Clocktower Square at Dawn',
    subtitle: 'Scene 4 · the final hunt',
    paint: paintSquare,
    time: 165,
    differences: [
      { id: 'tower-flag', x: 297, y: 26, r: 28, label: 'The tower pennant changed colour' },
      { id: 'balloon-stripes', x: 96, y: 74, r: 48, label: 'The balloon was re-striped' },
      { id: 'clock-time', x: 280, y: 190, r: 42, label: 'The clock tells a different time' },
      { id: 'tree-apples', x: 196, y: 238, r: 50, label: 'Every apple was picked' },
      { id: 'lit-window', x: 532, y: 241, r: 28, label: 'Someone lit a window' },
      { id: 'cafe-awning', x: 96, y: 284, r: 44, label: 'The café awning turned violet' },
      { id: 'shop-sign', x: 462, y: 239, r: 42, label: 'Books became cakes' },
      { id: 'lamp-lit', x: 52, y: 306, r: 32, label: 'The street lamp went out' },
      { id: 'fountain-jets', x: 280, y: 312, r: 48, label: 'The fountain stopped dancing' },
      { id: 'basket-flowers', x: 472, y: 340, r: 32, label: 'Flowers became a baguette' },
      { id: 'missing-pigeon', x: 210, y: 382, r: 30, label: 'A pigeon strutted away' },
      { id: 'square-dog', x: 352, y: 396, r: 34, label: 'The little dog ran off' },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);
