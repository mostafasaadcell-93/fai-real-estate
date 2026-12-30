# FAI Real Estate

Website for FAI Real Estate, Farah El Toubeily and Ali Ibrahim, Lebanon (Instagram: faraheltoubeily). Static HTML, CSS and JavaScript, no build step.

## Add a home
1. Put its photos in `assets/img` as `id-1.webp`, `id-2.webp`... (about 1500 px wide) and `id-1-s.webp`... (1000 px wide).
2. Add it at the top of `listings` in `assets/js/data.js`, with the text in English and Arabic. Rents are per month unless the home has `per: "year"`.
   No photos yet? Use `pics: 0`: the site shows a "Photos on request" panel and the WhatsApp button asks for photos.
3. Set its `area` to a location from `areas` in the same file. For a new location, add a line there first; `in` puts it inside a bigger one. The Area filter updates itself.
4. For a photo at the top of the home page, add it to `slides`.

The number strip and "All homes" appear from 4 homes, "Browse by area" from 2 areas, "New projects" once `projects` has one.

## Good to know
- The search box finds homes by any word in their title, place, details or description, in English and Arabic. New homes are searchable as soon as they are added.
- Every WhatsApp button goes to Farah's number (`wa` in data.js). The footer lists both numbers (`team`).
- `index.html` has `<meta name="robots" content="noindex">`. Delete that line when Google should list the site.
- Fonts: Marcellus, Manrope, Noto Kufi Arabic, IBM Plex Sans Arabic (all SIL Open Font License).
