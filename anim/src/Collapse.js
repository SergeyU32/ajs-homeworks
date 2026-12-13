
export default class Collapse {
  constructor(element) {
    this.element = element;
    this.button = element.querySelector('.collapse-button');
    this.content = element.querySelector('.collapse-content');

    this.button.addEventListener('click', () => {
      this.toggle();
    });
  }

  toggle() {
    this.content.classList.toggle('show');
    this.button.classList.toggle('active');
  }
}
