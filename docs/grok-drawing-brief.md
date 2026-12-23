# Drawings Grok needs to make

Last updated 2026-12-23. **325 drawings**: 6 redraws of wrong pictures, then 319 new ones. Until a drawing exists, the site shows a labeled placeholder card, so nothing is broken in the meantime.

The full prompt for every drawing is already written in `docs/asset_batches/` (batch 19, 20, and 21). This page says what to draw first, how each file must look, and how to put finished drawings on the site. The table's last column says which batch file and number holds each prompt.

## Style (every drawing)

- Clean navy blue line art (#1A365D) on a plain white background (#FFFFFF). Light shading only.
- Square, 1:1, at least 1024 x 1024 pixels. PNG.
- One adult figure in a plain navy t-shirt and shorts and white sneakers. No logos, no text, no labels, no background scenery, no real person's likeness.
- Show the start and the finish of the movement. Either two frames side by side in one image, or two separate files (see file names below). Use a simple arrow for the direction of movement.
- Match the existing drawings in `assets/` (for example `assets/knee-101.webp`) for line weight and figure style.
- Only the equipment the prompt names (band, dumbbell, step, ball). Bands are drawn as a single line with an anchor point.

Tips by type:
- **Vestibular** (eye and head exercises): show the head and shoulders large, a small target card held at arm's length, and a curved arrow for the head turn. The eyes stay on the target.
- **Plyometric and agility**: show takeoff and landing, with a motion arrow along the path.
- **Stretch**: show the held position, with a small arrow for the direction of the stretch.
- **Passive ROM**: show what does the moving (the other hand, a strap, a table slide).

## File names

Name each file after the exercise ID in the table, all lowercase:

- One image with both frames: `pull-ups.png`
- Two images: `pull-ups-start.png` and `pull-ups-finish.png`

## Putting drawings on the site (Grok Bot or whoever commits)

1. Put the PNG files in a folder named `raw_grok_outputs/` at the top of the repo (it is not committed).
2. Run `python3 scripts/optimize_assets.py`. It turns each file into an 800 x 800 WebP in `assets/`, finds the exercise by its ID, and sets `photos`, `image_url`, and `image_status: "active"` in `exercises.json`.
3. Run `python3 scripts/build_drawing_fit.py` so the pages crop each drawing correctly.
4. Open the builder, search the exercise, and check the drawing matches the instructions. Tick it in the table below.
5. Remove the finished IDs from `docs/asset_gaps.md` and `missing-illustrations-queue.json`, then open a `grok/*` pull request. Drawings and `exercises.json` changes can auto-merge under AGENTS.md once the review passes.

Check every drawing against its instructions before committing. A wrong picture is worse than the placeholder: five of the redraws below were drawings of the wrong exercise.

## 1. Redraws first (6)

These have a drawing on the site that shows the wrong movement. The reason is in batch 19 under "Redraws".

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 1 | [ ] | `shld-403` | Sleeper Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #1 |
| 2 | [ ] | `hand-101` | Tendon Glides | 1 | Hand | Stretch | batch_19_dec_2026_review.md #2 |
| 3 | [ ] | `seated-internal-rotation-external-rotation` | Seated Hip Internal and External Rotation | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #3 |
| 4 | [ ] | `band-resisted-seated-internal-rotation-external-rotation` | Seated Hip Rotation with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #4 |
| 5 | [ ] | `rolling-patterns` | Rolling Patterns | 3 | Hip | Assisted ROM | batch_19_dec_2026_review.md #5 |
| 6 | [ ] | `hand-102` | Finger Spread | 1 | Hand | Active ROM | batch_19_dec_2026_review.md |

## 2. Used in Dr. Carson protocols or the Starter 50 (1)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 7 | [ ] | `shoulder-flexion-dumbbell` | Standing Shoulder Flexion with Dumbbell | 6 | Shoulder | Resistance | batch_19_dec_2026_review.md #9 |

## 3. Phases 1 to 3 (200)

Most patients are in these phases, so these get seen the most.

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 8 | [ ] | `ankle-alphabet` | Ankle Alphabet | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #61 |
| 9 | [ ] | `ankle-inversion-eversion-arom` | Ankle Inversion and Eversion AROM | 1 | Ankle | Active ROM | batch_19_dec_2026_review.md #60 |
| 10 | [ ] | `ankle-towel-calf-stretch` | Long-Sitting Calf Stretch with Towel | 1 | Ankle | Stretch | batch_19_dec_2026_review.md #63 |
| 11 | [ ] | `plantar-fascia-ball-roll` | Plantar Fascia Roll with Small Ball | 1 | Ankle | Passive ROM | batch_20_dec_2026_review_2.md #1 |
| 12 | [ ] | `seated-heel-raise` | Seated Heel Raise | 1 | Ankle | Resistance | batch_20_dec_2026_review_2.md #2 |
| 13 | [ ] | `seated-plantar-fascia-stretch` | Seated Plantar Fascia Stretch | 1 | Ankle | Stretch | batch_20_dec_2026_review_2.md #3 |
| 14 | [ ] | `toe-yoga` | Toe Yoga | 1 | Ankle | Active ROM | batch_20_dec_2026_review_2.md #4 |
| 15 | [ ] | `corner-balance-feet-together-eo` | Corner Balance, Feet Together, Eyes Open | 1 | Balance | Balance | batch_20_dec_2026_review_2.md #13 |
| 16 | [ ] | `elbow-forearm-rotation-arom` | Forearm Pronation and Supination AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #22 |
| 17 | [ ] | `wrist-deviation-arom` | Wrist Radial and Ulnar Deviation AROM | 1 | Elbow/Wrist | Active ROM | batch_19_dec_2026_review.md #28 |
| 18 | [ ] | `hand-fist-arom` | Make a Fist and Open (Finger AROM) | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #37 |
| 19 | [ ] | `hand-thumb-opposition-arom` | Thumb Opposition AROM | 1 | Hand | Active ROM | batch_19_dec_2026_review.md #35 |
| 20 | [ ] | `hooklying-iso-hip-flexion` | Hooklying Isometric Hip Flexion | 1 | Hip | Resistance | batch_20_dec_2026_review_2.md #56 |
| 21 | [ ] | `supine-hip-rotation-arom` | Supine Hip Internal and External Rotation | 1 | Hip | Active ROM | batch_20_dec_2026_review_2.md #57 |
| 22 | [ ] | `seated-heel-slide-towel` | Long-Sitting Heel Slide with Towel | 1 | Knee | Assisted ROM | batch_20_dec_2026_review_2.md #81 |
| 23 | [ ] | `seated-knee-extension-stretch-chair` | Seated Knee Extension Stretch with Chair | 1 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #82 |
| 24 | [ ] | `knee-heel-prop` | Supine Heel Prop (Knee Extension Stretch) | 1 | Knee | Passive ROM | batch_19_dec_2026_review.md #43 |
| 25 | [ ] | `supine-short-arc-quad` | Supine Short Arc Quad | 1 | Knee | Resistance | batch_20_dec_2026_review_2.md #83 |
| 26 | [ ] | `cat-cow-childs-pose` | Cat-Cow to Child's Pose | 1 | Low back | Active ROM | batch_20_dec_2026_review_2.md #112 |
| 27 | [ ] | `childs-pose-sidebend` | Child's Pose with Side Bend | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #113 |
| 28 | [ ] | `seated-flexion-stretch-ball` | Seated Flexion Stretch with Ball | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #114 |
| 29 | [ ] | `lumbar-seated-trunk-rotation-arom` | Seated Trunk Rotation AROM | 1 | Low back | Active ROM | batch_19_dec_2026_review.md #71 |
| 30 | [ ] | `standing-lumbar-flexion-counter` | Standing Lumbar Flexion Stretch at Counter | 1 | Low back | Stretch | batch_20_dec_2026_review_2.md #115 |
| 31 | [ ] | `thor-seated-extension-chair` | Seated Thoracic Extension over Chair | 1 | Mid back | Active ROM | batch_19_dec_2026_review.md #73 |
| 32 | [ ] | `cerv-isometric-extension` | Cervical Isometric Extension | 1 | Neck | Resistance | batch_19_dec_2026_review.md #66 |
| 33 | [ ] | `cerv-isometric-flexion` | Cervical Isometric Flexion | 1 | Neck | Resistance | batch_19_dec_2026_review.md #65 |
| 34 | [ ] | `cerv-isometric-rotation` | Cervical Isometric Rotation | 1 | Neck | Resistance | batch_19_dec_2026_review.md #68 |
| 35 | [ ] | `cerv-isometric-sidebend` | Cervical Isometric Side Bend | 1 | Neck | Resistance | batch_19_dec_2026_review.md #67 |
| 36 | [ ] | `lower-cervical-upper-thoracic-stretch` | Standing Lower Neck and Upper Back Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #28 |
| 37 | [ ] | `scm-stretch` | Sternocleidomastoid Stretch | 1 | Neck | Stretch | batch_20_dec_2026_review_2.md #29 |
| 38 | [ ] | `supine-chin-tuck` | Supine Chin Tuck | 1 | Neck | Active ROM | batch_20_dec_2026_review_2.md #30 |
| 39 | [ ] | `suboccipital-release-ball` | Supine Suboccipital Release with Tennis Ball | 1 | Neck | Passive ROM | batch_20_dec_2026_review_2.md #31 |
| 40 | [ ] | `iso-shoulder-abduction-wall` | Isometric Shoulder Abduction at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #122 |
| 41 | [ ] | `iso-shoulder-extension-wall` | Isometric Shoulder Extension at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #123 |
| 42 | [ ] | `iso-shoulder-er` | Isometric Shoulder External Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #124 |
| 43 | [ ] | `iso-shoulder-flexion-wall` | Isometric Shoulder Flexion at Wall | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #125 |
| 44 | [ ] | `iso-shoulder-ir` | Isometric Shoulder Internal Rotation | 1 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #126 |
| 45 | [ ] | `seated-shoulder-abduction-towel-slide` | Seated Shoulder Abduction Towel Slide | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #127 |
| 46 | [ ] | `pulley-shoulder-flexion` | Seated Shoulder Flexion with Pulley | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #128 |
| 47 | [ ] | `wall-slide-shoulder-flexion-towel` | Shoulder Flexion Wall Slide with Towel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #129 |
| 48 | [ ] | `table-lean-shoulder-flexion` | Standing Shoulder and Trunk Flexion at Table | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #132 |
| 49 | [ ] | `standing-shoulder-er-dowel` | Standing Shoulder External Rotation with Dowel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #130 |
| 50 | [ ] | `wall-walk-shoulder-flexion` | Standing Shoulder Flexion Wall Walk | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #131 |
| 51 | [ ] | `supine-chest-stretch` | Supine Chest Stretch with Elbows Bent | 1 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #133 |
| 52 | [ ] | `supine-shoulder-er-dowel` | Supine Shoulder External Rotation with Dowel | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #134 |
| 53 | [ ] | `supine-flexion-hands-clasped` | Supine Shoulder Flexion with Hands Clasped | 1 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #135 |
| 54 | [ ] | `shoulder-table-slide-flexion` | Table Slide Shoulder Flexion | 1 | Shoulder | Assisted ROM | batch_19_dec_2026_review.md #6 |
| 55 | [ ] | `brock-string` | Brock String | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #172 |
| 56 | [ ] | `vor-x1-seated` | Gaze Stabilization (VOR x1), Seated | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #173 |
| 57 | [ ] | `liberatory-maneuver` | Liberatory (Semont) Maneuver, Posterior Canal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #174 |
| 58 | [ ] | `pencil-pushups` | Pencil Push-Ups | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #175 |
| 59 | [ ] | `saccades-diagonal` | Saccades, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #176 |
| 60 | [ ] | `saccades-horizontal` | Saccades, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #177 |
| 61 | [ ] | `saccades-vertical` | Saccades, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #178 |
| 62 | [ ] | `habituation-seated-fold-over` | Seated Fold-Over Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #179 |
| 63 | [ ] | `habituation-head-nods` | Seated Head Nods Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #180 |
| 64 | [ ] | `habituation-head-turns` | Seated Head Turns Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #181 |
| 65 | [ ] | `habituation-nose-to-knee` | Seated Nose to Knee Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #182 |
| 66 | [ ] | `self-epley` | Self-Epley Maneuver | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #183 |
| 67 | [ ] | `smooth-pursuit-diagonal` | Smooth Pursuit, Diagonal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #184 |
| 68 | [ ] | `smooth-pursuit-horizontal` | Smooth Pursuit, Horizontal | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #185 |
| 69 | [ ] | `smooth-pursuit-near-far` | Smooth Pursuit, Near to Far | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #186 |
| 70 | [ ] | `smooth-pursuit-vertical` | Smooth Pursuit, Vertical | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #187 |
| 71 | [ ] | `habituation-supine-to-sidelying` | Supine to Sidelying Habituation | 1 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #188 |
| 72 | [ ] | `ankle-dorsiflexion-band` | Band Ankle Dorsiflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #56 |
| 73 | [ ] | `ankle-eversion-band` | Band Ankle Eversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #59 |
| 74 | [ ] | `ankle-inversion-band` | Band Ankle Inversion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #58 |
| 75 | [ ] | `ankle-plantarflexion-band` | Band Ankle Plantarflexion | 2 | Ankle | Resistance | batch_19_dec_2026_review.md #57 |
| 76 | [ ] | `standing-calf-stretch-step` | Standing Calf Stretch on Step | 2 | Ankle | Stretch | batch_20_dec_2026_review_2.md #5 |
| 77 | [ ] | `corner-balance-feet-together-ec` | Corner Balance, Feet Together, Eyes Closed | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #14 |
| 78 | [ ] | `romberg-to-tandem` | Romberg to Tandem Stance Progression | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #15 |
| 79 | [ ] | `semi-tandem-corner-eo` | Semi-Tandem Corner Balance, Eyes Open | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #16 |
| 80 | [ ] | `tandem-stance` | Tandem Stance | 2 | Balance | Balance | batch_20_dec_2026_review_2.md #17 |
| 81 | [ ] | `abdominal-press-ball` | Abdominal Press into Ball | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #36 |
| 82 | [ ] | `hooklying-march-and-lower` | Hooklying Sequential Leg March and Lower | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #37 |
| 83 | [ ] | `quadruped-arm-lift` | Quadruped Alternating Arm Lift | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #38 |
| 84 | [ ] | `supine-9090-bracing` | Supine 90/90 Abdominal Bracing | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #39 |
| 85 | [ ] | `supine-9090-toe-touch` | Supine 90/90 Alternating Toe Touch | 2 | Core | Resistance | batch_20_dec_2026_review_2.md #40 |
| 86 | [ ] | `elbow-bicep-curl-band` | Band Bicep Curl | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #24 |
| 87 | [ ] | `elbow-tricep-pushdown-band` | Band Tricep Pushdown | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #26 |
| 88 | [ ] | `wrist-extension-band` | Band Wrist Extension | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #32 |
| 89 | [ ] | `wrist-flexion-band` | Band Wrist Flexion | 2 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #31 |
| 90 | [ ] | `standing-median-nerve-glide` | Standing Median Nerve Glide | 2 | Elbow/Wrist | Stretch | batch_20_dec_2026_review_2.md #49 |
| 91 | [ ] | `wrist-flexor-stretch` | Wrist Flexor Stretch | 2 | Elbow/Wrist | Stretch | batch_19_dec_2026_review.md #27 |
| 92 | [ ] | `wrist-prayer-stretch` | Wrist Prayer Stretch | 2 | Elbow/Wrist | Stretch | batch_20_dec_2026_review_2.md #50 |
| 93 | [ ] | `hand-finger-extension-band` | Finger Extension with Rubber Band | 2 | Hand | Resistance | batch_19_dec_2026_review.md #34 |
| 94 | [ ] | `hand-putty-pinch` | Putty Pinch | 2 | Hand | Resistance | batch_19_dec_2026_review.md #36 |
| 95 | [ ] | `bridge-ball-between-knees` | Bridge with Ball Between Knees | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #58 |
| 96 | [ ] | `half-kneeling-hip-flexor-stretch-chair` | Half-Kneeling Hip Flexor Stretch with Chair | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #59 |
| 97 | [ ] | `hooklying-clamshell-band` | Hooklying Clamshell with Band | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #60 |
| 98 | [ ] | `seated-piriformis-stretch` | Seated Piriformis Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #61 |
| 99 | [ ] | `side-stepping-counter` | Side Stepping with Counter Support | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #62 |
| 100 | [ ] | `sidelying-reverse-clamshell` | Sidelying Reverse Clamshell | 2 | Hip | Resistance | batch_20_dec_2026_review_2.md #63 |
| 101 | [ ] | `hip-abduction-standing-arom` | Standing Hip Abduction | 2 | Hip | Active ROM | batch_19_dec_2026_review.md #39 |
| 102 | [ ] | `hip-flexion-band-standing` | Standing Hip Flexion with Band | 2 | Hip | Resistance | batch_19_dec_2026_review.md #38 |
| 103 | [ ] | `standing-hip-flexor-stretch` | Standing Hip Flexor Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #64 |
| 104 | [ ] | `standing-itb-stretch` | Standing IT Band Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #65 |
| 105 | [ ] | `supine-butterfly-stretch` | Supine Butterfly Groin Stretch | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #66 |
| 106 | [ ] | `supine-itb-stretch-strap` | Supine IT Band Stretch with Strap | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #67 |
| 107 | [ ] | `supine-pelvic-floor-stretch` | Supine Pelvic Floor Stretch (Happy Baby) | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #68 |
| 108 | [ ] | `supine-piriformis-stretch-leg-straight` | Supine Piriformis Stretch with Leg Straight | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #69 |
| 109 | [ ] | `supine-piriformis-stretch-heel-to-hip` | Supine Piriformis Stretch, Knee to Opposite Shoulder | 2 | Hip | Stretch | batch_20_dec_2026_review_2.md #70 |
| 110 | [ ] | `knee-hamstring-curl-band-seated` | Seated Hamstring Curl with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #46 |
| 111 | [ ] | `knee-extension-band-seated` | Seated Knee Extension with Band | 2 | Knee | Resistance | batch_19_dec_2026_review.md #45 |
| 112 | [ ] | `sit-to-stand` | Sit to Stand | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #84 |
| 113 | [ ] | `squat-to-chair` | Squat with Chair Touch | 2 | Knee | Resistance | batch_20_dec_2026_review_2.md #85 |
| 114 | [ ] | `standing-hamstring-stretch-step` | Standing Hamstring Stretch on Step | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #86 |
| 115 | [ ] | `standing-quad-stretch` | Standing Quadriceps Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #87 |
| 116 | [ ] | `standing-quad-stretch-chair` | Standing Quadriceps Stretch with Chair | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #88 |
| 117 | [ ] | `supine-hamstring-stretch` | Supine Hamstring Stretch | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #89 |
| 118 | [ ] | `supine-hamstring-stretch-strap` | Supine Hamstring Stretch with Strap | 2 | Knee | Stretch | batch_20_dec_2026_review_2.md #90 |
| 119 | [ ] | `heel-prop-with-weight` | Supine Knee Extension Stretch with Weight | 2 | Knee | Passive ROM | batch_20_dec_2026_review_2.md #91 |
| 120 | [ ] | `seated-sciatic-nerve-tensioner` | Seated Sciatic Nerve Tensioner | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #116 |
| 121 | [ ] | `seated-slump-nerve-glide` | Seated Slump Nerve Glide (Slider) | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #117 |
| 122 | [ ] | `ql-stretch-chair` | Standing Quadratus Lumborum Stretch with Chair | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #118 |
| 123 | [ ] | `supine-sciatic-nerve-glide` | Supine Sciatic Nerve Glide | 2 | Low back | Stretch | batch_20_dec_2026_review_2.md #119 |
| 124 | [ ] | `seated-thoracic-extension-overhead-reach` | Seated Thoracic Extension with Overhead Reach | 2 | Mid back | Active ROM | batch_20_dec_2026_review_2.md #170 |
| 125 | [ ] | `standing-l-stretch-counter` | Standing L Stretch at Counter | 2 | Mid back | Stretch | batch_20_dec_2026_review_2.md #171 |
| 126 | [ ] | `seated-cervical-rotation-towel` | Seated Assisted Cervical Rotation with Towel | 2 | Neck | Assisted ROM | batch_20_dec_2026_review_2.md #32 |
| 127 | [ ] | `band-er-scapular-retraction` | Band External Rotation with Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #136 |
| 128 | [ ] | `band-scapular-retraction` | Band Scapular Retraction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #137 |
| 129 | [ ] | `shoulder-abduction-band` | Band Shoulder Abduction | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #11 |
| 130 | [ ] | `shoulder-flexion-band` | Band Shoulder Flexion | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #8 |
| 131 | [ ] | `corner-pec-stretch` | Corner Pec Major Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #138 |
| 132 | [ ] | `corner-pec-minor-stretch` | Corner Pec Minor Stretch | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #139 |
| 133 | [ ] | `shoulder-cross-body-stretch` | Cross-Body Shoulder Stretch | 2 | Shoulder | Stretch | batch_19_dec_2026_review.md #17 |
| 134 | [ ] | `doorway-pec-stretch-120` | Doorway Pec Stretch at 120 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #140 |
| 135 | [ ] | `doorway-pec-stretch-60` | Doorway Pec Stretch at 60 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #141 |
| 136 | [ ] | `doorway-pec-stretch-90` | Doorway Pec Stretch at 90 Degrees | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #142 |
| 137 | [ ] | `shoulder-ir-arom-hand-behind-back` | Hand Behind Back Reach (Internal Rotation AROM) | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #15 |
| 138 | [ ] | `low-trap-setting-wall` | Low Trap Setting at Wall | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #143 |
| 139 | [ ] | `sidelying-shoulder-abduction` | Sidelying Shoulder Abduction, Palm Forward | 2 | Shoulder | Active ROM | batch_20_dec_2026_review_2.md #144 |
| 140 | [ ] | `shoulder-sidelying-er-arom` | Sidelying Shoulder External Rotation AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #13 |
| 141 | [ ] | `standing-band-row` | Standing Band Row | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #145 |
| 142 | [ ] | `standing-biceps-stretch-wall` | Standing Biceps Stretch at Wall | 2 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #146 |
| 143 | [ ] | `shoulder-abduction-arom` | Standing Shoulder Abduction AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #10 |
| 144 | [ ] | `shoulder-extension-arom` | Standing Shoulder Extension AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #12 |
| 145 | [ ] | `standing-shoulder-extension-dowel` | Standing Shoulder Extension with Dowel | 2 | Shoulder | Assisted ROM | batch_20_dec_2026_review_2.md #147 |
| 146 | [ ] | `shoulder-flexion-arom` | Standing Shoulder Flexion AROM | 2 | Shoulder | Active ROM | batch_19_dec_2026_review.md #7 |
| 147 | [ ] | `supine-band-horizontal-abduction` | Supine Band Horizontal Abduction | 2 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #148 |
| 148 | [ ] | `shoulder-serratus-punch-dumbbell` | Supine Serratus Punch with Dumbbell | 2 | Shoulder | Resistance | batch_19_dec_2026_review.md #20 |
| 149 | [ ] | `vor-x1-standing` | Gaze Stabilization (VOR x1), Standing | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #189 |
| 150 | [ ] | `half-tandem-head-nods` | Half-Tandem Stance with Head Nods | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #190 |
| 151 | [ ] | `habituation-side-to-side` | Sidelying to Sidelying Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #191 |
| 152 | [ ] | `standing-head-nods` | Standing Balance with Head Nods | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #192 |
| 153 | [ ] | `standing-head-rotation` | Standing Balance with Head Turns | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #193 |
| 154 | [ ] | `ball-circles-eyes-follow` | Standing Ball Circles with Eyes Following | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #194 |
| 155 | [ ] | `habituation-supine-to-sit` | Supine to Long Sitting Habituation | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #195 |
| 156 | [ ] | `vor-cancellation-seated` | VOR Cancellation, Seated | 2 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #196 |
| 157 | [ ] | `ankle-seated-calf-raise-weight` | Seated Calf Raise with Weight | 3 | Ankle | Resistance | batch_19_dec_2026_review.md #62 |
| 158 | [ ] | `standing-eccentric-heel-raise` | Standing Eccentric Heel Raise | 3 | Ankle | Resistance | batch_20_dec_2026_review_2.md #6 |
| 159 | [ ] | `half-tandem-eyes-closed` | Half-Tandem Stance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #18 |
| 160 | [ ] | `semi-tandem-corner-ec` | Semi-Tandem Corner Balance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #19 |
| 161 | [ ] | `tandem-stance-foam` | Tandem Stance on Foam | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #20 |
| 162 | [ ] | `tandem-stance-eyes-closed` | Tandem Stance, Eyes Closed | 3 | Balance | Balance | batch_20_dec_2026_review_2.md #21 |
| 163 | [ ] | `elbow-bicep-curl-dumbbell` | Bicep Curl with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #23 |
| 164 | [ ] | `elbow-tricep-extension-dumbbell` | Overhead Tricep Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #25 |
| 165 | [ ] | `wrist-deviation-hammer` | Radial and Ulnar Deviation with Hammer | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #33 |
| 166 | [ ] | `wrist-flexion-dumbbell` | Wrist Curl (Flexion) with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #29 |
| 167 | [ ] | `wrist-extension-dumbbell` | Wrist Extension with Dumbbell | 3 | Elbow/Wrist | Resistance | batch_19_dec_2026_review.md #30 |
| 168 | [ ] | `backward-monster-walks` | Backward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #71 |
| 169 | [ ] | `forward-monster-walks` | Forward Monster Walks | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #72 |
| 170 | [ ] | `half-kneeling-hip-flexor-stretch-sidebend` | Half-Kneeling Hip Flexor Stretch with Side Bend | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #73 |
| 171 | [ ] | `marching-bridge` | Marching Bridge | 3 | Hip | Resistance | batch_20_dec_2026_review_2.md #74 |
| 172 | [ ] | `hip-extension-prone-ankle-weight` | Prone Hip Extension with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #42 |
| 173 | [ ] | `side-lunge-adductor-stretch` | Side Lunge Adductor Stretch | 3 | Hip | Stretch | batch_20_dec_2026_review_2.md #75 |
| 174 | [ ] | `hip-abduction-sidelying-ankle-weight` | Sidelying Hip Abduction with Ankle Weight | 3 | Hip | Resistance | batch_19_dec_2026_review.md #41 |
| 175 | [ ] | `hip-adduction-band-standing` | Standing Hip Adduction with Band | 3 | Hip | Resistance | batch_19_dec_2026_review.md #40 |
| 176 | [ ] | `knee-laq-ankle-weight` | Long Arc Quad with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #44 |
| 177 | [ ] | `knee-hamstring-curl-ankle-weight` | Standing Hamstring Curl with Ankle Weight | 3 | Knee | Resistance | batch_19_dec_2026_review.md #47 |
| 178 | [ ] | `hip-hinge-dowel` | Hip Hinge with Dowel | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #120 |
| 179 | [ ] | `prone-alternating-arm-leg-lift` | Prone Alternating Arm and Leg Lifts | 3 | Low back | Resistance | batch_20_dec_2026_review_2.md #121 |
| 180 | [ ] | `lumbar-band-trunk-rotation` | Standing Band Trunk Rotation | 3 | Low back | Resistance | batch_19_dec_2026_review.md #72 |
| 181 | [ ] | `prone-cervical-extension-hold` | Prone Neck Extension Hold | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #33 |
| 182 | [ ] | `quadruped-cervical-stabilization` | Quadruped Neck Stabilization | 3 | Neck | Resistance | batch_20_dec_2026_review_2.md #34 |
| 183 | [ ] | `cerv-chin-tuck-head-lift` | Supine Chin Tuck with Head Lift | 3 | Neck | Resistance | batch_19_dec_2026_review.md #69 |
| 184 | [ ] | `shoulder-band-chest-fly` | Band Chest Fly (Horizontal Adduction) | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #18 |
| 185 | [ ] | `band-diagonal-horizontal-abduction` | Band Diagonal Horizontal Abduction | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #149 |
| 186 | [ ] | `prone-chest-stretch-chair` | Kneeling Chest and Lat Stretch on Chair | 3 | Shoulder | Stretch | batch_20_dec_2026_review_2.md #150 |
| 187 | [ ] | `prone-t` | Prone T Raise (Horizontal Abduction) | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #151 |
| 188 | [ ] | `prone-w` | Prone W Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #152 |
| 189 | [ ] | `prone-y` | Prone Y Raise | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #153 |
| 190 | [ ] | `shoulder-shrugs-dumbbell` | Shoulder Shrugs with Dumbbells | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #19 |
| 191 | [ ] | `shoulder-sidelying-er-dumbbell` | Sidelying Shoulder External Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #14 |
| 192 | [ ] | `shoulder-sidelying-ir-dumbbell` | Sidelying Shoulder Internal Rotation with Dumbbell | 3 | Shoulder | Resistance | batch_19_dec_2026_review.md #16 |
| 193 | [ ] | `wall-ball-circles` | Standing Wall Ball Circles | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #154 |
| 194 | [ ] | `wall-clock-band` | Wall Clock with Band | 3 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #155 |
| 195 | [ ] | `ball-toss-eye-tracking` | Ball Toss with Eye Tracking | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #197 |
| 196 | [ ] | `corner-balance-feet-apart-ec-head-turns` | Corner Balance, Feet Apart, Eyes Closed with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #198 |
| 197 | [ ] | `vor-x2-standing` | Gaze Stabilization (VOR x2), Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #199 |
| 198 | [ ] | `imaginary-target-head-nod` | Remembered Target with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #200 |
| 199 | [ ] | `imaginary-target-head-rotation` | Remembered Target with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #201 |
| 200 | [ ] | `semi-tandem-corner-head-nods` | Semi-Tandem Corner Balance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #202 |
| 201 | [ ] | `ball-diagonal-eyes-follow` | Standing Diagonal Ball Lift with Eyes Following | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #203 |
| 202 | [ ] | `tandem-stance-head-nods` | Tandem Stance with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #204 |
| 203 | [ ] | `vor-cancellation-standing` | VOR Cancellation, Standing | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #205 |
| 204 | [ ] | `vor-walking` | Walking Gaze Stabilization | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #206 |
| 205 | [ ] | `walk-turns` | Walking Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #207 |
| 206 | [ ] | `walking-head-nods` | Walking with Head Nods | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #208 |
| 207 | [ ] | `walking-head-turns` | Walking with Head Turns | 3 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #209 |

## 4. Phases 4 to 7 (118)

| # | Done | ID | Exercise | Phase | Area | Type | Prompt |
|---|---|---|---|---|---|---|---|
| 208 | [ ] | `single-leg-calf-raise` | Single-Leg Calf Raise | 4 | Ankle | Resistance | batch_20_dec_2026_review_2.md #7 |
| 209 | [ ] | `backward-tandem-walking` | Backward Tandem Walking | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #22 |
| 210 | [ ] | `forward-t-balance` | Forward T Balance | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #23 |
| 211 | [ ] | `single-leg-balance-eyes-closed` | Single-Leg Balance, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #24 |
| 212 | [ ] | `tandem-stance-foam-eyes-closed` | Tandem Stance on Foam, Eyes Closed | 4 | Balance | Balance | batch_20_dec_2026_review_2.md #25 |
| 213 | [ ] | `pallof-press-rotation` | Pallof Press with Rotation | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #41 |
| 214 | [ ] | `plank-with-reach` | Plank with Arm Reach | 4 | Core | Resistance | batch_20_dec_2026_review_2.md #42 |
| 215 | [ ] | `flexbar-twist` | FlexBar Twist (Tyler Twist) | 4 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #51 |
| 216 | [ ] | `wrist-roller` | Wrist Roller | 4 | Elbow/Wrist | Resistance | batch_20_dec_2026_review_2.md #52 |
| 217 | [ ] | `plate-pinch` | Plate Pinch Hold | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #53 |
| 218 | [ ] | `rice-bucket` | Rice Bucket Hand Exercises | 4 | Hand | Resistance | batch_20_dec_2026_review_2.md #54 |
| 219 | [ ] | `kb-deadlift` | Kettlebell Deadlift | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #76 |
| 220 | [ ] | `single-leg-bridge` | Single-Leg Bridge | 4 | Hip | Resistance | batch_20_dec_2026_review_2.md #77 |
| 221 | [ ] | `lateral-lunge` | Lateral Lunge | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #92 |
| 222 | [ ] | `runners-step-up` | Runner's Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #93 |
| 223 | [ ] | `single-leg-squat-to-box` | Single-Leg Squat to Box | 4 | Knee | Resistance | batch_19_dec_2026_review.md #50 |
| 224 | [ ] | `weighted-step-up` | Weighted Step-Up | 4 | Knee | Resistance | batch_20_dec_2026_review_2.md #94 |
| 225 | [ ] | `lumbar-dumbbell-side-bend` | Standing Side Bend with Dumbbell | 4 | Low back | Resistance | batch_19_dec_2026_review.md #70 |
| 226 | [ ] | `band-cervical-isometrics` | Band Neck Isometric Walkouts | 4 | Neck | Resistance | batch_20_dec_2026_review_2.md #35 |
| 227 | [ ] | `band-er-reactive` | Reactive Band External Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #156 |
| 228 | [ ] | `band-ir-reactive` | Reactive Band Internal Rotation Hold | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #157 |
| 229 | [ ] | `band-er-90-90` | Standing Band External Rotation at 90 Degrees | 4 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #158 |
| 230 | [ ] | `vor-walking-backward` | Backward Walking Gaze Stabilization | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #210 |
| 231 | [ ] | `ball-toss-walking` | Ball Toss with Eye Tracking While Walking | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #211 |
| 232 | [ ] | `narrow-stance-eyes-closed-head-nods` | Narrow Stance, Eyes Closed, with Head Nods | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #212 |
| 233 | [ ] | `walking-diagonal-head-turns` | Walking with Diagonal Head Turns | 4 | Vestibular | Vestibular | batch_20_dec_2026_review_2.md #213 |
| 234 | [ ] | `jump-rope` | Jump Rope | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #8 |
| 235 | [ ] | `pogo-hops` | Pogo Hops | 5 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #9 |
| 236 | [ ] | `single-leg-hops-in-place` | Single-Leg Hops in Place | 5 | Ankle | Plyometric and agility | batch_19_dec_2026_review.md #64 |
| 237 | [ ] | `weighted-calf-raise` | Weighted Calf Raise | 5 | Ankle | Resistance | batch_20_dec_2026_review_2.md #10 |
| 238 | [ ] | `single-leg-ball-catch` | Single-Leg Balance with Ball Catch | 5 | Balance | Balance | batch_20_dec_2026_review_2.md #26 |
| 239 | [ ] | `ab-wheel-rollout` | Ab Wheel Rollout from Knees | 5 | Core | Resistance | batch_20_dec_2026_review_2.md #43 |
| 240 | [ ] | `bear-crawl` | Bear Crawl | 5 | Core | Resistance | batch_20_dec_2026_review_2.md #44 |
| 241 | [ ] | `side-plank-rotation` | Side Plank with Rotation | 5 | Core | Resistance | batch_20_dec_2026_review_2.md #45 |
| 242 | [ ] | `farmer-carry-grip` | Grip Carry with Thick Handles | 5 | Hand | Resistance | batch_20_dec_2026_review_2.md #55 |
| 243 | [ ] | `copenhagen-plank` | Copenhagen Side Plank | 5 | Hip | Resistance | batch_20_dec_2026_review_2.md #78 |
| 244 | [ ] | `hip-airplane` | Hip Airplane | 5 | Hip | Resistance | batch_20_dec_2026_review_2.md #79 |
| 245 | [ ] | `single-leg-db-rdl` | Single-Leg Dumbbell Romanian Deadlift | 5 | Hip | Resistance | batch_20_dec_2026_review_2.md #80 |
| 246 | [ ] | `deceleration-snap-downs` | Deceleration Snap-Downs | 5 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #51 |
| 247 | [ ] | `forward-lunge` | Forward Lunge | 5 | Knee | Resistance | batch_19_dec_2026_review.md #49 |
| 248 | [ ] | `goblet-squat` | Goblet Squat | 5 | Knee | Resistance | batch_19_dec_2026_review.md #48 |
| 249 | [ ] | `hop-and-stick` | Hop and Stick | 5 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #95 |
| 250 | [ ] | `jog-walk-progression` | Jog-Walk Progression | 5 | Knee | Gait and cardio | batch_19_dec_2026_review.md #52 |
| 251 | [ ] | `nordic-hamstring-curl` | Nordic Hamstring Curl | 5 | Knee | Resistance | batch_20_dec_2026_review_2.md #96 |
| 252 | [ ] | `arnold-press` | Arnold Press | 5 | Shoulder | Resistance | batch_19_dec_2026_review.md #21 |
| 253 | [ ] | `wall-dribble-90-90` | Ball Dribbles at 90/90 | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #159 |
| 254 | [ ] | `landmine-press` | Half-Kneeling Landmine Press | 5 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #160 |
| 255 | [ ] | `chest-pass-wall` | Medicine Ball Chest Pass to Wall | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #161 |
| 256 | [ ] | `wall-dribble-overhead` | Overhead Ball Dribbles | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #162 |
| 257 | [ ] | `overhead-carry` | Overhead Carry | 5 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #163 |
| 258 | [ ] | `plyo-pushup-wall` | Plyometric Wall Push-Up | 5 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #164 |
| 259 | [ ] | `lateral-line-hops` | Lateral Line Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #11 |
| 260 | [ ] | `single-leg-pogo-hops` | Single-Leg Pogo Hops | 6 | Ankle | Plyometric and agility | batch_20_dec_2026_review_2.md #12 |
| 261 | [ ] | `perturbation-foam` | Single-Leg Balance with Perturbations | 6 | Balance | Balance | batch_20_dec_2026_review_2.md #27 |
| 262 | [ ] | `ball-slams` | Medicine Ball Slams | 6 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #46 |
| 263 | [ ] | `rotational-ball-throw` | Rotational Medicine Ball Throw | 6 | Core | Plyometric and agility | batch_20_dec_2026_review_2.md #47 |
| 264 | [ ] | `turkish-get-up` | Turkish Get-Up | 6 | Core | Resistance | batch_20_dec_2026_review_2.md #48 |
| 265 | [ ] | `box-jump` | Box Jump | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #97 |
| 266 | [ ] | `broad-jump` | Broad Jump | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #98 |
| 267 | [ ] | `depth-drop` | Depth Drop to Stick | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #99 |
| 268 | [ ] | `lateral-bounds` | Lateral Bounds | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #100 |
| 269 | [ ] | `single-leg-lateral-hop` | Single-Leg Lateral Hop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #101 |
| 270 | [ ] | `skater-hops` | Skater Hops | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #102 |
| 271 | [ ] | `sprint-decel` | Sprint to Deceleration Stop | 6 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #103 |
| 272 | [ ] | `bottoms-up-kb-press` | Bottoms-Up Kettlebell Press | 6 | Shoulder | Resistance | batch_20_dec_2026_review_2.md #165 |
| 273 | [ ] | `overhead-ball-throw` | Overhead Medicine Ball Throw | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #166 |
| 274 | [ ] | `prone-ball-drops-90-90` | Prone Ball Drops at 90/90 | 6 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #167 |
| 275 | [ ] | `depth-jump-vertical` | Depth Jump to Vertical Jump | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #23 |
| 276 | [ ] | `repeated-lateral-hops-sl` | Repeated Single-Leg Lateral Hops | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #25 |
| 277 | [ ] | `sl-multidirectional-hops` | Single-Leg Multidirectional Hop Circuit | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #24 |
| 278 | [ ] | `acceleration-starts` | Sprint Acceleration Starts | 7 | Ankle | Plyometric and agility | batch_21_dec_2026_phase7.md #26 |
| 279 | [ ] | `reactive-sl-sport-task` | Single-Leg Balance with Sport Task | 7 | Balance | Balance | batch_21_dec_2026_phase7.md #27 |
| 280 | [ ] | `sl-landing-perturbation` | Single-Leg Landing with Partner Push | 7 | Balance | Plyometric and agility | batch_21_dec_2026_phase7.md #28 |
| 281 | [ ] | `hanging-knee-raise` | Hanging Knee Raise | 7 | Core | Resistance | batch_21_dec_2026_phase7.md #18 |
| 282 | [ ] | `landmine-rotation` | Landmine Rotation | 7 | Core | Resistance | batch_21_dec_2026_phase7.md #16 |
| 283 | [ ] | `loaded-carry-medley` | Loaded Carry Medley | 7 | Core | Resistance | batch_21_dec_2026_phase7.md #17 |
| 284 | [ ] | `max-rotational-throw` | Max-Effort Rotational Medicine Ball Throw | 7 | Core | Plyometric and agility | batch_21_dec_2026_phase7.md #15 |
| 285 | [ ] | `leverage-hammer-rotations` | Leverage Bar Rotations | 7 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #7 |
| 286 | [ ] | `forearm-snap-passes` | Medicine Ball Forearm Snap Passes | 7 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #33 |
| 287 | [ ] | `one-hand-reactive-catch` | One-Hand Reactive Ball Catches | 7 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #8 |
| 288 | [ ] | `swing-implement-progression` | Swing Progression with Bat, Racket, or Club | 7 | Elbow/Wrist | Resistance | batch_21_dec_2026_phase7.md #32 |
| 289 | [ ] | `wrist-flick-throws` | Wrist Flick Ball Throws | 7 | Elbow/Wrist | Plyometric and agility | batch_21_dec_2026_phase7.md #6 |
| 290 | [ ] | `grip-power-catch-squeeze` | Grip Power Catch and Squeeze | 7 | Hand | Resistance | batch_21_dec_2026_phase7.md #9 |
| 291 | [ ] | `towel-wring-max` | Max-Effort Towel Wring | 7 | Hand | Resistance | batch_21_dec_2026_phase7.md #35 |
| 292 | [ ] | `finger-band-snaps` | Rubber Band Finger Snaps for Speed | 7 | Hand | Resistance | batch_21_dec_2026_phase7.md #34 |
| 293 | [ ] | `supported-hang-grip` | Supported Bar Hang | 7 | Hand | Resistance | batch_21_dec_2026_phase7.md #10 |
| 294 | [ ] | `heavy-hip-thrust` | Barbell Hip Thrust | 7 | Hip | Resistance | batch_21_dec_2026_phase7.md #22 |
| 295 | [ ] | `lateral-bound-to-sprint` | Lateral Bound to Sprint | 7 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #20 |
| 296 | [ ] | `single-leg-box-jump` | Single-Leg Box Jump | 7 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #19 |
| 297 | [ ] | `single-leg-broad-jump` | Single-Leg Broad Jump | 7 | Hip | Plyometric and agility | batch_21_dec_2026_phase7.md #21 |
| 298 | [ ] | `bounding` | Bounding | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #104 |
| 299 | [ ] | `contrast-squat-jump` | Contrast Pair: Heavy Squat then Jump | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #105 |
| 300 | [ ] | `countermovement-jump` | Countermovement Jump | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #53 |
| 301 | [ ] | `crossover-hop` | Crossover Hop for Distance | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #106 |
| 302 | [ ] | `shuttle-run` | Shuttle Run | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #107 |
| 303 | [ ] | `single-leg-hop-for-distance` | Single-Leg Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #54 |
| 304 | [ ] | `sport-specific-drills` | Sport-Specific Drills | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #108 |
| 305 | [ ] | `t-test-agility` | T-Test Agility Drill | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #109 |
| 306 | [ ] | `timed-6m-hop` | Timed 6-Meter Single-Leg Hop | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #110 |
| 307 | [ ] | `triple-hop-for-distance` | Triple Hop for Distance | 7 | Knee | Plyometric and agility | batch_19_dec_2026_review.md #55 |
| 308 | [ ] | `tuck-jumps` | Tuck Jumps | 7 | Knee | Plyometric and agility | batch_20_dec_2026_review_2.md #111 |
| 309 | [ ] | `trap-bar-deadlift` | Trap Bar Deadlift | 7 | Low back | Resistance | batch_21_dec_2026_phase7.md #14 |
| 310 | [ ] | `quadruped-neck-reach` | Four-Point Neck Stability with Arm Reach | 7 | Neck | Resistance | batch_21_dec_2026_phase7.md #36 |
| 311 | [ ] | `heavy-band-neck-4-way` | Heavy Band Neck Strengthening, 4-Way | 7 | Neck | Resistance | batch_21_dec_2026_phase7.md #12 |
| 312 | [ ] | `neck-reaction-drill` | Neck Bracing on Cue | 7 | Neck | Resistance | batch_21_dec_2026_phase7.md #13 |
| 313 | [ ] | `neck-partner-perturbation` | Neck Stability with Partner Pushes | 7 | Neck | Resistance | batch_21_dec_2026_phase7.md #11 |
| 314 | [ ] | `interval-throwing` | Interval Throwing Program | 7 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #168 |
| 315 | [ ] | `overhead-sport-swing` | Overhead Sport Swing Progression | 7 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #4 |
| 316 | [ ] | `plyo-pushup` | Plyometric Push-Up | 7 | Shoulder | Plyometric and agility | batch_20_dec_2026_review_2.md #169 |
| 317 | [ ] | `pull-ups` | Pull-Ups | 7 | Shoulder | Resistance | batch_21_dec_2026_phase7.md #1 |
| 318 | [ ] | `reverse-catch-decel` | Reverse Catch Deceleration Throws | 7 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #3 |
| 319 | [ ] | `one-arm-med-ball-throw` | Single-Arm Overhead Medicine Ball Throw | 7 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #5 |
| 320 | [ ] | `plyo-throw-90-90` | Single-Arm Plyometric Ball Throws at 90/90 | 7 | Shoulder | Plyometric and agility | batch_21_dec_2026_phase7.md #2 |
| 321 | [ ] | `backpedal-head-turns` | Backpedal with Head Turns | 7 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #37 |
| 322 | [ ] | `cutting-visual-targets` | Cutting to Visual Targets | 7 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #31 |
| 323 | [ ] | `head-turns-running` | Head Turns While Jogging | 7 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #30 |
| 324 | [ ] | `dribble-and-scan` | Scanning While Dribbling or Carrying a Ball | 7 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #38 |
| 325 | [ ] | `catch-while-turning` | Turn and Catch | 7 | Vestibular | Vestibular | batch_21_dec_2026_phase7.md #29 |
