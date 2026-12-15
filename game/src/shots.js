// shots.js — staged states for the entry screenshots (?shot=cover …).
// Each one is a real render of the game mid-play, frozen so the
// timer holds still while the picture is taken. Normal play never
// passes a shot parameter.

import { SCENES } from './scenes.js';

export function applyShot(game, shot, ui) {
  game.frozen = true;
  switch (shot) {
    case 'cover':
      // Scene 1 mid-hunt: three ringed, four still hiding.
      game.startScene(0, {
        foundIds: ['moon-shape', 'sail-stripes', 'lighthouse-lamp'],
        score: 375, streak: 3, timeLeft: 84, hintsLeft: 2,
        message: 'Well spotted! The lighthouse lamp went out. 4 to go.',
      });
      return true;
    case 'market':
      // Scene 2 deeper in: four ringed, a hint glowing on the fruit.
      game.startScene(1, {
        foundIds: ['big-lantern', 'awning-colour', 'tea-sign', 'jar-colour'],
        score: 1250, streak: 4, timeLeft: 96, hintsLeft: 2,
        message: 'A lantern glows near one of the secrets… (−50)',
      });
      game.hintTarget = 'fruit-colour';
      game.hintUntil = performance.now() + 3600000;
      return true;
    case 'glasshouse':
      // Scene 3: five ringed among the ferns, six still hiding.
      game.startScene(2, {
        foundIds: ['fern-sign', 'butterfly', 'bloom-colour', 'pot-stripe', 'can-colour'],
        score: 2100, streak: 5, timeLeft: 104, hintsLeft: 1,
        message: 'Keen as a harbour cat! The butterfly changed its wings. 6 to go.',
      });
      return true;
    case 'square':
      // Scene 4 mid-hunt: five ringed, seven still hiding.
      game.startScene(3, {
        foundIds: ['balloon-stripes', 'clock-time', 'cafe-awning', 'fountain-jets', 'basket-flowers'],
        score: 3400, streak: 5, timeLeft: 118, hintsLeft: 2,
        message: 'Sharp eyes! The clock tells a different time. 7 to go.',
      });
      return true;
    case 'clear': {
      // The scene-clear celebration over the finished glasshouse.
      game.startScene(2, {
        foundIds: SCENES[2].differences.map((d) => d.id),
        score: 2650, streak: 11, timeLeft: 47, hintsLeft: 1,
      });
      game.mistakes = 1;
      game.hintsUsed = 1;
      game.clearScene();
      return true;
    }
    case 'title':
      ui.showTitle();
      return true;
    default:
      game.frozen = false;
      return false;
  }
}
