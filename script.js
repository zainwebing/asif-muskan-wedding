// PAGE 1 TO PAGE 2

const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", function(){

 document.getElementById("welcome").classList.add("hidden");

 document.getElementById("cardPage").classList.remove("hidden");

 window.scrollTo(0,0);

});


// PAGE 2 TO PAGE 3

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", function(){

 document.getElementById("cardPage").classList.add("hidden");

 document.getElementById("mainPage").classList.remove("hidden");

 window.scrollTo(0,0);

 updateCountdown();

});


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function(){

 nav.classList.toggle("open");

});

document.querySelectorAll("#nav a").forEach(function(link){

 link.addEventListener("click", function(){

  nav.classList.remove("open");

 });

});


// WEDDING COUNTDOWN

function updateCountdown(){

 const weddingDate = new Date(
  "2026-12-20T15:00:00+05:30"
 ).getTime();

 const now = new Date().getTime();

 const difference = weddingDate - now;

 if(difference <= 0){

  document.querySelector(".timer").innerHTML =
  "<h3>Barat Celebration Has Begun!</h3>";

  return;

 }

 const days = Math.floor(
  difference / (1000*60*60*24)
 );

 const hours = Math.floor(
  (difference % (1000*60*60*24)) /
  (1000*60*60)
 );

 const minutes = Math.floor(
  (difference % (1000*60*60)) /
  (1000*60)
 );

 const seconds = Math.floor(
  (difference % (1000*60)) / 1000
 );

 document.getElementById("days").innerText = days;

 document.getElementById("hours").innerText = hours;

 document.getElementById("minutes").innerText = minutes;

 document.getElementById("seconds").innerText = seconds;

}

updateCountdown();

setInterval(updateCountdown,1000);