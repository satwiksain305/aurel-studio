# Phase 2 visual direction

## Review refinements

The hero photo uses a translucent ivory gradient with 6px backdrop blur behind the text. The effect fades to the right on desktop and downward on mobile. The enquiry form uses a separate glass surface with 5px blur and a solid fallback. Keep input backgrounds nearly opaque. Consultation buttons use sage green. Pressing the header action adds a soft ring and 4.5% expansion. Room and project links lift 6px on hover or keyboard focus. Project arrows use pale olive on hover and deeper olive during a press. Reduced motion keeps colour feedback without movement. Mobile hero buttons have a 48px minimum height.

Aurel Studio · “Spaces designed around you.”

Hero headline — “Make room for the life you love.”

Use warm architectural editorial compositions with natural light, inviting interior photography and generous space. Let rooms suggest everyday life. Avoid repetitive calls to action, generic software card grids and constant motion. The approved homepage reference and later owner reviews guide layout, crops, spacing and scale.

| CSS token | Value | Proposed role |
|---|---|---|
| --ivory | #F5F2EB | Main surface |
| --charcoal | #252722 | Text |
| --warm-taupe | #A69A86 | Decoration |
| --muted-olive | #68715B | Accent |
| --sand | #D8C7B2 | Secondary surface |
| --font-heading | Cormorant Garamond | Headings |
| --font-body | Manrope | Body and controls |

Map to semantic surface, text, action and focus tokens. Check contrast including overlays. Limit font weights, use Next.js font loading and supply fallbacks. Record origin and commercial redistribution permissions for licensed stock and AI imagery. Supply dimensions, responsive sizes and descriptive alt text. Use empty alt for decoration. Prioritize the hero and lazy-load offscreen images.

Design mobile first through tablet, laptop and desktop. Use semantic headings, skip navigation, visible focus, labelled controls and keyboard-operable menus and FAQ buttons with expanded state. Contain modal focus, support Escape and restore focus on close. Label previous, next and close icons. Keep content visible without animation and respect reduced motion and native scrolling.

## Phase 2 implementation

Global tokens and shared controls live in src/app/globals.css. Section layouts are in home.css. The 88% desktop container caps at 1430px. A compact menu appears through 960px. Through 760px the hero stacks copy above photography and forms use one column. The room rail uses native scroll snap with visible controls. The display face uses weight 600 and buttons use Manrope 750.

## Phase 5 refinements

Use sage (#50674b) for primary actions and dark sage (#3e553b) for hover. Reserve olive for icons and small accents. Use #837665 for field edges against cream. Check overlay legibility after every photo replacement. Keep the hero borderless with a single Explore Projects action. Use the same serif family on portfolio and related project titles. Give a lone related project its own split layout on large screens.

The compact menu has its own vertical scroll area on short screens. The mobile footer pairs quick links with services. The active desktop underline waits 900 ms after leaving the navigation group. Reduced motion removes its travel, card movement and smooth scroll effects.
