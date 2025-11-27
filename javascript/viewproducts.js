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
})
let cartproducts=document.querySelector(".cart")
savedtotal=localStorage.getItem("total")||0
cartproducts.innerHTML=savedtotal
let items=JSON.parse(localStorage.getItem("addeditem"))||[]
let container_view=document.querySelector(".container_view")
//draw addeditems
function drawadded(addeditem){
    if(addeditem.length!=0){
   let x=addeditem.map(function(item){
    let itemid=item.id
    let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
    let itemprice=subtotalobj[itemid]
    let quan=cartinfo[itemid]
    return `
    <div class="view">
                        <img class="img_view" src="${item.image}" alt="img"> 
                        <div class="info_view">
                            <h2 class="title_view">${item.title}</h2>
                            <p class="category_view">${item.p2}</p>
                            <p class="p_view">price:$${itemprice}</p>
                            <div class="price_view" data="${itemid}" price="${item.price}">
                                    <i class="fa-solid fa-minus i_minus"></i>
                                    <p class="qtn_p" style="margin-top:0px; text-align: center;">${quan}</p>
                                 <i class="fa-solid fa-plus i_add"></i>
                                 <button class="remove_btn" data-id="${itemid}">Remove from Cart</button>
                                </div>
                        </div>
                    </div>
    `
   }).join('')
container_view.innerHTML=x}
else{
    container_view.innerHTML='<p class="empty_p">Your cart is empty.</p>'
}
let totalsum=items.reduce(function(acc,item){
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
        let qty=cartinfo[item.id]
        return acc+(Number(item.price)*qty)
    },0)
    localStorage.setItem("totalsum",totalsum)
}
drawadded(items)
//7sab el total price
function updatetotalsum(subtotalobj){
    if(!subtotalobj) subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    let sum=Object.values(subtotalobj).reduce(function(acc,v){
        return acc+Number(v||0)
    },0)
    localStorage.setItem("totalsum",Number(sum).toFixed(2))
    let total=document.querySelector(".total")
total.innerHTML='Total Price: $'+Number(sum).toFixed(2)
}
//3add el items f el cart
function update(){
    let total=0
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
    if(items&&items.length!==0){
    items.forEach(function(product){
        let count=parseInt(cartinfo[product.id])||0
        total+=count})
        localStorage.setItem("total",total)
        cartproducts.innerHTML=total
    }else{
        total=0
        localStorage.setItem("total",total)
        cartproducts.innerHTML=total
    }
}
function attach(){
    let cartproducts_info=document.querySelectorAll(".price_view")
cartproducts_info.forEach(function(div){
    let subtotalobj=JSON.parse(localStorage.getItem("subtotals"))||{}
    let qtn_p=div.querySelector(".qtn_p")
    let price=Number(div.getAttribute("price"))
    let pricee=localStorage.getItem("price")?parseInt(localStorage.getItem("price")):price
    let product_id=div.getAttribute("data")
    let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
    let qtn=parseInt(cartinfo[product_id])||1
    let p_view=div.closest('.view').querySelector(".p_view")
qtn_p.innerHTML=qtn
    let icon_add=div.querySelector(".i_add")
    icon_add.onclick=function(){
        qtn++
        qtn_p.innerHTML=qtn
        cartinfo[product_id]=qtn
        localStorage.setItem("cart",JSON.stringify(cartinfo))
        pricee=Number(price)*qtn
        p_view.innerHTML='price:'+'$'+pricee
        subtotalobj[product_id]=pricee
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
        update()
        updatetotalsum(subtotalobj)
    }
    let icon_minus=div.querySelector(".i_minus")
    icon_minus.onclick=function(){
        qtn--
            if(qtn>0){
        qtn_p.innerHTML=qtn
         cartinfo[product_id]=qtn
        localStorage.setItem("cart",JSON.stringify(cartinfo))
        pricee=Number(price)*qtn
        p_view.innerHTML='price:'+'$'+pricee
        subtotalobj[product_id]=pricee
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
        update()
        updatetotalsum(subtotalobj)
    }else{
    qtn=0
        delete(cartinfo[product_id])
       items=items.filter(product=>Number(product_id)!==Number(product.id));
    localStorage.setItem("addeditem",JSON.stringify(items))
     delete(subtotalobj[product_id])
     localStorage.setItem("cart",JSON.stringify(cartinfo))
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
    drawadded(items)
    attach()
    update()
    updatetotalsum(subtotalobj)
    }
    }
    let remove_btn=div.querySelector(".remove_btn")
    let btn_id=remove_btn.getAttribute("data-id")
    remove_btn.addEventListener("click",function(){
        items=items.filter(item=>String(item.id)!==String(btn_id))
        let cartinfo=JSON.parse(localStorage.getItem("cart"))||{}
        delete(cartinfo[btn_id])
        localStorage.setItem("cart",JSON.stringify(cartinfo))
        localStorage.setItem("addeditem",JSON.stringify(items))
        delete(subtotalobj[product_id])
        localStorage.setItem("subtotals",JSON.stringify(subtotalobj))
        drawadded(items)
        attach()
        update()
        updatetotalsum(subtotalobj)
})
})}
attach()
update()
updatetotalsum()
//add el fav items ely 3maltlaha select mn el homepage
let favitems=JSON.parse(localStorage.getItem("favorites"))||{}
let favarr=Object.values(favitems).filter(item=>item)
let container_favorites=document.querySelector(".container_favorites")
function drawfav(favarr){
    if(favarr.length>0&&favarr){
        container_favorites.style.gridTemplateColumns=`repeat(${favarr.length},20%)`
        let x=favarr.map(function(item){
            return `
            <div class="favorite">
                    <img src="${item.image}" alt="img">
                    <div class="info_favorite">
                        <h2 class="title_favorite" style="font-size: 18px;">${item.title}</h2>
                        <p class="p_favorite" style="font-size: 16px;">${item.category}</p>
                        <i class="fa-solid fa-heart heart" style="color:red;" id="${item.id}"></i>
                    </div>
                </div>
            `
        }).join('')
        container_favorites.innerHTML=x
    }else{
        container_favorites.innerHTML='<p style="width:250px;">You have no favorite items.</p>'
    }
}
drawfav(favarr)
removeevent()
//remove el fav item lma a3mal 3len click
function removeevent(){
let favorites=document.querySelectorAll(".favorite")
favorites.forEach(function(fav){
    let icon=fav.querySelector(".heart")
    icon.addEventListener("click",function(){
        let favitems=JSON.parse(localStorage.getItem("favorites"))||{}
        let id=icon.getAttribute("id")
        delete favitems[id]
        localStorage.setItem("favorites",JSON.stringify(favitems))
        favarr=Object.values(favitems).filter(item=>item)
        drawfav(favarr)
        removeevent()
    })
})
}