import {sortProducts} from "./module/sort.js";

export let products = [

];

const container = document.getElementById("container");
const priceElement = document.getElementById("total-price");

const allBtn = document.getElementById("show-all");
const phoneBtn = document.getElementById("filter-phones");
const laptopBtn = document.getElementById("filter-laptops");


phoneBtn.addEventListener('click', function (e){
    const filteredPhone = products.filter(product =>{
        return product.category === 'phone'
    })
    renderProducts(filteredPhone)
})
allBtn.addEventListener('click', function (e){
    renderProducts(products)
})
laptopBtn.addEventListener('click', function (e){
    const filteredLaptop = products.filter(product =>{
        return product.category === 'laptop';
    })
    renderProducts(filteredLaptop);
})
export function renderProducts(list){
    const cardsHTML = list.map(product => {
        return `
            <div class="product-card">
                     <h3>${product.name}</h3>
                     <p class="category">${product.category}</p>
                    <p class="price">${product.price} $</p>
                 </div>
            `
    }).join('')
    container.innerHTML = cardsHTML;
    calculateTotal(list)
}


function calculateTotal(list) {
    const total = list.reduce((acc, product)=>{
        return  acc + product.price
    },0)
    priceElement.textContent = total.toLocaleString('ru-RU') + ' $';
}

async function loadData(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json();

        const gadgets = data.map(user => {
            return {
                id: user.id,
                name: user.name + ' Phone',
                category: 'phone',
                price: user.id * 100
            }
        })
        products = gadgets;
        renderProducts(products)
    }catch (error){
        console.error('Ошибка загрузки данных:', error);
    }
}
loadData()
renderProducts(products);