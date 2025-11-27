let firstname=document.querySelector(".firstname")
let lastname=document.querySelector(".lastname")
let email=document.querySelector(".email")
let password=document.querySelector(".password")
let register_btn=document.querySelector(".register_btn")
let input=document.querySelectorAll(".container_register input")
register_btn.addEventListener("click",function(e){
    e.preventDefault()
    if(firstname.value===""||lastname.value===""||password.value===""||email.value===""){
        alert("please fill all fields")
    }else{
        localStorage.setItem("firstname",firstname.value)
        localStorage.setItem("lastname",lastname.value)
        localStorage.setItem("email",email.value)
        localStorage.setItem("password",password.value)
        alert("account created successfully!")
            setTimeout(function(){
                window.location="login.html"
            },1000)
    }
})
input.forEach(function(inp){
    inp.addEventListener("input",function(){
        // password.style.backgroundColor="white"
    if(inp.value.trim()!==""){
        inp.style.backgroundColor="#83b9ffff"
        password.style.backgroundColor="white"
    }})
})