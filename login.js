$(document).ready(function () {
    $("#submit").click(function (e) {
        e.preventDefault();
        
        if ($("#email").val().length === 0) {
            alert("Please enter name");
            return false;
        } else if ($("#password").val().length === 0) {
            alert("Please enter password");
            return false;
        }
        const data = new FormData();
        data.append("email", $("#email").val());
        data.append("password", $("#password").val());
        data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
        $.ajax({
            url: "/savelogin/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,
            success: function (res) {
                if(res.status === "success") {
                    alert("Login Successfully");

                    if(res.role === "admin") {
                        window.location.href = "/admin";
                    } else {
                        window.location.href = "/";
                    }
                } 
                else {
                    alert(res.message);
                }
            },
            error: function (err) {
                console.log(err);
            },
            complete: function () {

            }
        });
    });
});