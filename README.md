# Paul Loeb’s recording studio

The files in `site/` serve [paulloeb.net](https://paulloeb.net/) directly.

## Preview and verify

Run `python3 -m http.server 8000 --directory site` and open [the local preview](http://localhost:8000/). With Node.js 22, run `node --test` to verify the release files and Analytics configuration. There are no packages to install or files to build.

## Deploy

The Cloudflare Pages project is `paulloeb`, with `main` as its production branch. Use an authenticated Wrangler session for the account that owns the `paulloeb.net` zone.

Run `node --test` before deployment. To preview a change, run `wrangler pages deploy site --project-name paulloeb --branch preview`. After checking the preview, run `wrangler pages deploy site --project-name paulloeb --branch main --commit-hash REVISION` with the immutable Git revision you verified.

Check both site hostnames, the social image and robots file, and the redirects from loebnet.com and paulericloeb.com.

## Analytics

Google Analytics collects pageviews and `studio_*` events on the public site. The Events report shows which studio areas visitors open and which interactions they use. Events for selections and links include the public item label in `studio_item`. Local previews skip collection.

## Legacy links

Keep the redirects in `site/_redirects` with the static site. The music archive
also has static track pages and a Pages Function for the old
`/dl/index.php?page_id=81` format and track search. The track pages preserve
the credits. The original WordPress download forms were unavailable at migration.

After deploying, check `/dl/`, `/dl/hello/`, `/dl/index.php?page_id=81`,
`/dl/after-math-free-download/`, `/now/`, `/madworld/`, `/confirm/`, and
`/thanks/`.
