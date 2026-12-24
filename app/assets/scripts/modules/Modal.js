import $ from 'jquery';

class Modal {
	constructor(){
		this.openModalButton = $(".open-modal");
		this.modal = $(".modal");
		this.closeModalButton = $(".modal__close");
		this.events();
	}

	events(){
		//Clicking the open modal button

		this.openModalButton.click(this.openModal.bind(this));

		//Clicking the x close modal button
		this.closeModalButton.click(this.closeModal.bind(this));
	}

	openModal(){
		//The browser keeps focus inside a modal <dialog>, closes it on Esc and puts focus back
		this.modal[0].showModal();
	}

	closeModal(){
		this.modal[0].close();
	}
}

export default Modal;