"use strict";

import { AppError } from "./errors/app-error";
import { Notification } from "./notification/notification";
// import { listOfText } from "./typing-trainer/list-of-texts";
import { TypingEngine } from "./typing-trainer/typing-engine";
import { TypingRender } from "./typing-trainer/typing-render";
import { typingEngineConfig } from "./configs/typing-engine-config";
import { hide } from "./utils/hide";
// import { isActive } from "./utils/is-active";
import { show } from "./utils/show";
import { typingRenderConfig } from "./configs/typing-render-config";

window.addEventListener("DOMContentLoaded", () => {
	try {
		const textInput =
			"Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.Clear morning light warms quiet city streets as early commuters catch first trains. Fresh coffee scents drift from corner cafes while neighbors wave across calm sidewalks before another busy day ends.";
		// const textInput =
		// 	"dgfagdjkfhajksdhfjkhajdhfjhajhfjahjdhfjahdkjfhjkahdjfhajkdhfjkhsdjhfjahdkjfhjkasdhfjhajdshfjkhasdjfhjahdsfjhajhdfjhajdhfjkahjsfhjahsjfkhajkdshfjhaksjdhfkahjkdfhjkahdjkfhakjhdfjkahsdjfh";
		const text = new TypingEngine(textInput, typingEngineConfig);
		const typingRender = new TypingRender(
			text.getCharactersList(),
			"[data-text]",
			// {},
			typingRenderConfig,
		);
		const pauseScreen = document.querySelector(".main-screen__pause");
		const textarea = document.querySelector("[data-words-input]");
		const notificationContainer = document.querySelector(
			"[data-notification-container]",
		);

		// render text
		typingRender.render();

		// new method for checking input text with help a text
		textarea.addEventListener("input", (e) => {
			const data = e.data;

			// сделать чтобы если уже ввел не верно то символ будет красный а не сразу крч как в keybr
			if (text.isCorrectCharacter(data)) {
				typingRender.setCorrect(text.getIndex());
				text.increaseIndex();
				console.log(text.getIndex());
				typingRender.setCaret(text.getIndex());
			} else {
				typingRender.setWrong(text.getIndex());
			}
		});

		["blur", "focus"].forEach((event) => {
			textarea.addEventListener(event, (e) => {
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
		// let indexForErrorTest = 0;
		//
		// window.addEventListener("click", (e) => {
		// 	if (indexForErrorTest > 6) {
		// 		return;
		// 	}
		//
		// 	const nt = new Notification(undefined, notificationContainer);
		//
		// 	nt.show("This's some text about error", 4000);
		// 	++indexForErrorTest;
		// });
		//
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
