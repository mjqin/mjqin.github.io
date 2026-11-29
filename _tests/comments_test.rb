require "minitest/autorun"
require "jekyll"
require "jekyll-paginate"

class CommentsTest < Minitest::Test
  def setup
    root = File.expand_path("..", __dir__)
    config = Jekyll.configuration(
      "source" => root,
      "destination" => File.join(root, "_site"),
      "config" => File.join(root, "_config.yml"),
      "disable_disk_cache" => true,
      "quiet" => true
    )
    @site = Jekyll::Site.new(config)
    @site.reset
    @site.read
    @post = @site.posts.docs.first
  end

  def render
    @site.generate
    @site.render
  end

  def test_comments_render_on_posts_and_guestbook_only
    render
    guestbook = @site.pages.find { |page| page.url == "/guestbook/" }
    about = @site.pages.find { |page| page.url == "/about/" }

    [@post.output, guestbook.output].each do |html|
      assert_equal 1, html.scan('src="https://giscus.app/client.js"').size
      assert_includes html, 'data-mapping="pathname"'
      assert_includes html, "data-repo-id=\"#{@site.config["giscus"]["repo_id"]}\""
    end
    refute_includes about.output, 'src="https://giscus.app/client.js"'
  end

  def test_posts_can_disable_comments
    @post.data["comments"] = false
    render

    refute_includes @post.output, 'src="https://giscus.app/client.js"'
    refute_includes @post.output, 'class="comments"'
  end

  def test_incomplete_configuration_shows_an_error
    @site.config["giscus"]["category_id"] = nil
    render

    assert_includes @post.output, "评论系统尚未完成配置。"
    refute_includes @post.output, 'src="https://giscus.app/client.js"'
  end
end
