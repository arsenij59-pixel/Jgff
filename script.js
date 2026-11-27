let multiplier = 1;
let carName = 'Седан / Хэтчбек';

function filterServices(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.service-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
  });
}

function setCar(mult, name, btn) {
  multiplier = mult;
  carName = name;

  document.querySelectorAll('.car-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('carLabel').textContent = name;

  calcTotal();
}

function calcTotal() {
  let sum = 0;
  document.querySelectorAll('.srv-chk:checked').forEach(chk => {
    sum += Number(chk.value);
  });

  const total = Math.round(sum * multiplier);
  document.getElementById('totalPrice').textContent = total.toLocaleString('ru-RU') + ' ₽';
  return total;
}

function bookCalculated() {
  const total = calcTotal();
  openModal(`${carName} · Итого: ${total.toLocaleString('ru-RU')} ₽`);
}

function updateSlider(val) {
  document.getElementById('baAfter').style.width = val + '%';
}

function openModal(serviceText) {
  document.getElementById('modalService').value = serviceText;
  document.getElementById('modalBackdrop').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
}

function submitBooking(e) {
  e.preventDefault();
  alert('Вы успешно записаны! Администратор свяжется с вами для подтверждения времени.');
  closeModal();
  e.target.reset();
}
