$(document).ready(function () {
    $("#submit").click(function () {
        if ($("#name").val().length === 0) {
            alert("Please enter name");
            return false;
        } else if ($("#email").val().length === 0) {
            alert("Please enter email");
            return false;
        }
        const data = new FormData();
        data.append("name", $("#name").val());
        data.append("email", $("#email").val());
        data.append("phone", $("#phone").val());
        data.append("subject", $("#subject").val());
        data.append("message", $("#message").val());
        data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
        $.ajax({
            url: "/savecontact/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,
            success: function(res) {
                alert("Contact Form submitted successfully");
            },
            error: function (err) {
                console.log(err);
            },
            complete: function () {

            }
        });
    });
});