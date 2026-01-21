import { loadJSON } from './api.js'
import { generateProductTemplate } from './template.js'
import { handleSubmit, handleOpenModal, handleCloseModal } from './handlers.js'

// подгрузка данных при загрузке страницы
document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadJSON()
  handleSubmit()
  generateProductTemplate(data)
  handleOpenModal()
  handleCloseModal()
})


// Следующий шаг, по клику на кнопку add to card, товар должен улетать в корзину. Как добавить на все кнопки обработчик событий, как выбранный товар должен оказаться в модальном окне

// Продумать логику компонента counter подумать как сделать, чтобы кнопки верх, вниз работали

// Как сделать, чтобы в корзину товаров не добавлялся один и тот же товар больше одного раза, должен быть счетчик, должен меняться степпер. После добавления товара в корзину должен быть notification. Степпер не увеличивается, после обновления страницы модальное окно запоминало ранее добавленные товары




// Почему не  удаляются все товары из корзины. Переписать counter на Классы. Как в корзину не добавлять дубли