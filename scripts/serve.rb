#!/usr/bin/env ruby
# Run the same Jekyll stack used by GitHub Pages locally.
Dir.chdir(File.expand_path("..", __dir__))
exec("bundle", "exec", "jekyll", "serve", "--livereload")
