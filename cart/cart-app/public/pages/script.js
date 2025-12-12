


       
       
       async function getProducts() {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                const products = await response.json();
                console.log(products);

                if(!response.ok){
                    throw new Error('Network response was not ok');
                }

                const container = document.querySelector('.container');
                container.innerHTML="";
                
                
                //initialize cart items in local storage
                let cartItems = [] ;
                products.forEach(product => {

                    //create item continer
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'item-container';
                    //create image container
                    const imageDiv = document.createElement('div');
                   imageDiv.className = 'image-container';
                    const img = document.createElement('img');

                    img.src = product.image;
                    imageDiv.appendChild(img);
                    //create title and price
                    const title=document.createElement('p');
                    const price = document.createElement('p');
                    title.className = 'title';
                    price.className = 'price';
                    title.textContent = product.title;
                    price.textContent = '$' + product.price;
                    //create button
                    const button = document.createElement('button');
                    const buttonImage = document.createElement('img');
                    buttonImage.src = 'statics/add-cart.png'; 
                    buttonImage.id=product.id;
                    // Add the
                   
                   
                    buttonImage.onclick= function(event){
                        const id = event.target.id;
                        const selectedProduct = products.find(p => p.id == id);
                        cartItems =localStorage.getItem('cartItems') ? JSON.parse( localStorage.getItem('cartItems')) : [];
                        cartItems.push(selectedProduct);
                        localStorage.setItem('cartItems', JSON.stringify(cartItems));
                        console.log('Added to cart:', selectedProduct);


                    }
                    button.className = 'cart-btn';
                  
                    button.appendChild(buttonImage)

                    itemDiv.appendChild(imageDiv);
                    itemDiv.appendChild(title);
                    itemDiv.appendChild(price);
                    itemDiv.appendChild(button);
                    container.appendChild(itemDiv);



                })
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }

        
getProducts();

    