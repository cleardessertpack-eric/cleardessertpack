(() => {
  const jump = document.getElementById('plan-receipt');
  const pans = document.getElementById('usable-pans');
  const lids = document.getElementById('usable-lids');
  if (!jump || !pans || !lids) return;
  jump.addEventListener('click', event => {
    for (const field of [pans, lids]) {
      if (!field.reportValidity()) {
        event.preventDefault();
        return;
      }
    }
    // Only the two component counts are handed off. Neither goes in the URL.
    try {
      sessionStorage.setItem('cdp-receipt-N214', JSON.stringify({
        time: Date.now(), pans: pans.valueAsNumber, lids: lids.valueAsNumber
      }));
    } catch (_) { /* The planner will ask for the counts if storage is disabled. */ }
  });
})();
