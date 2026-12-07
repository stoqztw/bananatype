export class TypingRender {
	constructor(characterList, container, { transparentSpace = true }) {
		this.characterList = characterList;
		this.container = document.querySelector(container);
		this.transparentSpace = transparentSpace;
		this.characterElementsList = [];
	}

	render() {
		this.container.innerHTML = "";

		this.characterList.forEach((character) => {
			const characterElement = document.createElement("span");

			if (!this.transparentSpace && character === " ") {
				characterElement.classList.add("transparent-space");
			}

			characterElement.innerText = character;
			this.characterElementsList.push(characterElement);
			this.container.append(characterElement);
		});
	}
}
