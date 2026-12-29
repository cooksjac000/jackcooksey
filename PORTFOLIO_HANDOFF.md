# Portfolio handoff

The landing page in [index.html](index.html) links to eight case studies. The homepage hero and all eight project covers have registered wireframes. The site uses plain HTML, [portfolio.css](assets/css/portfolio.css), and [portfolio.js](assets/js/portfolio.js). GitHub Pages publishes the root of `main` at [the portfolio URL](https://cooksjac000.github.io/jackcooksey/).

## Landing page decisions

- Keep the black background, wide hero, asymmetric photo grid, bracketed labels, and minimal contact footer. On hover or keyboard focus, the project title is the only text shown over the photo. Touch devices show project titles without requiring a hover.
- Photo color is preserved at rest. On hover, a 4.5% zoom, translucent gray shading, and faint drafting grid sit behind the blue wireframe.
- Photos reveal from left to right in **700 ms** once decoded. The large name types at 96 ms per character and small labels at 42 ms. The wireframe uses the pre-experiment staged draw, about **2.55 seconds** from the first edge through the last hardware detail. Keep these three timings independent. Reduced-motion users get complete photos and static overlays.
- Keep photo and SVG inside the same `.photo-plane`. It supplies a single crop and aspect ratio. The parent `.art` applies the zoom to both. Match the wireframe viewBox to the source photo aspect ratio and keep `preserveAspectRatio="none"` on the SVG. Inline paths use `pathLength="1"`; CSS stages the main edges, seams, depth, and hardware.

## Wireframe method to carry forward

1. Start with the actual cover source at its native resolution. Use fitted primitives for plates, arcs, hubs, and repeated hardware. Register their endpoints to visible landmarks on the uncropped photo or CAD render, then check the result at the displayed crop. Match the native viewBox and aspect ratio when replacing a cover.
2. Use manual tracing for distinct contours and junctions. Use edge gradients and material transitions to locate seams when they describe a real part. Break long curves into shorter segments with anchors on the source edge. Follow the visible silhouette, then add only the depth and hardware that help distinguish the parts.
3. Stop lines at joints and occlusions. Give silhouettes and major joints stronger strokes, with mounting details and surface edges lighter. Check the drawing alone for plausible construction and over the photo for alignment and contrast. Keep people, scenery, and reflections outside the drawing.
4. Give the registered draft and cover source to an independent reviewer before making the final revision. Compare each review finding to the source. In this pass, Terra identified overlapping gripper and linkage lines, a duplicate hatch support, a lidar occlusion, and redundant tire and flange curves. Check the revised paths again in both views.

The production Comparator tile uses the selected fitted-primitive hybrid. The bottom-left comparison switcher and its five trial drawings have been removed. The [standalone Comparator SVG](images/comparator/comparator-wireframe.svg) is also available for review or reuse. QuokkaConnect's wireframe follows the existing logo. If the cover changes, register a new drawing to the approved artwork.

## Case study content

Audience is engineering recruiters in robotics, hardware, and defense-adjacent roles. Use factual copy and verified results. Jack Cooksey is studying Mechanical Engineering with honors at UT Austin, with expected graduation in December 2027. Keep the photo-first landing page as the established direction. Confirm final order and prominence with Jack once all eight projects have real images.

Case studies open with the brief and hero, followed by Problem, Solution, Challenges, and Learnings. Gekko closes with the public product reference to keep its content within the cleared account. Put verified results in concise stat blocks. Prefer short, silent project footage or a real CAD wireframe where supplied. Use labeled placeholders for missing assets and figures. Keep LinkedIn, GitHub, and email in the footer. Add Jack's approved résumé PDF as a download when confirmed. Omit street address, phone, skills lists, and About for now.

| Project | Content and assets to carry forward |
| --- | --- |
| FRC 9105 Technotalons | Founding member and captain. Armstrong and Synth, CAM/CNC, integration, and mentoring. 2023 Worlds attendance only, states in 2023 and 2024. Confirm team sizes and award wording. Photos and Synth clip are in the repo. |
| Comparator | 3 lb combat robot, team lead, $300 budget. 5th of 15, 2W–2L. Resume figures are 467 mph tip speed and 32 ft/s drivetrain speed. Explain the speed/torque tradeoff and connect it to Frameshift. Photos, prior CAD screenshots, and match clip are in the repo. An isometric view from the supplied STEP is on the case study. |
| ONA at Vaive Logistics | Use the title **ROS Programming Intern**. Cover the FastAPI-to-ROS interface, 20+ functions, simulation to hardware, and response time under 0.5 s. Existing ONA photos are available. |
| IGVC Autonomous Rover | Mechanical Team Lead. Cover the 15 lb FEA-verified payload, under-$500 student budget, and 60–80% reduction in camera sway. Leave competition placement out. The cover uses the color Ranger CAD rendering embedded on page 1 of the IGVC design report (459 × 569). The driving clip is on the case study. |
| Frameshift | 3 lb follow-up to Comparator. Explain the geared tangent drive and the weight tradeoffs. The supplied STEP render, photos, and two test clips are on the case study. Performance figures and the exact record are pending. Keep opponents unnamed. |
| G.R.I.E.V.O.U.S | Use the confirmed spelling and Aug 2025–Mar 2026 dates. Cover the 300+ Hz teleoperation loop, 17 actuators, three cameras, and task-specific episode counts. Existing photos and clips are available. The supplied training montage is on the case study. |
| Gekko at Yaskawa | Use only Jack's cleared resume-level account. The approved figures are 0.5 to 1.9 factor of safety, accuracy within 0.5 µm, and three laser-instrumented axes. The tile and case-study hero use the public SEMISTAR-GEKKO MD124D product image from Yaskawa News No. 331, p. 9. The publisher supplied a 585 × 591 robot-only image. The overlay is registered to that native image. |
| QuokkaConnect | Cover Austin social discovery and the distinct Demo Day organizer workflow. The 914 figure is reviewed catalog intake, and the 76% savings is against the AI matching baseline. Jack reported a $10/month median willingness to pay across 12 research participants. Keep that result separate from actual revenue or paid conversion. The discovery and organizer screenshots and walkthrough are placeholders. The organizer capture uses fictional data. |

## Items for owner review

- Approve the final project order and the résumé PDF to publish.
- Select the final QuokkaConnect screenshots and walkthrough. Its logo cover and wireframe are in place.
- Confirm Frameshift performance figures and match record, and any FRC team sizes or award wording before adding them to the case studies.

## Verify before publishing

1. Open `index.html` locally. Check a hard refresh, then hover and focus each project. Test both a wide desktop and a narrow side panel. The photo and drawing should share the same framing.
2. Inspect each overlay with the photo hidden. Look for disconnected details or geometry that fails to describe the hardware on its own.
3. Check on a touch viewport and with reduced motion enabled. Confirm existing links and any added media or resume downloads under the GitHub Pages repository base path.
