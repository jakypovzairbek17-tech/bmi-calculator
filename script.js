function bmi(cm, kg) { return kg / ((cm / 100) ** 2); }
document.getElementById('go').onclick = () => {
  const h = Number(document.getElementById('h').value);
  const w = Number(document.getElementById('w').value);
  document.getElementById('out').textContent =
    h > 0 && w > 0 ? 'Индекс: ' + bmi(h, w).toFixed(1) : 'Туура маани киргизиңиз';
};
