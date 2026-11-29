<section class="comments" aria-labelledby="comments-heading">
  <h2 id="comments-heading">评论</h2>
  {% if site.giscus.repo and site.giscus.repo_id and site.giscus.category and site.giscus.category_id %}
  <!-- Load after app.js so Giscus starts with the saved site theme. -->
  <script src="https://giscus.app/client.js"
          data-repo="{{ site.giscus.repo | escape }}"
          data-repo-id="{{ site.giscus.repo_id | escape }}"
          data-category="{{ site.giscus.category | escape }}"
          data-category-id="{{ site.giscus.category_id | escape }}"
          data-mapping="pathname"
          data-strict="1"
          data-reactions-enabled="1"
          data-emit-metadata="0"
          data-input-position="bottom"
          data-theme="dark"
          data-lang="zh-CN"
          data-loading="lazy"
          crossorigin="anonymous"
          defer></script>
  <p class="comments-error" role="status" hidden>评论加载失败，请检查网络连接后刷新页面。</p>
  <noscript>启用 JavaScript 后可查看评论。</noscript>
  {% else %}
  <p>评论系统尚未完成配置。</p>
  {% endif %}
</section>
