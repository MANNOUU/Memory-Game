(function(){
  var SYMBOLS=["🍎","🍋","🍇","🍓","🥝","🍒","🍍","🥥"];
  var board=document.getElementById("board");
  var movesEl=document.getElementById("moves");
  var timeEl=document.getElementById("time");
  var winEl=document.getElementById("win");
  var POINTS=100, PENALTY=10;
  var scoreEl=document.getElementById("score");
  var statusEl=document.getElementById("status");
  var first=null, lock=false, moves=0, score=0, matched=0, startAt=0, timer=null;

  function fmt(ms){
    var s=Math.floor(ms/1000), m=Math.floor(s/60);
    return String(m).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
  }
  function shuffle(a){
    for(var i=a.length-1;i>0;i--){
      var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t;
    }
    return a;
  }
  function stopTimer(){ if(timer){clearInterval(timer); timer=null;} }
  function startTimer(){
    startAt=Date.now();
    timer=setInterval(function(){ timeEl.textContent=fmt(Date.now()-startAt); },250);
  }

  function newGame(){
    stopTimer();
    first=null; lock=false; moves=0; score=0; matched=0; startAt=0;
    movesEl.textContent="0"; scoreEl.textContent="0"; timeEl.textContent="00:00";
    statusEl.textContent="";
    winEl.classList.remove("show");
    board.innerHTML="";
    shuffle(SYMBOLS.concat(SYMBOLS)).forEach(function(sym){
      var c=document.createElement("button");
      c.type="button"; c.className="card"; c.dataset.symbol=sym;
      c.setAttribute("aria-label","Carte face cachée");
      c.innerHTML='<div class="inner"><div class="side back"></div><div class="side front" aria-hidden="true">'+sym+'</div></div>';
      c.addEventListener("click",function(){ flip(c); });
      board.appendChild(c);
    });
  }

  function flip(card){
    if(lock||card.classList.contains("flipped")||card.classList.contains("matched")) return;
    if(!timer && matched===0 && moves===0) startTimer();
    card.classList.add("flipped");
    card.setAttribute("aria-label","Carte "+card.dataset.symbol);
    if(!first){ first=card; return; }

    var second=card;
    moves++; movesEl.textContent=moves;
    if(first.dataset.symbol===second.dataset.symbol){
      first.classList.add("matched"); second.classList.add("matched");
      matched++; first=null;
      score+=POINTS; scoreEl.textContent=score;
      statusEl.textContent="Bravo, paire trouvée ! +"+POINTS+" points";
      if(matched===SYMBOLS.length) finish();
    }else{
      lock=true;
      score=Math.max(0,score-PENALTY); scoreEl.textContent=score;
      statusEl.textContent="Raté, mémorisez bien les positions. −"+PENALTY+" points";
      var a=first; first=null;
      a.classList.add("shake"); second.classList.add("shake");
      setTimeout(function(){
        [a,second].forEach(function(c){
          c.classList.remove("flipped","shake");
          c.setAttribute("aria-label","Carte face cachée");
        });
        lock=false;
      },900);
    }
  }

  function rate(m){
    if(m<=12) return {stars:3,msg:"Excellent ! Quelle mémoire !"};
    if(m<=18) return {stars:2,msg:"Très bien joué !"};
    if(m<=24) return {stars:1,msg:"Bien joué, vous pouvez encore progresser."};
    return {stars:0,msg:"Continuez à vous entraîner, vous allez y arriver."};
  }

  function finish(){
    stopTimer();
    var elapsed=fmt(Date.now()-startAt);
    timeEl.textContent=elapsed;
    document.getElementById("winMoves").textContent=moves;
    document.getElementById("winTime").textContent=elapsed;
    document.getElementById("winScore").textContent=score;
    var r=rate(moves);
    document.getElementById("winStars").textContent="★".repeat(r.stars)+"☆".repeat(3-r.stars);
    document.getElementById("winMsg").textContent=r.msg;
    statusEl.textContent=r.msg;
    setTimeout(function(){
      winEl.classList.add("show");
      document.getElementById("again").focus();
    },600);
  }

  document.getElementById("restart").addEventListener("click",newGame);
  document.getElementById("again").addEventListener("click",newGame);
  newGame();
})();
