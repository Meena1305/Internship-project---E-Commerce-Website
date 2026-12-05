$(document).ready(function () {
    $("#saveProduct").click(function () {
        const data = new FormData();
        data.append("pro_name", $("#add_pro_name").val());
        data.append("pro_price", $("#add_pro_price").val());
        data.append("category", $("#add_pro_category").val());
        const image = $("#add_pro_img")[0].files[0];
        if (image) {
            data.append("pro_img", image);
        }
        data.append(
            "csrfmiddlewaretoken",
            $('input[name="csrfmiddlewaretoken"]').val()
        );

        $.ajax({
            url: "/saveproduct/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,

            success: function (response) {
                alert("Product added successfully!");
                location.reload();
            },

            error: function (error) {
                console.log(error);
                alert("Error adding product");
            }
        });
    });

    $(".editProduct").click(function () {
        const id = $(this).data("id");
        const name = $(this).data("name");
        const price = $(this).data("price");
        const category = $(this).data("category");
        $("#edit_pro_id").val(id);
        $("#edit_pro_name").val(name);
        $("#edit_pro_price").val(price);
        $("#edit_pro_category").val(category);
    });

    $("#update").click(function () {

        const data = new FormData();

        data.append("pro_id1", $("#edit_pro_id").val());
        data.append("pro_name1", $("#edit_pro_name").val());
        data.append("pro_price1", $("#edit_pro_price").val());
        data.append("pro_category1", $("#edit_pro_category").val());

        data.append(
            "csrfmiddlewaretoken",
            $('input[name="csrfmiddlewaretoken"]').val()
        );

        $.ajax({
            url: "/updateproductdetails/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,

            success: function (response) {
                alert("Changes saved successfully");
                location.reload();
            },

            error: function (error) {
                console.log(error);
                alert("Error updating product");
            }
        });
    });

    $(".deleteProduct").click(function () {
        const id = $(this).data("id");
        $("#delete_pro_id").val(id);
    });


    $("#delete").click(function () {

        const data = new FormData();
        data.append("pro_id2", $("#delete_pro_id").val());
        data.append(
            "csrfmiddlewaretoken",
            $('input[name="csrfmiddlewaretoken"]').val()
        );

        $.ajax({
            url: "/deleteproductdetails/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,
            success: function (response) {
                alert("Product deleted successfully");
                location.reload();
            },
            error: function (error) {
                console.log(error);
                alert("Error deleting product");
            }
        });
    });

});