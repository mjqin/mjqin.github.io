---
title: 标签
layout: page
---

<div id="tag_cloud" class="tag-cloud">
{% for tag in site.tags %}
  <a href="#{{ tag[0] | uri_escape }}" title="{{ tag[0] | escape }}">{{ tag[0] | escape }}</a>
{% endfor %}
</div>

<ul class="listing2">
{% for tag in site.tags %}
  <li class="listing-seperator" id="{{ tag[0] | escape }}">{{ tag[0] | escape }}</li>
  {% for post in tag[1] %}
  <li class="listing-item">
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%Y-%m-%d' }}</time>
    <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
  </li>
  {% endfor %}
{% endfor %}
</ul>
