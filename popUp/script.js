let btn = document.querySelector('#close-popUp')
let popClose = document.querySelector('#pop-up')
let openPopUp = document.querySelector('#open-popUp')

btn.addEventListener('click', ()=>{
    popClose.style.display = 'none';
    openPopUp.style.display= 'block'
})

openPopUp.addEventListener('click', ()=>{
    popClose.style.display = 'block'
})