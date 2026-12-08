# Apex Garage

A fictional GT-01 coupe configurator paired with an interactive HTML5 display ad. Pick a paint swatch in the ad, open the garage, and the same finish is waiting on the car. Try a different wheel design to see how the build changes.

## Run locally

For a quick Mac preview, open `ad/index.html` in a browser and follow **Build your GT-01**. For HTTP testing, start a static server from the project directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Start with the [display ad](http://localhost:8000/ad/), or open the [configurator](http://localhost:8000/) directly. The site uses HTML, CSS, JavaScript, and original SVG vehicle artwork. There are no package dependencies or build steps.

## Try the handoff

Select blue in the ad, follow its call to action, and check that the configurator opens with blue selected. Both choices can also travel in a URL, as in [a blue GT-01 with mesh wheels](http://localhost:8000/?paint=blue&wheels=mesh).

| Parameter | Supported values |
| --- | --- |
| `paint` | `silver`, `blue`, `red` |
| `wheels` | `sport`, `mesh` |

The ad is a portfolio demo designed for a 300 × 250 px placement. Its click-through opens the configurator at the project root. A publisher would supply the final placement, file-size limit, asset packaging rules, and click-tracking specification for a live campaign.

## Publish after review

Once the code and public release are approved, push the reviewed commit with `git push -u origin main`. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, and save. After the deployment succeeds, open the Pages URL shown in Settings. Test the ad at `ad/` under that same URL and confirm the selected finish survives the click-through.
