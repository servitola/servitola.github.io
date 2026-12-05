(function () {
  var script = document.currentScript;
  var ROOT = script.src.replace(/assets-search\.js.*$/, '');
  var every = window.SP_PROPS || [];
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var key = every.some(function (p) { return p.lang === lang; }) ? lang : 'en';
  var MAP_PAGE = { en: 'sale/map-list.html', el: 'el/enoikiasi/xartis.html' }[key] || key + '/sale/map-list.html';
  var props = every.filter(function (p) { return p.lang === key; });
  var FIELDS = ['pstatus', 'city', 'catid', 'beds', 'min_price', 'max_price', 'minsize', 'maxsize'];

  function read(form) {
    var c = {};
    FIELDS.forEach(function (n) {
      var el = form.elements[n];
      if (el && el.value !== '') c[n] = el.value;
    });
    return c;
  }

  function matches(p, c) {
    if (c.pstatus && p.status !== c.pstatus) return false;
    if (c.city && p.city !== c.city) return false;
    if (c.catid && p.catid !== c.catid) return false;
    if (c.beds && p.beds < +c.beds) return false;
    if (c.min_price && p.price < +c.min_price) return false;
    if (c.max_price && p.price > +c.max_price) return false;
    if (c.minsize && p.size < +c.minsize) return false;
    if (c.maxsize && p.size > +c.maxsize) return false;
    return true;
  }

  function byId(id) {
    return props.filter(function (p) { return p.id === id; })[0];
  }

  window.spRenderCards = function (ids, gridView) {
    var $ = jQuery;
    var out = document.createElement('div');
    out.id = 'sp-property-properties';
    out.className = 'spproperty-view-properties spproperty';
    var row = document.createElement('div');
    row.className = 'row';
    out.appendChild(row);
    ids.forEach(function (id) {
      var p = byId(id);
      if (!p) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = (gridView === 'false' ? p.list : p.grid).split('{ROOT}').join(ROOT);
      var src = tmp.querySelector('.row');
      while (src && src.firstChild) row.appendChild(src.firstChild);
    });
    var target = $('#sp-property-properties-map').empty();
    $('.map-content-loader').hide();
    target.append(out);
    $('.spproperty-gallery').owlCarousel({
      items: 1, dotsEach: 1, nav: true, loop: true,
      navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>']
    });
  };

  if (window.markers) window.markers = window.markers.filter(function (m) { return byId(m.id); });

  var inPlace = function () { return !!document.getElementById('sp-property-properties-map') && window.markers; };
  var all = null;

  function applyFilter(c) {
    if (!all) all = window.markers.slice();
    var ok = {};
    props.forEach(function (p) { if (matches(p, c)) ok[p.id] = 1; });
    window.markers = all.filter(function (m) { return ok[m.id]; });
    if (window.LCG && window.map) window.map.removeLayer(window.LCG);
    window.indicators.length = 0;
    window._markers = [];
    window.addMarkers(window.markers);
    if (window.markers.length) {
      var b = L.latLngBounds(window.markers.map(function (m) { return [m.latlng.lat, m.latlng.lng]; }));
      window.map.fitBounds(b, { maxZoom: 14 });
    }
    window.renderProperty();
  }

  function init() {
    var form = document.querySelector('form.spproperty-search');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var c = read(form);
      if (inPlace()) { applyFilter(c); return; }
      var qs = Object.keys(c).map(function (k) { return k + '=' + encodeURIComponent(c[k]); }).join('&');
      location.href = ROOT + MAP_PAGE + (qs ? '?' + qs : '');
    }, true);
    if (inPlace() && location.search) {
      var q = new URLSearchParams(location.search), c = {};
      FIELDS.forEach(function (n) {
        if (q.get(n) && form.elements[n]) { form.elements[n].value = q.get(n); c[n] = q.get(n); }
      });
      if (jQuery.fn.niceSelect) jQuery('select.sp-select').niceSelect('update');
      if (Object.keys(c).length) applyFilter(c);
    }
  }

  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
