import Phaser from 'phaser';
import { WIDTH, HEIGHT, showGameOver } from '../ui';

const BUBBLE_COLORS = [0x9b59b6, 0x3498db, 0x2ecc71, 0xf1c40f, 0xe67e22];

/**
 * Bubble Pop: bubbles float up from the bottom. Tap them before they
 * escape off the top. You have 3 lives; spawning speeds up over time.
 */
export class BubblePopScene extends Phaser.Scene {
  private bubbles!: Phaser.GameObjects.Group;
  private scoreText!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private score = 0;
  private lives = 3;
  private spawnDelay = 1000;
  private gameOver = false;
  private spawnTimer!: Phaser.Time.TimerEvent;

  constructor() {
    super('BubblePop');
  }

  create(): void {
    this.score = 0;
    this.lives = 3;
    this.spawnDelay = 1000;
    this.gameOver = false;

    this.bubbles = this.add.group();

    this.scoreText = this.add
      .text(60, 50, 'Score: 0', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '44px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setDepth(5);
    this.livesText = this.add
      .text(WIDTH - 60, 50, '♥ 3', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '44px',
        fontStyle: 'bold',
        color: '#ff6b6b',
      })
      .setOrigin(1, 0)
      .setDepth(5);
    this.add
      .text(WIDTH / 2, HEIGHT - 60, 'Pop bubbles before they escape!', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '32px',
        color: '#a0a0c0',
      })
      .setOrigin(0.5);

    this.spawnTimer = this.time.addEvent({
      delay: this.spawnDelay,
      loop: true,
      callback: () => this.spawnBubble(),
    });
  }

  private spawnBubble(): void {
    const radius = Phaser.Math.Between(45, 85);
    const x = Phaser.Math.Between(radius + 20, WIDTH - radius - 20);
    const color = Phaser.Math.RND.pick(BUBBLE_COLORS);
    // Smaller bubbles rise faster and score more
    const speed = Phaser.Math.Between(150, 260) + (85 - radius) * 3;

    const bubble = this.add.circle(x, HEIGHT + radius, radius, color, 0.85);
    bubble.setStrokeStyle(4, 0xffffff, 0.4);
    bubble.setData('speed', speed);
    bubble.setData('points', Math.max(1, Math.round((85 - radius) / 10) + 1));
    bubble.setInteractive({ useHandCursor: true });
    bubble.on('pointerdown', () => this.popBubble(bubble));
    this.bubbles.add(bubble);
  }

  private popBubble(bubble: Phaser.GameObjects.Arc): void {
    if (this.gameOver) return;
    this.score += bubble.getData('points') as number;
    this.scoreText.setText(`Score: ${this.score}`);

    const burst = this.add.circle(bubble.x, bubble.y, bubble.radius, 0xffffff, 0.5);
    this.tweens.add({
      targets: burst,
      scale: 1.6,
      alpha: 0,
      duration: 180,
      onComplete: () => burst.destroy(),
    });
    this.bubbles.remove(bubble, true, true);

    // Speed up spawning gradually
    if (this.spawnDelay > 400) {
      this.spawnDelay -= 8;
      this.spawnTimer.reset({
        delay: this.spawnDelay,
        loop: true,
        callback: () => this.spawnBubble(),
      });
    }
  }

  update(_time: number, delta: number): void {
    if (this.gameOver) return;

    for (const obj of this.bubbles.getChildren()) {
      const bubble = obj as Phaser.GameObjects.Arc;
      bubble.y -= ((bubble.getData('speed') as number) * delta) / 1000;

      if (bubble.y < -bubble.radius) {
        this.bubbles.remove(bubble, true, true);
        this.lives -= 1;
        this.livesText.setText(`♥ ${Math.max(0, this.lives)}`);
        this.cameras.main.flash(150, 255, 60, 60);
        if (this.lives <= 0) {
          this.endGame();
          return;
        }
      }
    }
  }

  private endGame(): void {
    this.gameOver = true;
    this.spawnTimer.remove();
    showGameOver(this, 'bubble', this.score);
  }
}
