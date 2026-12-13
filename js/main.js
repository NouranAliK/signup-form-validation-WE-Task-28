function validationData(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;

    var result = document.getElementById("result")
    result.setAttribute("class","alert theme-danger d-block text-center ")

    if(user=="" && email=="" && pass=="" && confirm=="" ){
        result.innerHTML="Enter Data";
        return false;
    }else if (user.length <5 || user.length >15){
         result.innerHTML="Enter 5-15 Character in Name";
        return false;
    }else if (email.indexOf("@",1) == -1 || !email.includes(".com")){
         result.innerHTML="Enter Valid Email";
        return false;
    }else if (pass.length <8){
         result.innerHTML="Weak Password";
        return false;
    }else if ( pass!=confirm){
         result.innerHTML="Passwords don't match";
        return false;
    }}else{
    window.location.href = "success.html";
    return false;
}
}
