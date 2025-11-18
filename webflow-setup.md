# 🚴 Webflow Filter-System Setup-Anleitung

## Problem-Analyse aus deinem Code

Basierend auf den Debug-Informationen wurden folgende Probleme gefunden:

1. ❌ **`data-type` fehlt komplett** auf allen Fahrrad-Items
2. ❌ **Checkbox-Werte haben `}}` am Ende** (Webflow CMS-Bug)
3. ❌ **Sort-Select existiert nicht** auf der Seite
4. ⚠️ **Falsche Items werden gefunden** (`.collection-marken` statt `.collection-fahrrad`)

## ✅ Schritt-für-Schritt Lösung

### 1️⃣ CMS Collections Setup

#### A) Fahrrad-Collection
Benötigte Felder:
- **Name** (Text) - Fahrradname
- **Marke** (Reference zu "Marken"-Collection)
- **Typ** (Multi-Reference zu "Typen"-Collection ODER Text-Feld)
- **Preis** (Number) - Optional für Sortierung
- **Bild** (Image) - Optional

#### B) Marken-Collection
- **Name** (Text) - z.B. "Kalkhoff", "Focus", "KTM", "Merida"

#### C) Typen-Collection
- **Name** (Text) - z.B. "E-Bike", "Citybike", "Mountainbike", "Rennrad"

---

### 2️⃣ Collection List Setup (Fahrräder)

**A) Collection List Wrapper:**
1. Wähle die Collection List aus
2. Setze Custom Attribute:
   - **Name:** `data-collection`
   - **Value:** `fahrrad-list`

**B) Collection Item:**
1. Wähle das Collection Item aus
2. **WICHTIG:** Stelle sicher, dass es die Klasse `.collection-fahrrad` hat
3. Setze Custom Attribute:
   - **Name:** `data-brand`
   - **Value:** Klicke auf "Get field from Fahrräder" → Wähle "Marke > Name"

4. Setze Custom Attribute für Typ:
   - **Name:** `data-type`
   - **Value:** Klicke auf "Get field from Fahrräder" → Wähle "Typ > Name"
   - ⚠️ **Falls Multi-Reference:** Das Feld wird automatisch komma-getrennt

5. Optional - Preis für Sortierung:
   - **Name:** `data-price`
   - **Value:** Klicke auf "Get field from Fahrräder" → Wähle "Preis"

**Beispiel-Resultat:**
```html
<div class="collection-fahrrad w-dyn-item"
     data-brand="Kalkhoff"
     data-type="E-Bike, Citybike"
     data-price="2999">
  <!-- Inhalte -->
</div>
```

---

### 3️⃣ Filter-Checkboxen Setup

**A) Marken-Filter:**

Erstelle für jede Marke eine Checkbox:

1. Füge ein Checkbox-Element hinzu
2. Gib ihm die Klasse: `.filter-checkbox`
3. Setze Custom Attribute:
   - **Name:** `data-filter-group`
   - **Value:** `brand`
4. **WICHTIG:** Setze den Checkbox-Value:
   - **Im Settings-Panel:** Value = `Kalkhoff` (OHNE `}}`)
   - Stelle sicher, dass der Wert EXAKT mit dem CMS-Feld übereinstimmt

**Wiederholen für:**
- ☐ Merida (value: `Merida`)
- ☐ Kalkhoff (value: `Kalkhoff`)
- ☐ Focus (value: `Focus`)
- ☐ KTM (value: `KTM`)

**B) Typ-Filter:**

Genau gleich wie Marken-Filter, aber:
- **data-filter-group:** `type`
- Values: `E-Bike`, `Citybike`, `Mountainbike`, `Rennrad`

**Beispiel-Resultat:**
```html
<input type="checkbox"
       class="filter-checkbox"
       data-filter-group="brand"
       value="Kalkhoff">
<label>Kalkhoff</label>

<input type="checkbox"
       class="filter-checkbox"
       data-filter-group="type"
       value="E-Bike">
<label>E-Bike</label>
```

---

### 4️⃣ Dynamische Checkbox-Listen (Alternative)

Falls du die Checkboxen dynamisch aus dem CMS generieren willst:

**A) Marken-Liste:**
1. Füge eine Collection List ein
2. Verbinde mit "Marken"-Collection
3. Im Collection Item:
   - Checkbox mit Klasse `.filter-checkbox`
   - Custom Attribute: `data-filter-group` = `brand`
   - **VALUE muss per Embed gesetzt werden:**

```html
<input type="checkbox"
       class="filter-checkbox"
       data-filter-group="brand"
       value="{Name}">
<label>{Name}</label>
```

Ersetze `{Name}` durch den Webflow CMS Dynamic Text.

**⚠️ WICHTIG:** Der CMS-Bug mit `}}` am Ende wird vom Skript automatisch bereinigt!

---

### 5️⃣ Reset-Button Setup

1. Füge einen Button hinzu
2. Setze die ID: `reset-filters`
3. Button-Text: "Filter zurücksetzen"

