# FAI Real Estate, demo website

Farah El Toubeily and Ali Ibrahim, Lebanon (Instagram: faraheltoubeily). Static HTML, CSS and JavaScript, no build step. Open `index.html` or deploy the folder as it is.

## Real
The company name, both phone numbers, Instagram, areas (Beirut, Baabda, Yarzeh and beyond) and the four services come from her Instagram bio. The layout follows the Serop Kizirian site. "Will you be our client?" is adapted from her rose post. Every WhatsApp button goes to Farah's number (`wa` in data.js); the footer lists both numbers (`team`).

## Sample, replace before going live
- `pine` (panoramic duplex, Yarzeh) is a real home from the owner, with her photos and price. The other 15 homes, the 3 projects, every price and size, and all texts about them are invented.
- Photos are free stock photos from Unsplash and Pexels, collected from public GitHub projects that list them as such.

## Going live
1. Put the real listings in `assets/js/data.js` and their photos in `assets/img` (`id-1.webp`, `id-1-s.webp` for the small one).
2. In `data.js` set `demo: false` to hide the "sample" notes.
3. In `index.html` delete `<meta name="robots" content="noindex">` so Google can list the site.

## Files
- `assets/js/data.js` contact, listings, projects, in English and Arabic
- `assets/js/site.js` pages, search, forms, return calculator, and the opening
- `assets/css/site.css` design
- Fonts: Marcellus, Manrope, Noto Kufi Arabic, IBM Plex Sans Arabic (all SIL Open Font License)

