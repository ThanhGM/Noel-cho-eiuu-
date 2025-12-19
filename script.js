/* SNOW */
for(let i=0;i<50;i++){
  let s=document.createElement("span");
  s.innerText="❄";
  s.style.left=Math.random()*100+"vw";
  s.style.fontSize=10+Math.random()*10+"px";
  s.style.animationDuration=5+Math.random()*5+"s";
  document.getElementById("snow").appendChild(s);
}

/* MUSIC */
const music=document.getElementById("music");

/* SCREEN */
const show=id=>{
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
};
document.getElementById("gift").onclick=()=>{
  show("s2");
  music.play().catch(()=>{});
};

function go3(){
  show("s3");
  type();
}

/* TYPE */
const text=`Noel này anh muốn có một điều ước. Anh mong chúng ta sẽ không bao giờ là quá khứ. Dù cho thời gian có trôi qua bao lâu đi chăng nữa thì anh sẽ mãi yêu em như lúc ban đầu. Chúc người anh yêu một Giáng Sinh an lành, hạnh phúc. Mãi là e bé của anh nhé Windy`;
let i=0;
function type(){
  if(i<text.length){
    document.getElementById("typeText").innerHTML+=text[i++];
    setTimeout(type,40);
  }
}

/* CARD */
function openCard(){
  document.getElementById("overlay").classList.add("show");
  heart();
}
function closeCard(){
  document.getElementById("overlay").classList.remove("show");
}

/* HEART */
function heart(){
  for(let i=0;i<8;i++){
    let h=document.createElement("div");
    h.className="heart";
    h.innerText="💗";
    h.style.left=Math.random()*100+"vw";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),3000);
  }
}