```html
<button id="reset-filters">Filter zurücksetzen</button>
```

---

### 6️⃣ "Keine Ergebnisse" Element (Optional)

1. Füge ein Div-Element hinzu
2. Setze die ID: `no-results`
3. Inhalt: "Keine Fahrräder gefunden"
4. Verstecke es initial mit CSS: `display: none;`

```html
<div id="no-results" style="display: none;">
  <p>Keine Fahrräder gefunden</p>
</div>
```

---

### 7️⃣ Sortierung (Optional)

Falls du Sortierung brauchst:

1. Füge ein Select-Element hinzu
2. Setze die ID: `sort-select`
3. Füge Optionen hinzu:

```html
<select id="sort-select">
  <option value="">-- Sortieren --</option>
  <option value="price-asc">Preis: Aufsteigend</option>
  <option value="price-desc">Preis: Absteigend</option>
</select>
```

---

### 8️⃣ JavaScript einbinden

**A) In Webflow:**

1. Gehe zu **Project Settings** → **Custom Code**
2. Im **Footer Code** (WICHTIG: Footer, nicht Header):

```html
<script>
// Füge hier den kompletten Code aus webflow-filter-script.js ein
</script>
```

**ODER** (empfohlen):

Hoste das Skript extern (z.B. auf GitHub Pages) und binde es ein:

```html
<script src="https://deine-url.github.io/webflow-filter-script.js"></script>
```

---

## 🧪 Testing & Debugging

### 1. Browser-Console öffnen (F12)

Das Skript gibt jetzt ausführliche Logs aus:

```
🚴 Filter-Skript geladen
✅ Collection List gefunden
✅ 5 Fahrrad-Items gefunden
✅ 8 Filter-Checkboxen gefunden
🔍 Filter angewendet: {brands: ['kalkhoff'], types: []}
✅ 1 von 5 Items sichtbar
```

### 2. Häufige Fehler

| Problem | Ursache | Lösung |
|---------|---------|--------|
| ❌ `Collection List nicht gefunden` | Attribut fehlt | `data-collection="fahrrad-list"` auf Collection List setzen |
| ❌ `0 Items gefunden` | Falsche Klasse | Collection Items brauchen Klasse `.collection-fahrrad` |
| ⚠️ `data-type` ist `null` | Attribut fehlt | `data-type` Attribut auf Collection Item setzen |
| ⚠️ Filter funktioniert nicht | Checkbox-Values falsch | Values müssen EXAKT mit CMS übereinstimmen (ohne `}}`) |

### 3. Debug-Befehle

```javascript
// Prüfe ein einzelnes Item
const item = document.querySelector('.collection-fahrrad');
console.log('Brand:', item.getAttribute('data-brand'));
console.log('Type:', item.getAttribute('data-type'));

// Prüfe alle Checkbox-Werte
document.querySelectorAll('.filter-checkbox').forEach(cb => {
  console.log(cb.value, '→', cb.getAttribute('data-filter-group'));
});
```

---

## 🎨 Webflow Designer Checkliste

- [ ] CMS Collections erstellt (Fahrräder, Marken, Typen)
- [ ] Collection List hat `data-collection="fahrrad-list"`
- [ ] Collection Items haben Klasse `.collection-fahrrad`
- [ ] Collection Items haben `data-brand` Attribut (CMS-Feld)
- [ ] Collection Items haben `data-type` Attribut (CMS-Feld)
- [ ] Checkboxen haben Klasse `.filter-checkbox`
- [ ] Checkboxen haben `data-filter-group` (`brand` oder `type`)
- [ ] Checkbox-Values stimmen mit CMS-Daten überein
- [ ] Reset-Button hat ID `reset-filters`
- [ ] JavaScript im Footer Code eingefügt
- [ ] Webflow-Projekt veröffentlicht
- [ ] Browser-Console auf Fehler geprüft

---

## 📞 Weitere Hilfe

Falls es immer noch nicht funktioniert:

1. **Console-Logs prüfen** (F12 → Console)
2. **Element Inspector** (Rechtsklick → Element untersuchen)
3. **Attributes überprüfen**: Sind `data-brand` und `data-type` wirklich gesetzt?

**Debug-Befehl ausführen:**
```javascript
document.querySelectorAll('.collection-fahrrad').forEach((item, i) => {
  console.log(`Item ${i}:`, {
    brand: item.getAttribute('data-brand'),
    type: item.getAttribute('data-type'),
    price: item.getAttribute('data-price')
  });
});
```

---

## 🔧 Bekannte Webflow-Bugs

1. **CMS-Felder haben `}}` am Ende**: Wird vom Skript automatisch bereinigt
2. **Multi-Reference Felder**: Werden automatisch komma-getrennt ausgegeben
3. **Umlaute**: Werden vom Skript normalisiert (ä → a, ö → o, etc.)

---

Viel Erfolg! 🚴✨
