import Phaser from 'phaser';
import { WIDTH, HEIGHT, addButton, getBestScore } from '../ui';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create(): void {
    this.add
      .text(WIDTH / 2, 240, 'GameHub', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '110px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    this.add
      .text(WIDTH / 2, 340, 'Pick a game', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '40px',
        color: '#a0a0c0',
      })
      .setOrigin(0.5);

    this.addGameEntry(560, 'Tap Dodge', 'dodge', 0xe74c3c, 'TapDodge');
    this.addGameEntry(780, 'Bubble Pop', 'bubble', 0x9b59b6, 'BubblePop');

    this.add
      .text(WIDTH / 2, HEIGHT - 80, 'More games coming soon', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '30px',
        color: '#606080',
      })
      .setOrigin(0.5);
  }

  private addGameEntry(
    y: number,
    label: string,
    gameKey: string,
    color: number,
    sceneKey: string
  ): void {
    addButton(this, WIDTH / 2, y, label, color, () => this.scene.start(sceneKey));
    this.add
      .text(WIDTH / 2, y + 80, `Best: ${getBestScore(gameKey)}`, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '30px',
        color: '#a0a0c0',
      })
      .setOrigin(0.5);
  }
}
