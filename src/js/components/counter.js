const COUNTER = document.querySelector('.counter__input')
// Кнопка увелечения счетчика
const INCREASE_BTN = document.querySelector('.counter__btn--up')
// Кнопка уменьшения счетчика
const DECREASE_BTN = document.querySelector('.counter__btn--down')

// Сделать отладку проверок кнопок увелечения и уменьшения
INCREASE_BTN.addEventListener('click', () => {
    let value = +COUNTER.value
    if (value < 10) {
        COUNTER.value++
    }
    if (value === 10) {
        INCREASE_BTN.disabled = true
    }
    INCREASE_BTN.disabled = false
})


DECREASE_BTN.addEventListener('click', () => {
    let value = +COUNTER.value
    if (value > 1) {
        COUNTER.value--
        DECREASE_BTN.disabled = COUNTER.value === 1
        DECREASE_BTN.disabled = false
    }
})
