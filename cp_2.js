let url = 'https://www.course-api.com/javascript-store-products';

function fetchProductsThen() {
  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log('Product list:');
      for (let i = 0; i < data.length; i++) {
        let product = data[i];
        let name;

        if (product.fields && product.fields.name) {
          name = product.fields.name;
        } else {
          name = 'No name found';
        }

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

    console.log('Async Product list:');
    for (let i = 0; i < data.length; i++) {
      let product = data[i];
      let name;

      if (product.fields && product.fields.name) {
        name = product.fields.name;
      } else {
        name = 'No name found';
      }

      console.log(name);
    }
  } catch (error) {
    handleError(error);
  }
}

function handleError(error) {
  console.log('An error occurred:', error);
}
