---
layout: base.njk
title: null
description: River Lee - Multidisciplinary Artist
templateEngineOverride: njk
eleventyNavigation:
  key: Home
---

<section class="wrap hero">
  <div class="hero-top">
    <span class="label status"><span class="status-dot" aria-hidden="true"></span>Accepting manuscripts · memoir, CNF &amp; fiction</span>
    <span class="label">Montréal, QC</span>
  </div>
  <h1 class="hero-name"><span class="line"><span>River</span></span> <span class="line"><span><em>Lee</em></span></span></h1>
  <div class="hero-row">
    <p class="hero-intro">Multidisciplinary Artist: Writer &amp; Musician.<br>Works independently as an editor.</p>
    <div class="hero-ctas">
      <a class="pill pill-solid" href="/portfolio/">Read my work</a>
      <a class="pill" href="/services/">Work with me</a>
    </div>
  </div>
  <figure class="hero-photo">
    <picture>
      <source type="image/avif" media="(max-width: 40em)" sizes="calc(100vw - 32px)"
              srcset="/img/hero/plateau-sq-600.avif 600w, /img/hero/plateau-sq-800.avif 800w, /img/hero/plateau-sq-1000.avif 1000w">
      <source type="image/webp" media="(max-width: 40em)" sizes="calc(100vw - 32px)"
              srcset="/img/hero/plateau-sq-600.webp 600w, /img/hero/plateau-sq-800.webp 800w, /img/hero/plateau-sq-1000.webp 1000w">
      <source type="image/avif" sizes="(min-width: 90em) 1328px, 92vw"
              srcset="/img/hero/plateau-800.avif 800w, /img/hero/plateau-1200.avif 1200w, /img/hero/plateau-1600.avif 1600w, /img/hero/plateau-2000.avif 2000w">
      <source type="image/webp" sizes="(min-width: 90em) 1328px, 92vw"
              srcset="/img/hero/plateau-800.webp 800w, /img/hero/plateau-1200.webp 1200w, /img/hero/plateau-1600.webp 1600w, /img/hero/plateau-2000.webp 2000w">
      <img src="/img/hero/plateau-1600.jpg" width="1600" height="800" alt="Spiral staircases on Montreal's Plateau" fetchpriority="high">
    </picture>
    <figcaption>Photo by <a href="https://unsplash.com/photos/x_CEJ7kn4w4" rel="noopener">the Bialons</a></figcaption>
  </figure>
</section>

{% set outlets = ["SQUID Literary & Arts Magazine", "Read Quebec", "Montreal Review of Books", "The Miramichi Reader", "The British Columbia Review", "On the Run"] %}

<section class="published" aria-label="Published in {{ outlets | join(', ') }}">
  <div class="wrap published-head">
    <span class="label">Published in</span>
    <button class="label marquee-toggle" type="button" data-marquee-toggle hidden>Pause</button>
  </div>
  <div class="marquee" data-marquee>
    <div class="marquee-track" aria-hidden="true">
      {# Four passes = two identical halves of two sets each; the -50% loop needs each half wider than the screen. #}
      {% for pass in [1, 2, 3, 4] %}{% for o in outlets %}<span{% if pass > 1 %} class="marquee-dup"{% endif %}>{{ o }}<i>✦</i></span>{% endfor %}{% endfor %}
    </div>
  </div>
</section>

<section class="wrap">
  <div class="section-head"><span class="label">What I do</span><h2>Writing, Editing &amp; Community</h2></div>
  <ul class="rows">
    <li><a href="/portfolio/"><span class="rows-k">Writing</span><span class="rows-t">Reviews, essays &amp; fiction</span><span class="rows-d">Literary journalism, book reviews, and short fiction.</span><span class="rows-arrow" aria-hidden="true">→</span></a></li>
    <li><a href="/services/"><span class="rows-k">Services</span><span class="rows-t">Editing &amp; workshops</span><span class="rows-d">Developmental editing for memoir, CNF, and fiction.</span><span class="rows-arrow" aria-hidden="true">→</span></a></li>
    <li><a href="https://sundropmtl.ca" rel="noopener"><span class="rows-k">Music &amp; events</span><span class="rows-t">SUNDROP live music events</span><span class="rows-d">A community platform for Montreal musicians.</span><span class="rows-arrow" aria-hidden="true">→</span></a></li>
  </ul>
</section>

<section class="wrap">
  <div class="section-head"><span class="label">About</span><h2>Short Bio</h2></div>
  <div class="about-strip">
    <figure>
      <picture>
        <source type="image/avif" sizes="(max-width: 51em) 60vw, 22vw" srcset="/img/portrait-720.avif 720w, /img/portrait-1440.avif 1440w">
        <source type="image/webp" sizes="(max-width: 51em) 60vw, 22vw" srcset="/img/portrait-720.webp 720w, /img/portrait-1440.webp 1440w">
        <img src="/img/portrait-720.jpg" width="720" height="760" alt="Portrait of Brooke Lee" loading="lazy">
      </picture>
    </figure>
    <div class="about-text">
      <p class="about-lede">Brooke Lee is a Canadian QWOC writer and musician based in Montreal.</p>
      <p class="about-lede">She spotlights prose, songs, and the people around them.</p>
      <div><a class="pill" href="/about/">Full bio →</a></div>
    </div>

  </div>
</section>

<section class="wrap">
  <div class="section-head"><span class="label">Selected writing</span><h2>Writing Portfolio</h2></div>
  {% set pieces = writing.slice(0, 4) %}
  {% include "writing-list.njk" %}
  <div class="more"><a class="pill" href="/portfolio/">All writing →</a></div>
</section>
