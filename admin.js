function details() {
    const data = new FormData();
    data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
    $.ajax({
        url: "/getcontactdetails/",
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
                        <td>No contact records found</td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                `);
            }
            else {
                for (let i = 0; i < res.length; i++) {
                    $("#contactdetails").append(`
                    <tr>
                        <td>${res[i].ct_id}</td>
                        <td>${res[i].ct_name}</td>
                        <td>${res[i].ct_email}</td>
                        <td>${res[i].ct_phone}</td>
                        <td>${res[i].ct_message}</td>
                        <td>${res[i].ct_subject}</td>
                        <td><button type="button" class="button" data-bs-toggle="modal" data-bs-target="#exampleModal">Edit</button>
                        <button type="button" class="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Delete</button></td>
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

$(document).ready(function () {
    $("#update").click(function () {
        const data = new FormData();
        data.append("id1", $("#id1").val());
        data.append("name1", $("#name1").val());
        data.append("email1", $("#email1").val());
        data.append("phone1", $("#phone1").val());
        data.append("subject1", $("#subject1").val());
        data.append("message1", $("#message1").val());
        data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
        $.ajax({
            url: "/updatecontactdetails/",
            type: "post",
            data: data,
            processData: false,
            contentType: false,
            success: function(res) {
                alert("Changes saved successfully");
            },
            error: function(err) {
                console.log(err);
            },
            complete: function() {

            }
        });
    });
});

$(document).ready(function () {
    $("#delete").click(function () {
        const data = new FormData();
        data.append("id2", $("#id2").val());
        data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
        $.ajax({
            url: "/deletecontactdetails/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,
            success: function (res) {
                alert("Record deleted successfully");
            },
            error: function (err) {
                console.log(err);
            },
            complete: function () {

            }
        });
    });
});