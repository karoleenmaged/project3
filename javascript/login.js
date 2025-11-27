let email=document.querySelector(".email")
let password=document.querySelector(".password")
let login_btn=document.querySelector(".login_btn")
login_btn.addEventListener("click",function(){
    if(!localStorage.getItem("firstname")){
        alert("you dont have an account!")
    }else{
    if(email.value===""||password.value===""){
        alert("please fill all fields")
    }else{
        if(email.value.trim()===localStorage.getItem("email").trim()&&password.value.trim()===localStorage.getItem("password")){
            setTimeout(function(){
                window.location="index.html"
            },1000)
    }
    else{
        alert("Invalid email or password.")
    }
}
}
})