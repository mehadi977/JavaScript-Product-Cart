// const cartCount = document.getElementById("count-cart");
// let convertedCount = parseInt(cartCount);

const loadAllProduct = () => {
    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
            // console.log(data)
            displayProduct(data)
        });
};


const displayProduct = (products) => {
    const productContainer = document.getElementById("product-contaier")
    products.forEach(product => {
        // console.log(product);
        // console.log(element)
        const div = document.createElement("div");
        div.classList.add("card")
        div.innerHTML = `
        <img class="card-img" src=${product.image} alt=""/>
        <h5>${product.title.slice(0, 50)}</h5>
        <h5>${product.price}</h5>
        <p>${product.description.slice(0, 100)}</p>
        <button onclick="singleProduct('${product.id}')">Details</button>
        
        <button onclick="handleAddToCart('${product.title.slice(0, 12)}', ${product?.price})"> Add to Cart</Button>
        `
        productContainer.appendChild(div);
    });


};
// let count=0;
const handleAddToCart = (name, price) => {
    const cartCount = document.getElementById("count-cart").innerText;
    let convertedCount = parseInt(cartCount);
    convertedCount += 1;
    document.getElementById("count-cart").innerText = convertedCount;
    console.log(convertedCount);

    // console.log(name, price);
    const container = document.getElementById("cart-main-container")

    const div = document.createElement("div");
    div.classList.add("card-info")
    div.innerHTML = `
        <p>${name.slice(0, 10)}</p>
        <h3 class="price">${price}</h3>
      `
    container.appendChild(div);
    UpdateTotal();
};

const UpdateTotal = () => {
    const allPrice = document.getElementsByClassName("price");
    let count = 0;
    for (const element of allPrice) {
        count += parseFloat(element.innerText);
    }
    document.getElementById("total").innerText = count.toFixed(2);
}


const singleProduct = (id) => {
    // console.log(id);
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response => response.json())
        .then(data => console.log(data));
}


// displayProduct(loadAllProduct);
loadAllProduct();