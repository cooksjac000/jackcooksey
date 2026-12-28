# Portfolio handoff

The redesigned landing page is in [index.html](index.html). It uses plain HTML, [portfolio.css](assets/css/portfolio.css), and [portfolio.js](assets/js/portfolio.js). The four live tiles link to the original Comparator, G.R.I.E.V.O.U.S, FRC 9105, and ONA pages. Those case studies still need the redesign. The full portfolio will have eight project pages.

## Landing page decisions

- Keep the black background, wide hero, asymmetric photo grid, bracketed labels, and minimal contact footer. On hover or keyboard focus, the project title is the only text shown over the photo. Touch devices show project titles without requiring a hover.
- Photo color is preserved at rest. On hover, a 4.5% zoom, translucent gray shading, and faint drafting grid sit behind the blue wireframe.
- Photos reveal from left to right in **700 ms** once decoded. The large name types at 96 ms per character and small labels at 42 ms. The wireframe uses the pre-experiment staged draw, about **2.55 seconds** from the first edge through the last hardware detail. Keep these three timings independent. Reduced-motion users get complete photos and static overlays.
- Keep photo and SVG inside the same `.photo-plane`. It supplies a single crop and aspect ratio. The parent `.art` applies the zoom to both. Match the wireframe viewBox to the source photo aspect ratio and keep `preserveAspectRatio="none"` on the SVG. Inline paths use `pathLength="1"`; CSS stages the main edges, seams, depth, and hardware.

## Wireframe method to carry forward

**Use full-resolution photo registration as the baseline.** Comparator was the strongest trial because its plates, tires, mounting points, and armor sit on the actual photographed parts. Work from the uncropped source at 1080p-equivalent or higher. Mark visible anchors before authoring paths, and check the drawing alone and over the photo at the actual crop. Use smooth curves for formed surfaces and close-fitting, repeated geometry for hardware. Add a few rear edges and cross-sections where they explain how the part is assembled. Keep the drawings static at runtime, with people and scenery outside the linework.

The other trial emphasized inferred 3D geometry. The owner liked the industrial-robot hero from that trial, so preserve the articulated depth that gives it character. The downside was extra geometry on ONA and crowded meshes on G.R.I.E.V.O.U.S. The current pass keeps the useful depth cues and favors source anchors. If real CAD exports become available, use them as a stronger source for the project detail pages.

The owner's review ranked Comparator, then the hero, then ONA, with Armstrong and G.R.I.E.V.O.U.S. tied. Inspect these areas again before calling the artwork final:

| Photo | Review focus |
| --- | --- |
| Comparator | Check the photographed spinner stack and the exposed floor around the wheels. Keep the deck and armor registration as the benchmark. |
| Industrial robots | Preserve the articulated curves, cable loom, and joints. Check that small details stay on the castings at the wide crop. |
| ONA | Keep the raised hood faithful to the visible shell, return lip, and support. Avoid invented ribs and keep the fascia readable. |
| FRC 9105 | Chain plates should look linked. Check the three rows of holes against the shoulder tubing, and keep the Armstrong plate visible. |
| G.R.I.E.V.O.U.S. | Keep the camera mast, tray, arms, and grippers legible. Show only the rear edges needed to explain depth. |

## Finish the portfolio

Audience is engineering recruiters in robotics, hardware, and defense-adjacent roles. Use factual copy and verified results. Jack Cooksey is studying Mechanical Engineering with honors at UT Austin, with expected graduation in December 2027. Keep the photo-first landing page as the established direction. Confirm final order and prominence with Jack once all eight projects have real images.

For each case study, use five sections in this order: **Brief + hero**, **Problem**, **Solution**, **Challenges**, and **Learnings**. Put verified results in concise stat blocks. Prefer short, silent project footage or a real CAD wireframe where supplied. Use labeled placeholders for missing assets and figures. Keep LinkedIn, GitHub, and email in the footer. Add Jack's approved resume PDF as a download when confirmed. Omit street address, phone, skills lists, and About for now.

| Project | Content and assets to carry forward |
| --- | --- |
| FRC 9105 Technotalons | Founding member and captain. Armstrong and Synth, CAM/CNC, integration, and mentoring. 2023 Worlds attendance only, states in 2023 and 2024. Confirm team sizes and award wording. Photos and Synth clip are in the repo. |
| Comparator | 3 lb combat robot, team lead, $300 budget. 5th of 15, 2W–2L. Resume figures are 467 mph tip speed and 32 ft/s drivetrain speed. Explain the speed/torque tradeoff and connect it to Frameshift. Photos, prior CAD screenshots, and match clip are in the repo. Obtain the CAD export from Jack. |
| ONA at Vaive Logistics | Use the title **ROS Programming Intern**. Cover the FastAPI-to-ROS interface, 20+ functions, simulation to hardware, and response time under 0.5 s. Existing ONA photos are available. |
| IGVC Autonomous Rover | Mechanical Team Lead. Cover the 15 lb FEA-verified payload, under-$500 student budget, and 60–80% reduction in camera sway. Leave competition placement out. Obtain CAD and media. |
| Frameshift | 3 lb follow-up to Comparator. Explain the geared tangent drive and the weight tradeoffs. Request performance figures, exact record, CAD, and media. Keep opponents unnamed. |
| G.R.I.E.V.O.U.S | Use the confirmed spelling and Aug 2025–Mar 2026 dates. Cover the 300+ Hz teleoperation loop, 17 actuators, three cameras, and task-specific episode counts. Existing photos and clips are available. Request CAD and a cleared autonomous-run clip. |
| Gekko at Yaskawa | Use only Jack's cleared resume-level account. The approved figures are 0.5 to 1.9 factor of safety, accuracy within 0.5 µm, and three laser-instrumented axes. Use a restrained redaction treatment for gaps and make no security-clearance claim. Obtain approved media. |
| QuokkaConnect | Cover Austin social discovery and the distinct Demo Day organizer workflow. The 914 figure is reviewed catalog intake, and the 76% savings is against the AI matching baseline. Jack reported a $10/month median willingness to pay across 12 research participants. Keep that result separate from actual revenue or paid conversion. Request a product walkthrough, screenshots, and the remainder of the case-study notes. |

The original brief specified Astro static output, GSAP/Three.js where useful, and GitHub Pages at `https://cooksjac000.github.io/jackcooksey/`, using the existing GitHub account and free tooling. If migrating from the current static files, preserve the landing interactions, published base path, and existing project URLs. Confirm Pages settings before changing delivery. For actual STEP/STL exports, build lightweight derived geometry for the detail-page wireframes. Compress videos for Pages and check both reduced motion and keyboard access.

## Verify before publishing

1. Open `index.html` locally. Check a hard refresh, then hover and focus each project. Test both a wide desktop and a narrow side panel. The photo and drawing should share the same framing.
2. Inspect each overlay with the photo hidden. Look for disconnected details or geometry that fails to describe the hardware on its own.
3. Check on a touch viewport and with reduced motion enabled. Confirm existing links and any added media or resume downloads under the GitHub Pages repository base path.
