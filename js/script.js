
window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    let scrollToTopBtn = document.getElementById("scrollToTopBtn");
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
}

document.getElementById("scrollToTopBtn").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});



// image
let home = document.querySelector("#home")
let prev = document.querySelector(".prev")
let next = document.querySelector(".next")
let imgs = ['img/home.jpg', 'img/home-2.jpg', 'img/home-3.jpg', 'img/home-4.jpg', 'img/home-5.jpg', 'img/home-6.jpg']

// console.log(imgs)
let currentIndex = 0;

next.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= imgs.length) {
        currentIndex = 0;
    }
    home.style.backgroundImage = `url(${imgs[currentIndex]})`;
});

let currentIndex2 = 6;

prev.addEventListener("click", () => {
    currentIndex2--;
    if (currentIndex2 <= -1) {
        currentIndex2 = imgs.length-1;
    }
    home.style.backgroundImage = `url(${imgs[currentIndex2]})`;
});


// Start Adding class active to lis
// const lisNav = document.querySelectorAll(".li-nav")

// lisNav.forEach(function (ele) {
//     ele.addEventListener("click", function () {
//         lisNav.forEach((el) => {
//             el.classList.remove("active")
//         })
//         this.classList.add("active")
//     })
// })

// By Helping ChatGPT
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.li-nav');

    function activateLink() {
        let index = sections.length;
        // بتنفذ اللوب مره واحده ف مش هضطر استخدم الجمل الشرطيه وارجع اعمل بريك عشان اوقف اللوب
        while (--index && window.scrollY + 50 < sections[index].offsetTop) { }
        // console.log(sections[index].offsetTop)

        navLinks.forEach((link) => link.classList.remove('active'));
        navLinks[index].classList.add('active');
    }

    activateLink();
    window.addEventListener('scroll', activateLink);
});


// End Adding class active to lis

// Start Popup Home
const popHome = document.querySelector(".pop-home");
const popX = document.querySelector(".pop-home .pop-x");
const btnAbout = document.querySelector(".about");

btnAbout.addEventListener("click", function () {
    popHome.classList.remove("d-none")
    popHome.classList.add("d-flex")
    // if (popHome.classList.contains("d-none") == true) {
})
popX.addEventListener("click", function () {
    popHome.classList.add("d-none")
    popHome.classList.remove("d-flex")
    // if (popHome.classList.contains("d-none") == true) {
})
// End Popup Home

// Strat Popup Testimonials
const headingTest = document.querySelectorAll(".testimonials .box")
const popTest = document.querySelector(".testimonials .pop-test")
// const imgText = document.querySelector(".testimonials .pop-test img")
const popXTest = document.querySelector(".testimonials .pop-x")
const headingPop = document.querySelector(".testimonials .pop-test .box")
const pargPop = document.querySelector(".testimonials .pop-test p")
const imgPop = document.querySelector(".testimonials .pop-test .cont img")

headingTest.forEach(function (ele) {
    ele.addEventListener("click", () => {
        popTest.classList.remove("d-none")
        popTest.classList.add("d-flex")
        headingPop.innerHTML = ele.innerHTML

        // const beforeStyles = window.getComputedStyle(ele, '::after');
        // console.log(beforeStyles)
        // const backgroundImage = beforeStyles.getPropertyValue('background-image');
        // console.log(backgroundImage)

        const bgImage = ele.getAttribute('data-bg-image');
        console.log(bgImage)
        if (bgImage) {
            // تعيين الصورة كـ background-image للعنصر الهدف
            imgPop.src = `${bgImage}`;
        }
        // const beforeStyles = window.getComputedStyle(ele, '::after');
        // const beforeBackgroundImg = beforeStyles.getPropertyValue('background-image');
        // const beforeStyles = window.getComputedStyle(box, '::before');
        // const backgroundImage = beforeStyles.getPropertyValue('background-image');
        // console.log(`Background image for ${beforeStyles.className}: ${beforeBackgroundImg}`);

        //     // console.log(beforeBackgroundImg)
    })

    // const boxes = document.querySelectorAll('.box');

    // headingTest.forEach(box => {
    //     box.addEventListener("click", () => {
    //         const beforeStyles = window.getComputedStyle(box, '::after');
    //         // console.log(beforeStyles)
    //         const backgroundImage = beforeStyles.getPropertyValue('background-image');
    //         console.log(backgroundImage)


    //         const bgImage = box.getAttribute('data-bg-image');
    //         console.log(bgImage)
    //         if (bgImage) {
    //             popTest.style.backgroundImage = `url('${bgImage}')`;
    //         }

    //         // console.log(`Local background image path for ${box.className}: ${bgImage}`);

    //         // console.log(`Background image for ${box.className}: ${backgroundImage}`);
    //     })
    // });


    popXTest.addEventListener("click", function () {
        popTest.classList.add("d-none")
        popTest.classList.remove("d-flex")
        // if (popHome.classList.contains("d-none") == true) {
    })
})
// console.log(h4)

