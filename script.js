let cart = [];

/* ===== CART ===== */
function addToCart(name, price){ 
  cart.push({name,price}); 
  updateCartCount(); 
}

function updateCartCount(){ 
  document.getElementById("cart-count").innerText = cart.length || ""; 
}

function openCart(){
  document.getElementById("cart-popup").style.display = "flex";
  let list = document.getElementById("cart-items"); 
  list.innerHTML = "";

  cart.forEach((item,i)=>{
    let li = document.createElement("li"); 
    li.style.display="flex"; li.style.justifyContent="space-between"; li.style.alignItems="center";
    let text = document.createElement("span"); 
    text.innerText = `${item.name} - RM ${String(item.price).padStart(3,"0")}`;
    let btn = document.createElement("button"); 
    btn.innerText="×"; btn.onclick=()=>removeItem(i);
    li.append(text, btn); 
    list.appendChild(li);
  });

  document.getElementById("total-items").innerText = cart.length;

  // Payment options
  let existingPay = document.getElementById("payment-options");
  if(cart.length){
    if(!existingPay){
      let payDiv = document.createElement("div"); 
      payDiv.id="payment-options"; 
      payDiv.style.textAlign="center"; 
      payDiv.style.marginTop="15px";
      payDiv.innerHTML=`
        <h4 style="margin-bottom:10px;">Choose Payment Method</h4>
        <canvas id="qr-canvas" width="160" height="160" style="margin-bottom:10px;"></canvas>
        <button id="qrBtn" style="background:#E94560;width:90%;margin:5px 0;padding:10px;border-radius:20px;">Pay via QR</button>
        <button id="bankBtn" style="background:#1A1A2E;width:90%;margin:5px 0;padding:10px;border-radius:20px;">Pay via Bank</button>
        <button id="cardBtn" style="background:#E15E30;width:90%;margin:5px 0;padding:10px;border-radius:20px;">Pay via Card</button>`;
      document.querySelector(".cart-box").appendChild(payDiv);
      document.getElementById("qrBtn").onclick = qrPaymentWave;
      document.getElementById("bankBtn").onclick = bankPaymentPin;
      document.getElementById("cardBtn").onclick = cardPaymentWave;
    } else existingPay.style.display="block";
    generateQR();
  } else existingPay && (existingPay.style.display="none");
}

function removeItem(i){ 
  cart.splice(i,1); 
  updateCartCount(); 
  openCart(); 
}

function closeCart(){ 
  document.getElementById("cart-popup").style.display="none"; 
}

/* ===== PAYMENTS ===== */
// QR Payment Animation
function qrPaymentWave(){
  let canvas=document.getElementById("qr-canvas"); 
  if(!canvas) return;
  let ctx=canvas.getContext("2d"), i=0;
  let wave=setInterval(()=>{
    ctx.clearRect(0,0,160,160); 
    ctx.fillStyle="#E94560"; 
    ctx.beginPath(); 
    ctx.moveTo(0,80);
    for(let x=0;x<=160;x++) ctx.lineTo(x,80+10*Math.sin((x+i)/10));
    ctx.lineTo(160,160); ctx.lineTo(0,160); ctx.closePath(); ctx.fill(); i++;
    if(i>30){ clearInterval(wave); alert("QR Payment Successful!"); cart=[]; updateCartCount(); closeCart(); }
  },30);
}

