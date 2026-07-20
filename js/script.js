// Nexo Digital - Lógica de Comportamiento para Hotel Sama

// 1. Efecto Navbar Scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar-custom');
  if (nav) {
    if (window.scrollY > 50) {
      nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.8)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }
});

// 2. Enviar Consulta WhatsApp al Gerente de Hotel Sama (573002436497)
function enviarConsulta() {
  const name = document.getElementById('guest-name').value || 'Cliente';
  const room = document.getElementById('room-type').value;
  const checkin = document.getElementById('check-in').value || 'Por confirmar';
  const checkout = document.getElementById('check-out').value || 'Por confirmar';
  const nights = document.getElementById('calc-nights').innerText || '0';
  const total = document.getElementById('calc-total').innerText || '$0 COP';

  const msgText = `¡Hola Hotel Sama! 🏨\n\nQuiero consultar disponibilidad para una reserva directa:\n\n👤 Nombre: ${name}\n🛏️ Habitación: ${room}\n📅 Entrada: ${checkin}\n📅 Salida: ${checkout}\n🌙 Noches: ${nights}\n💰 Valor Total Est.: ${total}\n\n¿Tienen disponibilidad?`;
  
  const encodedMsg = encodeURIComponent(msgText);
  const hotelWhatsAppNumber = '573002436497'; 

  window.open(`https://wa.me/${hotelWhatsAppNumber}?text=${encodedMsg}`, '_blank');
}

// 3. Calculadora de Estadía y Ahorro Directo
function calcularEstadia() {
  const checkinVal = document.getElementById('check-in').value;
  const checkoutVal = document.getElementById('check-out').value;
  const roomType = document.getElementById('room-type').value;
  const calcBox = document.getElementById('calculator-box');

  if (!checkinVal || !checkoutVal) return;

  const date1 = new Date(checkinVal);
  const date2 = new Date(checkoutVal);
  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    let pricePerNight = 90000;
    if (roomType.includes("Doble")) pricePerNight = 130000;
    if (roomType.includes("Suite")) pricePerNight = 180000;

    const total = pricePerNight * diffDays;
    const savings = Math.round(total * 0.15); // 15% Ahorro Booking

    document.getElementById('calc-nights').innerText = diffDays;
    document.getElementById('calc-total').innerText = `$${total.toLocaleString('es-CO')} COP`;
    document.getElementById('calc-savings').innerText = `$${savings.toLocaleString('es-CO')} COP`;
    calcBox.style.display = 'block';
  } else {
    calcBox.style.display = 'none';
  }
}

// 4. Inicialización AOS
document.addEventListener('DOMContentLoaded', () => {
  const ci = document.getElementById('check-in');
  const co = document.getElementById('check-out');
  const rt = document.getElementById('room-type');
  
  if (ci && co && rt) {
    ci.addEventListener('change', calcularEstadia);
    co.addEventListener('change', calcularEstadia);
    rt.addEventListener('change', calcularEstadia);
  }

  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });
  }
});
