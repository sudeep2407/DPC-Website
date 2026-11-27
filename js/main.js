// Darjeeling Prime Cab Services - Main JS

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
      menuBtn.textContent = nav.classList.contains('open') ? '✕' : '☰';
    });
  }

  // Format date to DD-MM-YY
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = String(d.getFullYear()).slice(-2);
    return `${day}-${month}-${year}`;
  }

  // Plan Your Tour form - WhatsApp booking
  const whatsappBtn = document.getElementById('whatsapp-book');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const pickup = document.getElementById('pickup')?.value.trim() || '';
      const drop = document.getElementById('drop')?.value.trim() || '';
      const vehicle = document.getElementById('vehicle')?.value || '';
      const tripType = document.getElementById('trip-type')?.value || '';
      const startDate = formatDate(document.getElementById('start-date')?.value || '');
      const endDate = formatDate(document.getElementById('end-date')?.value || '');

      if (!pickup || !drop || !startDate || !endDate) {
        alert('Please fill in Pickup, Drop, Start Date and End Date.');
        return;
      }

      const vehicleNames = {
        economy: 'Hatchback (WagonR / Similar)',
        sedan: 'Sedan (Dzire / Etios)',
        suv: 'SUV (Innova / Ertiga)',
        sumo: 'Sumo / Bolero',
        tempo: 'Cruiser / Traveller'
      };
      const tripNames = {
        oneway: 'One Way',
        round: 'Round Trip',
        fulltour: 'Full Tour'
      };

      const msg = `Hi Darjeeling Prime Cab Services! I want to book a cab.\n\nPickup: ${pickup}\nDrop: ${drop}\nVehicle: ${vehicleNames[vehicle] || vehicle}\nTrip Type: ${tripNames[tripType] || tripType}\nStart Date: ${startDate}\nEnd Date: ${endDate}\n\nPlease share availability and fare.`;

      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/919007656555?text=${encoded}`, '_blank');
    });
  }

  // Optional: keep demo fare estimator on form submit if needed
  const fareForm = document.getElementById('fare-form');
  const fareResult = document.getElementById('fare-result');
  const farePrice = document.getElementById('fare-price');
  const fareNote = document.getElementById('fare-note');

  if (fareForm && fareResult) {
    fareForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Demo only - real booking goes via WhatsApp
    });
  }

  // Book Now buttons - open WhatsApp with prefilled message
  document.querySelectorAll('[data-book]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const vehicle = btn.dataset.book || 'Cab';
      const msg = encodeURIComponent(`Hi Darjeeling Prime Cab Services! I want to book a ${vehicle}. Please share availability and fare.`);
      window.open(`https://wa.me/919007656555?text=${msg}`, '_blank');
    });
  });

  // Hotel carousels
  document.querySelectorAll('[data-carousel]').forEach(card => {
    const images = card.querySelectorAll('.hotel-carousel img');
    const prevBtn = card.querySelector('.carousel-prev');
    const nextBtn = card.querySelector('.carousel-next');
    let current = 0;

    function show(index) {
      images.forEach((img, i) => img.classList.toggle('active', i === index));
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        current = (current - 1 + images.length) % images.length;
        show(current);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        current = (current + 1) % images.length;
        show(current);
      });
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (nav) nav.classList.remove('open');
      }
    });
  });
});