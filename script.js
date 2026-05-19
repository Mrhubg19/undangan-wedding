const config = {
groom:"Muhammad Rendi Setiawan",
bride:"Yeni Alvionita",

groomParent:"Putra dari Bapak Basri & Ibu Nurhayati",
brideParent:"Putri dari Bapak Udis & Ibu Onih (Almh)",

akadDate:"11 April 2026",
akadTime:"09:00 WIB",
akadLocation:"Pamijahan, Bogor",

resepsiDate:"07 Juni 2026",
resepsiTime:"11:00 WIB",
resepsiLocation:"Cibungbulang, Bogor",

mapTitle:"Lokasi Acara",
mapAddress:"Kp. Cikaung Tengah RT01/RW01, Desa Cijujung, Kec. Cibungbulang, Kab. Bogor",
mapLink:"https://www.google.com/maps/place/Kp.Cikaung+Tengah/@-6.5468086,106.6567054,19.34z/data=!4m6!3m5!1s0x2e69db00374a845d:0xa1ec39b95628a39f!8m2!3d-6.553203!4d106.6572908!16s%2Fg%2F11yw8z0c1z?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D"
};

let currentPage = 1;
const totalPages = 6;
let slideInterval;

// ============================
// LOAD DATA SAAT HALAMAN DIBUKA
// ============================
document.addEventListener("DOMContentLoaded",()=>{

const guest =
new URLSearchParams(window.location.search).get("to")
|| "Tamu Undangan";

// isi data safely
setText("guestName", guest);
setText("coupleName", `${config.groom} & ${config.bride}`);

setText("groomName", config.groom);
setText("brideName", config.bride);

setText("groomParent", config.groomParent);
setText("brideParent", config.brideParent);

setText("akadDate", config.akadDate);
setText("akadTime", config.akadTime);
setText("akadLocation", config.akadLocation);

setText("resepsiDate", config.resepsiDate);
setText("resepsiTime", config.resepsiTime);
setText("resepsiLocation", config.resepsiLocation);

setText("mapTitle", config.mapTitle);
setText("mapAddress", config.mapAddress);

const mapLink = document.getElementById("mapLink");
if(mapLink){
mapLink.href = config.mapLink;
}

countdown();
setInterval(countdown,1000);

});

// ============================
// SET TEXT AMAN
// ============================
function setText(id, value){
const el = document.getElementById(id);
if(el){
el.innerText = value;
}
}

// ============================
// BUKA UNDANGAN
// ============================
function openInvitation(){

const hero = document.getElementById("hero");
if(hero){
hero.style.display = "none";
}

showPage(1);

const music = document.getElementById("bg-music");
if(music){
music.play().catch(()=>{
console.log("Autoplay diblokir browser");
});
}

autoSlide();
}

// ============================
// TAMPILKAN HALAMAN
// ============================
function showPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.style.display = "none";
p.classList.remove("animate-page");
});

const current = document.getElementById(`page${page}`);

if(current){

current.style.display = "flex";

// force reflow agar animasi jalan
void current.offsetWidth;

current.classList.add("animate-page");
}
}

// ============================
// NEXT PAGE MANUAL (opsional)
// ============================
function nextPage(){

if(currentPage < totalPages){
currentPage++;
showPage(currentPage);
}
}

// ============================
// AUTO SLIDE
// ============================
function autoSlide(){

clearInterval(slideInterval);

slideInterval = setInterval(()=>{

if(currentPage < totalPages){

currentPage++;
showPage(currentPage);

}else{

clearInterval(slideInterval);

}

}, 9000); // 7 detik
}

// ============================
// COUNTDOWN
// ============================
function countdown(){

const eventDate = new Date("2026-06-07").getTime();
const now = new Date().getTime();
const distance = eventDate - now;

const days = Math.floor(distance/(1000*60*60*24));

setText("countdown", `${days} Hari Lagi`);
}

// ============================
// RSVP / KOMENTAR
// ============================
function kirimKomentar(){

const nama = document.getElementById("namaKomentar").value;
const hadir = document.getElementById("statusHadir").value;
const pesan = document.getElementById("pesanKomentar").value;

if(!nama || !pesan){
alert("Isi nama dan pesan terlebih dahulu");
return;
}

const item = document.createElement("div");
item.classList.add("komentar-item");

item.innerHTML = `
<strong>${nama}</strong> (${hadir})
<p>${pesan}</p>
`;

const daftar = document.getElementById("daftarKomentar");

if(daftar){
daftar.prepend(item);
}

document.getElementById("namaKomentar").value = "";
document.getElementById("pesanKomentar").value = "";
}