(() => {
  "use strict";
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const bestEl = document.getElementById("best");
  const levelEl = document.getElementById("level");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlayText = document.getElementById("overlayText");
  const startBtn = document.getElementById("startBtn");
  const stateLabel = document.getElementById("stateLabel");
  const pauseBtn = document.getElementById("pauseBtn");
  const restartBtn = document.getElementById("restartBtn");
  const difficulty = document.getElementById("difficulty");
  const wrapMode = document.getElementById("wrapMode");

  const CELLS = 25, CELL = canvas.width / CELLS;
  const speeds = {easy:155, normal:115, hard:82};
  let snake, food, direction, nextDirection, score, running, paused, gameOver, timer, lastStep;
  let best = Number(localStorage.getItem("tonmoySnakeBest") || 0);
  bestEl.textContent = String(best).padStart(3,"0");

  function randomFood() {
    let p;
    do { p={x:Math.floor(Math.random()*CELLS),y:Math.floor(Math.random()*CELLS)}; }
    while(snake.some(s=>s.x===p.x&&s.y===p.y));
    return p;
  }
  function reset() {
    snake=[{x:12,y:12},{x:11,y:12},{x:10,y:12}];
    food=randomFood(); direction={x:1,y:0}; nextDirection={x:1,y:0};
    score=0; running=false; paused=false; gameOver=false;
    scoreEl.textContent="000";levelEl.textContent="01";
    stateLabel.textContent="PRESS START";pauseBtn.textContent="Ⅱ PAUSE";
    clearInterval(timer); draw();
  }
  function showOverlay(title, text, button="▶ START GAME") {
    overlayTitle.textContent=title; overlayText.textContent=text; startBtn.textContent=button;
    overlay.classList.remove("hidden");
  }
  function hideOverlay(){overlay.classList.add("hidden")}
  function start() {
    if(gameOver) reset();
    running=true;paused=false;gameOver=false;hideOverlay();
    stateLabel.textContent="● PLAYING";pauseBtn.textContent="Ⅱ PAUSE";
    clearInterval(timer);timer=setInterval(step,speeds[difficulty.value]);lastStep=performance.now();
  }
  function togglePause() {
    if(gameOver||!running){start();return}
    paused=!paused;
    if(paused){clearInterval(timer);stateLabel.textContent="PAUSED";pauseBtn.textContent="▶ RESUME";showOverlay("Game paused","Take a breather, then jump back in.","▶ RESUME")}
    else{hideOverlay();stateLabel.textContent="● PLAYING";pauseBtn.textContent="Ⅱ PAUSE";timer=setInterval(step,speeds[difficulty.value])}
  }
  function endGame() {
    running=false;paused=false;gameOver=true;clearInterval(timer);
    stateLabel.textContent="GAME OVER";
    if(score>best){best=score;localStorage.setItem("tonmoySnakeBest",best);bestEl.textContent=String(best).padStart(3,"0")}
    showOverlay("Game over!",`You scored ${score}. Try again and beat your best score.`,"↻ PLAY AGAIN");
  }
  function step() {
    direction=nextDirection;
    let head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
    if(wrapMode.checked){head.x=(head.x+CELLS)%CELLS;head.y=(head.y+CELLS)%CELLS}
    else if(head.x<0||head.y<0||head.x>=CELLS||head.y>=CELLS){endGame();draw();return}
    const eating=head.x===food.x&&head.y===food.y;
    const body=eating?snake:snake.slice(0,-1);
    if(body.some(s=>s.x===head.x&&s.y===head.y)){endGame();draw();return}
    snake.unshift(head);
    if(eating){score+=10;food=randomFood();scoreEl.textContent=String(score).padStart(3,"0");levelEl.textContent=String(Math.min(99,1+Math.floor(score/50))).padStart(2,"0")}
    else snake.pop();
    draw();
  }
  function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
  function draw() {
    ctx.fillStyle="#081522";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle="rgba(95,145,174,.09)";ctx.lineWidth=1;
    for(let i=0;i<=CELLS;i++){ctx.beginPath();ctx.moveTo(i*CELL,0);ctx.lineTo(i*CELL,canvas.height);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*CELL);ctx.lineTo(canvas.width,i*CELL);ctx.stroke()}
    // food glow and pellet
    ctx.shadowColor="#ff648b";ctx.shadowBlur=18;ctx.fillStyle="#ff648b";
    roundedRect(food.x*CELL+5,food.y*CELL+5,CELL-10,CELL-10,7);ctx.shadowBlur=0;
    // snake, head first
    snake.forEach((s,i)=>{
      const pad=i===0?2:3;ctx.fillStyle=i===0?"#c7f36b":`hsl(${155+i*1.2}, 68%, ${48-Math.min(i,15)*.6}%)`;
      ctx.shadowColor=i===0?"#c7f36b":"transparent";ctx.shadowBlur=i===0?12:0;
      roundedRect(s.x*CELL+pad,s.y*CELL+pad,CELL-pad*2,CELL-pad*2,i===0?7:5);
      if(i===0){ctx.shadowBlur=0;ctx.fillStyle="#07111f";let ex=s.x*CELL+CELL/2+direction.x*4,ey=s.y*CELL+CELL/2+direction.y*4;ctx.beginPath();ctx.arc(ex-direction.y*4,ey+direction.x*4,2,0,Math.PI*2);ctx.arc(ex+direction.y*4,ey-direction.x*4,2,0,Math.PI*2);ctx.fill()}
    });ctx.shadowBlur=0;
  }
  function changeDir(x,y){if(x===-direction.x&&y===-direction.y)return;nextDirection={x,y}}
  document.addEventListener("keydown",e=>{
    const k=e.key.toLowerCase();let handled=true;
    if(k==="arrowup"||k==="w")changeDir(0,-1);
    else if(k==="arrowdown"||k==="s")changeDir(0,1);
    else if(k==="arrowleft"||k==="a")changeDir(-1,0);
    else if(k==="arrowright"||k==="d")changeDir(1,0);
    else if(k===" "){e.preventDefault();togglePause()}
    else if(k==="r")reset();
    else handled=false;
    if(handled)e.preventDefault();
  });
  startBtn.addEventListener("click",start);pauseBtn.addEventListener("click",togglePause);restartBtn.addEventListener("click",()=>{reset();showOverlay("Ready to play?","Collect food, grow your snake, and avoid the walls and your own tail.")});
  difficulty.addEventListener("change",()=>{if(running&&!paused){clearInterval(timer);timer=setInterval(step,speeds[difficulty.value])}});
  // Touch/swipe controls for phones and tablets
  let touchStart=null;
  canvas.addEventListener("touchstart",e=>{touchStart={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
  canvas.addEventListener("touchend",e=>{if(!touchStart)return;let dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;if(Math.max(Math.abs(dx),Math.abs(dy))>18){if(Math.abs(dx)>Math.abs(dy))changeDir(dx>0?1:-1,0);else changeDir(0,dy>0?1:-1)}touchStart=null},{passive:true});
  // Small on-screen direction pad for touch users

  // 100 country flags, searchable by country name.
  const countries = [
    ["🇦🇫","Afghanistan"],["🇦🇱","Albania"],["🇩🇿","Algeria"],["🇦🇩","Andorra"],["🇦🇴","Angola"],
    ["🇦🇷","Argentina"],["🇦🇲","Armenia"],["🇦🇺","Australia"],["🇦🇹","Austria"],["🇦🇿","Azerbaijan"],
    ["🇧🇩","Bangladesh"],["🇧🇪","Belgium"],["🇧🇹","Bhutan"],["🇧🇴","Bolivia"],["🇧🇦","Bosnia and Herzegovina"],
    ["🇧🇷","Brazil"],["🇧🇬","Bulgaria"],["🇰🇭","Cambodia"],["🇨🇲","Cameroon"],["🇨🇦","Canada"],
    ["🇨🇱","Chile"],["🇨🇳","China"],["🇨🇴","Colombia"],["🇨🇷","Costa Rica"],["🇭🇷","Croatia"],
    ["🇨🇺","Cuba"],["🇨🇾","Cyprus"],["🇨🇿","Czechia"],["🇩🇰","Denmark"],["🇪🇨","Ecuador"],
    ["🇪🇬","Egypt"],["🇪🇪","Estonia"],["🇪🇹","Ethiopia"],["🇫🇮","Finland"],["🇫🇷","France"],
    ["🇬🇪","Georgia"],["🇩🇪","Germany"],["🇬🇭","Ghana"],["🇬🇷","Greece"],["🇭🇺","Hungary"],
    ["🇮🇸","Iceland"],["🇮🇳","India"],["🇮🇩","Indonesia"],["🇮🇷","Iran"],["🇮🇶","Iraq"],
    ["🇮🇪","Ireland"],["🇮🇱","Israel"],["🇮🇹","Italy"],["🇯🇵","Japan"],["🇯🇴","Jordan"],
    ["🇰🇿","Kazakhstan"],["🇰🇪","Kenya"],["🇰🇼","Kuwait"],["🇱🇦","Laos"],["🇱🇻","Latvia"],
    ["🇱🇧","Lebanon"],["🇱🇹","Lithuania"],["🇱🇺","Luxembourg"],["🇲🇬","Madagascar"],["🇲🇾","Malaysia"],
    ["🇲🇻","Maldives"],["🇲🇽","Mexico"],["🇲🇳","Mongolia"],["🇲🇦","Morocco"],["🇲🇲","Myanmar"],
    ["🇳🇵","Nepal"],["🇳🇱","Netherlands"],["🇳🇿","New Zealand"],["🇳🇬","Nigeria"],["🇰🇵","North Korea"],
    ["🇳🇴","Norway"],["🇴🇲","Oman"],["🇵🇰","Pakistan"],["🇵🇸","Palestine"],["🇵🇪","Peru"],
    ["🇵🇭","Philippines"],["🇵🇱","Poland"],["🇵🇹","Portugal"],["🇶🇦","Qatar"],["🇷🇴","Romania"],
    ["🇷🇺","Russia"],["🇸🇦","Saudi Arabia"],["🇷🇸","Serbia"],["🇸🇬","Singapore"],["🇸🇰","Slovakia"],
    ["🇸🇮","Slovenia"],["🇿🇦","South Africa"],["🇰🇷","South Korea"],["🇪🇸","Spain"],["🇱🇰","Sri Lanka"],
    ["🇸🇪","Sweden"],["🇨🇭","Switzerland"],["🇸🇾","Syria"],["🇹🇼","Taiwan"],["🇹🇯","Tajikistan"],
    ["🇹🇿","Tanzania"],["🇹🇭","Thailand"],["🇹🇷","Turkey"],["🇺🇦","Ukraine"],["🇦🇪","United Arab Emirates"]
  ];
  const flagGrid = document.getElementById("flagGrid");
  const flagSearch = document.getElementById("flagSearch");
  const flagCount = document.getElementById("flagCount");
  function renderFlags(query="") {
    if (!flagGrid) return;
    const q=query.trim().toLocaleLowerCase();
    const filtered=countries.filter(([,name])=>name.toLocaleLowerCase().includes(q));
    flagGrid.innerHTML=filtered.map(([flag,name])=>
      `<div class="flag-card"><span class="flag-emoji" aria-hidden="true">${flag}</span><span class="flag-name">${name}</span></div>`
    ).join("");
    if(flagCount) flagCount.textContent=`${filtered.length} of ${countries.length} countries`;
  }
  if(flagSearch) flagSearch.addEventListener("input",()=>renderFlags(flagSearch.value));
  renderFlags();

  // On-screen direction buttons for touch devices.
  document.querySelectorAll(".touch-pad [data-dir]").forEach(button=>{
    button.addEventListener("click",()=>{
      const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
      const [x,y]=dirs[button.dataset.dir];changeDir(x,y);
      if(!running&&!gameOver) start();
    });
  });

  // Let the parent portfolio size this embedded game to its full content.
  function reportFrameHeight(){
    if(window.parent!==window){
      window.parent.postMessage({type:"tonmoy-game-resize",height:document.documentElement.scrollHeight},"*");
    }
  }
  if("ResizeObserver" in window) new ResizeObserver(reportFrameHeight).observe(document.body);
  window.addEventListener("load",reportFrameHeight);
  setTimeout(reportFrameHeight,250);

  reset();showOverlay("Ready to play?","Collect food, grow your snake, and avoid the walls and your own tail.");
})();