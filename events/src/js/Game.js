
import Board from './Board';
import Goblin from './Goblin';

export default class Game {
  constructor() {
    this.board = new Board(document.querySelector('#game-board'));
    this.goblin = new Goblin();

    this.score = 0;
    this.misses = 0;

    this.scoreElement = document.querySelector('#score');
    this.missesElement = document.querySelector('#misses');
    this.messageElement = document.querySelector('#game-message');
    this.startButton = document.querySelector('#start-button');

    this.currentCell = null;
    this.timer = null;
    this.isRunning = false;

    this.startButton.addEventListener('click', () => this.start());
  }

  start() {
    this.stop();

    this.score = 0;
    this.misses = 0;
    this.isRunning = true;

    this.updateScoreboard();

    this.messageElement.textContent = 'Лови гоблина!';
    this.startButton.disabled = true;

    this.showGoblin();
  }

  showGoblin() {
    if (!this.isRunning) return;

    const cells = this.board.cells;
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * cells.length);
    } while (cells[randomIndex] === this.currentCell && cells.length > 1);

    this.currentCell = cells[randomIndex];
    this.goblin.show(this.currentCell);

    this.goblin.element.onclick = () => {
      if (!this.isRunning) return;

      // Сразу блокируем повторный клик по этому гоблину.
      this.goblin.element.onclick = null;

      this.score += 1;
      this.updateScoreboard();

      clearTimeout(this.timer);
      this.timer = null;

      this.goblin.hide();
      this.showGoblin();
    };

    this.timer = setTimeout(() => {
      if (!this.isRunning) return;

      this.misses += 1;
      this.updateScoreboard();

      this.goblin.hide();
      this.goblin.element.onclick = null;
      this.timer = null;

      if (this.misses >= 5) {
        this.end();
      } else {
        this.showGoblin();
      }
    }, 1000);
  }

  updateScoreboard() {
    this.scoreElement.textContent = this.score;
    this.missesElement.textContent = this.misses;
  }

  stop() {
    clearTimeout(this.timer);
    this.timer = null;

    this.goblin.element.onclick = null;
    this.goblin.hide();

    this.currentCell = null;
    this.isRunning = false;
  }

  end() {
    this.stop();

    this.messageElement.textContent = `Игра окончена! Твой счёт: ${this.score}`;
    this.startButton.disabled = false;
  }
}
