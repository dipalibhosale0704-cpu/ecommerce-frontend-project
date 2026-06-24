async function FetchApi(){

let fetchData = fetch('https://fakestoreapi.com/products');
let res = await fetchData;
let data = await res.json()
// console.log(data);

let productMain = document.querySelector('#product-main')


data.map((val, ind)=>{
    console.log(val);
    productMain.innerHTML += `
                <article >
                    <img src=${val.image} height="70%" width="80%" />
                    <h5>${val.title.slice(0,20)}</h5>
                    <h4>${val.price}</h4>
                    <button>Buy now</button>
                </article>
        `
})



};
FetchApi()