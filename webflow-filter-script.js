/**
 * WEBFLOW COLLECTION FILTER & SORT SCRIPT
 * Filtert Fahrräder nach Marke und Typ, mit optionaler Sortierung
 *
 * SETUP-ANLEITUNG siehe webflow-setup.md
 */

document.addEventListener('DOMContentLoaded', function () {
  console.log('🚴 Filter-Skript geladen');

  // ---------- LISTE FINDEN ----------
  // Attribut an der Collection List (.w-dyn-list) setzen: data-collection="fahrrad-list"
  const listRoot = document.querySelector('[data-collection="fahrrad-list"]');
  if (!listRoot) {
    console.error('❌ Collection List mit data-collection="fahrrad-list" nicht gefunden');
    return;
  }
  console.log('✅ Collection List gefunden:', listRoot);

  // Inneren Items-Container finden (.w-dyn-items oder role="list")
  const list = listRoot.matches('.w-dyn-items, [role="list"]')
    ? listRoot
    : listRoot.querySelector('.w-dyn-items, [role="list"]');
  if (!list) {
    console.error('❌ Innen-Container (.w-dyn-items) nicht gefunden');
    return;
  }

  // Karten: Nur .collection-fahrrad Items (nicht .collection-marken!)
  let items = Array.from(list.querySelectorAll('.collection-fahrrad.w-dyn-item'));
  console.log(`✅ ${items.length} Fahrrad-Items gefunden`);

  if (items.length === 0) {
    console.warn('⚠️ Keine Fahrrad-Items gefunden - stelle sicher, dass die Collection Items die Klasse .collection-fahrrad haben');
    return;
  }

  // ---------- UI-ELEMENTE ----------
  const checkboxes = Array.from(document.querySelectorAll('.filter-checkbox'));
  const resetBtn   = document.getElementById('reset-filters');
  const noResults  = document.getElementById('no-results');
  const sortSelect = document.getElementById('sort-select');

  console.log(`✅ ${checkboxes.length} Filter-Checkboxen gefunden`);
  if (sortSelect) console.log('✅ Sort-Select gefunden');
  else console.log('ℹ️ Sort-Select nicht gefunden (optional)');

  // ---------- HILFSFUNKTIONEN ----------
  // Normalisierung: trim, lowercase, diakritische Zeichen entfernen, Mehrfachspaces reduzieren
  // WICHTIG: Entfernt auch "}" am Ende (Webflow CMS Bug)
  const norm = s => (s || '')
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\}+$/g, '') // Entfernt }} am Ende
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  function getSelections() {
    const selected = { brand: new Set(), type: new Set() };
    checkboxes.forEach(cb => {
      if (cb.checked) {
        const group = cb.getAttribute('data-filter-group') || cb.dataset.filterGroup;
        const val = norm(cb.value);
        if (group && val) selected[group].add(val);
      }
    });
    return selected;
  }

  function getItemMeta(el) {
    // Brand: aus data-brand Attribut
    let brand = el.getAttribute('data-brand') || '';

    // Fallback: aus Text-Element mit data-brand-text
    if (!brand) {
      const t = el.querySelector('[data-brand-text]');
      if (t) brand = t.textContent || '';
    }
    const brandN = norm(brand);

    // Typen: MEHRERE Möglichkeiten
    let types = [];

    // 1. Via data-type Attribut (komma-getrennt)
    const dataType = el.getAttribute('data-type');
    if (dataType) {
      types = dataType.split(',').map(t => t.trim()).filter(Boolean);
    }
    // 2. Via .type-chip Elemente (für Multi-Reference)
    else {
      types = Array.from(el.querySelectorAll('.type-chip')).map(t => t.textContent);
    }

    // 3. Fallback: aus Text-Element mit data-type-text
    if (types.length === 0) {
      const t = el.querySelector('[data-type-text]');
      if (t) types = [t.textContent || ''];
    }

    const typesN = types.map(norm).filter(Boolean);

    // Preis (optional, reine Zahl)
    const priceRaw = el.getAttribute('data-price');
    const price = (priceRaw !== null && priceRaw !== '')
      ? Number(String(priceRaw).replace(',', '.'))
      : null;

    return { brand: brandN, types: typesN, price };
  }

  function matchItem(meta, selected) {
    // Innerhalb einer Gruppe: OR, zwischen Gruppen: AND
    const brandOk = selected.brand.size === 0 || selected.brand.has(meta.brand);
    const typeOk  = selected.type.size  === 0 || meta.types.some(t => selected.type.has(t));
    return brandOk && typeOk;
  }

  // ---------- FILTER & SORT ----------
  function applyFilters() {
    const selected = getSelections();
    console.log('🔍 Filter angewendet:', {
      brands: Array.from(selected.brand),
      types: Array.from(selected.type)
    });

    let visible = 0;
    items.forEach(el => {
      const meta = getItemMeta(el);
      const show = matchItem(meta, selected);
      el.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    console.log(`✅ ${visible} von ${items.length} Items sichtbar`);

    if (noResults) {
      noResults.style.display = visible === 0 ? '' : 'none';
    }
  }

  function applySort() {
    if (!sortSelect || !sortSelect.value) return;

    const visibleItems = items.filter(el => el.style.display !== 'none');
    const withMeta = visibleItems.map(el => ({ el, ...getItemMeta(el) }));

    let cmp = null;
    if (sortSelect.value === 'price-asc')  cmp = (a,b) => (a.price ?? Infinity)  - (b.price ?? Infinity);
    if (sortSelect.value === 'price-desc') cmp = (a,b) => (b.price ?? -Infinity) - (a.price ?? -Infinity);
    if (!cmp) return;

    withMeta.sort(cmp).forEach(({ el }) => list.appendChild(el));
    console.log('🔄 Sortiert nach:', sortSelect.value);
  }

  function reapply() {
    applyFilters();
    applySort();
  }

  // ---------- EVENTS ----------
  checkboxes.forEach(cb => cb.addEventListener('change', reapply));

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      console.log('🔄 Filter zurückgesetzt');
      checkboxes.forEach(cb => (cb.checked = false));
      if (sortSelect) sortSelect.value = '';
      reapply();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', applySort);
  }

  // ---------- INIT ----------
  console.log('🎯 Initialisierung abgeschlossen');
  reapply();

  // DEBUG: Zeige erste Item-Metadaten
  if (items.length > 0) {
    console.log('📊 Beispiel-Item-Daten:', getItemMeta(items[0]));
  }
});
