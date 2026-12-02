export class Notification {
	constructor(notificationClassName = "notification", notificationContainer) {
		this.notificationClassName = notificationClassName;
		this.notificationElement = document.createElement("div");
		this.notificationCloseButton = document.createElement("button");
		this.notificationContainer = notificationContainer;
	}

	show(errorMessage) {
		this.notificationElement.classList.add(this.notificationClassName);
		this.notificationCloseButton.classList.add(
			`${this.notificationClassName}__close`,
		);
		this.notificationCloseButton.innerHTML = "&#10006;";

		this.notificationCloseButton.addEventListener("click", (e) => {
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
}
