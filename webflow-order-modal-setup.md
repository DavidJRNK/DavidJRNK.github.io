# 🛒 Webflow Bestellfenster (Order Modal) - Komplette Anleitung

## Übersicht

Ein professionelles Bestellfenster für deinen Fahrrad-Shop mit:
- ✅ Modal/Overlay-Design
- ✅ Fahrrad-Details mit Bild
- ✅ Vollständiges Bestellformular
- ✅ Webflow Forms Integration
- ✅ Mobile-responsive
- ✅ Datenschutz-konform

---

## 📋 Teil 1: Modal-Struktur in Webflow erstellen

### Schritt 1: Modal-Overlay erstellen

1. **Füge ein Div-Element hinzu** (wird das Overlay)
2. **Settings:**
   - **ID:** `order-modal`
3. **Styling:**
   - **Position:** Fixed
   - **Top:** 0
   - **Left:** 0
   - **Right:** 0
   - **Bottom:** 0
   - **Background:** `rgba(0, 0, 0, 0.8)` (halbtransparentes Schwarz)
   - **Display:** None (initial versteckt!)
   - **Z-Index:** 9999
   - **Align Items:** Center
   - **Justify Content:** Center
   - **Overflow:** Auto (für Scrolling bei kleinen Bildschirmen)

### Schritt 2: Modal-Content erstellen

