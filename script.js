(function(){
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Loader ----------
  window.addEventListener('load', function(){
    setTimeout(function(){
      document.getElementById('loader').classList.add('hidden');
    }, 1400);
  });

  // ---------- Typewriter ----------
  var twText = "v mourtani ma3 had nnas kamel w Allah gaddar li n3ravk w 7adi ajmal n3am v hayati";
  var twEl = document.getElementById('tw-text');
  if(reduceMotion){
    twEl.textContent = twText;
  } else {
    var i = 0;
    function typeChar(){
      if(i <= twText.length){
        twEl.textContent = twText.slice(0, i);
        i++;
        setTimeout(typeChar, 32);
      }
    }
    setTimeout(typeChar, 1200);
  }

  // ---------- Timeline data ----------
  var data = [
    { year: "2019", title: "Ewel mara", hint: "", body: "Ewel mara chvt 3ynik kan nhar 3adi ms nhar mansah " },
    { year: "2019", title: "Dou3a2", hint: "", body: "rja3t ldar w d3it Allah ykteb lina l5ir w ila kan vih l5ir lina v denya w akhira " },
    { year: "2020", title: "lmedrase", hint: "", body: "kol nhar nshouvk v ecole kan kavini bach nver7" },
    { year: "2020", title: "Corona", hint: "", body: "corona b3datne sab3a chhar w machvtk tul 7ad lmodda w meli rj3ane lgraya w chvtk ver7t mn gabli" },
    { year: "8 March 2021", title: "Annifk", hint: "", body: "ewel mara n3tik cadeau w knt khayev mnk yasser" },
    { year: "December 2021", title: "chocolat milka", hint: "", body: "njbarna face to face w jibtlik chocolat milka w knt m3a chebab" },
    { year: "2022", title: "darkoum", hint: "", body: "jt zrtkm v darkoum mais knt mst7i w m5al3 mn 3ayltk" },
    { year: "2023", title: "ntwa7shk", hint: "", body: "had sene makan 3andi ghir ntw7chk w ntwa7ch nshouvk" },
    { year: "2024", title: "cadeau", hint: "", body: "7abbit n3tik cadeau zeyna w kan 7ammi 97ir nvarr7ek" },
    { year: "2024", title: "f9dtek", hint: "", body: "melli f9edtek w 7assit belli fgedt kol chi v hayati" },
    { year: "2025", title: "7awlt", hint: "", body: "7awelt nrja3 lhayatk mais ma nesla7 lk w nbga n7tarmek yasser" },
    { year: "2026", title: "7tiram", hint: "", body: "gltlrk neb9i n3oudou sa7ab b l7tiram w kima khou w kht v din " }
  ];

  var nodesEl = document.getElementById('nodes');
  data.forEach(function(item, idx){
    var node = document.createElement('div');
    node.className = 'node ' + (idx % 2 === 0 ? 'left' : 'right');
    node.innerHTML =
      '<div class="node-dot"></div>' +
      '<div class="node-card" tabindex="0" role="button" aria-label="Open memory: ' + item.title + '">' +
        '<div class="node-year">' + item.year + '</div>' +
        '<div class="node-title">' + item.title + '</div>' +
        '<div class="node-hint">' + item.hint + '</div>' +
      '</div>';
    nodesEl.appendChild(node);

    var card = node.querySelector('.node-card');
    function openModal(){
      document.getElementById('modalYear').textContent = item.year;
      document.getElementById('modalTitle').textContent = item.title;
      document.getElementById('modalBody').textContent = item.body;
      document.getElementById('overlay').classList.add('open');
    }
    card.addEventListener('click', openModal);
    card.addEventListener('keypress', function(e){ if(e.key === 'Enter') openModal(); });
  });

  document.getElementById('modalClose').addEventListener('click', function(){
    document.getElementById('overlay').classList.remove('open');
  });
  document.getElementById('overlay').addEventListener('click', function(e){
    if(e.target === this) this.classList.remove('open');
  });

  // ---------- Reveal on scroll ----------
  var nodeEls = document.querySelectorAll('.node');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting) en.target.classList.add('visible');
    });
  }, { threshold: 0.25 });
  nodeEls.forEach(function(n){ io.observe(n); });

  // ---------- Thread fill on scroll ----------
  var wrap = document.querySelector('.timeline-wrap');
  var fill = document.getElementById('threadFill');
  function updateThread(){
    var rect = wrap.getBoundingClientRect();
    var vh = window.innerHeight;
    var total = rect.height;
    var scrolled = vh * 0.6 - rect.top;
    var pct = Math.max(0, Math.min(1, scrolled / total));
    fill.style.height = (pct * 100) + '%';
  }
  window.addEventListener('scroll', updateThread, { passive: true });
  window.addEventListener('resize', updateThread);
  updateThread();

  // ---------- Graduation buttons ----------
  var btnYes = document.getElementById('btnYes');
  var btnNo = document.getElementById('btnNo');
  var btnMaybe = document.getElementById('btnMaybe');
  var gradButtons = document.getElementById('gradButtons');
  var gradResponse = document.getElementById('gradResponse');
  var answered = false;

  function dodge(){
    if(answered) return;
    var box = gradButtons.getBoundingClientRect();
    var btnBox = btnNo.getBoundingClientRect();
    var maxX = box.width - btnBox.width - 8;
    var maxY = box.height - btnBox.height - 8;
    var x = Math.max(8, Math.random() * maxX);
    var y = Math.max(8, Math.random() * maxY);
    gradButtons.classList.add('dodge');
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
  }

  document.addEventListener('mousemove', function(e){
    if(answered) return;
    var box = btnNo.getBoundingClientRect();
    if(box.width === 0) return;
    var cx = box.left + box.width / 2;
    var cy = box.top + box.height / 2;
    var dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    if(dist < 90) dodge();
  });
  btnNo.addEventListener('touchstart', function(e){
    e.preventDefault();
    dodge();
  }, { passive: false });
  btnNo.addEventListener('click', function(e){
    e.preventDefault();
    dodge();
  });

  btnYes.addEventListener('click', function(){
    answered = true;
    gradResponse.textContent = "Merci ver7tni mn galbi.";
    gradResponse.classList.add('show');
  });
  btnMaybe.addEventListener('click', function(){
    gradResponse.textContent = "mavih mouchkil khaliha 3le Allah";
    gradResponse.classList.add('show');
  });

  // ---------- Restaurant ----------
  var rButtons = document.querySelectorAll('.r-btn');
  var rResponse = document.getElementById('rResponse');
  rButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      rButtons.forEach(function(b){ b.classList.remove('selected'); });
      btn.classList.add('selected');
      rResponse.textContent = "khtiyrk ? zeyn inshallah nzidou dkeriya zeyna";
      rResponse.classList.add('show');
    });
  });

  // ---------- Final fade ----------
  var finalInner = document.getElementById('finalInner');
  var finalSection = document.querySelector('.final');
  var io2 = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting) finalInner.classList.add('show');
    });
  }, { threshold: 0.4 });
  io2.observe(finalSection);

})();