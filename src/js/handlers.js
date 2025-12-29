import { createProduct } from "./api";
import { FORM, OPEN_MODAL, MODAL_BASKET, CLOSE_MODAL } from "./constants";




export function handleSubmit() {
    FORM.addEventListener('submit', (event) => {
        event.preventDefault()
        createProduct(event.target)
    })
}


export function handleOpenModal() {
    OPEN_MODAL.addEventListener('click', () => {
        MODAL_BASKET.showModal()
    })
}

export function handleCloseModal() {
    CLOSE_MODAL.addEventListener('click', () => {
        MODAL_BASKET.close()
    })
}