let p=document.querySelector(".p")
let logout=document.querySelector(".btn_logout")
let btn_login=document.querySelector(".btn_login")
let btn_register=document.querySelector(".btn_register")
let shoppingcart=document.querySelector(".shopping")
if(localStorage.getItem("firstname")){
    p.innerHTML="Hello,"+localStorage.getItem("firstname")
    btn_login.style.display="none"
    btn_register.style.display="none"
    logout.style.display="block"
    shoppingcart.style.display="block"
}
logout.addEventListener("click",function(){
    localStorage.clear()
    p.innerHTML=""
    btn_login.style.display="block"
    btn_register.style.display="block"
    logout.style.display="none"
    shoppingcart.style.display="none"
    window.location="index.html"
    buttons.forEach(function(btn){
        btn.style.backgroundColor="black"
        btn.style.padding="9px"
        btn.style.fontSize="15px"
        btn.innerHTML="Add to Cart"
    })
})
var products=[{
        id:1,
        image:"images/8_72236a0d-6621-428f-b96a-5a332a5905ed.webp",
        title:"vitamin serum",
        p1:"Price:$400",
        p2:"Category:Serums",
        price:400},
        {
        id:2,
        image:"images/13_0783de13-2aab-4880-a5d3-a01c60a5459d.webp",
        title:"lip gloss",
        p1:"Price:$200",
        p2:"Category:Gloss",
        price:200},
    {
        id:3,
        image:"images/10_fe3cb341-3aa5-47ce-a43a-144a93127b46.webp",
        title:"Badescu Spray",
        p1:"Price:$250",
        p2:"Category:Spray",
        price:250
    },
    {
        id:4,
        image:"images/16_1b592c97-21b1-42dc-b89a-eb5b201b9ecc.webp",
        title:"black mascara",
        p1:"Price:$120",
        p2:"Category:Mascara",
        price:120
    },
    {
        id:5,
        image:"images/19.webp",
        title:"Brown Base",
        p1:"Price:$180",
        p2:"Category:Base",
        price:180
    },
    {
        id:6,
        image:"images/11_1ff3a332-f86b-422a-b669-27cf6e76dd8a.webp",
        title:"lashes serum",
        p1:"Price:$140",
        p2:"Category:Serums",
        price:140
    },
    {
        id:7,
        image:"images/6_2419eea3-43e3-48e1-bd7f-b9d6b0c4d240.webp",
        title:"Lip Stick",
        p1:"Price:$90",
        p2:"Category:Stick",
        price:90
    },
    {
        id:8,
       image:"images/12_7c5d262a-d8c4-4751-a414-b7b1a67428e8.webp",
        title:"Skin Oil",
        p1:"Price:$100",
        p2:"Category:Oil",
        price:100
    },
    {
        id:9,
        image:"images/3_69030402-1390-4fb4-986e-f9b5139c8e07.webp",
        title:"Nail Polish",
        p1:"Price:$180",
        p2:"Category:Polish",
        price:180
    }
]
var container_products=document.querySelector(".container_products")
let buttons=[]
let favicon=[]
//add event listener on products at every new draw
function refresh(){
    favicon=document.querySelectorAll(".heart")
    buttons=document.querySelectorAll(".addtocart,.removefromcart")
    attachcart()
    attachfiv()
}
//draw el products
function draw(products){
    if(products.length===0){
        container_products.innerHTML="<p>No products found</p>"
    }else{
        let addeditem=JSON.parse(localStorage.getItem("addeditem"))||[]
        var y=products.map(function(product){
        let isInCart = addeditem.some(p => p.id === product.id);
        let btnText = isInCart ? "Remove From Cart" : "Add to Cart";
        let btnStyle = isInCart ? 'background-color:#edd2d4; padding:12px 5px; font-size:13px;' 
                         : 'background-color:black; padding:9px; font-size:15px;';

       return`
        <div class="product">
                        <img src="${product.image}"alt="gallery">
                        <div class="info_product">
                        <h3 id="title">${product.title}</h3>
                        <p id="p1">${product.p1}</p>
                        <p id="p2">${product.p2}</p>
                        <i class="fa-solid fa-heart heart" id="${product.id}"></i> <button class="${isInCart ? 'removefromcart' : 'addtocart'}" id="${product.btnid}" data-id="${product.id}" price="${product.price}" style="${btnStyle}">${btnText}</button>
                        </div>
                        </div>
        `
    }).join("")
    container_products.innerHTML=y
    refresh()
}
}
draw(products)
let input=document.getElementById("input")
let srchbtn=document.querySelector(".srch_btn")
//search and filter products
input.addEventListener("keyup",function (){
let select=document.getElementById("select").value;
let value=input.value.toLowerCase();
let filteredproducts=products.filter(function(product){
    if(select==="name"){
        return product.title.toLowerCase().includes(value)
    }else if(select==="category"){
        return product.p2.toLowerCase().includes(value)
    }else{
        return false
    }
})
draw(filteredproducts)
})
let iconsobj=JSON.parse(localStorage.getItem("favorites"))||{}
//add favorite items
function attachfiv(){
    let iconsobj=JSON.parse(localStorage.getItem("favorites"))||{}
favicon.forEach(function(icon){
    let iconid=icon.getAttribute("id")
    if(iconsobj[iconid]){
        icon.classList.add("is-fav")
        icon.style.color="red"
    }else{
        icon.classList.remove("is-fav")
        icon.style.color=''
        delete iconsobj[iconid]
    }
    icon.addEventListener("click",function(){
    const newcolor=icon.classList.toggle("is-fav");
    if(localStorage.getItem("firstname")){
    if(newcolor){
        let product=products.find(product=>product.id==iconid)
    iconsobj[iconid]={
        title:product.title,
        image:product.image,
        category:product.p2,
        color:"red",
        id:iconid
    }
    icon.style.color="red"}
    else{
        delete iconsobj[iconid]
        icon.style.color=""
    }
    localStorage.setItem("favorites",JSON.stringify(iconsobj))}
    else{
        setTimeout(function(){
            window.location="login.html"
        },1000)
    }
})
})
}
let viewproducts=document.querySelector(".viewproducts")
viewproducts.style.display="none"
shoppingcart.addEventListener("click",function(){
    if(viewproducts.style.display=="block"){
        viewproducts.style.display="none"
    }else{
        viewproducts.style.display="block"
    }
})
let addeditem=[]
let totall=[]
addeditem=localStorage.getItem("addeditem")?JSON.parse(localStorage.getItem("addeditem")):[]
if(addeditem){
    drawproducts(addeditem)
    attachevent()
}
//add items
function attachcart(){
buttons.forEach(function(btn){
    btn.addEventListener("click",function(){
        let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
        if(localStorage.getItem("firstname")){
            let id=btn.getAttribute("data-id")
            if(btn.classList.contains("addtocart")){
    btn.style.backgroundColor="#edd2d4"
    btn.style.padding="12px 5px"
    btn.style.fontSize="13px"
    btn.innerHTML="Remove From Cart"
    btn.style.cursor="pointer"
    btn.classList.replace("addtocart","removefromcart")
        let item=products.find(product=>Number(product.id)===Number(id))
        addeditem=[...addeditem,item]
        localStorage.setItem("addeditem",JSON.stringify(addeditem))
    drawproducts(addeditem)
    updatecart()
    attachevent()
}
    else{
        btn.style.backgroundColor="black"
    btn.style.padding="9px"
    btn.style.fontSize="15px"
    btn.innerHTML="Add to Cart"
    btn.style.cursor="pointer"
    btn.classList.replace("removefromcart","addtocart")
    addeditem=addeditem.filter(product=>Number(product.id)!==Number(id));
    localStorage.setItem("addeditem",JSON.stringify(addeditem))
    cartinfo[id]=1
    localStorage.setItem("cart",JSON.stringify(cartinfo))
    let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    delete subtotalobj[id]
    localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
    drawproducts(addeditem)
    updatecart()
    attachevent()
    }
}
else{
    setTimeout(function(){
        window.location="login.html"
    },1500)
}})})}
//3lashan lma a3mal refresh el buttons state mae7slhash change
window.addEventListener("load",function(){
    buttons.forEach(function(btn){
        let id=Number(btn.getAttribute("data-id"))
        if(addeditem.some(product=>product.id===id)){
            btn.style.backgroundColor="#edd2d4"
    btn.style.padding="12px 5px"
    btn.style.fontSize="13px"
    btn.innerHTML="Remove From Cart"
    btn.style.cursor="pointer"
    btn.classList.replace("addtocart","removefromcart")
        }else{
            btn.style.backgroundColor="black"
    btn.style.padding="9px"
    btn.style.fontSize="15px"
    btn.innerHTML="Add to Cart"
    btn.style.cursor="pointer"
    btn.classList.replace("removefromcart","addtocart")
    attachevent()
        }
    })
})
//draw products in cart
function drawproducts(selectedproducts){
    if(selectedproducts.length!=0){
    let x=selectedproducts.map(function(item){
        let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
        let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
        let qty=parseInt(cartinfo[item.id])||1
        let subtotal=Number(item.price)*qty
        subtotalobj[item.id]=subtotal
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
        return`
        <div class="cartproducts_info" data-id=${item.id} price="${item.price}">
                            <div class="cartproduct">
                                <p class="span1">${item.title}</p>
                                <p class="span2">price: <span style="font-size: 16px;" class="span3">$${subtotal}</span>  </p>
                            </div>
                                <div class="price_info">
                                    <i class="fa-solid fa-minus i_minus"></i>
                                    <p class="count_product">1</p>
                                    <i class="fa-solid fa-plus i_add"></i>
                                </div>
                    </div>
        `
    }).join('')
    viewproducts.innerHTML=x+'<hr>'+'<a href="viewproducts.html">View All Products</a>'
    attachevent()
    let totalsum=selectedproducts.reduce(function(acc,item){
        let qty=localStorage.getItem(item.id)?parseInt(localStorage.getItem(item.id)):1
        return acc+(Number(item.price)*qty)
    },0)
    localStorage.setItem("totalsum",totalsum)
}else{
    totalsum=0
    viewproducts.innerHTML='<p class="p_view" style="text-align:center;">Your cart is empty.</p>'+'<hr>'+'<a href="viewproducts.html">View All Products</a>'
    localStorage.setItem("totalsum",totalsum)
}
}
let cart=document.querySelector(".cart")
//7sab el total products in cart
function updatecart(){
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
    let total=0
    if(addeditem.length!==0){
    addeditem.forEach(function(product){
        let count=parseInt(cartinfo[product.id])||0
        total+=count})
        localStorage.setItem("total",total)
        cart.innerHTML=total
    }else{
        total=0
        localStorage.setItem("total",total)
        cart.innerHTML=total
    }
}
//zyada w n2s 3dd el item
function attachevent(){
    let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    var cartproducts_info=document.querySelectorAll(".cartproducts_info")
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
cartproducts_info.forEach(function(div){
    let price=Number(div.getAttribute("price"))
    let pricee=localStorage.getItem("price")?parseInt(localStorage.getItem("price")):price
    let span=div.querySelector(".span3")
    var product_id=div.getAttribute("data-id")
    var count_product=div.querySelector(".count_product")
    let countity=parseInt(cartinfo[product_id])||1
    cartinfo[product_id]=countity
count_product.innerHTML=countity
localStorage.setItem("cart",JSON.stringify(cartinfo))
    var icon_add=div.querySelector(".i_add")
    icon_add.onclick=function(){
        countity++
        count_product.innerHTML=countity
        cartinfo[product_id]=countity
        localStorage.setItem("cart",JSON.stringify(cartinfo))
        updatecart()
        pricee=Number(price)*countity
        span.innerHTML='$'+pricee
        subtotalobj[product_id]=pricee
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
    }
    var icon_minus=div.querySelector(".i_minus")
    icon_minus.onclick=function(){
        countity--
        pricee=Number(price)*countity
        span.innerHTML='$'+pricee
            if(countity>0){
        count_product.innerHTML=countity
        cartinfo[product_id]=countity
        localStorage.setItem("cart",JSON.stringify(cartinfo))
        updatecart()
        subtotalobj[product_id]=pricee
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
    }else{
        buttons.forEach(function(btn){
            let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
        let btn_id=btn.getAttribute("data-id")
        if(btn_id===product_id){
        btn.style.backgroundColor="black"
    btn.style.padding="9px"
    btn.style.fontSize="15px"
    btn.innerHTML="Add to Cart"
    btn.style.cursor="pointer"
    btn.classList.replace("removefromcart","addtocart")
    let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    delete subtotalobj[product_id]
    localStorage.setItem("subtotals",JSON.stringify(subtotalobj))}
    countity=0
    delete(cartinfo[product_id])
    localStorage.setItem("cart",JSON.stringify(cartinfo))
    addeditem=addeditem.filter(product=>Number(product_id)!==Number(product.id));
    localStorage.setItem("addeditem",JSON.stringify(addeditem))
    drawproducts(addeditem) 
    updatecart()
    })
    }
    }
})}
//3shan lma a3mal refresh el total f el cart may7salhosh change
window.addEventListener("load",function(){
    let savedtotal=localStorage.getItem("total")||0
    cart.innerHTML=savedtotal
})
attachevent()