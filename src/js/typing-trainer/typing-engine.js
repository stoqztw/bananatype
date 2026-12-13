import { AppError } from "../errors/app-error";
import { isString } from "../utils/is-string";
import { removeCharacters } from "../utils/remove-characters";
import { sliceToMaxWords } from "../utils/slice-to-max-words";

export class TypingEngine {
	constructor(
		text,
		{ usePunctuationMarks: usePunctuationMarks = true, maxWordsSize = 30 },
	) {
		if (!isString(text)) {
			const appError = new AppError(
				"Failed to load text for test. Check your internet connection and refresh the page.",
				"Invalid data type, it must be a string",
			);

			throw appError;
		}

		this.usePunctuationMarks = usePunctuationMarks;
		this.text = removeCharacters(
			text,
			this.usePunctuationMarks,
		).toLowerCase();

		if (this.text.split(" ").length > maxWordsSize) {
			this.text = sliceToMaxWords(this.text, maxWordsSize);
		}

		this.characterList = this.text.split("");
		this.index = 0;
	}

	getCharactersList() {
		return this.characterList;
	}

	getWordsList() {
		const wordsList = removeCharacters(this.text, false).split(" ");
		return wordsList;
	}

	isCorrectCharacter(character) {
		if (!isString(character)) {
			return;
		}

		if (character === this.characterList[this.index]) {
			return true;
		}

		return false;
	}

	getIndex() {
		return this.index;
	}

	increaseIndex() {
		if (this.index >= this.text.length - 1) {
			this.index = 0;
			return;
		}

		this.index++;
	}
}