### Photo sources
- `sky-1`: nazrulislambhat/nayab/public/images/hero-living.jpg
- `sky-2`: abdulrazzaq003/northline-estates/public/assets/dining.webp
- `sky-3`: abdulrazzaq003/northline-estates/public/assets/lounge.webp
- `sky-4`: kazitawaf2024-ux/aurevia-interiors-website/public/img/bedroom.jpg
- `sky-5`: CallMeSteph/atelier-studio/src/assets/images/projects/maison-ardoise/04.jpg
- `tree-1`: CallMeSteph/atelier-studio/src/assets/images/projects/eucalypt-house/01.jpg
- `tree-2`: CallMeSteph/atelier-studio/src/assets/images/projects/eucalypt-house/02.jpg
- `tree-3`: CallMeSteph/atelier-studio/src/assets/images/projects/eucalypt-house/03.jpg
- `tree-4`: CallMeSteph/atelier-studio/src/assets/images/projects/eucalypt-house/05.jpg
- `tree-5`: CallMeSteph/atelier-studio/src/assets/images/projects/eucalypt-house/04.jpg
- `tree-6`: CallMeSteph/atelier-studio/src/assets/images/projects/lantern-house/03.jpg
- `tree-7`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/phil-function.webp
- `tree-8`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/bedroom-2.webp
- `white-1`: CallMeSteph/atelier-studio/src/assets/images/projects/villa-calcare/02.jpg
- `white-2`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/living-1.webp
- `white-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/intro.webp
- `white-4`: Anuragchhaperwal/sg_website/public/images/slide-bath.webp
- `court-1`: CallMeSteph/atelier-studio/src/assets/images/home/hero.jpg
- `court-2`: CallMeSteph/atelier-studio/src/assets/images/services/residential.jpg
- `court-3`: CallMeSteph/atelier-studio/src/assets/images/projects/villa-calcare/04.jpg
- `court-4`: CallMeSteph/atelier-studio/src/assets/images/services/architecture.jpg
- `court-5`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/why-main.webp
- `court-6`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/detail-4.webp
- `court-7`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/phil-light.webp
- `hill-1`: abdulrazzaq003/northline-estates/public/assets/hero.webp
- `hill-2`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/living-3.webp
- `hill-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/bedroom-1.webp
- `terrace-1`: btbnweb-dev/KHURE-Resideence/public/img/res-c-1800.webp
- `terrace-2`: btbnweb-dev/KHURE-Resideence/public/img/lounge-1800.webp
- `terrace-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/bedroom-3.webp
- `terrace-4`: silasbarack/grand-axis-group/assets/apt-kitchen.webp
- `sursock-1`: ebuks247/verent-website/assets/photos/rooms/living-b.jpg
- `sursock-2`: btbnweb-dev/KHURE-Resideence/public/img/res-a-1800.webp
- `sursock-3`: ebuks247/verent-website/assets/photos/rooms/kitchen-b.jpg
- `sursock-4`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/svc-residential.webp
- `loft-1`: RobDiezz/forma-interiors/assets/images/hero-interior.jpg
- `loft-2`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/kitchen-1.webp
- `loft-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/bedroom-4.webp
- `loft-4`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/detail-2.webp
- `cove-1`: ebuks247/verent-website/assets/photos/rooms/living-e.jpg
- `cove-2`: nazrulislambhat/nayab/public/images/dining.jpg
- `cove-3`: btbnweb-dev/KHURE-Resideence/public/img/lobby-1800.webp
- `cove-4`: ebuks247/verent-website/assets/photos/rooms/bath-c.jpg
- `stone-1`: kazitawaf2024-ux/aurevia-interiors-website/public/img/timeless-living.jpg
- `stone-2`: nazrulislambhat/nayab/public/images/foyer.jpg
- `stone-3`: ebuks247/verent-website/assets/photos/rooms/dining-a.jpg
- `stone-4`: nazrulislambhat/nayab/public/images/bath.jpg
- `blue-1`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/svc-renovation.webp
- `blue-2`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/living-2.webp
- `blue-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/svc-kitchen.webp
- `blue-4`: ebuks247/verent-website/assets/photos/rooms/bath-a.jpg
- `garden-1`: CallMeSteph/atelier-studio/src/assets/images/projects/villa-calcare/01.jpg
- `garden-2`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/svc-planning.webp
- `garden-3`: nazrulislambhat/nayab/public/images/kitchen.jpg
- `garden-4`: silasbarack/grand-axis-group/assets/mais-bedroom.webp
- `garden-5`: CallMeSteph/atelier-studio/src/assets/images/projects/villa-calcare/05.jpg
- `sunset-1`: CallMeSteph/atelier-studio/src/assets/images/projects/ridge-pavilion/01.jpg
- `sunset-2`: CallMeSteph/atelier-studio/src/assets/images/projects/ridge-pavilion/03.jpg
- `sunset-3`: CallMeSteph/atelier-studio/src/assets/images/projects/ridge-pavilion/02.jpg
- `office-1`: silasbarack/grand-axis-group/assets/office-boardroom.webp
- `office-2`: silasbarack/grand-axis-group/assets/office-corridor.webp
- `office-3`: silasbarack/grand-axis-group/assets/selling-boardroom.webp
- `studio-1`: ebuks247/verent-website/assets/photos/rooms/living-c.jpg
- `studio-2`: ebuks247/verent-website/assets/photos/rooms/kitchen-c.jpg
- `studio-3`: ebuks247/verent-website/assets/photos/rooms/bed-b.jpg
- `quai-1`: btbnweb-dev/KHURE-Resideence/public/img/res-facade-1800.webp
- `quai-2`: btbnweb-dev/KHURE-Resideence/public/img/fitness-1800.webp
- `quai-3`: btbnweb-dev/KHURE-Resideence/public/img/parking-1800.webp
- `nine-1`: CallMeSteph/atelier-studio/src/assets/images/projects/lantern-house/01.jpg
- `nine-2`: CallMeSteph/atelier-studio/src/assets/images/projects/lantern-house/02.jpg
- `nine-3`: 142003rupeshkaushik-glitch/kohli-architects-and-interiors/assets/images/gallery/arch-3.webp
- `jardin-1`: btbnweb-dev/KHURE-Resideence/public/img/hero-1800.webp
- `jardin-2`: btbnweb-dev/KHURE-Resideence/public/img/courtyard-1800.webp
