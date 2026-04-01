// فتح الفيديو عند الضغط
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeBtn = document.querySelector(".close-modal");

document.querySelectorAll('.track video').forEach(video => {
  video.addEventListener('click', () => {
    modal.style.display = "flex";
    modalVideo.src = video.src;
    modalVideo.play();
  });
});

// إغلاق النافذة
closeBtn.addEventListener('click', () => {
  modal.style.display = "none";
  modalVideo.pause();
  modalVideo.src = "";
});

// أزرار الطلب (واتساب)
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    let message = btn.getAttribute('data-msg');
    let phone = "201125651254";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  });
});

// إغلاق عند الضغط خارج الفيديو
window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
    modalVideo.pause();
  }
}