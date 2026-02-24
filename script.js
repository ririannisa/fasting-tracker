let ramadan=JSON.parse(localStorage.getItem("ramadan"))||{};
let qadha=JSON.parse(localStorage.getItem("qadha"))||{};
let sunnah=JSON.parse(localStorage.getItem("sunnah"))||{};
let target=localStorage.getItem("target")||0;

let currentPage=1;
let perPage=18;

function save(){
localStorage.setItem("ramadan",JSON.stringify(ramadan));
localStorage.setItem("qadha",JSON.stringify(qadha));
localStorage.setItem("sunnah",JSON.stringify(sunnah));
localStorage.setItem("target",target);
}

function updateDashboard(){
let hutangCount=Object.keys(ramadan).length;
let done=Object.keys(qadha).length;
let sisaH=hutangCount-done;
if(sisaH<0)sisaH=0;

document.getElementById("hutang").innerText=hutangCount;
document.getElementById("qadhaCount").innerText=done;
document.getElementById("sisa").innerText=sisaH;

let percent=hutangCount>0?Math.min((done/hutangCount)*100,100):0;
document.getElementById("progressQadha").style.width=percent+"%";

document.getElementById("lunasBadge").innerText=
(hutangCount>0 && sisaH===0)?"✨ Hutang Lunas! MasyaaAllah 💖":"";
}

function generateRamadan(){
let grid=document.getElementById("ramadanGrid");
grid.innerHTML="";

for(let i=1;i<=30;i++){
let div=document.createElement("div");
div.classList.add("box");
div.innerText=i;

if(ramadan[i])div.classList.add("missed");

div.onclick=()=>{
ramadan[i]?delete ramadan[i]:ramadan[i]=true;
save();
generateRamadan();
generateQadha();
updateDashboard();
};

grid.appendChild(div);
}
}

function generateQadha(){
let grid=document.getElementById("qadhaGrid");
grid.innerHTML="";
let hutangCount=Object.keys(ramadan).length;

for(let i=1;i<=30;i++){
let div=document.createElement("div");
div.classList.add("box");
div.innerText=i;

if(i>hutangCount) div.classList.add("disabled");
if(qadha[i]) div.classList.add("qadha");

div.onclick=()=>{
if(i>hutangCount)return;
qadha[i]?delete qadha[i]:qadha[i]=true;
save();
generateQadha();
updateDashboard();
};

grid.appendChild(div);
}
}

function setTarget(){
target=document.getElementById("targetInput").value;
currentPage=1;
save();
generateSunnah();
updateSunnah();
}

function generateSunnah(){
let grid=document.getElementById("sunnahGrid");
grid.innerHTML="";

let start=(currentPage-1)*perPage+1;
let end=Math.min(start+perPage-1,target);

for(let i=start;i<=end;i++){
let div=document.createElement("div");
div.classList.add("box");
div.innerText=i;

if(sunnah[i])div.classList.add("qadha");

div.onclick=()=>{
sunnah[i]?delete sunnah[i]:sunnah[i]=true;
save();
generateSunnah();
updateSunnah();
};

grid.appendChild(div);
}
}

function updateSunnah(){
let done=Object.keys(sunnah).length;

document.getElementById("targetText").innerText=target;
document.getElementById("doneText").innerText=done;

let percent=target>0?Math.min((done/target)*100,100):0;
document.getElementById("progressSunnah").style.width=percent+"%";

document.getElementById("targetBadge").innerText=
(done>=target && target>0)?"🎉 Target Tercapai! Hebat! 💕":"";
}

function nextPage(){
if(currentPage*perPage<target){
currentPage++;
generateSunnah();
}
}

function prevPage(){
if(currentPage>1){
currentPage--;
generateSunnah();
}
}

document.getElementById("tab1Btn").onclick=()=>{
document.getElementById("tab1").style.display="block";
document.getElementById("tab2").style.display="none";
document.getElementById("tab1Btn").classList.add("active");
document.getElementById("tab2Btn").classList.remove("active");
};

document.getElementById("tab2Btn").onclick=()=>{
document.getElementById("tab1").style.display="none";
document.getElementById("tab2").style.display="block";
document.getElementById("tab2Btn").classList.add("active");
document.getElementById("tab1Btn").classList.remove("active");
};

generateRamadan();
generateQadha();
updateDashboard();
generateSunnah();
updateSunnah();