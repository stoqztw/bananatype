export default class TypingRender {
	constructor(
		characterList,
		container,
		{ transparentSpace = true, caretClassName: caretClassName = "caret" },
	) {
		this.characterList = characterList;
		this.container = document.querySelector(container);
		this.transparentSpace = transparentSpace;
		this.caretClassName = caretClassName;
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

		this.setCaret(0);
	}

	setCaret(index) {
		if (index !== 0) {
			this.characterElementsList[index - 1].classList.remove(
				this.caretClassName,
			);
		} else {
			this.characterElementsList[
				this.characterElementsList.length - 1
			].classList.remove(this.caretClassName);
		}

		this.characterElementsList[index].classList.add(this.caretClassName);
	}

	setCorrect(index) {
		this.characterElementsList[index].classList.remove("wrong");
		this.characterElementsList[index].classList.add("correct");
	}

	setWrong(index) {
		this.characterElementsList[index].classList.add("wrong");
	}
}
