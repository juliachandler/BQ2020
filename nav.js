// db2020.ca — set the year and enable click-to-enlarge figures.
document.querySelectorAll('.cyear').forEach(function(e){ e.textContent = new Date().getFullYear(); });

// Click-to-enlarge lightbox for figures.
(function(){
  var imgs = document.querySelectorAll('.fig img');
  if (!imgs.length) return;
  var lb = document.createElement('div'); lb.className = 'lightbox';
  var full = document.createElement('img');
  var cap = document.createElement('div'); cap.className = 'lb-cap';
  var close = document.createElement('button'); close.className = 'lb-close'; close.innerHTML = '&times;'; close.setAttribute('aria-label','Close');
  lb.appendChild(close); lb.appendChild(full); lb.appendChild(cap);
  document.body.appendChild(lb);
  function hide(){ lb.classList.remove('open'); full.src=''; }
  imgs.forEach(function(i){
    i.addEventListener('click', function(){
      full.src = i.currentSrc || i.src; full.alt = i.alt || '';
      var fc = i.closest('.fig'); var c = fc && fc.querySelector('figcaption');
      cap.textContent = c ? c.textContent : (i.alt || '');
      lb.classList.add('open');
    });
  });
  lb.addEventListener('click', hide);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') hide(); });
})();
