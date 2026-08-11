// script.js — ringan: preview foto dan cetak
document.addEventListener('DOMContentLoaded', () => {
  const photoInput = document.getElementById('photoInput');
  const photoImg = document.getElementById('photoImg');
  const downloadPdf = document.getElementById('downloadPdf');

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){
      photoImg.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  // Cetak / simpan PDF via dialog print browser
  downloadPdf.addEventListener('click', () => {
    window.print();
  });
});
