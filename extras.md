---
layout: default
title: extras
permalink: /extras/
categories: Experience
---

<div class="page-wrap">

<h1 class="sec">Extras</h1>

<h3 class="sub">Cool stuff with me in it</h3>

<ul class="art-list">
  {%- for post in site.categories.Academic -%}
  <li>
    <a href="{{ site.baseurl }}{{ post.url }}">{{ post.title }}</a>
    <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
  </li>
  {%- endfor -%}
</ul>

</div>
