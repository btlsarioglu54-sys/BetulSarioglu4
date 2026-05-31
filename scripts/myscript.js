
function sepeteEkle(urunAdi) {
  let mevcutSepet = localStorage.getItem("sepet");

  let sepetDizisi;
  if (mevcutSepet === null) {
    sepetDizisi = [];
  } else {
    sepetDizisi = JSON.parse(mevcutSepet);
  }

  sepetDizisi.push(urunAdi);

  localStorage.setItem("sepet", JSON.stringify(sepetDizisi));

  alert(urunAdi + " sepete eklendi!");
}


function sepetiGoster() {
  let alan = document.getElementById("sepetYazi");

  if (alan === null) {
    return;
  }

  let sepetVerisi = localStorage.getItem("sepet");

  if (sepetVerisi === null || JSON.parse(sepetVerisi).length === 0) {
    alan.innerHTML = "Sepetiniz boş.";
    return;
  }

  let sepetDizisi = JSON.parse(sepetVerisi);
  alan.innerHTML = "";

  for (let i = 0; i < sepetDizisi.length; i++) {
    alan.innerHTML += sepetDizisi[i] + "<br>";
  }
}


function sepetTemizle() {
  localStorage.removeItem("sepet");

  // Ekranı güncelle
  sepetiGoster();
}


function formuGonder(event) {

  event.preventDefault();

  let ad = document.getElementById("adSoyad").value;
  let eposta = document.getElementById("eposta").value;
  let mesaj = document.getElementById("mesaj").value;

  if (ad === "" || eposta === "" || mesaj === "") {
    alert("Lütfen tüm alanları doldurunuz.");
    return;
  }

  let mesajAlani = document.getElementById("formMesaj");
  mesajAlani.innerHTML = "Mesajınız alındı, teşekkürler!";
}


document.addEventListener("DOMContentLoaded", function () {

  let sepetButonlari = document.querySelectorAll(".sepetBtn");
  for (let i = 0; i < sepetButonlari.length; i++) {
    sepetButonlari[i].addEventListener("click", function () {
      let urunAdi = this.getAttribute("data-urun");
      sepeteEkle(urunAdi);
    });
  }

  let temizleButonu = document.getElementById("temizleBtn");
  if (temizleButonu !== null) {
    temizleButonu.addEventListener("click", sepetTemizle);
  }

  sepetiGoster();

  let iletisimFormu = document.getElementById("iletisimForm");
  if (iletisimFormu !== null) {
    iletisimFormu.addEventListener("submit", formuGonder);
  }

});


// Quiz soruları ve cevapları
let sorular = [
  {
    soru: "Altın yüzüğün fiyatı nedir?",
    secenekler: ["1500 TL", "2500 TL", "3200 TL", "6000 TL"],
    dogru: 1
  },
  {
    soru: "Hangi ürün en pahalıdır?",
    secenekler: ["Altın Kolye", "Altın Bileklik", "Pırlanta Yüzük", "Gümüş Kolye"],
    dogru: 2
  },
  {
    soru: "Gümüş bilekliğin fiyatı nedir?",
    secenekler: ["1100 TL", "2500 TL", "1500 TL", "4000 TL"],
    dogru: 2
  }
];

let soruIndex = 0;
let puan = 0;

function quizBaslat() {
  soruIndex = 0;
  puan = 0;
  soruGoster();
}

function soruGoster() {
  let quizAlani = document.getElementById("quizAlani");

  if (quizAlani === null) {
    return;
  }
  if (soruIndex >= sorular.length) {
    quizAlani.innerHTML = "<p>Quiz bitti! Puanınız: " + puan + " / " + sorular.length + "</p>";
    return;
  }

  
  let mevcutSoru = sorular[soruIndex];
  let html = "<p><strong>" + (soruIndex + 1) + ". " + mevcutSoru.soru + "</strong></p>";

  for (let i = 0; i < mevcutSoru.secenekler.length; i++) {
    html += "<button class='quizBtn' data-index='" + i + "'>" + mevcutSoru.secenekler[i] + "</button> ";
  }

  quizAlani.innerHTML = html;

  let quizButonlari = document.querySelectorAll(".quizBtn");
  for (let j = 0; j < quizButonlari.length; j++) {
    quizButonlari[j].addEventListener("click", function () {
      let secilen = parseInt(this.getAttribute("data-index"));

      if (secilen === sorular[soruIndex].dogru) {
        puan++;
        alert("Doğru!");
      } else {
        alert("Yanlış! Doğru cevap: " + sorular[soruIndex].secenekler[sorular[soruIndex].dogru]);
      }

      soruIndex++;
      soruGoster();
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  let baslatBtn = document.getElementById("quizBaslat");
  if (baslatBtn !== null) {
    baslatBtn.addEventListener("click", quizBaslat);
  }
});