//smooth scrolling for anchor tafs links
document.querySelectorAll('a[hre="#"]').forEach((anchor) =>{
anchor.addEventListener("click",function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoview({
behavior:"smooth",
    });
    
});
});
//form submtion handling
document.getElementById("contact-form")
.addEventListener("submit",function(e){
e.preventDefault();
alert("thanks for your message");
this.reset();
});

