---
layout: default
title: eats
permalink: /eats/
guide: true
---

<div class="page-wrap">

<h1 class="sec">Eats</h1>

<a class="eats-xlink" href="/recipes/">
  <span class="eats-xlink-label">Recipes &rarr;</span>
  <span class="eats-xlink-sub">a little cookbook on a separate page</span>
</a>

<h3 class="sub">Coffee shops</h3>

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

</div>

<script>
  document.addEventListener('DOMContentLoaded', function () {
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
  });
</script>
