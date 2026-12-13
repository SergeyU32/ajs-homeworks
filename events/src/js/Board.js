
export default class Board {
  constructor(container) {
    this.container = container;
    this.cells = [];
    this.createBoard();
  }

  createBoard() {
    this.container.innerHTML = '';
    this.cells = [];

    for (let i = 0; i < 16; i += 1) {
      const cell = document.createElement('div');

      cell.classList.add('cell');
      cell.dataset.index = i;

      this.container.append(cell);
      this.cells.push(cell);
    }
  }
}
