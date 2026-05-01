document.getElementById('hello').addEventListener('click', () => {
  alert('Hello!');
});

document.getElementById('feedback').addEventListener('click', () => {
  const message = prompt('フィードバックをどうぞ');
  if (message) {
    alert('フィードバックありがとうございます！');
  }
});
