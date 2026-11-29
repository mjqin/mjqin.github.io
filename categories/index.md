---
title: 分类
layout: page
---

<div id="tag_cloud" class="tag-cloud">
{% for cat in site.categories %}
  <a href="#{{ cat[0] | uri_escape }}" title="{{ cat[0] | escape }}">{{ cat[0] | escape }} ({{ cat[1].size }})</a>
{% endfor %}
</div>

<ul class="listing2">
{% for cat in site.categories %}
  <li class="listing-seperator" id="{{ cat[0] | escape }}">{{ cat[0] | escape }}</li>
  {% for post in cat[1] %}
  <li class="listing-item">
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%Y-%m-%d' }}</time>
    <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
  </li>
  {% endfor %}
{% endfor %}
</ul>
