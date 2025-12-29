import { loadJSON } from './api.js'
import { generateProductTemplate } from './template.js'
import { handleSubmit, handleOpenModal, handleCloseModal } from './handlers.js'

// подгрузка данных при загрузке страницы
document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadJSON()
  generateProductTemplate(data)
  handleSubmit()
  handleOpenModal()
  handleCloseModal()
})


// Коментарии для функци.     Следующий шаг, по клику на кнопку add to card, товар должен улетать в корзину. Как добавить на все кнопки обработчик событий, как выбранный товар должен оказаться в модальном окне

// Продумать логику компонента counter подумать как сделать, чтобы кнопки верх, вниз работали
