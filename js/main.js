// Keep the original portfolio interactions, with defensive checks for optional libraries.
if (window.AOS) AOS.init({duration:850,once:true});
const themeButton=document.getElementById("theme-toggle");
const root=document.documentElement;
if(localStorage.getItem("theme")==="dark")root.classList.add("dark");
themeButton?.addEventListener("click",()=>{root.classList.toggle("dark");localStorage.setItem("theme",root.classList.contains("dark")?"dark":"light")});
function showToast(message,color="bg-green-600"){const toast=document.getElementById("toast"),label=document.getElementById("toast-message");if(!toast||!label)return;toast.classList.remove("translate-x-full");toast.classList.add(color);label.textContent=message;toast.style.display="flex";setTimeout(hideToast,4000)}
function hideToast(){const toast=document.getElementById("toast");if(!toast)return;toast.classList.add("translate-x-full");setTimeout(()=>{toast.style.display="none"},300)}
const form=document.getElementById("contact-form");
form?.addEventListener("submit",async e=>{e.preventDefault();const data=new FormData(form);try{const res=await fetch(form.action,{method:form.method,body:data,headers:{Accept:"application/json"}});if(res.ok){form.reset();showToast("Message sent successfully!")}else{const result=await res.json();showToast(result.errors?.map(x=>x.message).join(", ")||"Submission failed.","bg-red-600")}}catch{showToast("Submission failed. Please try again.","bg-red-600")}});
if(window.Swiper&&document.querySelector(".mySwiper"))new Swiper(".mySwiper",{effect:"slide",grabCursor:true,loop:true,spaceBetween:30,pagination:{el:".swiper-pagination",clickable:true},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}});
if(window.Typed&&document.querySelector(".typing-role"))new Typed(".typing-role",{strings:[" Senior Technical Support Engineer at iTechwx"],typeSpeed:30,backSpeed:30,loop:true,showCursor:true,cursorChar:"|"});
if(window.QRCode){const en=document.getElementById("resumeQR_EN"),vi=document.getElementById("resumeQR_VI");if(en)QRCode.toCanvas(en,"https://misax10.github.io/IT-Support-portfolio/Khoa_Diep_CV_English_Version.pdf",{width:96,margin:1});if(vi)QRCode.toCanvas(vi,"https://misax10.github.io/IT-Support-portfolio/Khoa_Diep_CV_Vietnamese_Version.pdf",{width:96,margin:1})}
document.querySelectorAll("a[lang-switch]").forEach(link=>link.addEventListener("click",()=>localStorage.setItem("lang",link.getAttribute("lang-switch"))));
const lang=localStorage.getItem("lang");if(lang==="vi"&&!location.pathname.endsWith("index-vi.html"))location.href="index-vi.html";else if(lang==="en"&&location.pathname.endsWith("index-vi.html"))location.href="index.html";
