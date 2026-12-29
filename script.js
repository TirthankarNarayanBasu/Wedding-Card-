// এখানে শুধু আপনার আসল তথ্য বসান
const info = {
  song: "song.mp3",
  bridePhoto: "bride.jpg", groomPhoto: "groom.jpg",
  aiburoDate: "[তারিখ]", aiburoDateEn: "[Date]", aiburoTime: "[সময়]", aiburoPlace: "[স্থান]",
  holudDate: "৯ই ফাল্গুন, ১৪৩৩, সোমবার", holudDateEn: "22 February 2027, Monday", holudPlace: "কন্যার বাড়ি, ৭২ নর্থ বাসুদেবপুর, বেলঘরিয়া, কলকাতা - ৭০০০৫৬",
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
if (!info.venueAddress.startsWith("[")) {
  const f = document.getElementById("frame");
  f.src = "https://maps.google.com/maps?output=embed&q=" + encodeURIComponent(venue);
  f.hidden = false;
}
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
const noSong = () => document.getElementById("songStatus").textContent = "গানটি পাওয়া যায়নি। song.mp3 ফাইলটি একই ফোল্ডারে রাখুন।";
song.onerror = noSong;
song.src = info.song;
song.onplay = () => musicBtn.textContent = "গান বন্ধ করুন";
song.onpause = () => musicBtn.textContent = "গান চালান";
const play = () => song.play().catch(() => {});
musicBtn.onclick = () => song.paused ? play() : song.pause();
// অটোপ্লে আটকে গেলে পেজে প্রথমবার ক্লিক করলে গান শুরু হবে
play();
document.addEventListener("click", e => { if (e.target !== musicBtn) play(); }, { once: true });