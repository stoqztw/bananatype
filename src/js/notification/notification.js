export default class Notification {
	constructor(notificationClassName = "notification", notificationContainer) {
		this.notificationClassName = notificationClassName;
		this.notificationElement = document.createElement("div");
		this.notificationCloseButton = document.createElement("button");
		this.notificationContainer = notificationContainer;
	}

	show(errorMessage, time = undefined) {
		if (typeof time === "number") {
			const timerId = this.#removeByTime(time);
		}

		this.notificationElement.classList.add(this.notificationClassName);
		this.notificationCloseButton.classList.add(
			`${this.notificationClassName}__close`,
		);
		this.notificationCloseButton.innerHTML = "&#10006;";

		this.notificationCloseButton.addEventListener("click", (e) => {
			if (typeof time === "number") {
				clearTimeout(timerId);
			}
			this.#remove();
		});

		this.notificationElement.innerHTML = `
			<div class="${this.notificationClassName}__top">
				<h2 class="${this.notificationClassName}__title">Error</h2>
			</div>
			<p class="${this.notificationClassName}__message">${errorMessage}</p>
		`;

		this.notificationElement.firstElementChild.prepend(
			this.notificationCloseButton,
		);

		this.notificationContainer.append(this.notificationElement);
	}

	#remove() {
		this.notificationElement.remove();
	}

	#removeByTime(time) {
		const timerId = setTimeout(() => {
			this.#remove();
		}, time);

		return timerId;
	}
}
