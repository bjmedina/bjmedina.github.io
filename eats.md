---
layout: default
title: eats
permalink: /eats/
guide: true
---

<div class="page-wrap">

<h1 class="sec">Eats</h1>

<details class="eats-section" open>
<summary>Coffee shops</summary>

<p class="section-note">These either I like a lot, or got me through my Ph.D.</p>

<div id="guide-map"></div>

{%- assign places = site.data.places -%}

{%- assign cities = "" -%}
{%- for p in places -%}
  {%- unless cities contains p.city -%}
    {%- assign cities = cities | append: p.city | append: "|" -%}
  {%- endunless -%}
{%- endfor -%}
{%- assign cities = cities | split: "|" -%}

{%- for city in cities -%}
<h3 class="sub">{{ city }}</h3>
<ul class="guide-list">
  {%- for p in places -%}
    {%- if p.city == city -%}
    <li data-lat="{{ p.lat }}" data-lon="{{ p.lon }}" data-name="{{ p.name | escape }}">
      <div class="place-head">
        {%- if p.url -%}
          <a class="place-name" href="{{ p.url }}" target="_blank" rel="noopener">{{ p.name }}</a>
        {%- else -%}
          <a class="place-name" href="https://www.google.com/maps/search/?api=1&query={{ p.name | url_encode }}%20{{ p.lat }}%2C{{ p.lon }}" target="_blank" rel="noopener">{{ p.name }}</a>
        {%- endif -%}
        {%- if p.type %}<span class="place-type">{{ p.type | downcase }}</span>{% endif -%}
      </div>
      {%- if p.neighborhood or p.rating -%}
      <div class="place-sub">
        {%- if p.neighborhood %}{{ p.neighborhood | downcase }}{% endif -%}
        {%- if p.rating %}{% if p.neighborhood %} · {% endif %}{{ p.rating }}/5{% endif -%}
      </div>
      {%- endif -%}
      {%- if p.note %}<div class="place-note">{{ p.note }}</div>{% endif -%}
    </li>
    {%- endif -%}
  {%- endfor -%}
</ul>
{%- endfor -%}

</details>

<details class="eats-section" open>
<summary>Recipes</summary>

{%- assign groups = "" -%}
{%- for r in site.data.recipes -%}
  {%- unless groups contains r.group -%}
    {%- assign groups = groups | append: r.group | append: "|" -%}
  {%- endunless -%}
{%- endfor -%}
{%- assign groups = groups | split: "|" -%}

{%- for group in groups -%}
<h3 class="sub">{{ group }}</h3>
{%- for r in site.data.recipes -%}
  {%- if r.group == group -%}
<details class="recipe" id="{{ r.slug }}">
  <summary>
    <span class="recipe-title">{{ r.title }}</span>
    {%- if r.serves %}<span class="recipe-serves">{{ r.serves }}</span>{% endif -%}
  </summary>
  <div class="recipe-body">
    <div class="recipe-ingredients">
      {%- for grp in r.ingredients -%}
      <h4 class="ing-heading">{{ grp.heading }}</h4>
      <ul>
        {%- for item in grp.items -%}
        <li>{{ item }}</li>
        {%- endfor -%}
      </ul>
      {%- endfor -%}
    </div>
    <ol class="recipe-steps">
      {%- for step in r.steps -%}
      <li>{{ step }}</li>
      {%- endfor -%}
    </ol>
  </div>
</details>
  {%- endif -%}
{%- endfor -%}
{%- endfor -%}

</details>

</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    // open any ancestor <details> of the anchored element, then scroll to it.
    if (location.hash) {
      try {
        var target = document.querySelector(location.hash);
        if (target) {
          var node = target;
          while (node) {
            if (node.tagName === 'DETAILS') node.open = true;
            node = node.parentElement;
          }
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      } catch (e) {}
    }

    if (typeof L === 'undefined') return;
    var mapEl = document.getElementById('guide-map');
    if (!mapEl) return;

    var items = document.querySelectorAll('.guide-list li[data-lat]');
    if (items.length === 0) return;

    var map = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer('https://api.maptiler.com/maps/bright-v2/{z}/{x}/{y}{r}.png?key={{ site.maptiler_key }}', {
      attribution: '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      maxZoom: 19,
      tileSize: 512,
      zoomOffset: -1,
      crossOrigin: true
    }).addTo(map);

    var markers = [];
    items.forEach(function (li) {
      var lat = parseFloat(li.dataset.lat);
      var lon = parseFloat(li.dataset.lon);
      if (isNaN(lat) || isNaN(lon)) return;
      var m = L.marker([lat, lon]).addTo(map).bindPopup(li.dataset.name);
      markers.push(m);
      li.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        map.setView([lat, lon], Math.max(map.getZoom(), 14));
        m.openPopup();
      });
    });

    if (markers.length > 0) {
      map.fitBounds(L.featureGroup(markers).getBounds().pad(0.25));
    } else {
      map.setView([42.37, -71.11], 12);
    }

    // if the map container was initialized while inside a closed <details>,
    // leaflet measures it as 0×0 and tiles never load. re-size it whenever
    // any ancestor <details> toggles open.
    document.querySelectorAll('details').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) setTimeout(function () { map.invalidateSize(); }, 50);
      });
    });
  });
</script>
