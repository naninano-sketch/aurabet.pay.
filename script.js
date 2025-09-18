function copyText(id) {
  let text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert("✅ تم النسخ: " + text);
  });
}