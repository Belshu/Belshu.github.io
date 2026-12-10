
#!/usr/bin/env bash

set -euo pipefail

cd /app

# Install dependencies
echo "Checking dependencies..."

bundle check || bundle install

npm install
npm run build

# Create temporary directory
EN_BUILD=$(mktemp -d)

trap 'rm -rf -- "$EN_BUILD"' EXIT

# Build Spanish version
echo "Building Spanish version..."

bundle exec jekyll build \
    --config _config.yml \
    --destination _site

# Build English version
echo "Building English version..."

bundle exec jekyll build \
    --config _config.yml,_config_en.yml \
    --destination "$EN_BUILD"

# Combine both versions
echo "Combining both versions..."

rm -rf -- _site/en
mkdir -p _site/en

cp -a "$EN_BUILD/." _site/en/

# Verify both versions
test -f _site/index.html
test -f _site/en/index.html

# Clean temporary directory
rm -rf -- "$EN_BUILD"
trap - EXIT

echo "========================================"
echo "Bilingual website successfully generated"
echo "Spanish: http://localhost:4000/"
echo "English: http://localhost:4000/en/"
echo "========================================"

# Start HTTP server without rebuilding Jekyll
exec bundle exec ruby -rwebrick -e '
  server = WEBrick::HTTPServer.new(
    Port: 4000,
    BindAddress: "0.0.0.0",
    DocumentRoot: File.expand_path("_site")
  )

  trap("INT") { server.shutdown }
  trap("TERM") { server.shutdown }

  server.start
'
