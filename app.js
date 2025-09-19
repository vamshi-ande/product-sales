let salesProducts = [
    {
        productName: "Samsung 23 Ultra",
        quantity: 2,
        price: 85000
    },
    {
        productName: "Samsung 24 Ultra",
        quantity: 1,
        price: 105000
    },
    {
        productName: "Iphone 16 pro max",
        quantity: 3,
        price: 125000
    },
    {
        productName: "Iphone 14 pro max",
        quantity: 4,
        price: 105000
    }
];

let productList = document.querySelector(".products-list");
let quantity = document.querySelector('.quantity');
let sales = document.querySelector(".sales");
let addproductBtn = document.querySelector('.add-product');
let addFormMain = document.querySelector('.add-product-main');
let form = document.querySelector(".add-product-form");
let closeForm = document.querySelector(".close-form");
let productNameInput = document.querySelector('.product-name');
let productQuantity = document.querySelector('.product-quantity');
let productPrice = document.querySelector('.product-price');

// Product Render function
function productDisplay(){
    productList.innerHTML = ""; // clear previous list before re-render
    salesProducts.map((product)=> {
        let productBox = document.createElement("div");
        productBox.classList.add("product-box")
        productBox.innerHTML = `
            <h3>${product.productName}</h3>
            <span>Quantity: ${product.quantity}</span>
            <strong>Price: Rs.${product.price}</strong>
        `;
        productList.append(productBox);
    });

    // Know quantity 
    let totalQuantity = salesProducts.reduce((sum,p)=> sum + p.quantity, 0);
    quantity.textContent = totalQuantity;
   // Know total
    let totalSales = salesProducts.reduce((sum,p)=> sum + (p.quantity * p.price), 0);
    sales.textContent = totalSales;
}

productDisplay();

// popups for add product 
addproductBtn.addEventListener('click', ()=> {
    addFormMain.style.display = "block";
});
closeForm.addEventListener('click', ()=> {
    addFormMain.style.display = "none";
});

// Add new product
form.addEventListener('submit', (e)=> {
    e.preventDefault(); // stop page refresh

    let formData = {
        productName: productNameInput.value,
        quantity: Number(productQuantity.value), // convert to number
        price: Number(productPrice.value) // convert to number
    };

    salesProducts.push(formData);

    productDisplay(); // re-render with updated list

    form.reset(); // clear form after submit
    addFormMain.style.display = "none"; // close popup
});
