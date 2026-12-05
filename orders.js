function details() {
    const data = new FormData();
    data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
    $.ajax({
        url: "/getorderdetails/",
        type: "POST",
        data: data,
        processData: false,
        contentType: false,
        success: function (res) {
            if (res.length === 0) {

                $("#orderdetails").append(`
                    <tr>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>No order records found</td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                `);
            }
            else {
                for (let i = 0; i < res.length; i++) {
                    $("#orderdetails").append(`
                    <tr>
                        <td>${res[i].order_id}</td>
                        <td>${res[i].order_email}</td>
                        <td>${res[i].order_name}</td>
                        <td>${res[i].order_price}</td>
                    </tr>
                `);
                }
            }
        },
        error: function (err) {
            console.log(err);
        },
        complete: function () {

        }
    });
}

details();