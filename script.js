function openLetter() {
  const envelope = document.querySelector(".envelope-wrapper");
  const gallery = document.getElementById("gallery");
  const instruction = document.querySelector(".instruction");
  const audioFrame = document.getElementById("youtube-audio");

  if (!envelope.classList.contains("open")) {
    // 1. Tambahkan class 'open' untuk animasi surat
    envelope.classList.add("open");

    // 2. Hilangkan teks instruksi
    instruction.style.display = "none";

    // 3. Tampilkan galeri foto dengan delay sedikit agar smooth
    setTimeout(() => {
      gallery.classList.remove("hidden");
    }, 1000);

    // 4. Putar Musik (Mengakali Autoplay Policy browser)
    // Kita mengubah src iframe dengan menambahkan parameter autoplay=1
    let currentSrc = audioFrame.src;
    if (!currentSrc.includes("autoplay=1")) {
      audioFrame.src = currentSrc + "&autoplay=1";
    }
  }
}
