(() => {
  const panel = document.querySelector('[data-guide-tool]');
  if (!panel) return;
  const fields = [...panel.querySelectorAll('input')];
  const result = panel.querySelector('output');
  const grid = panel.querySelector('.guide-slab');
  const n = v => Number(v.toFixed(2)).toLocaleString('en-US',{maximumFractionDigits:2});
  const update = () => {
    if (grid) grid.hidden = true;
    if (fields.some(f => !f.validity.valid || !Number.isFinite(f.valueAsNumber))) {
      result.textContent = 'Check the highlighted values. Use whole numbers for counts and up to two decimals for dimensions.';
      fields.forEach(f => f.setAttribute('aria-invalid',String(!f.validity.valid)));
      return;
    }
    fields.forEach(f => f.removeAttribute('aria-invalid'));
    const [a,b,c,d,e] = fields.map(f => f.valueAsNumber);
    switch (panel.dataset.guideTool) {
      case 'grid': {
        if (a/b >= 0.6 && a/b <= 3 && c*d <= 144) {
          grid.style.aspectRatio = String(a/b);
          grid.style.gridTemplateColumns = 'repeat('+c+', 1fr)';
          grid.style.gridTemplateRows = 'repeat('+d+', 1fr)';
          grid.replaceChildren(...Array.from({length:c*d},() => document.createElement('span')));
          grid.hidden = false;
        }
        result.textContent = n(c*d)+' portions of '+n(a/c)+' × '+n(b/d)+' mm each.\nBoard before tabs or overhanging cream, '+n(a/c+2*e)+' × '+n(b/d+2*e)+' mm.';
        break;
      }
      case 'seals': {
        const packs = a*b*c*d;
        if (!Number.isSafeInteger(packs*e)) {
          result.textContent = 'Reduce these counts to plan one manageable trial at a time.';
          break;
        }
        result.textContent = n(a*b*c)+' combinations × '+n(d)+' fresh packs = '+n(packs)+' boxes with lids and '+n(packs*e)+' seals. Add unopened controls and setup stock separately.';
        break;
      }
      case 'pairs': {
        const separate = Math.min(a,b)+Math.min(c,d);
        const pooled = Math.min(a+c,b+d);
        result.textContent = n(separate)+' complete sets using original pairings.\nIf both cross-pairings are approved, the upper limit is '+n(pooled)+' sets, a gain of '+n(pooled-separate)+'.';
        break;
      }
      case 'board': {
        const span = (Math.round(a*100)+Math.round(b*100))/100;
        const assess = diameter => diameter > span ? n(diameter-span)+' mm total difference. Check the sample.' : 'Rule out for this rigid span.';
        result.textContent = 'Full board span '+n(span)+' mm.\nHK-2380 (230 mm) — '+assess(230)+'\nHK-2680 (260 mm) — '+assess(260);
        break;
      }
      case 'stations': {
        const portions = Math.floor(d/c);
        if (!portions || !(a+b)) {
          result.textContent = 'Enter at least one portion and enough measured yield for one whole serving.';
          break;
        }
        const x = Math.ceil(a/portions), y = Math.ceil(b/portions);
        result.textContent = n(portions)+' whole servings per fill.\nStation A needs '+x+' and station B needs '+y+' fills. Total with separate stations, '+(x+y)+'. With fully shared service, '+Math.ceil((a+b)/portions)+'.';
        break;
      }
      case 'oval': {
        if (a < b || c > a || d > b || c < d) {
          result.textContent = 'Recheck the axes. Enter the long measurement first for each pair. Both seating spans must fall within the outer rim.';
          break;
        }
        result.textContent = 'Outer rim '+n(a)+' × '+n(b)+' mm. Lid seating line '+n(c)+' × '+n(d)+' mm.\nTotal changes in span, '+n(a-c)+' mm lengthwise and '+n(b-d)+' mm across. Send both pairs and an edge photo for identification.';
        break;
      }
    }
  };
  panel.addEventListener('input',update);
  panel.querySelector('button').addEventListener('click',() => {
    fields.forEach(f => { f.value = f.defaultValue; });
    update();
  });
  panel.hidden = false;
  update();
})();
