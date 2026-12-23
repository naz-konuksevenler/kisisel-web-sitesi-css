const bilgiler = [
  {
    anahtar: ["java", "dil", "programlama", "kod"],
    cevap: "Ağırlıklı olarak Java kullanıyorum; HTML5 ve CSS ile web sayfaları geliştiriyorum."
  },
  {
    anahtar: ["proje", "github", "yaptı", "uygulama"],
    cevap: "GitHub'da CircleGame, Acil Servis Kuyruk Sistemi ve kişisel web sitesi projelerim var."
  },
  {
    anahtar: ["okul", "üniversite", "bölüm", "sınıf", "hazırlık", "ingilizce", "puan"],
    cevap: "Manisa Celal Bayar Üniversitesi Bilgisayar Mühendisliği 2. sınıf öğrencisiyim; İngilizce hazırlık puanım 88."
  },
  {
    anahtar: ["iletişim", "mail", "staj", "başvuru"],
    cevap: "Gönüllü staj ve iletişim için İletişim sayfasındaki bağlantıları kullanabilirsiniz."
  }
];

function soruSor() {
  const soru = document.getElementById("soru-input").value.toLowerCase().trim();
  const cikti = document.getElementById("asistan-cevap");

  for (const item of bilgiler) {
    if (item.anahtar.some(k => soru.includes(k))) {
      cikti.textContent = item.cevap;
      return;
    }
  }
  cikti.textContent = "Şu an sadece Java, projeler, okul/hazırlık ve iletişim hakkında yanıt verebiliyorum.";
}

function hizliSor(metin) {
  document.getElementById("soru-input").value = metin;
  soruSor();
}