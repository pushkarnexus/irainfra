(function(){
var WA="919922001010",MAIL="irainfrasolutions@gmail.com";
var t=document.querySelector(".tg"),n=document.querySelector("nav");
if(t)t.addEventListener("click",function(){n.classList.toggle("open")});
var io="IntersectionObserver" in window?new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12}):null;
document.querySelectorAll(".rv").forEach(function(el){io?io.observe(el):el.classList.add("in")});
document.addEventListener("click",function(e){var im=e.target.closest(".gal img");if(im){var o=document.createElement("div");o.className="lb";o.innerHTML='<img src="'+im.src+'" alt="">';o.onclick=function(){o.remove()};document.body.appendChild(o)}});
var f=document.getElementById("enq");
if(f){
function msg(){var d=new FormData(f);return "Hello IRA Infra, I would like to enquire.\nName: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nService: "+d.get("service")+"\nDetails: "+d.get("message")}
f.addEventListener("submit",function(e){e.preventDefault();window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg()),"_blank")});
document.getElementById("mailbtn").addEventListener("click",function(){if(!f.reportValidity())return;location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Project Enquiry")+"&body="+encodeURIComponent(msg())});
}})();
