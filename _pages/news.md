---
layout: academic
title: News
permalink: /news/
---

<section class="news">
  <div class="section-head"><h1>News</h1></div>
  {% assign updates = site.news | sort: 'date' | reverse %}
  {% for update in updates %}
  <article class="dated">
    <time datetime="{{ update.date | date: '%Y-%m-%d' }}">{{ update.date | date: '%b %Y' }}</time>
    <div>{{ update.content }}</div>
  </article>
  {% endfor %}
</section>
