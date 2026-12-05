$(document).ready(function () {
    $("#submit").click(function () {
        if ($("#name").val().length === 0) {
            alert("Please enter name");
            return false;
        } else if ($("#email").val().length === 0) {
            alert("Please enter email");
            return false;
        } else if ($("#password").val().length === 0) {
            alert("Please enter password");
            return false;
        }
        const data = new FormData();
        data.append("name", $("#name").val());
        data.append("email", $("#email").val());
        data.append("phone", $("#phone").val());
        data.append("password", $("#password").val());
        const role = $('input[name="role"]:checked').val();
        data.append("role", role);
        data.append("csrfmiddlewaretoken", $('input[name="csrfmiddlewaretoken"]').val());
        $.ajax({
            url: "/saveregister/",
            type: "POST",
            data: data,
            processData: false,
            contentType: false,
            success: function (res) {
                if(res.status === "already_registered") {
                    alert("Already registered. Please login");
                    window.location.href = "/login";
                }
                else if(res.status === "success") {
                    alert("Registration successful. Please login");
                    window.location.href = "/login";
                } 
                else {
                    alert(res.message || "Registration failed");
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