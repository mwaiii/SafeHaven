---
---
window.publication = {home: {{ site.data.homepage | jsonify }}, entries:[
{% assign entries = site.reports | concat: site.leaders | concat: site.lessons | concat: site.activities %}
{% for item in entries %}{% if item.published == true %}
{slug:{{ item.url | remove: '/' | jsonify }}, kind:{{ item.collection | jsonify }},
title:{{ item.title | jsonify }},
summary:{{ item.summary | jsonify }},
issued:{{ item.issued | jsonify }},
region:{{ item.region | jsonify }},
topic:{{ item.topic | jsonify }},
category:{{ item.category | jsonify }},
theme:{{ item.theme | jsonify }},
photo:{{ item.photo | jsonify }},
location:{{ item.location | jsonify }},
featured:{{ item.featured | jsonify }},
related:{{ item.related | jsonify }},
audience:{{ item.audience | jsonify }},
duration:{{ item.duration | jsonify }},
materials:{{ item.materials | jsonify }},
cost:{{ item.cost | jsonify }}},
{% endif %}{% endfor %}
]};
