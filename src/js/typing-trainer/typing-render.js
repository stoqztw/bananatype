export class TypingRender {
	constructor(characterList, container) {
		this.characterList = characterList;
		this.container = document.querySelector(container);
	}

	render() {
		this.container.innerHTML = "";

		// TODO: переделать на map чтобы хранить элемент и ссылку html на него
		this.characterList.forEach((character) => {
			this.container.innerHTML += `<span>${character}</span>`;
		});
	}
}
