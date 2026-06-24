let images = [
    'https://images.indianexpress.com/2023/06/travelling-solo-featured.jpg', 

    ' https://blog.erasmusgeneration.org/sites/default/files/articles/2022-03/travelling_alone_all_across_the_globe.jpg', 

    'https://img.etimg.com/thumb/width-420,height-315,imgsize-1137762,resizemode-75,msid-66439010/magazines/panache/how-the-romance-of-travelling-by-train-is-making-a-comeback/traintravel.jpg',

    'https://c.ndtvimg.com/2025-06/iqp6i0s_hiking_625x300_03_June_25.jpg?im=FeatureCrop,algorithm=dnn,width=545,height=307'
]

let wrapper = document.getElementById('wrapper');

let left = document.querySelector('.left')
let right = document.querySelector('.right')

let img = document.querySelector('img')

let count = 0

right.addEventListener('click',()=>{
    img.src = images[count]
    if(count == 3){

        count=0
    }
    else{
        count+=1
    }
})

left.addEventListener('click',()=>{
    img.src = images[count]
    if(count == 0){

        count=3
    }
    else{
        count-=1
    }
})
