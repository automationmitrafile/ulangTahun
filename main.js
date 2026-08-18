
    /* =====================================================
       CONFIGURATION
    ====================================================== */

    const PIN = "190803";
    const LOADING_TIME = 3000;

    const music = document.getElementById("birthdayMusic");



    /* =====================================================
       PINDAH HALAMAN
    ====================================================== */

    function goTo(page) {

      window.location.hash = page;

    }



    /* =====================================================
       TAMPILKAN HALAMAN SESUAI HASH
    ====================================================== */

    function showPage() {

      const page = window.location.hash.substring(1);


      // Jika tidak ada hash
      if (!page) {

        goTo("loading");

        return;

      }


      // Sembunyikan semua halaman
      document
        .querySelectorAll(".page")
        .forEach(element => {

          element.classList.remove("active");

        });


      // Cari halaman tujuan
      const target = document.getElementById(page);


      if (target) {

        setTimeout(() => {

          target.classList.add("active");

        }, 50);

      }

      else {

        goTo("loading");

      }

    }






    /* =====================================================
       Tulisan
    ====================================================== */

const pesan = [
  `Happy Birthday Ayy.. ❤️`,

  `Semoga di umur yang sekarang,
  kamu selalu diberikan kebahagiaan,
  kesehatan, dan banyak hal baik
  yang datang tanpa kamu duga.`,

  `Semoga semua impian dan harapanmu
  perlahan bisa menjadi kenyataan.
  Jangan pernah berhenti menjadi
  perempuan hebat yang aku kenal.`,

  `Terima kasih sudah hadir dan menjadi
  bagian indah dalam hidup aku.
  Maaf kalau selama ini masih banyak
  hal yang belum bisa aku berikan.`,

  `Sekali lagi, selamat ulang tahun sayangg.
  ❤️`
];

const tulisan = document.querySelectorAll(".typing-text");

let paragraf = 0;
let huruf = 0;

function ketik() {

  if (paragraf >= pesan.length) {
    return;
  }

  const text = pesan[paragraf];

  if (huruf < text.length) {

    tulisan[paragraf].textContent += text.charAt(huruf);
    huruf++;

    setTimeout(ketik, 45);

  } else {

    paragraf++;
    huruf = 0;

    setTimeout(ketik, 1000);
  }
}

    /* =====================================================
       Foto
    ====================================================== */
const foto = document.querySelectorAll(".foto-acak");

foto.forEach((gambar) => {

  const sisi = Math.floor(Math.random() * 4);

  let x;
  let y;

  if (sisi === 0) {
    // kiri
    x = Math.random() * 20 + 5;
    y = Math.random() * 80 + 10;

  } else if (sisi === 1) {
    // kanan
    x = Math.random() * 20 + 75;
    y = Math.random() * 80 + 10;

  } else if (sisi === 2) {
    // atas
    x = Math.random() * 80 + 10;
    y = Math.random() * 15 + 5;

  } else {
    // bawah
    x = Math.random() * 80 + 10;
    y = Math.random() * 15 + 80;
  }

  const rotasi = Math.random() * 16 - 8;

  gambar.style.left = x + "%";
  gambar.style.top = y + "%";
  gambar.style.transform =
    `translate(-50%, -50%) rotate(${rotasi}deg)`;
});


    /* =====================================================
       LOGIN
    ====================================================== */

    function login() {

      const pinInput = document.getElementById("pin");
      const error = document.getElementById("error");

      const pin = pinInput.value;


      // PIN benar
      if (pin === PIN) {

        error.classList.remove("show");

        pinInput.value = "";


        /* =========================
           PUTAR MUSIK
        ========================= */

        music.currentTime = 0;
        music.volume = 1;


        music
          .play()
          .then(() => {

            console.log("Musik berhasil diputar");

          })
          .catch(error => {

            console.log(
              "Musik gagal diputar:",
              error
            );

          });


        /* =========================
           MASUK HOME
        ========================= */

        goTo("home");

      }


      // PIN salah
      else {

        error.classList.add("show");

        pinInput.value = "";

        pinInput.focus();

      }

    }



    /* =====================================================
       SLIDER PINDAH KE UCAPAN
    ====================================================== */

    const slider = document.getElementById("sliderPindah");
    const icon = document.getElementById("sliderIcon");

    let dragging = false;
    let startX = 0;
    let currentX = 0;

    const padding = 5;



    /* =====================================================
       MULAI DRAG
    ====================================================== */

    function mulaiDrag(event) {

      dragging = true;

      startX = event.clientX;

      icon.style.transition = "none";


      // Mengunci pointer ke icon
      if (icon.setPointerCapture) {

        icon.setPointerCapture(
          event.pointerId
        );

      }

    }



    /* =====================================================
       SAAT DRAG
    ====================================================== */

    function drag(event) {

      if (!dragging) return;


      let posisi =
        event.clientX - startX;


      const max =
        slider.clientWidth -
        icon.clientWidth -
        padding * 2;


      // Batasi posisi slider
      posisi = Math.max(
        0,
        Math.min(posisi, max)
      );


      currentX = posisi;


      icon.style.transform =
        `translateX(${posisi}px)`;

    }



    /* =====================================================
       SELESAI DRAG
    ====================================================== */

    function selesaiDrag() {

      if (!dragging) return;


      dragging = false;


      const max =
        slider.clientWidth -
        icon.clientWidth -
        padding * 2;


      icon.style.transition =
        "transform 0.3s ease";


      /* =========================
         BERHASIL
      ========================= */

      if (currentX >= max * 0.7) {

        icon.style.transform =
            `translateX(${max}px)`;

        setTimeout(() => {

            goTo("ucapan");

            // Mulai mengetik setelah masuk halaman ucapan
            setTimeout(() => {
            ketik();
            }, 500);

        }, 300);

        }


      /* =========================
         BELUM BERHASIL
      ========================= */

      else {

        icon.style.transform =
          "translateX(0)";

      }


      currentX = 0;

    }



    /* =====================================================
       EVENT SLIDER
    ====================================================== */

    if (slider && icon) {

      icon.addEventListener(
        "pointerdown",
        mulaiDrag
      );


      document.addEventListener(
        "pointermove",
        drag
      );


      document.addEventListener(
        "pointerup",
        selesaiDrag
      );

    }



    /* =====================================================
       ENTER UNTUK LOGIN
    ====================================================== */

    document
      .getElementById("pin")
      .addEventListener(
        "keydown",
        event => {

          if (event.key === "Enter") {

            login();

          }

        }
      );



    /* =====================================================
       HASH CHANGE
    ====================================================== */

    window.addEventListener(
      "hashchange",
      showPage
    );



    /* =====================================================
       WEBSITE LOAD
    ====================================================== */

    window.addEventListener(
      "load",
      () => {

        /* =========================
           HALAMAN AWAL
        ========================= */

        if (!window.location.hash) {

          goTo("loading");

        }


        showPage();


        /* =========================
           LOADING 3 DETIK
        ========================= */

        setTimeout(() => {

          if (
            window.location.hash === "#loading"
          ) {

            goTo("login");

          }

        }, LOADING_TIME);

      }
    );
