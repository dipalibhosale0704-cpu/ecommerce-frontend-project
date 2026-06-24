let leftBtnSlider = document.querySelector('#left-btn-slider')
let rightBtnSlider = document.querySelector('#right-btn-slider')

let sliderImg = document.querySelector('#slider-img')
let count = 0

let images = [
    '../assets/black-friday-1669295131.jpg',
    '../assets/flipkart-big-billion-days-sale.avif',
    '../assets/black-friday-red.jpg',
    '../assets/womens sale.webp',
    '../assets/Vintage_Clothing_Kilo_Sale_Near_You.webp'
]

leftBtnSlider.addEventListener('click',()=>{
    // console.log(sliderImg);
       sliderImg.src =  images[count]

    if(count ==4){
        count = 0
    }
    else{
        count+=1
    }
    
})


rightBtnSlider.addEventListener('click',()=>{
    // console.log(sliderImg);
       sliderImg.src =  images[count]

    if(count ==0){
        count = 4
    }
    else{
        count-=1
    }
    
})