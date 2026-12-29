// এখানে শুধু আপনার আসল তথ্য বসান
const info = {
  song: "song.mp3",
  bridePhoto: "bride.jpg", groomPhoto: "groom.jpg",
  aiburoDate: "৮ই ফাল্গুন, ১৪৩৩, রবিবার", aiburoDateEn: "21 February 2027, Sunday",
  holudDate: "৯ই ফাল্গুন, ১৪৩৩, সোমবার", holudDateEn: "22 February 2027, Monday",
  weddingDate: "৯ই ফাল্গুন, ১৪৩৩, সোমবার", weddingDateEn: "22 February 2027, Monday", weddingTime: "সন্ধ্যা ৫টা ৩২ মিনিট গতে রাত্রি ১০টা ১১ মিনিটের মধ্যে",
  brideFather: "শ্রী সঞ্জয় চক্রবর্তী", brideMother: "শ্রীমতী বিজলী চক্রবর্তী", brideAddress: "৭২ নর্থ বাসুদেবপুর, বেলঘরিয়া, কলকাতা - ৭০০০৫৬",
  groomFather: "শ্রী তপন মৃধা", groomMother: "শ্রীমতী লিপিকা মৃধা", groomAddress: "সাহাপাড়া উত্তর কুসুম্বা, নরেন্দ্রপুর, কলকাতা - ৭০০১০৩",
  venueName: "বিজয়পুর টাউন ক্লাব", venueAddress: "সোদপুর, কলকাতা - ৭০০১১০"
};
document.querySelectorAll("[data-k]").forEach(el => el.textContent = info[el.dataset.k]);
const url = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const venue = info.venueName + " " + info.venueAddress;
document.getElementById("map").href = url(venue);
document.querySelectorAll("[data-map]").forEach(a => a.href = url(info[a.dataset.map]));
document.querySelectorAll("[data-photo]").forEach(img => {
  img.onload = () => img.previousElementSibling.remove();
  img.onerror = () => img.remove();
  img.src = info[img.dataset.photo];
});
for (let i = 0; i < 18; i++) {
  const p = document.createElement("i");
  p.className = "petal";
  p.style.cssText = `left:${Math.random()*95}vw;background:${i%2 ? "#f2b705" : "#e0475b"};animation-duration:${7+Math.random()*7}s;animation-delay:${Math.random()*8}s`;
  document.body.append(p);
}
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("show")));
  document.querySelectorAll("h2,.day,.family,.venue,.photo").forEach(el => { el.classList.add("reveal"); io.observe(el); });
}

// ওপেনিং: দরজা খোলা
const door = document.createElement("button");
door.id = "door";
door.type = "button";
door.innerHTML = '<i></i><i></i><span><b>সহেলী ও তনুজ</b>শুভ বিবাহ<small>খুলতে ছুঁয়ে দেখুন · Tap to open</small></span>';
document.body.append(door);
document.body.style.overflow = "hidden";
door.onclick = () => {
  door.classList.add("open");
  document.body.style.overflow = "";
  setTimeout(() => door.remove(), 1700);
};

// ব্যাকগ্রাউন্ড মিউজিক
const song = document.getElementById("song");
const musicBtn = document.getElementById("musicBtn");
song.src = info.song;
const play = () => song.play().catch(() => {});
musicBtn.onclick = () => song.paused ? play() : song.pause();
song.onplay = () => musicBtn.style.opacity = 1;
song.onpause = () => musicBtn.style.opacity = .5;
// দরজায় প্রথমবার ছুঁলেই গান শুরু হবে
play();
document.addEventListener("click", e => { if (e.target !== musicBtn) play(); }, { once: true });