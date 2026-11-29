{% if site.duoshuo %}
	{% if page.thread %}
	<div class="ds-thread" data-thread-key="{{ page.thread | escape }}" data-url="{{ page.url | absolute_url | escape }}" data-title="{{ page.title | escape }}"></div>
	{% else %}
	<div class="ds-thread"></div>
	{% endif %}	
	<script type="text/javascript">
	var duoshuoQuery = {short_name:{{ site.duoshuo | jsonify }}};
	(function() {
		var ds = document.createElement('script');
		ds.type = 'text/javascript';ds.async = true;
		ds.src = 'https://static.duoshuo.com/embed.js';
		ds.charset = 'UTF-8';
		(document.getElementsByTagName('head')[0] 
		|| document.getElementsByTagName('body')[0]).appendChild(ds);
	})();
	</script>
{% endif %}