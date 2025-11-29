// sort.js (ИСПРАВЛЕНО)

import { products, renderProducts } from '../script.js'

// ✅ ФУНКЦИЯ ДОЛЖНА ПРИНИМАТЬ ПАРАМЕТР order
export function sortProducts(order){
    const listToSort = [...products]; // ✅ Исправлена опечатка

    listToSort.sort((a, b)=>{
        // ✅ order теперь доступен
        if (order === 'asc'){
            return a.price - b.price;
        }
        return b.price - a.price;
    })
    renderProducts(listToSort)
}

// Элементы для сортировки
const sortAscBtn = document.getElementById("sort-asc");
const sortDescBtn = document.getElementById("sort-desc");

// Слушатели событий
sortAscBtn.addEventListener('click', () => sortProducts('asc'));
sortDescBtn.addEventListener('click', () => sortProducts('desc'));