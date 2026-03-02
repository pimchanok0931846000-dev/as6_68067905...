// Dark Mode
document.getElementById("darkBtn").addEventListener("click",()=>{
    document.body.classList.toggle("dark");
});

// Back To Top
const topBtn = document.getElementById("topBtn");

window.onscroll=function(){
    if(document.documentElement.scrollTop>300){
        topBtn.style.display="block";
    }else{
        topBtn.style.display="none";
    }
};

topBtn.onclick=function(){
    window.scrollTo({top:0,behavior:"smooth"});
};

// Modal
function showFood(title,desc){
    document.getElementById("myModal").style.display="flex";
    document.getElementById("foodTitle").innerText=title;
    document.getElementById("foodDesc").innerText=desc;
}

document.querySelector(".close").onclick=function(){
    document.getElementById("myModal").style.display="none";
};

window.onclick=function(e){
    if(e.target==document.getElementById("myModal")){
        document.getElementById("myModal").style.display="none";
    }
};