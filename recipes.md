---
layout: recipe-site
title: recipes
permalink: /recipes/
recipe_site: true
---

<div class="rs-wrap rs-index">

  <p class="rs-kicker">a little cookbook</p>
  <h1 class="rs-display rs-index-display">What I've been cooking.</h1>
  <p class="rs-deck">Recipes I write up when friends ask for them. Scaled to four people. The <i>why</i> is baked into the steps.</p>

  {%- assign recipes = site.recipes | sort: "order" -%}

  <div class="rs-card-grid">
    {%- for r in recipes -%}
    <a class="rs-card" href="{{ r.url | relative_url }}">
      <h2 class="rs-card-title">{{ r.title }}</h2>
      {%- if r.serves %}<div class="rs-card-meta">Serves {{ r.serves }}</div>{% endif -%}
      {%- if r.deck %}<p class="rs-card-deck">{{ r.deck }}</p>{% endif -%}
    </a>
    {%- endfor -%}
  </div>

</div>
