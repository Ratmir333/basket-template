import { createProduct } from "./api";
import { FORM, OPEN_MODAL, MODAL_BASKET, CLOSE_MODAL, BASKET_LIST } from "./constants";
import { Notification } from "./components/notification";
import { generateBasketTemplate } from "./template";




export function handleSubmit() {
    FORM.addEventListener('submit', (event) => {
        event.preventDefault()
        createProduct(event.target)
        // generateProductTemplate(data)  принимает массив всех данных, подумать от куда эту data поулчать
        new Notification({ title: 'добавление товара', subtitle: 'Товар добавлен успешно' })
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

export function handleAddToBasket(products) {
    const allBtns = document.querySelectorAll('.btn-primary')
    allBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const id = event.target.parentElement.id
            const findedProduct = products.find(product => {
                return product.id === id
            })
            console.log(findedProduct)
            // Продукт для корзины
            BASKET_LIST.push(findedProduct)
            generateBasketTemplate(BASKET_LIST)
            new Notification({ title: 'добавление товара', subtitle: 'Товар добавлен успешно' })
        })
    })
}