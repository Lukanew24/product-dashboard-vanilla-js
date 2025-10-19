let url = 'https://www.course-api.com/javascript-store-products';

function fetchProductsThen() {
  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      for (let i = 0; i < data.length; i++) {
        let product = data[i];
        let name = product.fields && product.fields.name ? product.fields.name : 'No name found';
        console.log(name);
      }
    })
    .catch(function(error) {
      console.log('Something went wrong:', error);
    });
}

async function fetchProductsAsync() {
  try {
    let response = await fetch(url);
    let data = await response.json();
    displayProducts(data);
  } catch (error) {
    handleError(error);
  }
}

function displayProducts(products) {
  let container = document.getElementById('product-container');
  container.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    let p = products[i];
    let name = p.fields.name;
    let price = '$' + (p.fields.price / 100).toFixed(2);
    let img = p.fields.image[0].url;

    let card = document.createElement('div');
    card.className = 'product-card';

    let imageTag = document.createElement('img');
    imageTag.src = img;
    imageTag.alt = name;

    let nameTag = document.createElement('h3');
    nameTag.textContent = name;

    let priceTag = document.createElement('p');
    priceTag.textContent = price;

    card.appendChild(imageTag);
    card.appendChild(nameTag);
    card.appendChild(priceTag);

    container.appendChild(card);
  }
}

function handleError(error) {
  console.log('An error occurred:', error);
}

fetchProductsThen();
fetchProductsAsync();