// BANK Payment with 6-digit PIN (6 boxes)
function bankPaymentPin(){
  let overlay = document.createElement("div");
  overlay.style = `
    position:fixed; inset:0; background:rgba(0,0,0,.5);
    display:flex; justify-content:center; align-items:center; z-index:9999;
  `;

  let box = document.createElement("div");
  box.style = "background:#fff;padding:20px;border-radius:12px;text-align:center;";
  box.innerHTML = "<h4>Enter 6-digit PIN</h4>";

  let pinBox = document.createElement("div");
  pinBox.style = "display:flex;gap:6px;justify-content:center;margin-top:12px;";

  let inputs = [];
  for(let i=0;i<6;i++){
    let inp = document.createElement("input");
    inp.type="password"; inp.maxLength=1;
    inp.style="width:38px;height:45px;font-size:22px;text-align:center;border:1px solid #ccc;border-radius:6px;";
    inp.oninput=()=> inp.value && inputs[i+1]?.focus();
    inputs.push(inp);
    pinBox.appendChild(inp);
  }

  let btn = document.createElement("button");
  btn.innerText="Confirm PIN";
  btn.style="margin-top:10px;padding:8px 20px;border-radius:20px;background:#1A1A2E;color:#fff;";
  btn.onclick=()=>{
    let pin = inputs.map(i=>i.value).join("");
    if(pin.length===6){
      alert("Bank Payment Successful!"); cart=[]; updateCartCount(); closeCart(); overlay.remove();
    } else alert("Please enter complete 6 digits!");
  };

  box.append(pinBox, btn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

// CARD Payment Wave Simulation
function cardPaymentWave(){
  let overlay = document.createElement("div");
  overlay.style = `
    position:fixed; inset:0; background:rgba(0,0,0,.5);
    display:flex; justify-content:center; align-items:center; z-index:9999;
  `;
  let box = document.createElement("div");
  box.style="background:#fff;padding:20px;border-radius:12px;text-align:center;";
  box.innerHTML="<h4>Please wave your card...</h4>";

  let waveDiv = document.createElement("div");
  waveDiv.style="width:100px;height:100px;background:#E15E30;margin:15px auto;border-radius:50%;";
  box.appendChild(waveDiv);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  let i=0;
  let anim = setInterval(()=>{
    waveDiv.style.transform = `scale(${1+0.05*Math.sin(i/2)})`;
    i++;
    if(i>40){ clearInterval(anim); alert("Card Payment Successful!"); cart=[]; updateCartCount(); closeCart(); overlay.remove(); }
  },50);
}

/* ===== QR GENERATOR ===== */
function generateQR(){
  let canvas=document.getElementById("qr-canvas"); 
  if(!canvas) return;
  let ctx=canvas.getContext("2d"); 
  ctx.fillStyle="#fff"; ctx.fillRect(0,0,160,160); 
  ctx.fillStyle="#000";
  for(let y=0;y<16;y++) for(let x=0;x<16;x++) if(Math.random()>0.5) ctx.fillRect(x*10,y*10,10,10);
}

/* ===== AUTH / LOGIN ===== */
function openAuth(){ 
  let p=document.getElementById("auth-popup"); p.style.display="flex"; p.dataset.mode="login";
  document.getElementById("auth-title").innerText="Login"; 
  document.getElementById("auth-username").value=""; 
  document.getElementById("auth-password").value=""; 
}
function closeAuth(){ document.getElementById("auth-popup").style.display="none"; }

function handleAuthAction(){
  let popup=document.getElementById("auth-popup"), mode=popup.dataset.mode;
  let u=document.getElementById("auth-username").value.trim(), p=document.getElementById("auth-password").value;
  if(!u||!p) return alert("Hello! Thank you for joining us. Please create your username & strong password.");
  let users=JSON.parse(localStorage.getItem("users")||"{}");
  if(mode==="login"){ 
    if(users[u] && users[u]===p){ localStorage.setItem("loggedUser",u); updateUserUI(); closeAuth(); } 
    else alert("Invalid credentials!"); 
  } else if(mode==="create"){ 
    if(users[u]) return alert("Username exists!"); 
    users[u]=p; localStorage.setItem("users",JSON.stringify(users)); 
    localStorage.setItem("loggedUser",u); updateUserUI(); closeAuth(); 
    alert(`Hello ${u}, account created!`); 
  }
}

document.querySelector("#auth-popup button:last-child").addEventListener("click", handleAuthAction);
document.querySelector("#auth-popup span").addEventListener("click",()=>{
  let p=document.getElementById("auth-popup"); p.dataset.mode="create"; 
  document.getElementById("auth-title").innerText="Create Account"; handleAuthAction();
});

/* ===== USER AVATAR ===== */
function updateUserUI(){ 
  let u=localStorage.getItem("loggedUser"); 
  if(u){ 
    document.getElementById("login-link").style.display="none"; 
    let avatar=document.getElementById("user-avatar"); avatar.style.display="flex"; 
    document.getElementById("avatar-letter").innerText=u.charAt(0).toUpperCase(); 
  } 
}
function logout(){ localStorage.removeItem("loggedUser"); location.reload(); }

/* ===== INIT ===== */
window.onload = ()=>{ updateUserUI(); updateCartCount(); };


