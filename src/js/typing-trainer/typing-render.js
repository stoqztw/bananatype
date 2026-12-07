export class TypingRender {
	constructor(characterList, container, { transparentSpace = true }) {
		this.characterList = characterList;
		this.container = document.querySelector(container);
		this.characterElementsList = [];
	}

	render() {
		this.container.innerHTML = "";

		this.characterList.forEach((character) => {
			const characterElement = document.createElement("span");

			characterElement.innerText = character;
			this.characterElementsList.push(characterElement);
			this.container.append(characterElement);
			// this.container.innerHTML += `<span>${character}</span>`;
		});
	}
}
