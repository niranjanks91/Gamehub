import Phaser from 'phaser';
import { MenuScene } from './scenes/MenuScene';
import { TapDodgeScene } from './scenes/TapDodgeScene';
import { BubblePopScene } from './scenes/BubblePopScene';

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#1a1a2e',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 720,
    height: 1280,
  },
  physics: {
    default: 'arcade',
    arcade: { debug: false },
  },
  scene: [MenuScene, TapDodgeScene, BubblePopScene],
});
