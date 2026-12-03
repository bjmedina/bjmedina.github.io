---
layout: default
title: art
permalink: /art/
---

<div class="page-wrap">

<h1 class="sec">Art</h1>

<section id="music" class="art-section">
  <h3 class="sub">Music</h3>

  {%- if site.data.sax_clips and site.data.sax_clips.size > 0 -%}

    {%- assign gigs = site.data.sax_clips | sort: "date" | reverse -%}

    {%- assign years = "" -%}
    {%- for gig in gigs -%}
      {%- assign y = gig.date | date: "%Y" -%}
      {%- unless years contains y -%}{%- assign years = years | append: y | append: "," -%}{%- endunless -%}
    {%- endfor -%}
    {%- assign years = years | split: "," -%}

    <div class="music-filters" id="music-filters">
      <button type="button" class="music-filter is-active" data-year="all">all</button>
      {%- for y in years -%}
      <button type="button" class="music-filter" data-year="{{ y }}">{{ y }}</button>
      {%- endfor -%}
    </div>

    {%- for gig in gigs -%}
    <div class="row gig-row" data-year="{{ gig.date | date: '%Y' }}">
      <div class="tag">
        <span class="venue">{{ gig.venue }}</span>
        {%- if gig.date %}<span class="year">{{ gig.date | date: "%b '%y" | downcase }}</span>{% endif -%}
      </div>
      <div class="body">
        {%- if gig.meta %}<div class="gig-meta">{{ gig.meta }}</div>{% endif -%}
        {%- for clip in gig.clips -%}
        <div class="clip-item">
          <div class="title">{{ clip.title }}</div>
          {%- if clip.note %}<div class="note">{{ clip.note }}</div>{% endif -%}
          <div class="performance-media">
            <iframe
              src="https://www.youtube.com/embed/{{ clip.video }}?start={{ clip.start | default: 0 }}{% if clip.end %}&amp;end={{ clip.end }}{% endif %}"
              title="{{ clip.title | escape }}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
          </div>
        </div>
        {%- endfor -%}
      </div>
    </div>
    {%- endfor -%}

  {%- endif -%}
</section>

<section id="radio" class="art-section">
  <h3 class="sub">Radio · Brain Waves on WMBR</h3>
  <ul class="art-list">
    {%- for post in site.categories.music -%}
    <li>
      <a href="{{ site.baseurl }}{{ post.url }}">{{ post.title }}</a>
      <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
    </li>
    {%- endfor -%}
  </ul>
</section>

<section id="writing" class="art-section">
  <h3 class="sub">Writing</h3>
  <ul class="art-list">
    {%- for post in site.categories.Personal -%}
    <li>
      <a href="{{ site.baseurl }}{{ post.url }}">{{ post.title }}</a>
      <span class="art-date">{{ post.date | date: "%b %-d, %Y" | downcase }}</span>
    </li>
    {%- endfor -%}
  </ul>
</section>

</div>
