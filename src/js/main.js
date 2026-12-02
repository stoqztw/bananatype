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
		const text = new TypingEngine("test", true);
		const typingRender = new TypingRender(
			text.getCharactersList(),
			"[data-text]",
		);
		const pauseScreen = document.querySelector(".main-screen__pause");
		const wordsInput = document.querySelector("[data-words-input]");
		const notificationContainer = document.querySelector(
			"[data-notification-container]",
		);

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

		// window.addEventListener("keydown", (e) => {
		// 	if (!isActive("[data-words-input]")) {
		// 		wordsInput.focus();
		// 	}
		// });

		// for testing errors
		let indexForErrorTest = 0;

		window.addEventListener("click", (e) => {
			if (indexForErrorTest > 6) {
				return;
			}

			const nt = new Notification(undefined, notificationContainer);

			nt.show("This's some text about error", 4000);
			++indexForErrorTest;
		});
	} catch (appError) {
		const notificationContainer = document.querySelector(
			"[data-notification-container]",
		);
		const notification = new Notification(undefined, notificationContainer);

		if (appError instanceof AppError) {
			console.error(appError.getDevMessage());
			notification.show(appError.getUserMessage());
		} else {
			console.error(appError);
			notification.show("Server side error!");
		}
	}
});
