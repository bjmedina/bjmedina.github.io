---
layout: default
title: research
permalink: /research/
---

<div class="page-wrap">

{% assign sorted = site.publications | sort: "date" | reverse %}

<h1 class="sec">Research</h1>

<h3 class="sub">Papers</h3>
{%- for pub in sorted -%}
  {%- if pub.paper -%}{% include pub_entry.html pub=pub %}{%- endif -%}
{%- endfor -%}

<h3 class="sub">Presentations</h3>
{%- for pub in sorted -%}
  {%- if pub.presentation -%}{% include pub_entry.html pub=pub %}{%- endif -%}
{%- endfor -%}

</div>