**Innerhalb des Overlays (#order-modal):**

1. **Füge ein Div hinzu**
   - **Klasse:** `modal-content`
2. **Styling:**
   - **Position:** Relative
   - **Max-Width:** 800px
   - **Width:** 90% (für Mobile)
   - **Background:** White (#FFFFFF)
   - **Border-Radius:** 12px
   - **Padding:** 40px
   - **Box-Shadow:** `0 10px 40px rgba(0, 0, 0, 0.3)`
   - **Max-Height:** 90vh
   - **Overflow:** Auto

### Schritt 3: Close-Button erstellen

**Innerhalb von .modal-content:**

1. **Füge einen Button oder Link hinzu**
   - **Klasse:** `close-modal`
   - **Text:** `×` (HTML-Entity oder Unicode)
2. **Styling:**
   - **Position:** Absolute
   - **Top:** 20px
   - **Right:** 20px
   - **Font-Size:** 32px
   - **Color:** #999
   - **Background:** Transparent
   - **Border:** None
   - **Cursor:** Pointer
   - **Width:** 40px
   - **Height:** 40px
   - **Line-Height:** 40px
   - **Text-Align:** Center
3. **Hover:**
   - **Color:** #333

---

## 🖼️ Teil 2: Fahrrad-Vorschau erstellen

**Innerhalb von .modal-content, nach dem Close-Button:**

### Schritt 1: Preview-Container

1. **Füge ein Div hinzu**
   - **Klasse:** `bike-preview`
2. **Styling:**
   - **Display:** Grid
   - **Grid-Template-Columns:** 300px 1fr (oder Flex mit Gap)
   - **Gap:** 30px
   - **Margin-Bottom:** 30px
   - **Padding-Bottom:** 30px
   - **Border-Bottom:** 1px solid #eee

**Mobile (Tablet & Phone):**
   - **Grid-Template-Columns:** 1fr (untereinander)

### Schritt 2: Fahrrad-Bild

1. **Füge ein Image hinzu**
   - **ID:** `modal-bike-image`
   - **Klasse:** `modal-bike-img`
2. **Styling:**
   - **Width:** 100%
   - **Height:** Auto
   - **Object-Fit:** Cover
   - **Border-Radius:** 8px
3. **Initial Src:** Platzhalter-Bild

### Schritt 3: Fahrrad-Info

**Neben dem Bild:**

1. **Füge ein Div hinzu**
   - **Klasse:** `bike-info`

**Inhalte:**

**Marke:**
```
Text Element:
├─ ID: modal-bike-brand
├─ Styling:
│  ├─ Font-Size: 12px
│  ├─ Color: #0066cc
│  ├─ Font-Weight: 600
│  ├─ Text-Transform: Uppercase
│  └─ Margin-Bottom: 5px
└─ Initial Text: "MARKE"
```

**Modellname:**
```
H2:
├─ ID: modal-bike-name
├─ Styling:
│  ├─ Font-Size: 28px
│  ├─ Font-Weight: 700
│  ├─ Color: #333
│  └─ Margin-Bottom: 10px
└─ Initial Text: "Fahrradmodell"
```

**Typ:**
```
Text Element:
├─ ID: modal-bike-type
├─ Styling:
│  ├─ Font-Size: 14px
│  ├─ Color: #666
│  └─ Margin-Bottom: 15px
└─ Initial Text: "Typ"
```

**Preis:**
```
H3:
├─ ID: modal-bike-price
├─ Styling:
│  ├─ Font-Size: 24px
│  ├─ Font-Weight: 700
│  ├─ Color: #00aa00
└─ Initial Text: "€0"
```

---

## 📝 Teil 3: Bestellformular erstellen

**Innerhalb von .modal-content, nach .bike-preview:**

### Schritt 1: Form-Element hinzufügen

1. **Add Panel** → **Forms** → **Form Block**
2. **Settings:**
   - **ID:** `order-form`
   - **Name:** `order-form`
3. **Webflow Form Settings:**
   - **Action:** Email (zu deiner E-Mail) ODER Zapier/Webhook
   - **Method:** POST

### Schritt 2: Formular-Felder hinzufügen

**Layout-Tipp:** Nutze ein Grid für 2-spaltige Layouts (z.B. Name und Email nebeneinander)

#### A) Name

```
Label: "Vor- und Nachname *"
Input Field:
├─ Name: name
├─ Placeholder: "Max Mustermann"
├─ Required: Yes
├─ Type: Text
└─ Styling: Padding 12px, Border 1px solid #ddd, Border-Radius 6px
```

#### B) E-Mail

```
Label: "E-Mail-Adresse *"
Input Field:
├─ Name: email
├─ Placeholder: "max@example.com"
├─ Required: Yes
├─ Type: Email
└─ Styling: Wie oben
```

#### C) Telefonnummer

```
Label: "Telefonnummer *"
Input Field:
├─ Name: phone
├─ Placeholder: "+49 123 456789"
├─ Required: Yes
├─ Type: Tel
└─ Styling: Wie oben
```

#### D) Stückzahl

```
Label: "Stückzahl *"
Select Field:
├─ Name: quantity
├─ Options:
│  ├─ 1
│  ├─ 2
│  ├─ 3
│  ├─ 4
│  └─ 5
├─ Default: 1
└─ Styling: Padding 12px, Border 1px solid #ddd
```

#### E) PLZ / Stadt (optional)

```
Label: "PLZ / Stadt"
Input Field:
├─ Name: location
├─ Placeholder: "12345 Berlin"
├─ Type: Text
└─ Styling: Wie oben
```

#### F) Nachricht / Anmerkungen

```
Label: "Anmerkungen (optional)"
Textarea:
├─ Name: message
├─ Placeholder: "z.B. gewünschte Rahmengröße, Farbe, Liefertermin..."
├─ Rows: 4
└─ Styling: Padding 12px, Border 1px solid #ddd, Resize: Vertical
```

#### G) Datenschutz-Checkbox

```
Checkbox:
├─ Name: privacy
├─ Required: Yes
├─ Label: "Ich akzeptiere die Datenschutzerklärung *"
└─ Link zur Datenschutzerklärung (inline)
```

**Beispiel-Label:**
"Ich akzeptiere die [Datenschutzerklärung](#) *"

#### H) Versteckte Felder (für Fahrrad-Daten)

**WICHTIG:** Diese Felder speichern die Fahrrad-Informationen

1. **Fahrradmodell:**
```
Input Field:
├─ Name: bike_model
├─ ID: hidden-bike-model
├─ Type: Hidden (oder Text mit display:none)
└─ Initial Value: ""
```

2. **Marke:**
```
Input Field:
├─ Name: bike_brand
├─ ID: hidden-bike-brand
├─ Type: Hidden
└─ Initial Value: ""
```

3. **Preis:**
```
Input Field:
├─ Name: bike_price
├─ ID: hidden-bike-price
├─ Type: Hidden
└─ Initial Value: ""
```

**Tipp:** In Webflow kannst du normale Input-Felder nutzen und via CSS verstecken:
- Klasse: `hidden-field`
- Display: None

### Schritt 3: Submit-Button

1. **Button bereits im Form-Block vorhanden**
2. **Styling:**
   - **Text:** "Bestellung absenden"
   - **Background:** Grün (#00aa00)
   - **Color:** White
   - **Padding:** 16px 40px
   - **Border-Radius:** 8px
   - **Font-Weight:** 600
   - **Width:** 100%
   - **Cursor:** Pointer
3. **Hover:**
   - **Background:** Dunkleres Grün (#008800)
   - **Transform:** translateY(-2px)
   - **Box-Shadow:** 0 4px 12px rgba(0, 170, 0, 0.3)

### Schritt 4: Success & Error Messages

**Webflow Form hat automatisch:**

**Success State (.w-form-done):**
1. Standardmäßig vorhanden
2. **Anpassen:**
   - **Text:** "Vielen Dank! Ihre Bestellung wurde erfolgreich übermittelt. Wir melden uns in Kürze bei Ihnen."
   - **Background:** #d4edda (grün)
   - **Border:** 1px solid #c3e6cb
   - **Padding:** 20px
   - **Border-Radius:** 6px

**Error State (.w-form-fail):**
1. Standardmäßig vorhanden
2. **Anpassen:**
   - **Text:** "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt."
   - **Background:** #f8d7da (rot)
   - **Border:** 1px solid #f5c6cb

---

## 🔘 Teil 4: "Bestellen"-Buttons auf Fahrrädern

**In jedem Collection Item (Fahrrad-Karte):**

### Schritt 1: Button hinzufügen

1. **Füge einen Button hinzu**
   - **Klasse:** `open-order-modal`
   - **Text:** "Jetzt bestellen" oder "Anfrage senden"

### Schritt 2: Custom Attributes setzen

**WICHTIG:** Diese Attribute übergeben die Fahrrad-Daten ans Modal

1. **data-bike-name:**
   - **Value:** [Dynamic] Name (aus CMS)

2. **data-bike-brand:**
   - **Value:** [Dynamic] Marke > Name

3. **data-bike-type:**
   - **Value:** [Dynamic] Typ > Name

4. **data-bike-price:**
   - **Value:** [Dynamic] Preis

5. **data-bike-image:**
   - **Value:** [Dynamic] Bild-URL
   - **Tipp:** Webflow-Bild → Rechtsklick → "Copy Image URL" für Test

**Beispiel-Resultat:**
```html
<button class="open-order-modal"
        data-bike-name="Endeavour 5.B Move"
        data-bike-brand="Kalkhoff"
        data-bike-type="E-Bike, Citybike"
        data-bike-price="2999"
        data-bike-image="https://...">
  Jetzt bestellen
</button>
```

### Schritt 3: Button stylen

**Styling-Empfehlung:**
- **Background:** Call-to-Action-Farbe (z.B. Orange #ff6600)
- **Color:** White
- **Padding:** 12px 24px
- **Border-Radius:** 6px
- **Font-Weight:** 600
- **Width:** 100% (oder auto)
- **Cursor:** Pointer

**Hover:**
- **Background:** Dunkleres Orange (#dd5500)
- **Transform:** scale(1.05)

---

## 💻 Teil 5: JavaScript einbinden

### In Webflow:

1. Gehe zu **Project Settings** → **Custom Code**
2. Im **Before `</body>` tag** (Footer Code):

```html
<script>
// Füge hier den kompletten Code aus webflow-order-modal.js ein
</script>
```

**ODER als externe Datei (empfohlen):**

```html
<script src="https://deine-url.github.io/webflow-order-modal.js"></script>
```

---

## 🎨 Teil 6: CSS-Feinschliff (Optional)

Falls du zusätzliches Custom CSS brauchst:

```css
/* Smooth Animations */
#order-modal {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Mobile Optimierung */
@media (max-width: 768px) {
  .modal-content {
    max-width: 95%;
    padding: 20px;
  }

  .bike-preview {
    grid-template-columns: 1fr;
  }

  #modal-bike-name {
    font-size: 22px;
  }
}

/* Focus States für Accessibility */
input:focus,
textarea:focus,
select:focus {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}

/* Custom Checkbox Styling */
input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}
```

---

## 📧 Teil 7: E-Mail-Integration einrichten

### Option A: Webflow Native Email (einfach)

1. **Form Settings:**
   - Method: POST
   - Action: (leer lassen für Webflow)
2. **Project Settings** → **Forms:**
   - **Email Notifications:** Deine E-Mail eingeben
   - **From Name:** "Bike Shop Bestellung"
   - **Subject:** "Neue Bestellung: [bike_model]"

**E-Mail-Template anpassen:**
Webflow sendet automatisch alle Formular-Felder.

### Option B: Zapier Integration (fortgeschritten)

1. **Erstelle einen Zapier-Account**
2. **New Zap:**
   - Trigger: Webhooks by Zapier
   - Action: Gmail/Outlook/Google Sheets/etc.
3. **In Webflow:**
   - Form Settings → Redirect → Webhook URL von Zapier

**Vorteile:**
- Daten in Google Sheets speichern
- Automatische E-Mails mit Template
- CRM-Integration (z.B. HubSpot)
- WhatsApp/SMS-Benachrichtigung

### Option C: Custom Backend (professionell)

Eigener Server mit PHP/Node.js:
- Mehr Kontrolle
- Datenbank-Speicherung
- PDF-Generierung
- Bezahlsystem-Integration

---

## ✅ Checkliste: Vor dem Go-Live

### Design & UX:
- [ ] Modal öffnet sich smooth
- [ ] Close-Button funktioniert (×, ESC, Overlay-Click)
- [ ] Fahrrad-Details werden korrekt angezeigt
- [ ] Bild lädt korrekt
- [ ] Mobile-responsive (Handy-Test!)
- [ ] Formular-Felder sind klar beschriftet

### Funktionalität:
- [ ] Alle Buttons haben `open-order-modal` Klasse
- [ ] Custom Attributes sind gesetzt (data-bike-*)
- [ ] Versteckte Felder werden gefüllt
- [ ] Formular-Validierung funktioniert
- [ ] Success-Message erscheint nach Submit
- [ ] Modal schließt nach 2 Sekunden automatisch

### Rechtliches:
- [ ] Datenschutz-Checkbox vorhanden
- [ ] Link zur Datenschutzerklärung funktioniert
- [ ] Impressum verlinkt
- [ ] DSGVO-konform (SSL, Verschlüsselung)

### E-Mail:
- [ ] Test-Bestellung durchgeführt
- [ ] E-Mail kommt an (auch im Spam prüfen!)
- [ ] Alle Felder sind in der E-Mail enthalten
- [ ] E-Mail ist lesbar formatiert

### Performance:
- [ ] Bilder sind optimiert (nicht zu groß)
- [ ] JavaScript lädt ohne Fehler
- [ ] Keine Console-Errors (F12 → Console)
- [ ] PageSpeed: < 3 Sekunden Ladezeit

---

## 🧪 Testing-Checklist

### Browser-Testing:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Safari (iPhone)
- [ ] Mobile Chrome (Android)

### Device-Testing:
- [ ] Desktop (1920px+)
- [ ] Laptop (1366px)
- [ ] Tablet (768px)
- [ ] Mobile (375px, 414px)

### Functionality-Testing:

**Test 1: Modal öffnen**
1. Klicke auf "Bestellen"-Button
2. Modal sollte erscheinen
3. Fahrrad-Details sollten korrekt sein

**Test 2: Modal schließen**
1. ×-Button → Modal schließt
2. ESC-Taste → Modal schließt
3. Overlay klicken → Modal schließt

**Test 3: Formular absenden**
1. Fülle alle Pflichtfelder aus
2. Submit
3. Success-Message erscheint
4. E-Mail kommt an
5. Modal schließt nach 2 Sek

**Test 4: Validierung**
1. Lasse Felder leer → Error
2. Falsche E-Mail (ohne @) → Error
3. Datenschutz nicht gecheckt → Error

---

## 🎯 Best Practices & Tipps

### UX-Verbesserungen:

1. **Loading-State beim Submit:**
   - Button-Text ändern zu "Wird gesendet..."
   - Loading-Spinner anzeigen

2. **Automatische PLZ-Erkennung:**
   - Mit API wie OpenStreetMap
   - Stadt automatisch ausfüllen

3. **Preis-Kalkulator:**
   - Stückzahl × Preis = Gesamtpreis
   - Versandkosten-Hinweis

4. **Live-Verfügbarkeit:**
   - "Sofort verfügbar" / "Lieferzeit 2 Wochen"
   - Ampel-System (🟢🟡🔴)

5. **Cross-Sells:**
   - "Kunden kauften auch..." unter dem Formular
   - Zubehör-Vorschläge (Helm, Schloss)

### Conversion-Optimierung:

1. **Social Proof:**
   - "43 Personen haben dieses Modell diese Woche angefragt"
   - Bewertungen anzeigen

2. **Dringlichkeit:**
   - "Nur noch 3 auf Lager"
   - "Angebot endet in 2 Tagen"

3. **Vertrauen:**
   - "100% kostenlose Beratung"
   - "Kein Kaufzwang - unverbindliche Anfrage"
   - Trust-Badges (SSL, Trusted Shops, etc.)

4. **Reduzierte Reibung:**
   - Weniger Pflichtfelder (Minimum!)
   - Auto-Complete aktivieren
   - Fehler inline anzeigen (nicht erst beim Submit)

---

## 🆘 Troubleshooting

### Problem: Modal öffnet nicht

**Lösung:**
```javascript
// In Browser-Console prüfen:
console.log(document.getElementById('order-modal'));
// Sollte NICHT null sein

console.log(document.querySelectorAll('.open-order-modal'));
// Sollte Buttons finden
```

### Problem: Fahrrad-Details sind leer

**Lösung:**
- Custom Attributes prüfen (data-bike-*)
- Console öffnen → sollte Werte anzeigen
- Dynamic Fields in Webflow korrekt verbunden?

### Problem: Formular sendet nicht

**Lösung:**
- Webflow Project Settings → Forms → Email gesetzt?
- Alle Required-Felder ausgefüllt?
- Console-Errors prüfen

### Problem: E-Mail kommt nicht an

**Lösung:**
- Spam-Ordner prüfen
- Webflow Forms Limit erreicht? (max. 1000/Monat im Free Plan)
- Alternative: Zapier oder eigenes Backend

---

## 📞 Support & Erweiterungen

Benötigst du weitere Features?

**Mögliche Erweiterungen:**
- 💳 Bezahl-Integration (Stripe, PayPal)
- 📅 Terminbuchung für Probefahrt
- 🚚 Versandkosten-Kalkulator
- 📊 Google Analytics Tracking
- 💬 WhatsApp-Button
- 📄 PDF-Angebot generieren
- 🔔 Push-Benachrichtigungen

Viel Erfolg mit deinem Bike-Shop! 🚴✨
