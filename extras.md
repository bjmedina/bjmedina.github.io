---
layout: default
title: extras
permalink: /extras/
---

<div class="page-wrap">

<h1 class="sec">Extras</h1>

<h3 class="sub">Cool stuff with me in it</h3>

<ul class="art-list">
{%- for post in site.posts -%}
  {%- if post.categories contains "Academic" -%}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
  </li>
  {%- endif -%}
{%- endfor -%}
</ul>

<h3 class="sub">Radio · Brain Waves on WMBR</h3>

<ul class="art-list">
{%- for post in site.categories.music -%}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
  </li>
{%- endfor -%}
</ul>

<h3 class="sub">Writing &amp; photography</h3>

<ul class="art-list">
{%- for post in site.categories.Personal -%}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
  </li>
{%- endfor -%}
</ul>

</div>
