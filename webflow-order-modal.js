/**
 * WEBFLOW ORDER MODAL SCRIPT
 * Öffnet ein Bestellfenster mit Fahrrad-Details und Formular
 *
 * SETUP:
 * 1. Modal mit ID "order-modal" erstellen
 * 2. Buttons mit Klasse "open-order-modal" auf Fahrrädern
 * 3. Button-Attribute: data-bike-name, data-bike-brand, data-bike-price, data-bike-image
 */

document.addEventListener('DOMContentLoaded', function () {
  console.log('🛒 Order Modal geladen');

  // ---------- ELEMENTE ----------
  const modal = document.getElementById('order-modal');
  const closeButtons = document.querySelectorAll('.close-modal');
  const openButtons = document.querySelectorAll('.open-order-modal');

  // Modal-Inhalte
  const modalBikeName = document.getElementById('modal-bike-name');
  const modalBikeBrand = document.getElementById('modal-bike-brand');
  const modalBikeType = document.getElementById('modal-bike-type');
  const modalBikePrice = document.getElementById('modal-bike-price');
  const modalBikeImage = document.getElementById('modal-bike-image');

  // Versteckte Formular-Felder
  const hiddenBikeModel = document.getElementById('hidden-bike-model');
  const hiddenBikeBrand = document.getElementById('hidden-bike-brand');
  const hiddenBikePrice = document.getElementById('hidden-bike-price');

  if (!modal) {
    console.error('❌ Modal mit ID "order-modal" nicht gefunden');
    return;
  }

  console.log(`✅ ${openButtons.length} Bestell-Buttons gefunden`);

  // ---------- MODAL ÖFFNEN ----------
  openButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      // Fahrrad-Daten aus Button-Attributen holen
      const bikeName = this.getAttribute('data-bike-name') || 'Unbekanntes Modell';
      const bikeBrand = this.getAttribute('data-bike-brand') || '';
      const bikeType = this.getAttribute('data-bike-type') || '';
      const bikePrice = this.getAttribute('data-bike-price') || '';
      const bikeImage = this.getAttribute('data-bike-image') || '';

      console.log('🚴 Modal öffnen für:', bikeName);

      // Modal-Inhalte füllen
      if (modalBikeName) modalBikeName.textContent = bikeName;
      if (modalBikeBrand) modalBikeBrand.textContent = bikeBrand;
      if (modalBikeType) modalBikeType.textContent = bikeType;
      if (modalBikePrice) {
        modalBikePrice.textContent = bikePrice ? `€${Number(bikePrice).toLocaleString('de-DE')}` : 'Preis auf Anfrage';
      }
      if (modalBikeImage && bikeImage) {
        modalBikeImage.src = bikeImage;
        modalBikeImage.alt = bikeName;
      }

      // Versteckte Formular-Felder füllen
      if (hiddenBikeModel) hiddenBikeModel.value = bikeName;
      if (hiddenBikeBrand) hiddenBikeBrand.value = bikeBrand;
      if (hiddenBikePrice) hiddenBikePrice.value = bikePrice;

      // Modal anzeigen
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Verhindert Scrollen im Hintergrund
    });
  });

  // ---------- MODAL SCHLIEßEN ----------

  // Via Close-Button
  closeButtons.forEach(button => {
    button.addEventListener('click', closeModal);
  });

  // Via Klick auf Overlay (außerhalb des Modal-Contents)
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Via ESC-Taste
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });

  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Scrollen wieder aktivieren
    console.log('✅ Modal geschlossen');
  }

  // ---------- FORMULAR-VALIDIERUNG ----------
  const form = document.getElementById('order-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      console.log('📤 Formular wird abgesendet...');

      // Zusätzliche Validierung (optional)
      const phoneInput = form.querySelector('[name="phone"]');
      if (phoneInput && phoneInput.value) {
        // Einfache Telefon-Validierung
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(phoneInput.value)) {
          e.preventDefault();
          alert('Bitte geben Sie eine gültige Telefonnummer ein.');
          phoneInput.focus();
          return false;
        }
      }

      // Webflow Form wird automatisch abgesendet
      // Nach Erfolg: Modal schließen (wird von Webflow Success-State gehandhabt)
    });

    // Success-State: Modal nach erfolgreichem Absenden schließen
    const successDiv = form.querySelector('.w-form-done');
    if (successDiv) {
      const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
          if (successDiv.style.display !== 'none') {
            console.log('✅ Bestellung erfolgreich abgesendet');
            setTimeout(() => {
              closeModal();
              // Formular zurücksetzen
              form.reset();
            }, 2000); // Modal nach 2 Sekunden schließen
          }
        });
      });

      observer.observe(successDiv, {
        attributes: true,
        attributeFilter: ['style']
      });
    }
  }

  // ---------- ANALYTICS (Optional) ----------
  // Tracking für Bestellanfragen
  openButtons.forEach(button => {
    button.addEventListener('click', function () {
      const bikeName = this.getAttribute('data-bike-name');

      // Google Analytics (falls vorhanden)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'order_modal_open', {
          'bike_name': bikeName,
          'event_category': 'engagement',
          'event_label': bikeName
        });
      }

      // Alternative: Custom Event
      console.log('📊 Analytics: Order Modal geöffnet für', bikeName);
    });
  });

  console.log('🎯 Order Modal initialisiert');
});
