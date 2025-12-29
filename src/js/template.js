import { PRODUCTS_LIST } from './constants'

/**
 * Генерация шаблона товаров
 * @param {Object} products - массив товаров
 */
export const generateProductTemplate = (products) => {
  PRODUCTS_LIST.innerHTML = ''

  let html = ''
  products.forEach((product) => {
    html += `
      <div class="product-card" data-orientation="vertical" id="${product?.id}">
        <div class="product-image">
          <img src="${product?.imgSrc}" alt="${product?.name}">
        </div>
        <div class="product-info">
          <h3 class="product-name">${product?.name}</h3>
          <p class="product-category">${product?.category}</p>
          <p class="product-price">${product?.price}</p>
        </div>
        <button class="btn btn-primary add-to-cart">Add to cart</button>
      </div>
    `
  })
  PRODUCTS_LIST.insertAdjacentHTML('beforeend', html)

  const allBtns = document.querySelectorAll('.btn-primary')
  allBtns.forEach(btn => {
    btn.addEventListener('click', (event) => {
      const id = event.target.parentElement.id
      const findedProduct = products.find(product => {
        return product.id === id
      })
      console.log(findedProduct)
    })
  })
}

// Домашка. Отладка кнопки counetr.  const basketItems- массив который будет хранить все товары. Нужна функция аналогичная generateTemplate для модального окна. Коментировать функции handlers. Добавить в GITHUB.