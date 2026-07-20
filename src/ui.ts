import Phaser from 'phaser';

export const WIDTH = 720;
export const HEIGHT = 1280;

const BEST_SCORE_PREFIX = 'gamehub_best_';

export function getBestScore(gameKey: string): number {
  return Number(localStorage.getItem(BEST_SCORE_PREFIX + gameKey)) || 0;
}

export function saveBestScore(gameKey: string, score: number): number {
  const best = Math.max(getBestScore(gameKey), score);
  localStorage.setItem(BEST_SCORE_PREFIX + gameKey, String(best));
  return best;
}

export function addTitle(scene: Phaser.Scene, text: string): Phaser.GameObjects.Text {
  return scene.add
    .text(WIDTH / 2, 140, text, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '72px',
      fontStyle: 'bold',
      color: '#ffffff',
    })
    .setOrigin(0.5);
}

export function addButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: string,
  color: number,
  onTap: () => void
): Phaser.GameObjects.Container {
  const width = 480;
  const height = 110;
  const bg = scene.add
    .rectangle(0, 0, width, height, color)
    .setStrokeStyle(4, 0xffffff, 0.25);
  const text = scene.add
    .text(0, 0, label, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '44px',
      fontStyle: 'bold',
      color: '#ffffff',
    })
    .setOrigin(0.5);

  const button = scene.add.container(x, y, [bg, text]);
  button.setSize(width, height);
  button.setInteractive({ useHandCursor: true });
  button.on('pointerdown', () => {
    scene.tweens.add({
      targets: button,
      scale: 0.94,
      duration: 60,
      yoyo: true,
      onComplete: onTap,
    });
  });
  return button;
}

export function showGameOver(scene: Phaser.Scene, gameKey: string, score: number): void {
  const best = saveBestScore(gameKey, score);

  scene.add
    .rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0x000000, 0.7)
    .setDepth(10);
  scene.add
    .text(WIDTH / 2, HEIGHT / 2 - 220, 'Game Over', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '80px',
      fontStyle: 'bold',
      color: '#ff6b6b',
    })
    .setOrigin(0.5)
    .setDepth(11);
  scene.add
    .text(WIDTH / 2, HEIGHT / 2 - 90, `Score: ${score}\nBest: ${best}`, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '52px',
      color: '#ffffff',
      align: 'center',
    })
    .setOrigin(0.5)
    .setDepth(11);

  addButton(scene, WIDTH / 2, HEIGHT / 2 + 100, 'Play Again', 0x2ecc71, () =>
    scene.scene.restart()
  ).setDepth(11);
  addButton(scene, WIDTH / 2, HEIGHT / 2 + 250, 'Menu', 0x3498db, () =>
    scene.scene.start('Menu')
  ).setDepth(11);
}
