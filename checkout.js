function checkout(id, name, price, image) {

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

function placeorder() {
    const data = new FormData();
    data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
    $.ajax({
        url: "/place_order/",
        type: "POST",
        data: data,
        processData: false,
        contentType: false,

        success: function (response) {
            alert("Placed order successfully!");
            window.location = "/userorders/"
        },

        error: function (error) {
            console.log(error);
            alert("Error in placing order");
        }
    });
}

function payment() {
    if ($("#address").val().trim().length < 6) {
        alert("Please Enter Valid Address");
        $("#address").focus();
        return false;
    }

    let totalAmount = $("#total").text();
    let options = {
        key: "rzp_test_aKbqVbQ3Ciq9KZ",
        amount: totalAmount * 100, // 2000 paise = INR 20
        name: "E-Commerce",
        description: "Payment",
        handler: function (response) {
            // booking(response.razorpay_payment_id);
            placeorder();
        },
        prefill: {
            contact: "8105043379",
            email: "meenal.pakannavar@gmail.com",
        },

        theme: {
            color: "#4caf50",
        },
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();
}