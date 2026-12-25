# Rangshala Kathak website

Live address: https://www.rangshalakathak.com

- `site/` holds the finished pages. Netlify publishes this folder.
- `source/` holds the text, styles, photos and video the pages are made from. After a change, run `python3 source/build.py` (needs Python 3 and Pillow) and commit both folders. `home.html`, `home.css` and `home.js` are the approved homepage design; `tohtml.py` made them from the design file.
- Each commit to `main` is a live deploy and uses 15 of the 300 monthly Netlify credits. Work on a branch and merge once.
- `netlify.toml` tells Netlify which folder to publish.

Trial requests arrive through Netlify Forms, under the form name `trial`. No enquiry or student data belongs in this repository.
