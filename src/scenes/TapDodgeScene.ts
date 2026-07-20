import Phaser from 'phaser';
import { WIDTH, HEIGHT, showGameOver } from '../ui';

const LANES = [WIDTH * 0.2, WIDTH * 0.5, WIDTH * 0.8];
const PLAYER_Y = HEIGHT - 220;

/**
 * Tap Dodge: blocks fall down three lanes. Tap the left or right half of
 * the screen to switch lanes and dodge them. Speed ramps up over time.
 */
export class TapDodgeScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private blocks!: Phaser.GameObjects.Group;
  private scoreText!: Phaser.GameObjects.Text;
  private lane = 1;
  private score = 0;
  private fallSpeed = 380;
  private spawnDelay = 900;
  private gameOver = false;
  private spawnTimer!: Phaser.Time.TimerEvent;

  constructor() {
    super('TapDodge');
  }

  create(): void {
    this.lane = 1;
    this.score = 0;
    this.fallSpeed = 380;
    this.spawnDelay = 900;
    this.gameOver = false;

    for (const laneX of LANES) {
      this.add.rectangle(laneX, HEIGHT / 2, 4, HEIGHT, 0xffffff, 0.06);
    }

    this.player = this.add.rectangle(LANES[this.lane], PLAYER_Y, 110, 110, 0x2ecc71);
    this.blocks = this.add.group();

    this.scoreText = this.add
      .text(WIDTH / 2, 70, '0', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '64px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    this.add
      .text(WIDTH / 2, HEIGHT - 60, 'Tap left / right to dodge', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '32px',
        color: '#a0a0c0',
      })
      .setOrigin(0.5);

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.gameOver) return;
      this.lane = Phaser.Math.Clamp(this.lane + (pointer.x < WIDTH / 2 ? -1 : 1), 0, 2);
      this.tweens.add({
        targets: this.player,
        x: LANES[this.lane],
        duration: 80,
      });
    });

    this.spawnTimer = this.time.addEvent({
      delay: this.spawnDelay,
      loop: true,
      callback: () => this.spawnBlock(),
    });
  }

  private spawnBlock(): void {
    const laneX = LANES[Phaser.Math.Between(0, 2)];
    const block = this.add.rectangle(laneX, -80, 120, 120, 0xe74c3c);
    this.blocks.add(block);
  }

  update(_time: number, delta: number): void {
    if (this.gameOver) return;

    const dy = (this.fallSpeed * delta) / 1000;
    for (const obj of this.blocks.getChildren()) {
      const block = obj as Phaser.GameObjects.Rectangle;
      block.y += dy;

      if (
        Math.abs(block.x - this.player.x) < 100 &&
        Math.abs(block.y - this.player.y) < 110
      ) {
        this.endGame();
        return;
      }

      if (block.y > HEIGHT + 80) {
        this.blocks.remove(block, true, true);
        this.score += 1;
        this.scoreText.setText(String(this.score));
        // Ramp difficulty every 10 dodged blocks
        if (this.score % 10 === 0) {
          this.fallSpeed += 60;
          this.spawnDelay = Math.max(350, this.spawnDelay - 70);
          this.spawnTimer.reset({
            delay: this.spawnDelay,
            loop: true,
            callback: () => this.spawnBlock(),
          });
        }
      }
    }
  }

  private endGame(): void {
    this.gameOver = true;
    this.spawnTimer.remove();
    this.cameras.main.shake(200, 0.01);
    showGameOver(this, 'dodge', this.score);
  }
}
