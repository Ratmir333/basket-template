import { createProduct } from "./api";
import { FORM, OPEN_MODAL, MODAL_BASKET, CLOSE_MODAL, BASKET_LIST } from "./constants";
import { Notification } from "./components/notification";
import { generateBasketTemplate } from "./template";



// Не перезагружает страницу при отправке формы
export function handleSubmit() {
    FORM.addEventListener('submit', (event) => {
        event.preventDefault()
        createProduct(event.target)
        // generateProductTemplate(data)  принимает массив всех данных, подумать от куда эту data получать
        new Notification({ title: 'добавление товара', subtitle: 'Товар добавлен успешно' })
    })
}

// Открытие модального окна
export function handleOpenModal() {
    OPEN_MODAL.addEventListener('click', () => {
        MODAL_BASKET.showModal()
    })
}

// Закрытие модального окна
export function handleCloseModal() {
    CLOSE_MODAL.addEventListener('click', () => {
        MODAL_BASKET.close()
    })
}
// Добавление товара в корзину товаров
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


// Удаление товара из корзины
export function handleDeleteFromBasket(data) {
    const deleteBtns = document.querySelectorAll('#close-btn')
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const id = event.currentTarget.parentElement.parentElement.id
            const findedProduct = data.find(product => {
                return product.id === id
            })
            // const updatedProducts = BASKET_LIST.filter(product => {
            //     return product.id !== findedProduct.id
            // })
            data.splice(findedProduct.id, 0)
            generateBasketTemplate(data)
        })
    })

}