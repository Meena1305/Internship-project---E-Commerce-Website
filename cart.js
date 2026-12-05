$(document).ready(function () {

    // loadCart();

});


function getCookie(name) {

    let cookieValue = null;

    if (document.cookie && document.cookie !== "") {

        const cookies = document.cookie.split(";");

        for (let i = 0; i < cookies.length; i++) {

            const cookie = cookies[i].trim();

            if (cookie.substring(0, name.length + 1) === name + "=") {

                cookieValue = decodeURIComponent(
                    cookie.substring(name.length + 1)
                );

                break;
            }
        }
    }

    return cookieValue;
}

function loadCart() {

    $.ajax({

        url: "/api/cart/items",

        type: "GET",

        success: function (response) {

            console.log("CART RESPONSE:", response);

            const container = $(".card-container");

            container.html("");

            if (response.items.length === 0) {

                container.html(
                    '<p class="m-3">Your cart is currently empty.</p>'
                );

                return;
            }

            response.items.forEach(function (item) {

                const card = `
                    <div class="card" style="width: 18rem;">

                        <img
                            src="${item.image}"
                            class="card-img-top"
                            alt="${item.name}"
                        >

                        <div class="card-body">

                            <h5 class="card-title">
                                ${item.name}
                            </h5>

                            <p class="card-text">
                                ₹${item.price}
                            </p>

                            <button
                                class="btn btn-danger btn-sm"
                                onclick="removeItem(${item.id})">
                                Remove
                            </button>

                        </div>

                    </div>
                `;

                container.append(card);

            });

        },

        error: function (xhr) {

            console.log("LOAD CART ERROR:");
            console.log(xhr.status);
            console.log(xhr.responseText);

        }

    });

}

function addToCart(id, name, price, image) {

    // console.log("Adding:", name, price, image);

    $.ajax({

        url: "/add_to_cart/",

        type: "POST",

        contentType: "application/json",

        headers: {
            "X-CSRFToken": getCookie("csrftoken")
        },

        data: JSON.stringify({
            id: id,
            name: name,
            price: price,
            image: image
        }),

        success: function (response) {

            console.log("ADD RESPONSE:", response);

            if (response.status === "success") {

                alert("Product added to cart!");

            } else {

                alert(response.message);

            }

        },

        error: function (xhr) {

            console.log("ADD ERROR:");
            console.log(xhr.status);
            console.log(xhr.responseText);

            alert("Unable to add product.");

        }

    });

}

function removeItem(cartId) {

    if (!confirm("Are you sure you want to remove this product?")) {
        return;
    }

    $.ajax({

        url: "/api/cart/delete/" + cartId,

        type: "DELETE",

        headers: {
            "X-CSRFToken": getCookie("csrftoken")
        },

        success: function (response) {

            if (response.status === "success") {

                alert("Product removed from cart.");

                loadCart();

            } else {

                alert(response.message);

            }

        },

        error: function (xhr) {

            console.log("DELETE ERROR:");
            console.log(xhr.responseText);

        }

    });

}