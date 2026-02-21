# UI Architecture SOP

## Goal
Build a modern, minimalistic portfolio with an iOS 26 Liquid Glass aesthetic that reads data from `data.json` and displays it using smooth animations.

## Inputs
- `data.json` (Structured resume data)
- `image.png` (Hero image, Spider-Man)

## Technical Stack
- Vanilla HTML5 (Semantic structure)
- Vanilla CSS3 (Custom properties for Liquid Glass, Flexbox/Grid for layout, Keyframes for animations)
- Vanilla JavaScript (DOM manipulation to bind data from `data.json` to HTML elements)

## UI Guidelines (Liquid Glass)
- **Background:** Deep, rich background (e.g., dark metallic or deep space vibrant gradients).
- **Glass Panels:** 
  - `background: rgba(255, 255, 255, 0.05)`
  - `backdrop-filter: blur(20px) saturate(150%)`
  - `border: 1px solid rgba(255, 255, 255, 0.1)`
  - `box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3)`
  - `border-radius: 24px`
- **Typography:** San Francisco (SF Pro) or Inter. Clean, white/off-white text with readable contrast.
- **Animations:** 
  - Smooth fade-up on scroll (`IntersectionObserver`).
  - Hover states on glass panels that slightly increase brightness and lift (`transform: translateY(-2px)`).
  - Floating effect on the hero image.
  - **Accordion Sections:** Experience, Skills, Education, and Certifications panels start collapsed. When clicked, they smoothly expand. Hovering over a collapsed panel triggers a Liquid Glass shine effect.

## Data Binding Logic (Layer 2 & 3 equivalent for frontend)
1. `index.html` loads empty semantic containers with specific `id` attributes.
2. `js/app.js` fetches `data.json` on `DOMContentLoaded`.
3. JavaScript parses the JSON and populates the DOM elements.
4. JavaScript initializes the `IntersectionObserver` for scroll animations once the DOM is populated.
5. JavaScript attaches `click` event listeners to the `.panel-header` of each section to toggle an `.expanded` class, smoothly revealing the inner content via CSS grid/max-height transitions.

## Edge Cases
- If `data.json` fails to fetch, display a graceful fallback error state inside the main glass panel.
- If `image.png` fails to load, the UI should still render correctly without breaking the grid.

## The Golden Rule
If the data structure in `data.json` changes, update this SOP and `gemini.md` before updating `js/app.js` or `index.html`.
