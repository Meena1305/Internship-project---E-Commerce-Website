function details() {
    const data = new FormData();
    data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
    $.ajax({
        url: "/getuserdetails/",
        type: "POST",
        data: data,
        processData: false,
        contentType: false,
        success: function (res) {
            if (res.length === 0) {

                $("#contactdetails").append(`
                    <tr>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>No user records found</td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                `);
            }
            else {
                for (let i = 0; i < res.length; i++) {
                    $("#usdetails").append(`
                    <tr>
                        <td>${res[i].reg_id}</td>
                        <td>${res[i].reg_name}</td>
                        <td>${res[i].reg_email}</td>
                        <td>${res[i].reg_phone}</td>
                        <td>${res[i].reg_password}</td>
                        <td>${res[i].reg_role}</td>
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