
import goblinImage from '../img/goblin.png';
export default class Goblin {
  constructor() {
    this.element = document.createElement('img');

    this.element.src = goblinImage;
    this.element.alt = 'Гоблин';
    this.element.classList.add('goblin');
  }

  show(cell) {
    this.hide();

    cell.append(this.element);
  }

  hide() {
    this.element.remove();
  }
}
