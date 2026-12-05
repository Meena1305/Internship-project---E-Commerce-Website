$(document).ready(function () {
        $("#searchInput").on("keyup", function () {
            searchProducts();
        });

        function searchProducts() {
            let searchText = $("#searchInput").val().toLowerCase().trim();
            
            $(".card").each(function () {
                let productName = $(this)
                    .find(".card-title")
                    .text()
                    .toLowerCase()
                    .trim();

                if (productName.includes(searchText)) {
                    $(this).show();
                } else {
                    $(this).hide();
                }

            });
        }

    });