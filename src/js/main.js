"use strict";

import { AppError } from "./errors/app-error";
import { Notification } from "./notification/notification";
import { listOfText } from "./typing-trainer/list-of-texts";
import { TypingEngine } from "./typing-trainer/typing-engine";
import { TypingRender } from "./typing-trainer/typing-render";
import { hide } from "./utils/hide";
import { isActive } from "./utils/is-active";
import { show } from "./utils/show";

window.addEventListener("DOMContentLoaded", () => {
	try {
		// FOR TEST WITHOUT ERRORS
		// const text = new TypingEngine(listOfText[0], false);
		const text = new TypingEngine(
			` hash has hjahs hajsh jas jhajsh jdhash jahj hajsh jhasjdh jkash jkhajsh jkash jajsh jhaj hajsh jhasj hjash jahs jhajs hjah jhasj hajsh jasj hajh jhasj hajhs jhd`,
			true,
		);
		const typingRender = new TypingRender(
			text.getCharactersList(),
			"[data-text]",
		);
		const pauseScreen = document.querySelector(".main-screen__pause");
		const wordsInput = document.querySelector("[data-words-input]");

		// render text
		typingRender.render();

		// for character check
		window.addEventListener("keydown", (e) => {
			const key = e.key;

			if (text.checkCharacter(key)) {
				console.log(1);
			}
		});

		["blur", "focus"].forEach((event) => {
			wordsInput.addEventListener(event, (e) => {
				if (event === "blur") {
					show(pauseScreen, "show-flex");
				}

				if (event === "focus") {
					hide(pauseScreen, "show-flex");
				}
			});
		});

		window.addEventListener("keydown", (e) => {
			if (!isActive("[data-words-input]")) {
				wordsInput.focus();
			}
		});
	} catch (appError) {
		const notification = new Notification();

		if (appError instanceof AppError) {
			console.error(appError.getDevMessage());
			notification.show(appError.getUserMessage());
		} else {
			console.error(appError);
			notification.show("Server side error!");
		}
	}
});
