const product = {
    plainBurger: {
        name: 'Гамбургер простой',
        price: 10000,
        kcall: 400,
        amount: 0,
        doubleMayonnaise: false,
        lettuce: false,
        cheese: false,
        get Summ() {
            let total = this.price * this.amount;
            if (this.doubleMayonnaise) total += 500 * this.amount;
            if (this.lettuce) total += 300 * this.amount;
            if (this.cheese) total += 400 * this.amount;
            return total;
        },
        get Kcall() {
            let total = this.kcall * this.amount;
            if (this.doubleMayonnaise) total += 50 * this.amount;
            if (this.lettuce) total += 10 * this.amount;
            if (this.cheese) total += 30 * this.amount;
            return total;
        }
    },
    freshBurger: {
        name: 'Гамбургер FRESH',
        price: 20500,
        kcall: 500,
        amount: 0,
        doubleMayonnaise: false,
        lettuce: false,
        cheese: false,
        get Summ() {
            let total = this.price * this.amount;
            if (this.doubleMayonnaise) total += 500 * this.amount;
            if (this.lettuce) total += 300 * this.amount;
            if (this.cheese) total += 400 * this.amount;
            return total;
        },
        get Kcall() {
            let total = this.kcall * this.amount;
            if (this.doubleMayonnaise) total += 50 * this.amount;
            if (this.lettuce) total += 10 * this.amount;
            if (this.cheese) total += 30 * this.amount;
            return total;
        }
    },
    freshCombo: {
        name: 'FRESH COMBO',
        price: 31900,
        kcall: 700,
        amount: 0,
        doubleMayonnaise: false,
        lettuce: false,
        cheese: false,
        get Summ() {
            let total = this.price * this.amount;
            if (this.doubleMayonnaise) total += 500 * this.amount;
            if (this.lettuce) total += 300 * this.amount;
            if (this.cheese) total += 400 * this.amount;
            return total;
        },
        get Kcall() {
            let total = this.kcall * this.amount;
            if (this.doubleMayonnaise) total += 50 * this.amount;
            if (this.lettuce) total += 10 * this.amount;
            if (this.cheese) total += 30 * this.amount;
            return total;
        }
    }
};

const timer = document.querySelector('.header__timer-extra');
let lvl = 0;

function animateLvl() {
    timer.textContent = lvl;
    lvl++;

    if (lvl <= 100) {
        const speed = lvl < 50 ? 50 : 200; 
        setTimeout(animateLvl, speed);
    }
}
animateLvl()

const productInfos = document.querySelectorAll('.main__product-info');
const view = document.querySelector('.view');
const viewImg = view.querySelector('img');
const closeBtn = view.querySelector('.view__close');

productInfos.forEach(info => {
    info.addEventListener('click', () => {
        const imgSrc = info.querySelector('img').getAttribute('src');
        viewImg.setAttribute('src', imgSrc);
        view.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    view.classList.remove('active');
})

window.addEventListener("click", (event) => {
    const btn = event.target;

    if (btn.classList.contains("main__product-btn")) {
        const symbol = btn.getAttribute("data-symbol");
        const parent = btn.closest(".main__product");
        const id = parent.getAttribute("id");
        const prod = product[id];

        if (symbol === "+") prod.amount++;
        if (symbol === "-" && prod.amount > 0) prod.amount--;

        update(parent, prod);
    }

    if (btn.classList.contains("main__product-checkbox")) {
        const parent = btn.closest(".main__product");
        const id = parent.getAttribute("id");
        const prod = product[id];
        const extra = btn.getAttribute("data-extra");

        prod[extra] = btn.checked;

        update(parent, prod);
    }

    if (btn.classList.contains("addCart")) {
        showReceipt();
    }
 
    if (btn.classList.contains("receipt__window-btn")) {
        window.location.reload();
    }
});


function update(parent, prod) {
    parent.querySelector(".main__product-num").textContent = prod.amount;
    parent.querySelector(".main__product-price span").textContent = prod.Summ;
    parent.querySelector(".main__product-kcall span").textContent = prod.Kcall;
}

function showReceipt() {
    const receipt = document.querySelector(".receipt");
    const receiptWindow = receipt.querySelector(".receipt__window");
    const out = receipt.querySelector(".receipt__window-out");

    let totalName = "";
    let totalPrice = 0;
    let totalKcall = 0;

    for (const key in product) {const prod = product[key];
        if (prod.amount > 0) {
            totalName += `${prod.name} ${prod.amount}\n`;
            totalPrice += prod.Summ;
            totalKcall += prod.Kcall;
        }
    }

    out.textContent = `
Ваш заказ:
${totalName}
Общая сумма: ${totalPrice} сум
Калорийность: ${totalKcall} ккал
    `;

    receipt.style.display = "flex";
    setTimeout(() => {
        receipt.style.opacity = "1";
        receiptWindow.style.top = "0";
    }, 100);
}


