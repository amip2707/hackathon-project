function login(){
    let username =document.getElementById("username").value.trim();
    let password= document.getElementById("password").value.trim();
if(!username || !password){

    showAlert("error","Please fill in all fields!");
    return;
}

let loginBtn=document.getElementById("loginBtn");
loginBtn.disabled=true;
loginBtn.textContent="Logging in..";

fetch("/api/login",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({username:username,password:password})

})
.then(res => res.json())
.then(data => {
    if (data.status === "success") {
        localStorage.setItem("username", username);
        window.location.href = "/home";
    } else {
        showAlert("error", data.message || "Wrong username or password!");
        loginBtn.disabled = false;
        loginBtn.textContent = "Login ->";
    }
})

.catch(function(){
     showAlert("error","Server error! Try again.");
     loginBtn.disabled=false;
     loginBtn.textContent="Login ->";
})
}


function showAlert(type,message){

    let alertBox=document.getElementById("alertBox");
    alertBox.className="alert " + type;
    alertBox.textContent=message;
    alertBox.style.display="block";

}
