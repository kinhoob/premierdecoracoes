/* ==========================================================================
   PREMIER STYLE DECORAÇÕES — script.js
   Vanilla JS: header sticky, mobile drawer, category filter, product grid,
   masonry + lightbox, testimonial carousel, scroll reveals, parallax,
   ripple buttons, back to top, lazy loading.
   ========================================================================== */
(function(){
  'use strict';

  /* ----------------------------------------------------------------------
     DATA
     ---------------------------------------------------------------------- */
  var PRODUCTS = [
    { cat:'balancos', icon:'icon-balanco', tint:'cat-balancos', name:'Balanço Duna', desc:'Estrutura em alumínio com trançado em fibra sintética náutica, ideal para varandas e jardins.', img:'assets/img/balanco/balanco1.jpg' },
    { cat:'balancos', icon:'icon-balanco', tint:'cat-balancos', name:'Balanço Recife', desc:'Assento largo em corda náutica trançada à mão, acabamento resistente à maresia.', img:'assets/img/balanco/balanco1.jpg' },
    { cat:'chaise', icon:'icon-chaise', tint:'cat-chaise', name:'Chaise Marés', desc:'Espreguiçadeira reclinável em fibra sintética, encosto ajustável em múltiplas posições.', img:'assets/img/chaise/chaise1.jpeg' },
    { cat:'chaise', icon:'icon-chaise', tint:'cat-chaise', name:'Chaise Vento Sul', desc:'Linhas baixas e minimalistas, perfeita para composições à beira da piscina.', img:'assets/img/chaise/chaise1.jpeg' },
    { cat:'conjuntos', icon:'icon-conjunto', tint:'cat-conjuntos', name:'Conjunto Costa Dourada', desc:'Mesa redonda para 6 lugares com cadeiras em trançado de fibra sintética, perfeita para áreas gourmet com vista.', img:'assets/img/conjuntos/conjunto1.jpeg' },
    { cat:'conjuntos', icon:'icon-conjunto', tint:'cat-conjuntos', name:'Conjunto Ilha Bela', desc:'Sofá de três lugares com duas poltronas em corda náutica, estofado em tecido náutico impermeável tom areia.', img:'assets/img/conjuntos/conjunto2.jpeg' },
    { cat:'conjuntos', icon:'icon-conjunto', tint:'cat-conjuntos', name:'Conjunto Recife', desc:'Mesa de jantar estendida para até 10 pessoas, com cadeiras em trançado denso e estrutura reforçada.', img:'assets/img/conjuntos/conjunto3.jpeg' },
    { cat:'mesas', icon:'icon-mesa', tint:'cat-mesas', name:'Mesa Coral', desc:'Tampo redondo em vidro temperado com base trançada em corda náutica.', img:'assets/img/mesas/mesa1.jpeg' },
    { cat:'mesas', icon:'icon-mesa', tint:'cat-mesas', name:'Mesa Baía', desc:'Mesa de jantar externa para até 6 pessoas, estrutura em alumínio revestido.', img:'assets/img/mesas/mesa2.jpg' },
    { cat:'piscina', icon:'icon-piscina', tint:'cat-piscina', name:'Cadeira Águas Claras', desc:'Espreguiçadeira reclinável, rodízios discretos e tecido de secagem rápida.', img:'assets/img/piscina/cadeiradepiscina1.jpeg' },
    { cat:'piscina', icon:'icon-piscina', tint:'cat-piscina', name:'Cadeira Farol', desc:'Design vazado em fibra sintética, leve e fácil de mover ao redor da piscina.', img:'assets/img/cadeiras/cadeira1.jpeg' },
    { cat:'personalizados', icon:'icon-personalizado', tint:'cat-personalizados', name:'Projeto Sob Medida', desc:'Dimensões, cores e trançado desenhados especialmente para o seu ambiente.' },
    { cat:'personalizados', icon:'icon-personalizado', tint:'cat-personalizados', name:'Coleção Exclusiva', desc:'Peças autorais criadas em parceria com você, do esboço à entrega.' }
  ];

  var PROJECTS = [
    { icon:'icon-piscina', tint:'m-tint-1', h:'h-l', label:'Área de piscina — Boa Viagem', img:'assets/img/piscina/cadeiradepiscina1.jpeg' },
    { icon:'icon-conjunto', tint:'m-tint-2', h:'h-m', label:'Varanda gourmet — Piedade', img:'assets/img/conjuntos/conjunto1.jpeg' },
    { icon:'icon-chaise', tint:'m-tint-3', h:'h-s', label:'Terraço — Porto de Galinhas', img:'assets/img/chaise/chaise1.jpeg' },
    { icon:'icon-balanco', tint:'m-tint-4', h:'h-m', label:'Jardim — Casa Forte', img:'assets/img/balanco/balanco1.jpg' },
    { icon:'icon-mesa', tint:'m-tint-1', h:'h-s', label:'Cobertura — Boa Viagem', img:'assets/img/mesas/mesa1.jpeg' },
    { icon:'icon-personalizado', tint:'m-tint-2', h:'h-l', label:'Projeto sob medida — Olinda', img:'assets/img/conjuntos/conjunto2.jpeg' },
    { icon:'icon-conjunto', tint:'m-tint-3', h:'h-m', label:'Sala de jantar integrada — Candeias', img:'assets/img/conjuntos/conjunto3.jpeg' },
    { icon:'icon-piscina', tint:'m-tint-4', h:'h-s', label:'Resort — Porto de Galinhas', img:'assets/img/cadeiras/cadeira1.jpeg' }
  ];

  var TESTIMONIALS = [
    { name:'Marcela B.', role:'Boa Viagem, Recife', text:'Os móveis chegaram impecáveis e o acabamento em corda náutica é ainda mais bonito de perto. Atendimento atencioso do início ao fim.', stars:5 },
    { name:'Bianca S.', role:'Piedade, Jaboatão', text:'Fizemos um conjunto personalizado para a varanda e o resultado ficou exatamente como imaginávamos. Qualidade premium de verdade.', stars:5 },
    { name:'Rafael A.', role:'Porto de Galinhas', text:'Resistência impressionante ao sol e à maresia. Já são dois verões de uso e as peças continuam como novas.', stars:5 },
    { name:'Camila O.', role:'Casa Forte, Recife', text:'Entrega rápida e montagem cuidadosa. O balanço virou o lugar favorito da casa.', stars:5 }
  ];

  /* ----------------------------------------------------------------------
     HELPERS
     ---------------------------------------------------------------------- */
  function svgIcon(id, size){
    size = size || 30;
    return '<svg width="'+size+'" height="'+size+'"><use href="#'+id+'"/></svg>';
  }

  /* ----------------------------------------------------------------------
     HEADER — sticky on scroll
     ---------------------------------------------------------------------- */
  var header = document.getElementById('header');
  function onScrollHeader(){
    if(window.scrollY > 40){ header.classList.add('is-scrolled'); }
    else{ header.classList.remove('is-scrolled'); }
  }
  document.addEventListener('scroll', onScrollHeader, { passive:true });
  onScrollHeader();

  /* ----------------------------------------------------------------------
     MOBILE DRAWER
     ---------------------------------------------------------------------- */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var overlay = document.getElementById('drawerOverlay');

  function openDrawer(){
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    burger.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(){
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    burger.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', function(){
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });
  overlay.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('.drawer__link, .drawer__whats').forEach(function(a){
    a.addEventListener('click', closeDrawer);
  });

  /* ----------------------------------------------------------------------
     SMOOTH SCROLL (with header offset)
     ---------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(ev){
      var id = a.getAttribute('href');
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      ev.preventDefault();
      var offset = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: offset, behavior:'smooth' });
    });
  });

  /* ----------------------------------------------------------------------
     RIPPLE EFFECT ON BUTTONS
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.ripple').forEach(function(btn){
    btn.addEventListener('click', function(ev){
      var rect = btn.getBoundingClientRect();
      var circle = document.createElement('span');
      var size = Math.max(rect.width, rect.height) * 1.6;
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (ev.clientX - rect.left - size/2) + 'px';
      circle.style.top = (ev.clientY - rect.top - size/2) + 'px';
      btn.appendChild(circle);
      setTimeout(function(){ circle.remove(); }, 650);
    });
  });

  /* ----------------------------------------------------------------------
     HERO PARALLAX + FADE-IN
     ---------------------------------------------------------------------- */
  var heroBg = document.getElementById('heroBg');
  function onParallax(){
    var y = window.scrollY;
    if(y < window.innerHeight * 1.2){
      heroBg.style.transform = 'translateY(' + (y * 0.28) + 'px)';
    }
  }
  document.addEventListener('scroll', onParallax, { passive:true });

  document.querySelectorAll('.fade-el').forEach(function(node){
    var delay = parseInt(node.getAttribute('data-delay') || '0', 10);
    setTimeout(function(){ node.classList.add('is-in'); }, 80 + delay);
  });

  /* ----------------------------------------------------------------------
     CATEGORY FILTER + PRODUCT GRID RENDER
     ---------------------------------------------------------------------- */
  var grid = document.getElementById('productsGrid');
  var catRow = document.getElementById('catRow');
  var currentCat = 'todos';

  function catLabel(cat){
    var map = { balancos:'Balanço', chaise:'Chaise', conjuntos:'Conjunto', mesas:'Mesa', piscina:'Cadeira de Piscina', personalizados:'Personalizado' };
    return map[cat] || cat;
  }

  function productCardHTML(p){
    var mediaInner = p.img
      ? '<img src="'+p.img+'" alt="'+p.name+'" loading="lazy">' +
        '<div class="p-card__icon">'+svgIcon(p.icon,20)+'</div>'
      : '<svg class="tex" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="url(#weave)"/></svg>' +
        '<div class="p-card__icon">'+svgIcon(p.icon,34)+'</div>';
    return (
      '<div class="p-card'+(p.img?' has-photo':'')+'" data-cat="'+p.cat+'">' +
        '<div class="p-card__media '+p.tint+'">' +
          mediaInner +
        '</div>' +
        '<div class="p-card__body">' +
          '<p class="p-card__cat">'+catLabel(p.cat)+'</p>' +
          '<h3 class="p-card__name">'+p.name+'</h3>' +
          '<p class="p-card__desc">'+p.desc+'</p>' +
          '<a class="p-card__cta" target="_blank" rel="noopener" href="https://wa.me/5581992413253?text='+encodeURIComponent('Olá! Gostaria de um orçamento para '+p.name+'.')+'">'+svgIcon('icon-whats',15)+' Solicitar orçamento</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderProducts(cat){
    grid.classList.add('is-filtering');
    setTimeout(function(){
      var list = cat === 'todos' ? PRODUCTS : PRODUCTS.filter(function(p){ return p.cat === cat; });
      grid.innerHTML = list.map(productCardHTML).join('');
      grid.classList.remove('is-filtering');
      var cards = grid.querySelectorAll('.p-card');
      cards.forEach(function(card, i){
        setTimeout(function(){ card.classList.add('is-shown'); }, 60 * i);
      });
      observeLazy(grid);
    }, 260);
  }

  catRow.addEventListener('click', function(ev){
    var btn = ev.target.closest('.cat-pill');
    if(!btn) return;
    catRow.querySelectorAll('.cat-pill').forEach(function(b){ b.classList.remove('is-active'); });
    btn.classList.add('is-active');
    currentCat = btn.getAttribute('data-cat');
    renderProducts(currentCat);
  });

  renderProducts('todos');

  /* ----------------------------------------------------------------------
     MASONRY PROJECTS + LIGHTBOX
     ---------------------------------------------------------------------- */
  var masonry = document.getElementById('masonry');

  function masonryItemHTML(p, i){
    var mediaInner = p.img
      ? '<img src="'+p.img+'" alt="'+p.label+'" loading="lazy">'
      : svgIcon(p.icon,44);
    return (
      '<figure class="m-item" data-index="'+i+'" tabindex="0">' +
        '<div class="m-item__media '+p.tint+' '+p.h+'">'+mediaInner+'</div>' +
        '<figcaption class="m-item__label">'+p.label+'</figcaption>' +
      '</figure>'
    );
  }
  masonry.innerHTML = PROJECTS.map(masonryItemHTML).join('');

  var mItems = masonry.querySelectorAll('.m-item');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lbIndex = 0;

  function openLightbox(i){
    lbIndex = i;
    paintLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function paintLightbox(){
    var p = PROJECTS[lbIndex];
    lightboxImg.className = 'lightbox__img ' + p.tint;
    lightboxImg.innerHTML = p.img
      ? '<img src="'+p.img+'" alt="'+p.label+'">'
      : svgIcon(p.icon, 70);
    lightboxCaption.textContent = p.label;
  }
  mItems.forEach(function(item){
    item.addEventListener('click', function(){ openLightbox(parseInt(item.getAttribute('data-index'),10)); });
    item.addEventListener('keypress', function(ev){ if(ev.key === 'Enter') openLightbox(parseInt(item.getAttribute('data-index'),10)); });
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxNext').addEventListener('click', function(){ lbIndex = (lbIndex+1) % PROJECTS.length; paintLightbox(); });
  document.getElementById('lightboxPrev').addEventListener('click', function(){ lbIndex = (lbIndex-1+PROJECTS.length) % PROJECTS.length; paintLightbox(); });
  lightbox.addEventListener('click', function(ev){ if(ev.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function(ev){
    if(!lightbox.classList.contains('is-open')) return;
    if(ev.key === 'Escape') closeLightbox();
    if(ev.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    if(ev.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  });

  /* ----------------------------------------------------------------------
     TESTIMONIAL CAROUSEL (auto-advance every 5s)
     ---------------------------------------------------------------------- */
  var track = document.getElementById('testiTrack');
  var dotsWrap = document.getElementById('testiDots');
  var tIndex = 0, tTimer;

  function starsHTML(n){
    var s = '';
    for(var i=0;i<n;i++){ s += svgIcon('icon-star',15); }
    return s;
  }
  track.innerHTML = TESTIMONIALS.map(function(t,i){
    var initials = t.name.split(' ').map(function(w){return w[0];}).join('').slice(0,2);
    return (
      '<article class="t-card'+(i===0?' is-active':'')+'" data-i="'+i+'">' +
        '<div class="t-card__stars">'+starsHTML(t.stars)+'</div>' +
        '<p class="t-card__quote">"'+t.text+'"</p>' +
        '<div class="t-card__person">' +
          '<span class="t-card__avatar">'+initials+'</span>' +
          '<div><div class="t-card__name">'+t.name+'</div><div class="t-card__role">'+t.role+'</div></div>' +
        '</div>' +
      '</article>'
    );
  }).join('');
  dotsWrap.innerHTML = TESTIMONIALS.map(function(_,i){
    return '<button class="t-dot'+(i===0?' is-active':'')+'" data-i="'+i+'" aria-label="Depoimento '+(i+1)+'"></button>';
  }).join('');

  var tCards = track.querySelectorAll('.t-card');
  var tDots = dotsWrap.querySelectorAll('.t-dot');

  function goToTesti(i){
    tCards[tIndex].classList.remove('is-active');
    tDots[tIndex].classList.remove('is-active');
    tIndex = i;
    tCards[tIndex].classList.add('is-active');
    tDots[tIndex].classList.add('is-active');
  }
  function nextTesti(){ goToTesti((tIndex+1) % TESTIMONIALS.length); }
  function startAuto(){ tTimer = setInterval(nextTesti, 5000); }
  function stopAuto(){ clearInterval(tTimer); }

  dotsWrap.addEventListener('click', function(ev){
    var d = ev.target.closest('.t-dot');
    if(!d) return;
    goToTesti(parseInt(d.getAttribute('data-i'),10));
    stopAuto(); startAuto();
  });
  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);
  startAuto();

  /* ----------------------------------------------------------------------
     SCROLL REVEAL (Intersection Observer)
     ---------------------------------------------------------------------- */
  var revealObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var node = entry.target;
        var delay = parseInt(node.getAttribute('data-delay') || '0', 10);
        setTimeout(function(){ node.classList.add('is-visible'); }, delay);
        revealObserver.unobserve(node);
      }
    });
  }, { threshold:0.18 });

  document.querySelectorAll('.reveal, .section-head, .m-item').forEach(function(node){
    revealObserver.observe(node);
  });

  /* ----------------------------------------------------------------------
     LAZY "LOADING" FOR GENERATED MEDIA
     (media tiles reveal only once scrolled into viewport)
     ---------------------------------------------------------------------- */
  var lazyObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-shown');
        lazyObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.12 });

  function observeLazy(scope){
    scope.querySelectorAll('.p-card:not(.is-shown)').forEach(function(card){
      lazyObserver.observe(card);
    });
  }
  observeLazy(grid);

  /* ----------------------------------------------------------------------
     BACK TO TOP
     ---------------------------------------------------------------------- */
  var toTop = document.getElementById('toTop');
  document.addEventListener('scroll', function(){
    if(window.scrollY > 700){ toTop.classList.add('is-shown'); }
    else{ toTop.classList.remove('is-shown'); }
  }, { passive:true });
  toTop.addEventListener('click', function(){
    window.scrollTo({ top:0, behavior:'smooth' });
  });

  /* ----------------------------------------------------------------------
     FOOTER YEAR
     ---------------------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
