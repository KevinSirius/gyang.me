---
layout: default
title: Archive
---

# Archive

<br />
## Browse all posts by month and year.

{% assign visible_posts = site.posts | where_exp: "post", "post.hidden != true" %}
{% assign postsByYearMonth = visible_posts | group_by_exp: "post", "post.date | date: '%B %Y'" %}
{% for yearMonth in postsByYearMonth %}
  <h2>{{ yearMonth.name }}</h2>
  <ul>
    {% for post in yearMonth.items %}
      <li data-lang="{{ post.lang }}"><a href="{{ post.url }}">{{ post.title }}</a></li>
    {% endfor %}
  </ul>
{% endfor %}

<br />

## Browse all posts by language.

{% assign postsByLanguage = visible_posts | group_by_exp: "post", "post.lang"%}
{% for language in postsByLanguage %}
  <div data-lang="{{ language.name }}">
  <h2> {{ language.name }}</h2>
  <ul>
    {% for post in language.items %}
      <li><a href="{{ post.url}}">{{ post.title }}</a></li>
    {% endfor %}
  </ul>
  </div>
{% endfor %}