// End Popup Testimonials


// -----------------------------------------------------------------------------------------------------------------------

function addOpen() {
    document.querySelector(".sidebar").classList.toggle("open")
    // document.querySelector(".sidebar").style.left = "0px"
}

//My Code

// let settingIcon = document.getElementById("set")
// settingIcon.onclick = function () {
//     document.querySelector(".sidebar").classList.toggle("open")
// }
// settingIcon.addEventListener("click", addOpen)

// document.querySelector(".setting-icon").onclick = addOpen()

// ChatGPT Code

// document.addEventListener("DOMContentLoaded", function() {

//     let settingIcon = document.getElementById("set")
//     if (settingIcon) {
//         settingIcon.addEventListener('click', function() {
//             ocument.querySelector(".sidebar").classList.toggle("open")
//         });
//     }
// });





// ---------------------------------------------------------------------
// Start Cart


// document.addEventListener('DOMContentLoaded', () => {
//     let basket = document.querySelector(".prod-list-icon")
//     let cart = document.querySelector(".cart")
//     let closeCart = document.querySelector(".cl-cart")
    
//     function addOpenCart() {
//         cart.classList.add("open-cart")
//     }
//     // basket.addEventListener("click", addOpenCart)
//     function removeOpenCart() {
//         cart.classList.remove("open-cart")
//     }
//     // closeCart.addEventListener("click", removeOpenCart)
    
// })


// let btn = document.querySelectorAll(".card-btn")

// btn.forEach(addCart => {
//     addCart.addEventListener('click', () => {
//         console.log(this.parentElement.innerHTML)
//     })
// })



let btns = document.querySelectorAll(".card-btn");
let selectedImage = document.getElementById("selectedImage");
let selectedImageDiv = document.getElementById("selectedImageDiv");

btns.forEach(addCart => {
    addCart.addEventListener('click', (event) => {
        let card = event.target.closest('.card');

        if (card) {
            let img = card.querySelector('.card-img-top');
            let imgSrc = img.src;

            // إزالة الفئة zoom إذا كانت موجودة
            selectedImage.classList.remove("zoom");

            // تعيين src للعنصر img
            selectedImage.src = imgSrc;

            // إضافة الفئة zoom بعد إزالة الفئة لتطبيق الأنيميشن
            requestAnimationFrame(() => {
                selectedImage.classList.add("zoom");
            });

            // إضافة الفئة للعنصر الذي يحتوي على الصورة
            selectedImageDiv.classList.add("zoom-container");
        } else {
            console.error('Card element not found.');
        }
    });
});

// El Big Problem The Cart-basket scripting needed J-Qwery and JSON 

