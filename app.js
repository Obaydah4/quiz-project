$("#loginBtn").click(function () {

    let email = $("#email").val();
    let password = $("#password").val();

    if(email == "" || password == "")
    {
        alert("Please fill all fields");
    }
    else
    {
        localStorage.setItem("userEmail", email);
        alert("Login Success");
        window.location.href = "home.html";
    }

});