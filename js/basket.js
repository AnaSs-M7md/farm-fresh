// Call Elementes
const check = document.querySelector(".basket .close")
const basket = document.querySelector(".basket")
const boxes = document.querySelector(".boxes")
const clear = document.querySelector(".cart-clear")
const checkout = document.querySelector(".cart-checkout")
const icon = document.querySelector(".prod-list-icon")
const openBasket = document.querySelector(".open-basket")
// const card = document.querySelectorAll(".card")
const cardBtn = document.querySelectorAll(".card .card-btn")
// console.log(cardBtn)

// Fun Open And Close Checkout
const open = () => {
    basket.classList.remove("open-cart")
    basket.classList.add("open-cart")
}
const cloce = () => {
    basket.classList.add("open-cart")
    basket.classList.remove("open-cart")
}
icon.addEventListener("click", open);
openBasket.addEventListener("click", open);
check.addEventListener("click", cloce);


// Fun Adding Boxes
cardBtn.forEach((item) => {
    item.addEventListener("click", function () {
        let card = this.closest(".card");
        let img = card.querySelector("img").src;
        let name = card.querySelector(".card-heahing").textContent;
        let Price = card.querySelector(".card-text").textContent;
        let num = 1;
        let cardBox = `
        <div class="cart-box d-flex align-items-center justify-content-between p-2">
                <img class="cart-img" src="${img}" alt="" width="40px">
                <div class="nam-pri d-flex align-items-center justify-content-between">
                    <h3 class="cart-heading">${name}</h3>
                    <div class="cart-price">${Price}</div>
                </div>
                <div class="quantity d-flex align-items-center">
                    <div class="min d-flex align-items-center justify-content-center">-</div>
                    <div class="numb d-flex align-items-center justify-content-center">${num}</div>
                    <div class="add d-flex align-items-center justify-content-center">+</div>
                </div>
            </div>
        `;
        boxes.innerHTML += cardBox;


        const min = document.querySelectorAll(".cart-box .min")
        const add = document.querySelectorAll(".cart-box .add")

        add.forEach((item) => {
            item.addEventListener("click", () => {
                num++
                item.parentElement.querySelector('.numb').innerText = num
            })
        })
        min.forEach((item) => {
            item.addEventListener("click", () => {
                num--
                item.parentElement.querySelector('.numb').innerText = num
            })
        })

    })
})

// Fun + and -
