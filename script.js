let list = document.querySelectorAll('div.item');
let next = document.getElementById('next')
let prev = document.getElementById('prev')

let count = list.length // count = 3 items
let active = 0

next.onclick = () => { //Quando clicar no botão a class active será removida
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')
    active = active >= count -1 ? 0 : active + 1
    list[active].classList.add('active')
}

prev.onclick = () => { //Function arrow
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active') 
    active = active <= 0 ? count -1 : active - 1
    list[active].classList.add('active')
}