/* 
// function addToCa() {
//     let card = this.parentElement;
//     while (!card.classList.contains('card')) {
//         card = card.parentElement;
//     }

//     let imageSrc = card.querySelector('.card-img-top').src;
//     let heading = card.querySelector('.card-heahing').textContent;
//     let price = card.querySelector('.card-text').textContent;

//     let cartItem = {
//         image: imageSrc,
//         title: heading,
//         price: price
//     };

//     console.log("click")
//     addToCart(cartItem);
// }


// document.querySelectorAll('.card-btn').forEach(button => {
//     button.addEventListener('click', function () {
//         let card = this.parentElement;
//         while (!card.classList.contains('card')) {
//             card = card.parentElement;
//         }

//         let imageSrc = card.querySelector('.card-img-top').src;
//         let heading = card.querySelector('.card-heahing').textContent;
//         let price = card.querySelector('.card-text').textContent;

//         let cartItem = {
//             image: imageSrc,
//             title: heading,
//             price: price
//         };

//         console.log("click")
//         addToCart(cartItem);
//     });
// });

// function addToCart(item) {
//     console.log('Added to cart:', item);

//     let cartList = document.querySelector('.boxes');
//     let cartItem = document.createElement('div');
//     cartItem.classList.add('cart-item');
//     cartItem.innerHTML = `

//     <div class="cart-box d-flex align-items-center justify-content-between p-2">
//                 <img class="cart-img" src="${item.image}" alt="" width="40px">
//                 <div class="nam-pri d-flex align-items-center justify-content-between">
//                     <h3 class="cart-heading">${item.title}</h3>
//                     <div class="cart-price">${item.price}</div>
//                 </div>
//                 <div class="quantity d-flex align-items-center">
//                     <div class="min d-flex align-items-center justify-content-center">-</div>
//                     <div class="num d-flex align-items-center justify-content-center">1</div>
//                     <div class="add d-flex align-items-center justify-content-center">+</div>
//                 </div>
//             </div>

//             `;
//             // <img src="${item.image}" width="50" height="50" alt="...">
//             // <h3>${item.title}</h3>
//             // <p>${item.price}</p>
//     cartList.appendChild(cartItem);
// }

// // End Cart


// let products = [
//     {
//         category: "Meats",
//         imgSrc: "img/meat/ch-1.jpg",
//         title: "Chicken Breast",
//         price: 180
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/ch-2.jpg",
//         title: "Full Chick",
//         price: 110
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/ch-3.jpg",
//         title: "Indian Rooster",
//         price: 180
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/ch-4.jpg",
//         title: "White Chick",
//         price: 100
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/fi-1.jpg",
//         title: "Whitefish",
//         price: 270
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/fi-2.jpg",
//         title: "McCarel's Fish",
//         price: 350
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/meat-1.jpg",
//         title: "Beef",
//         price: 400
//     },
//     {
//         category: "Meats",
//         imgSrc: "img/meat/meat-2.jpg",
//         title: "Lamb",
//         price: 520
//     },

//     {
//         category: "Fruits",
//         imgSrc: "img/fru/apple.jpg",
//         title: "Apple",
//         price: 60
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/apricot.jpg",
//         title: "Apricot",
//         price: 40
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/banana.jpg",
//         title: "Banana",
//         price: 15
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/grapes.jpg",
//         title: "Grapes",
//         price: 30
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/guava.jpg",
//         title: "Guava",
//         price: 25
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/kiwi.jpg",
//         title: "Kiwi",
//         price: 100
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/mango.jpg",
//         title: "Mango",
//         price: 80
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/orange.jpg",
//         title: "Orange",
//         price: 10
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/peach.jpg",
//         title: "Peach",
//         price: 45
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/strawberry.jpg",
//         title: "Strawberry",
//         price: 90
//     },
//     {
//         category: "Fruits",
//         imgSrc: "img/fru/watermelon.jpg",
//         title: "Watermelon",
//         price: 18
//     },

//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/carrot.jpg",
//         title: "Carrot",
//         price: 15
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/cauliflower.jpg",
//         title: "Cauliflower",
//         price: 17
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/celery.jpg",
//         title: "Celery",
//         price: 12
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/cucumber.jpg",
//         title: "Cucumber",
//         price: 19
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/garlic.jpg",
//         title: "Garlic",
//         price: 10
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/lettuce.jpg",
//         title: "Lettuce",
//         price: 16
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/onion.jpg",
//         title: "Onion",
//         price: 25
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/pepper.jpg",
//         title: "Pepper",
//         price: 30
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/potato.jpg",
//         title: "Potato",
//         price: 22
//     },
//     {
//         category: "Vegetables",
//         imgSrc: "img/veg/tometo.jpg",
//         title: "Tometo",
//         price: 28
//     }
// ];




// function addToCart(title, price) {
//     let card = `
//                 <div class="col-md-3 mb-4">
//                     <div class="card">
//                         <div class="card-body">
//                             <h5 class="card-title">${title}</h5>
//                             <p class="card-text">Price: ${price}</p>
//                         </div>
//                     </div>
//                 </div>
//             `;
//     $('#selected-items').append(card);
// }
*/














// ---------------------------------------------------------
// ---------------------------------------------------------
