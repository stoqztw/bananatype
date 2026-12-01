export class Notification {
	constructor(errorMessage, notificationClassName = "notification") {
		// this.errorMessage = errorMessage;
		this.notificationClassName = notificationClassName;
		this.notificationElement = document.createElement("div");
		this.notificationCloseButton = document.createElement("button");
	}

	show(errorMessage) {
		this.notificationElement.classList.add(this.notificationClassName);
		this.notificationCloseButton.classList.add(
			`${this.notificationClassName}__close`,
		);
		this.notificationCloseButton.innerText = "&#10006;";

		this.notificationElement.innerHTML = `
			<div class="notification__top">
				<button class="notification__close">&#10006;</button>
				<h2 class="notification__title">Error</h2>
			</div>
			<p class="notification__message">${errorMessage}</p>
		`;

		document.body.prepend(this.notificationElement);
	}

	clear() {
		this.notificationElement.remove();
	}
}
