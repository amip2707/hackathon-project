function register(){

    let username=document.getElementById("username").value.trim();
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();

    if(!username || !password||!email){
        showAlert("error","Please Fill all the Fields!")
        return
    }else {
        showAlert("success","Register Successfully");
    }


}


    function showAlert(type, message) {
    let alertBox = document.getElementById("alertbox");
    alertBox.className = "alert " + type;
    alertBox.textContent = message;
    alertBox.style.display = "block";
    }