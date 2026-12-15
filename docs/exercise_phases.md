# Exercise phases (COMEBACK 1 to 7)

Every exercise in `exercises.json` has `phase` (the first COMEBACK phase it fits) and `phase_max` (the last). The builder shows the first phase as a numbered, color-coded badge and the range as "Phases 2 to 6". The phase filter and Round Out use the whole range. The clinician still decides what each patient is ready for.

| Phase | Letter | Patient name | Clinical phase | Typical timeline |
|---|---|---|---|---|
| 1 | C | Calm and protect | Max protection | 0-3 weeks (up to 6) |
| 2 | O | Open up loading | Protection and early loading | 2-8 weeks |
| 3 | M | Move well | Functional restoration | 4-14 weeks |
| 4 | E | Expand the load | Progressive overload | 8-20 weeks |
| 5 | B | Bound | Intro to impact and power | 10-24 weeks |
| 6 | A | Agility and deceleration | Deceleration and agility | 4-8 months |
| 7 | C | Compete | Return to sport or performance | 5-12+ months |

## How each phase was set

- **Dr. Carson**: the exercise is in Dr. Carson's protocols. `phase` is the earliest phase it appears in; `phase_max` is the latest (protocol phase names such as "Progressive Overload" were matched to COMEBACK phases).
- **judgment**: not in Dr. Carson's protocols; set from the movement type and difficulty.
- **new**: added in the December 2026 reviews, set by judgment.
- `phase_max` is extended past the protocols where the exercise still fits: stretches 3 phases past their start (or through the last protocol phase that uses them, if later), strength work 2 phases past its start, impact work from phase 5 on through 7.

**Type** is each exercise's `exerciseType` (Passive ROM, Assisted ROM, Active ROM, Stretch, Resistance, Balance, Plyometric and agility, Gait and cardio, or Vestibular). Strengthening exercises also have a `contraction`: isometric (a hold), concentric (standard lift and lower), or eccentric (slow lowering, step-downs, landing, or deceleration focus). The builder's Type and Contraction filters use these two fields.

Please mark any you would place differently. Change `phase`, `phase_max`, `exerciseType`, or `contraction` in `exercises.json`; nothing else needs to change.

## Starts in phase 1: Calm and protect (138)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Ankle Alphabet | Ankle | Active ROM | 1 to 3 | new |
| Ankle Inversion and Eversion AROM | Ankle | Active ROM | 1 to 3 | new |
| Ankle Pumps | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Gentle Ankle Circles | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Long-Sitting Calf Stretch with Towel | Ankle | Stretch | 1 to 4 | new |
| Plantar Fascia Roll with Small Ball | Ankle | Passive ROM | 1 to 2 | new |
| Seated Heel Raise | Ankle | Resistance · Concentric | 1 to 3 | new |
| Seated Plantar Fascia Stretch | Ankle | Stretch | 1 to 4 | new |
| Short Foot | Ankle | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Standing Heel Raise (Double to Single Leg) | Ankle, Knee, Balance | Resistance · Concentric | 1 to 7 | Dr. Carson |
| Toe Curling | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Lifts | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Spreading | Ankle | Active ROM | 1 to 3 | Dr. Carson |
| Toe Yoga | Ankle | Active ROM | 1 to 3 | new |
| Towel Scrunch | Ankle | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Corner Balance, Feet Together, Eyes Open | Balance, Ankle, Hip | Balance | 1 to 3 | new |
| Quadruped Transverse Abdominis Drawing-In | Core, Low back | Resistance · Isometric | 1 to 3 | judgment |
| Side Plank from Knees | Core, Low back | Resistance · Isometric | 1 to 4 | Dr. Carson |
| Supine Transversus Abdominis Bracing | Core, Low back | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Forearm Pronation and Supination AROM | Elbow/Wrist | Active ROM | 1 to 3 | new |
| Wrist and Hand AROM | Elbow/Wrist | Active ROM | 1 to 3 | Dr. Carson |
| Wrist Radial and Ulnar Deviation AROM | Elbow/Wrist | Active ROM | 1 to 3 | new |
| Ball Squeezes | Hand | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Finger Spread | Hand | Active ROM | 1 to 3 | judgment |
| Make a Fist and Open (Finger AROM) | Hand | Active ROM | 1 to 3 | new |
| Tendon Glides | Hand | Stretch | 1 to 4 | judgment |
| Thumb Opposition AROM | Hand | Active ROM | 1 to 3 | new |
| Ball-Assisted Hip Flexion | Hip | Assisted ROM | 1 to 2 | Dr. Carson |
| Contract-Relax for Hip Rotation (Assisted) | Hip | Stretch | 1 to 4 | Dr. Carson |
| Hip Circumduction at 30 Degrees (Assisted) | Hip | Active ROM | 1 to 3 | Dr. Carson |
| Hooklying Hip Abduction and Adduction Holds | Hip | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Hooklying Isometric Hip Flexion | Hip | Resistance · Isometric | 1 to 3 | new |
| Long Sitting Isometric Hip Adduction and Extension with Ball at Knees | Hip | Resistance · Isometric | 1 to 3 | judgment |
| Prone Lying | Hip | Stretch | 1 to 4 | Dr. Carson |
| Seated Hip Rotations on Stool | Hip | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Side-Lying Clamshell | Hip | Resistance · Concentric | 1 to 5 | Dr. Carson |
| Stationary Bike (Upright; No Recumbent Bike) | Hip, Knee | Gait and cardio | 1 to 3 | Dr. Carson |
| Supine Bridge | Hip | Resistance · Concentric | 1 to 3 | judgment |
| Supine Glute Bridge | Hip | Resistance · Concentric | 1 to 6 | Dr. Carson |
| Supine Gluteal Sets | Hip | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Supine Hip Adduction Isometric with Ball | Hip | Resistance · Isometric | 1 to 3 | judgment |
| Supine Hip Internal and External Rotation | Hip | Active ROM | 1 to 3 | new |
| Supine Hip Internal Rotation | Hip | Active ROM | 1 to 3 | Dr. Carson |
| Hamstring Curls | Knee | Resistance · Concentric | 1 to 5 | Dr. Carson |
| Heel Slide | Knee | Assisted ROM | 1 to 3 | Dr. Carson |
| Long Arc Quad | Knee | Active ROM | 1 to 6 | Dr. Carson |
| Long-Sitting Heel Slide with Towel | Knee | Assisted ROM | 1 to 2 | new |
| Low Hurdle Step-Overs | Knee, Hip, Ankle | Resistance · Concentric | 1 to 3 | Dr. Carson |
| NuStep or Stationary Bike | Knee, Hip, Ankle | Gait and cardio | 1 to 3 | Dr. Carson |
| Physioball Knee Flexion | Knee | Assisted ROM | 1 to 2 | Dr. Carson |
| Prone Knee Extension Hang | Knee | Passive ROM | 1 to 3 | Dr. Carson |
| Quad Set with Towel Roll | Knee | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Seated Inferior Patellar Glide | Knee | Passive ROM | 1 to 2 | judgment |
| Seated Knee Bend Off Table | Knee | Assisted ROM | 1 to 3 | Dr. Carson |
| Seated Knee Extension Isometric into Ball | Knee | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Seated Knee Extension Stretch with Chair | Knee | Passive ROM | 1 to 2 | new |
| Seated Patellar Glides | Knee | Passive ROM | 1 to 2 | judgment |
| Standing Hamstring Curl | Knee | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Straight Leg Raise (Supine) | Knee | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Supine Heel Prop (Knee Extension Stretch) | Knee | Passive ROM | 1 to 2 | new |
| Supine Isometric Hamstring Set | Knee | Resistance · Isometric | 1 to 3 | judgment |
| Supine Short Arc Quad | Knee | Resistance · Concentric | 1 to 3 | new |
| Walking with Crutches | Knee, Ankle | Gait and cardio | 1 to 3 | Dr. Carson |
| Wall Slides for Knee Bend | Knee | Assisted ROM | 1 to 2 | Dr. Carson |
| Cat-Camel | Low back | Stretch | 1 to 4 | judgment |
| Cat-Cow to Child's Pose | Low back | Active ROM | 1 to 3 | new |
| Child's Pose Stretch | Low back | Stretch | 1 to 4 | judgment |
| Child's Pose with Side Bend | Low back | Stretch | 1 to 4 | new |
| Hooklying Single Knee to Chest Stretch | Low back | Stretch | 1 to 4 | judgment |
| Pelvic Tilt | Low back | Active ROM | 1 to 3 | judgment |
| Prone Press-Up (McKenzie Extension) | Low back | Stretch | 1 to 4 | judgment |
| Prone Press-Up on Elbows | Low back | Stretch | 1 to 4 | judgment |
| Seated Flexion Stretch with Ball | Low back | Stretch | 1 to 4 | new |
| Seated Lumbar Extension | Low back | Stretch | 1 to 4 | judgment |
| Seated Lumbar Flexion | Low back | Stretch | 1 to 4 | judgment |
| Seated Trunk Rotation AROM | Low back | Active ROM | 1 to 3 | new |
| Standing Lumbar Extension | Low back | Stretch | 1 to 4 | judgment |
| Standing Lumbar Flexion Stretch at Counter | Low back | Stretch | 1 to 4 | new |
| Supine Double Knee to Chest | Low back | Stretch | 1 to 4 | judgment |
| Supine Lower Trunk Rotation | Low back | Stretch | 1 to 4 | judgment |
| Seated Thoracic Extension over Chair | Mid back | Active ROM | 1 to 3 | new |
| Cervical Isometric Extension | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Flexion | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Rotation | Neck | Resistance · Isometric | 1 to 3 | new |
| Cervical Isometric Side Bend | Neck | Resistance · Isometric | 1 to 3 | new |
| Gentle Levator Scapulae Stretch | Neck | Stretch | 1 to 4 | judgment |
| Levator Scapulae Stretch | Neck | Stretch | 1 to 4 | judgment |
| Scapular Retraction and Depression | Neck | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Seated Cervical Extension AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Flexion AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Rotation AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Cervical Sidebending AROM | Neck | Active ROM | 1 to 3 | judgment |
| Seated Chin Tuck with Retraction | Neck | Active ROM | 1 to 3 | judgment |
| Standing Lower Neck and Upper Back Stretch | Neck | Stretch | 1 to 4 | new |
| Sternocleidomastoid Stretch | Neck | Stretch | 1 to 4 | new |
| Supine Chin Tuck | Neck | Active ROM | 1 to 3 | new |
| Supine Suboccipital Release with Tennis Ball | Neck | Passive ROM | 1 to 2 | new |
| Upper Trapezius Stretch | Neck | Stretch | 1 to 4 | judgment |
| Arm Hangs Out of the Sling | Shoulder | Passive ROM | 1 to 2 | Dr. Carson |
| Band External Rotation at 0° with Towel Roll | Shoulder | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Band Internal Rotation in Scapular Plane | Shoulder | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Isometric Shoulder Abduction at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Extension at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder External Rotation | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Flexion at Wall | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Isometric Shoulder Internal Rotation | Shoulder | Resistance · Isometric | 1 to 3 | new |
| Rhythmic Stabilization (Assisted) | Shoulder | Resistance · Concentric | 1 to 3 | Dr. Carson |
| Scaption to Shoulder Height (Under 90 Degrees) | Shoulder | Active ROM | 1 to 3 | Dr. Carson |
| Seated Shoulder Abduction Towel Slide | Shoulder | Assisted ROM | 1 to 2 | new |
| Seated Shoulder Flexion with Pulley | Shoulder | Assisted ROM | 1 to 2 | new |
| Shoulder Flexion Wall Slide with Towel | Shoulder | Assisted ROM | 1 to 2 | new |
| Shoulder Isometrics In Neutral | Shoulder | Resistance · Isometric | 1 to 3 | Dr. Carson |
| Standing Pendulum | Shoulder | Passive ROM | 1 to 2 | Dr. Carson |
| Standing Shoulder and Trunk Flexion at Table | Shoulder | Assisted ROM | 1 to 2 | new |
| Standing Shoulder External Rotation with Dowel | Shoulder | Assisted ROM | 1 to 2 | new |
| Standing Shoulder Flexion Wall Walk | Shoulder | Assisted ROM | 1 to 2 | new |
| Supine Chest Stretch with Elbows Bent | Shoulder | Stretch | 1 to 4 | new |
| Supine Shoulder External Rotation with Dowel | Shoulder | Assisted ROM | 1 to 2 | new |
| Supine Shoulder Flexion with Dowel | Shoulder | Assisted ROM | 1 to 4 | Dr. Carson |
| Supine Shoulder Flexion with Hands Clasped | Shoulder | Assisted ROM | 1 to 2 | new |
| Table Slide Shoulder Flexion | Shoulder | Assisted ROM | 1 to 2 | new |
| Brock String | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Gaze Stabilization (VOR x1), Seated | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Liberatory (Semont) Maneuver, Posterior Canal | Vestibular, Balance | Vestibular | 1 to 2 | new |
| Pencil Push-Ups | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Diagonal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Horizontal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Saccades, Vertical | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Fold-Over Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Head Nods Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Head Turns Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Seated Nose to Knee Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Self-Epley Maneuver | Vestibular, Balance | Vestibular | 1 to 2 | new |
| Smooth Pursuit, Diagonal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Smooth Pursuit, Horizontal | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Smooth Pursuit, Near to Far | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Smooth Pursuit, Vertical | Vestibular, Balance | Vestibular | 1 to 3 | new |
| Supine to Sidelying Habituation | Vestibular, Balance | Vestibular | 1 to 3 | new |

## Starts in phase 2: Open up loading (149)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| 4-Way Ankle with Elastic Band | Ankle | Resistance · Concentric | 2 to 4 | judgment |
| Band Ankle Dorsiflexion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Eversion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Inversion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Band Ankle Plantarflexion | Ankle | Resistance · Concentric | 2 to 4 | new |
| Exaggerated Ankle Circles | Ankle | Active ROM | 2 to 4 | Dr. Carson |
| Great Toe ROM | Ankle | Active ROM | 2 to 4 | Dr. Carson |
| Seated BAPS Board | Ankle, Balance | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing Calf Stretch on Step | Ankle | Stretch | 2 to 5 | new |
| Standing Short Foot (Arch Lift) | Ankle | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing Soleus Wall Stretch | Ankle | Stretch | 2 to 5 | judgment |
| Corner Balance, Feet Together, Eyes Closed | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Lateral Weight Shift on Airex Pad | Balance, Ankle | Balance | 2 to 4 | Dr. Carson |
| Romberg to Tandem Stance Progression | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Semi-Tandem Corner Balance, Eyes Open | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Single-Leg Stance | Balance, Ankle | Balance | 2 to 5 | Dr. Carson |
| Tandem Stance | Balance, Ankle, Hip | Balance | 2 to 4 | new |
| Abdominal Press into Ball | Core, Low back | Resistance · Isometric | 2 to 4 | new |
| Cable Column Rotation | Core, Low back | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Hooklying Sequential Leg March and Lower | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Modified Curl-Up (McGill) | Core, Low back | Resistance · Concentric | 2 to 4 | judgment |
| Pallof Press | Core, Low back | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Plank on Knees | Core, Low back | Resistance · Isometric | 2 to 4 | judgment |
| Quadruped Alternating Arm Lift | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Supine 90/90 Abdominal Bracing | Core, Low back | Resistance · Isometric | 2 to 4 | new |
| Supine 90/90 Alternating Toe Touch | Core, Low back | Resistance · Concentric | 2 to 4 | new |
| Supine Marching with Core Brace | Core, Low back | Resistance · Concentric | 2 to 4 | judgment |
| Band Bicep Curl | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Tricep Pushdown | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Wrist Extension | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Band Wrist Flexion | Elbow/Wrist | Resistance · Concentric | 2 to 4 | new |
| Eccentric Wrist Extension | Elbow/Wrist | Resistance · Eccentric | 2 to 4 | judgment |
| Elbow AROM | Elbow/Wrist | Active ROM | 2 to 4 | Dr. Carson |
| Forearm Pronation and Supination with Hammer or Weight | Elbow/Wrist | Resistance · Concentric | 2 to 4 | judgment |
| Standing Median Nerve Glide | Elbow/Wrist | Stretch | 2 to 5 | new |
| Standing Ulnar Nerve Glide | Elbow/Wrist | Stretch | 2 to 5 | judgment |
| Wrist Extensor Stretch | Elbow/Wrist | Stretch | 2 to 5 | judgment |
| Wrist Flexor Stretch | Elbow/Wrist | Stretch | 2 to 5 | new |
| Wrist Prayer Stretch | Elbow/Wrist | Stretch | 2 to 5 | new |
| Finger Extension with Rubber Band | Hand | Resistance · Concentric | 2 to 4 | new |
| Putty Grip Squeeze | Hand | Resistance · Isometric | 2 to 4 | judgment |
| Putty Pinch | Hand | Resistance · Concentric | 2 to 4 | new |
| Bent Knee Fallouts | Hip | Active ROM | 2 to 4 | judgment |
| Bridge with Ball Between Knees | Hip | Resistance · Concentric | 2 to 4 | new |
| Figure-4 Piriformis Stretch | Hip | Stretch | 2 to 5 | judgment |
| Gentle Hip Circles | Hip | Active ROM | 2 to 4 | Dr. Carson |
| Half-Kneeling Hip Flexor Stretch | Hip | Stretch | 2 to 5 | Dr. Carson |
| Half-Kneeling Hip Flexor Stretch with Chair | Hip | Stretch | 2 to 5 | new |
| Hip and Knee AAROM with Ball | Hip | Assisted ROM | 2 to 3 | Dr. Carson |
| Hooklying Clamshell with Band | Hip | Resistance · Concentric | 2 to 4 | new |
| Modified Thomas Stretch | Hip | Stretch | 2 to 5 | judgment |
| Prone Hip Extension | Hip | Resistance · Concentric | 2 to 4 | judgment |
| Prone Hip Extension on Table | Hip | Resistance · Concentric | 2 to 4 | judgment |
| Prone Hip Rotation with Band | Hip | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Seated Hip Internal and External Rotation | Hip | Active ROM | 2 to 4 | Dr. Carson |
| Seated Piriformis Stretch | Hip | Stretch | 2 to 5 | new |
| Side Stepping with Counter Support | Hip | Resistance · Concentric | 2 to 4 | new |
| Sidelying Hip Adduction | Hip | Resistance · Concentric | 2 to 4 | judgment |
| Sidelying Reverse Clamshell | Hip | Resistance · Concentric | 2 to 4 | new |
| Sidelying TFL Stretch | Hip | Stretch | 2 to 5 | judgment |
| Standing Hip Abduction | Hip | Active ROM | 2 to 4 | new |
| Standing Hip Extension | Hip | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing Hip Flexion with Band | Hip | Resistance · Concentric | 2 to 4 | new |
| Standing Hip Flexor Stretch | Hip | Stretch | 2 to 5 | new |
| Standing Hip Rotations On Stool | Hip | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Standing IT Band Stretch | Hip | Stretch | 2 to 5 | new |
| Supine Butterfly Groin Stretch | Hip | Stretch | 2 to 5 | new |
| Supine IT Band Stretch with Strap | Hip | Stretch | 2 to 5 | new |
| Supine Pelvic Floor Stretch (Happy Baby) | Hip | Stretch | 2 to 5 | new |
| Supine Piriformis Stretch with Foot on Ground | Hip | Stretch | 2 to 5 | judgment |
| Supine Piriformis Stretch with Leg Straight | Hip | Stretch | 2 to 5 | new |
| Supine Piriformis Stretch, Knee to Opposite Shoulder | Hip | Stretch | 2 to 5 | new |
| Thomas Stretch on Table | Hip | Stretch | 2 to 5 | judgment |
| Double Leg Shuttle Press | Knee | Resistance · Concentric | 2 to 4 | Dr. Carson |
| High Hurdle Step-Overs | Knee, Hip, Ankle | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Knee Bend Stretch on Step | Knee | Assisted ROM | 2 to 3 | Dr. Carson |
| Low Hurdle Drill | Knee, Hip | Resistance · Concentric | 2 to 4 | Dr. Carson |
| NuStep | Knee, Hip, Ankle | Gait and cardio | 2 to 4 | Dr. Carson |
| Prone Quad Stretch | Knee | Stretch | 2 to 5 | Dr. Carson |
| Quadruped Rock Backs | Knee | Stretch | 2 to 5 | Dr. Carson |
| Seated Hamstring Curl with Band | Knee | Resistance · Concentric | 2 to 4 | new |
| Seated Hamstring Stretch | Knee | Stretch | 2 to 5 | judgment |
| Seated Knee Extension with Band | Knee | Resistance · Concentric | 2 to 4 | new |
| Seated Table Hamstring Stretch | Knee | Stretch | 2 to 5 | judgment |
| Single-Leg Balance Reaches | Knee, Ankle, Balance | Balance | 2 to 4 | Dr. Carson |
| Sit to Stand | Knee, Hip, Ankle | Resistance · Concentric | 2 to 4 | new |
| Sled Push and Pull | Knee | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Squat with Chair Touch | Knee, Hip, Ankle | Resistance · Concentric | 2 to 4 | new |
| Standing Hamstring Stretch on Step | Knee | Stretch | 2 to 5 | new |
| Standing Knee Flexion | Knee | Active ROM | 2 to 4 | Dr. Carson |
| Standing Quadriceps Stretch | Knee | Stretch | 2 to 5 | new |
| Standing Quadriceps Stretch with Chair | Knee | Stretch | 2 to 5 | new |
| Supine Hamstring Stretch | Knee | Stretch | 2 to 5 | new |
| Supine Hamstring Stretch with Strap | Knee | Stretch | 2 to 5 | new |
| Supine Knee Extension Stretch with Weight | Knee | Passive ROM | 2 to 3 | new |
| Supine Leg Press into Ball | Knee | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Terminal Knee Extension (Band) | Knee | Resistance · Concentric | 2 to 5 | Dr. Carson |
| Walking with a Rolling Walker | Knee, Ankle | Gait and cardio | 2 to 4 | Dr. Carson |
| Bird Dog | Low back, Core | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Dead Bug | Low back, Core | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Seated Sciatic Nerve Tensioner | Low back | Stretch | 2 to 5 | new |
| Seated Slump Nerve Glide (Slider) | Low back | Stretch | 2 to 5 | new |
| Standing Quadratus Lumborum Stretch with Chair | Low back | Stretch | 2 to 5 | new |
| Standing Sidebends | Low back | Stretch | 2 to 5 | judgment |
| Supine Sciatic Nerve Glide | Low back | Stretch | 2 to 5 | new |
| Foam Roller Thoracic Extension | Mid back | Stretch | 2 to 5 | judgment |
| Quadruped Thread the Needle | Mid back | Stretch | 2 to 5 | judgment |
| Seated Thoracic Extension with Overhead Reach | Mid back | Active ROM | 2 to 4 | new |
| Side-Lying Open Book | Mid back | Stretch | 2 to 5 | judgment |
| Standing L Stretch at Counter | Mid back | Stretch | 2 to 5 | new |
| Seated Assisted Cervical Rotation with Towel | Neck | Assisted ROM | 2 to 3 | new |
| Band External Rotation with Scapular Retraction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Internal Rotation at 0° | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Band Scapular Retraction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Shoulder Abduction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Band Shoulder Flexion | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Corner Pec Major Stretch | Shoulder | Stretch | 2 to 5 | new |
| Corner Pec Minor Stretch | Shoulder | Stretch | 2 to 5 | new |
| Cross Symmetry Walk Outs | Shoulder | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Cross-Body Shoulder Stretch | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 120 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 60 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Doorway Pec Stretch at 90 Degrees | Shoulder | Stretch | 2 to 5 | new |
| Hand Behind Back Reach (Internal Rotation AROM) | Shoulder | Active ROM | 2 to 4 | new |
| Low Trap Setting at Wall | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Prone Scapular Row off Table | Shoulder | Resistance · Concentric | 2 to 4 | Dr. Carson |
| Serratus Wall Slide with Band | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Shoulder Doorway Isometrics (25 to 50% Effort) | Shoulder | Resistance · Isometric | 2 to 4 | Dr. Carson |
| Sidelying Shoulder Abduction, Palm Forward | Shoulder | Active ROM | 2 to 4 | new |
| Sidelying Shoulder External Rotation AROM | Shoulder | Active ROM | 2 to 4 | new |
| Sleeper Stretch | Shoulder | Stretch | 2 to 5 | judgment |
| Standing Band Horizontal Abduction | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Standing Band Row | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Standing Biceps Stretch at Wall | Shoulder | Stretch | 2 to 5 | new |
| Standing Shoulder Abduction AROM | Shoulder | Active ROM | 2 to 4 | new |
| Standing Shoulder Extension AROM | Shoulder | Active ROM | 2 to 4 | new |
| Standing Shoulder Extension with Dowel | Shoulder | Assisted ROM | 2 to 3 | new |
| Standing Shoulder Flexion AROM | Shoulder | Active ROM | 2 to 4 | new |
| Standing Shoulder Horizontal Abduction with Resistance | Shoulder | Resistance · Concentric | 2 to 4 | judgment |
| Supine Band Horizontal Abduction | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Supine Serratus Punch with Dumbbell | Shoulder | Resistance · Concentric | 2 to 4 | new |
| Gaze Stabilization (VOR x1), Standing | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Half-Tandem Stance with Head Nods | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Sidelying to Sidelying Habituation | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Balance with Head Nods | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Balance with Head Turns | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Standing Ball Circles with Eyes Following | Vestibular, Balance | Vestibular | 2 to 4 | new |
| Supine to Long Sitting Habituation | Vestibular, Balance | Vestibular | 2 to 4 | new |
| VOR Cancellation, Seated | Vestibular, Balance | Vestibular | 2 to 4 | new |

## Starts in phase 3: Move well (115)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Ankle Circles | Ankle | Active ROM | 3 to 5 | Dr. Carson |
| Ankle Inversion and Eversion Isometrics | Ankle | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Backward Walking | Ankle | Gait and cardio | 3 to 5 | Dr. Carson |
| Seated Calf Raise with Weight | Ankle | Resistance · Concentric | 3 to 5 | new |
| Standing BAPS Board | Ankle, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Standing Eccentric Heel Raise | Ankle | Resistance · Eccentric | 3 to 5 | new |
| Standing Gastrocnemius Wall Stretch | Ankle | Stretch | 3 to 6 | Dr. Carson |
| Star Drill | Ankle, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Star Drill On Wedge | Ankle, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Tibial Rotation | Ankle | Active ROM | 3 to 5 | Dr. Carson |
| Treadmill Walking | Ankle | Gait and cardio | 3 to 5 | Dr. Carson |
| 3 Way Balance Reaches | Balance, Ankle | Balance | 3 to 5 | Dr. Carson |
| Half-Tandem Stance, Eyes Closed | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Semi-Tandem Corner Balance, Eyes Closed | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Tandem Romberg Stance with Head Turns | Balance, Ankle | Balance | 3 to 5 | Dr. Carson |
| Tandem Stance on Foam | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Tandem Stance, Eyes Closed | Balance, Ankle, Hip | Balance | 3 to 5 | new |
| Bird Dog on Foam Roll | Core, Balance, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Half-Kneeling Diagonal Chops with Medicine Ball | Core, Knee, Ankle, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Half-Kneeling Diagonal Lift with Resistance | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Modified Side Plank with Hip Abduction | Core, Low back | Resistance · Isometric | 3 to 5 | judgment |
| Mountain Climbers, Slow | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Side Plank on Elbow | Core, Low back | Resistance · Isometric | 3 to 5 | judgment |
| Standard Plank | Core, Low back | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Standing Diagonal Chops with Medicine Ball | Core, Knee, Ankle, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Swiss Ball March | Core, Low back | Resistance · Concentric | 3 to 5 | judgment |
| Bicep Curl with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Overhead Tricep Extension with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Radial and Ulnar Deviation with Hammer | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Wrist Curl (Flexion) with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Wrist Extension with Dumbbell | Elbow/Wrist | Resistance · Concentric | 3 to 5 | new |
| Back Extension Holds (45 Degree Bench) | Hip | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Back Extensions (45 Degree Bench) | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Backward Monster Walks | Hip | Resistance · Concentric | 3 to 5 | new |
| Bridge with Heels on Swiss Ball | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Bridge with Hip Abduction and Resistance | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Cable Resisted 4 Way Hip Strengthening | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Clamshell with Resistance | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Forward Monster Walks | Hip | Resistance · Concentric | 3 to 5 | new |
| Half-Kneeling Hip Flexor Stretch with Side Bend | Hip | Stretch | 3 to 6 | new |
| Hip Abduction with Resistance Loop | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Hip Extension with Resistance Loop | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Hip Hike Holds | Hip | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Hip Hike Reps | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Marching Bridge | Hip | Resistance · Concentric | 3 to 5 | new |
| Prone Hip Extension Holds over Bench | Hip | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Prone Hip Extension with Ankle Weight | Hip | Resistance · Concentric | 3 to 5 | new |
| Quadruped Hip Extension On Bench | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Rolling Patterns | Hip | Assisted ROM | 3 to 4 | Dr. Carson |
| Seated Hip Flexion | Hip | Active ROM | 3 to 5 | Dr. Carson |
| Seated Hip Rotation with Band | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Side Lunge Adductor Stretch | Hip | Stretch | 3 to 6 | new |
| Side Stepping with Resistance at Ankles | Hip, Knee, Ankle | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Side Stepping with Resistance at Feet | Hip, Knee | Resistance · Concentric | 3 to 5 | judgment |
| Side-Lying Hip Abduction | Hip | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Sidelying Hip Abduction with Ankle Weight | Hip | Resistance · Concentric | 3 to 5 | new |
| Single-Leg Bridge with Leg Supported | Hip | Resistance · Concentric | 3 to 5 | judgment |
| Single-Leg Romanian Deadlift Reach | Hip, Knee, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Standing Hip Adduction with Band | Hip | Resistance · Concentric | 3 to 5 | new |
| Standing Hip Flexion | Hip | Active ROM | 3 to 5 | Dr. Carson |
| TRX Cossack Squat | Hip, Knee, Ankle | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Feet Together On Foam | Knee, Ankle, Balance | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Forward Step Up | Knee, Hip, Ankle | Resistance · Concentric | 3 to 6 | Dr. Carson |
| Knee Circles | Knee | Active ROM | 3 to 5 | Dr. Carson |
| Long Arc Quad with Ankle Weight | Knee | Resistance · Concentric | 3 to 5 | new |
| Lunge Matrix on Slider | Knee, Hip, Ankle | Resistance · Concentric | 3 to 5 | judgment |
| Machine Leg Curls | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Marching On Foam | Knee, Hip, Balance | Balance | 3 to 5 | Dr. Carson |
| Mini Squat with Counter Support | Knee, Hip, Ankle | Resistance · Concentric | 3 to 5 | judgment |
| Shuttle Press | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Sidelying Shuttle Press | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Single-Leg Shuttle Press | Knee | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Sled Pushes | Knee | Resistance · Concentric | 3 to 7 | Dr. Carson |
| Split Squat with Wedge | Knee, Hip, Ankle | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Squat | Knee, Hip, Ankle | Resistance · Concentric | 3 to 6 | Dr. Carson |
| Standing Hamstring Curl with Ankle Weight | Knee | Resistance · Concentric | 3 to 5 | new |
| Walking with a Cane or Assistive Device | Knee, Ankle | Gait and cardio | 3 to 5 | Dr. Carson |
| Wall Sits | Knee | Resistance · Isometric | 3 to 5 | Dr. Carson |
| Full Superman on Table | Low back, Core | Resistance · Concentric | 3 to 5 | judgment |
| Hip Hinge with Dowel | Low back, Hip | Resistance · Concentric | 3 to 5 | new |
| Prone Alternating Arm and Leg Lifts | Low back, Core | Resistance · Concentric | 3 to 5 | new |
| Standing Band Trunk Rotation | Low back | Resistance · Concentric | 3 to 5 | new |
| Prone Neck Extension Hold | Neck | Resistance · Isometric | 3 to 5 | new |
| Quadruped Neck Stabilization | Neck | Resistance · Concentric | 3 to 5 | new |
| Supine Chin Tuck with Head Lift | Neck | Resistance · Concentric | 3 to 5 | new |
| Arm Bike (UBE), Light Resistance | Shoulder | Gait and cardio | 3 to 5 | Dr. Carson |
| Band Chest Fly (Horizontal Adduction) | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Band Diagonal Horizontal Abduction | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Band Resisted Seated Row | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Band Shoulder Extension | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| I, Y, T Wall Slides | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Kneeling Chest and Lat Stretch on Chair | Shoulder | Stretch | 3 to 6 | new |
| Prone Row on Incline Bench | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Prone T Raise (Horizontal Abduction) | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Prone W Raise | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Prone Y Raise | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Rotator Cuff Series | Shoulder | Resistance · Concentric | 3 to 5 | Dr. Carson |
| Shoulder Shrugs with Dumbbells | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Sidelying Shoulder External Rotation with Dumbbell | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Sidelying Shoulder Internal Rotation with Dumbbell | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Standing Wall Ball Circles | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Wall Clock with Band | Shoulder | Resistance · Concentric | 3 to 5 | new |
| Ball Toss with Eye Tracking | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Corner Balance, Feet Apart, Eyes Closed with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Gaze Stabilization (VOR x2), Standing | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Remembered Target with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Remembered Target with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Semi-Tandem Corner Balance with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Standing Diagonal Ball Lift with Eyes Following | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Tandem Stance with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| VOR Cancellation, Standing | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking Gaze Stabilization | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking with Head Nods | Vestibular, Balance | Vestibular | 3 to 5 | new |
| Walking with Head Turns | Vestibular, Balance | Vestibular | 3 to 5 | new |

## Starts in phase 4: Expand the load (68)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Half-Kneeling Ankle Circles | Ankle | Active ROM | 4 to 6 | Dr. Carson |
| Single-Leg Calf Raise | Ankle, Knee, Balance | Resistance · Concentric | 4 to 6 | new |
| Star Drill On Unstable Surface | Ankle, Balance | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Tandem Walking | Ankle, Balance | Balance | 4 to 6 | Dr. Carson |
| Toe and Heel Walking | Ankle | Gait and cardio | 4 to 6 | Dr. Carson |
| 4 Corner Balance Reach | Balance, Ankle | Balance | 4 to 6 | Dr. Carson |
| Backward Tandem Walking | Balance, Ankle, Hip | Balance | 4 to 6 | new |
| Forward T Balance | Balance, Hip, Knee, Ankle | Balance | 4 to 6 | new |
| Single-Leg Balance, Eyes Closed | Balance, Ankle, Knee, Hip | Balance | 4 to 6 | new |
| Tandem Stance on Foam, Eyes Closed | Balance, Ankle, Hip | Balance | 4 to 6 | new |
| Farmer Carries | Core, Hip, Knee, Ankle, Low back | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Farmer Walks | Core, Hip, Knee, Ankle, Low back | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Half-Kneeling Halos | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Kettlebell Pass-Through | Core, Low back | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Pallof Press with Rotation | Core, Low back | Resistance · Concentric | 4 to 6 | new |
| Plank with Arm Reach | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | new |
| Tall Kneeling Halos | Core, Low back, Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| FlexBar Twist (Tyler Twist) | Elbow/Wrist | Resistance · Eccentric | 4 to 6 | new |
| Wrist Roller | Elbow/Wrist | Resistance · Concentric | 4 to 6 | new |
| Plate Pinch Hold | Hand | Resistance · Isometric | 4 to 6 | new |
| Rice Bucket Hand Exercises | Hand | Resistance · Concentric | 4 to 6 | new |
| Dumbbell Romanian Deadlift (DB RDL) | Hip, Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Hip 90/90 Stretch | Hip | Stretch | 4 to 7 | Dr. Carson |
| Kettlebell Deadlift | Hip, Knee | Resistance · Concentric | 4 to 6 | new |
| Runner’s Stretch | Hip | Stretch | 4 to 7 | Dr. Carson |
| Single-Leg Bridge | Hip | Resistance · Concentric | 4 to 6 | new |
| Sumo Squat | Hip, Knee, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Wall Knee Drives | Hip | Active ROM | 4 to 6 | Dr. Carson |
| World’s Greatest Stretch | Hip | Stretch | 4 to 7 | Dr. Carson |
| 3-way Balance Reach | Knee, Ankle, Balance | Balance | 4 to 6 | Dr. Carson |
| Dip Bar Assisted Slantboard Squat | Knee, Hip, Ankle | Resistance · Eccentric | 4 to 6 | Dr. Carson |
| Double-Leg Machine Knee Extension | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Hamstring Ball Curls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Incline Treadmill Walking | Knee, Ankle | Gait and cardio | 4 to 6 | Dr. Carson |
| Kickstand Squat On Wall | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lateral Lunge | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Lateral Lunge with Slider | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lunge Matrix | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lunge on Slider | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Prone Hamstring Curls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Runner's Step-Up | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Single-Leg Knee Extension Holds | Knee | Resistance · Isometric | 4 to 6 | Dr. Carson |
| Single-Leg Machine Knee Extension | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Single-Leg Squat to Box | Knee, Hip, Ankle, Balance | Resistance · Concentric | 4 to 6 | new |
| Sled Pulls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Sled Push and Pull (Heavy) | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Sled Pushes and Pulls | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Standing Hamstring Activation | Knee | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Tibial Rotations with Slider | Knee | Active ROM | 4 to 6 | Dr. Carson |
| Weighted Step-Up | Knee, Hip, Ankle | Resistance · Concentric | 4 to 6 | new |
| Standing Side Bend with Dumbbell | Low back | Resistance · Concentric | 4 to 6 | new |
| Band Neck Isometric Walkouts | Neck | Resistance · Isometric | 4 to 6 | new |
| Behind-the-Back Stretch with Strap | Shoulder | Stretch | 4 to 7 | Dr. Carson |
| Bent Over Rows | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Lat Pulldown | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Prone Y, T, I, W | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Reactive Band External Rotation Hold | Shoulder | Resistance · Concentric | 4 to 6 | new |
| Reactive Band Internal Rotation Hold | Shoulder | Resistance · Concentric | 4 to 6 | new |
| Shoulder Press | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Shoulder Taps | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Standing Band External Rotation at 90 Degrees | Shoulder | Resistance · Concentric | 4 to 6 | new |
| Supine Passive External Rotation | Shoulder | Passive ROM | 4 to 5 | Dr. Carson |
| TRX Rows | Shoulder | Resistance · Concentric | 4 to 6 | Dr. Carson |
| Wall End Range Isometrics | Shoulder | Resistance · Isometric | 4 to 6 | Dr. Carson |
| Backward Walking Gaze Stabilization | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Ball Toss with Eye Tracking While Walking | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Narrow Stance, Eyes Closed, with Head Nods | Vestibular, Balance | Vestibular | 4 to 6 | new |
| Walking with Diagonal Head Turns | Vestibular, Balance | Vestibular | 4 to 6 | new |

## Starts in phase 5: Bound (45)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Agility Ladder | Ankle, Knee | Plyometric and agility | 5 to 7 | Dr. Carson |
| Heel Walks and Toe Walks | Ankle | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Jump Rope | Ankle, Knee | Plyometric and agility | 5 to 7 | new |
| Mini Hops | Ankle, Knee, Balance | Plyometric and agility | 5 to 7 | Dr. Carson |
| Multiplanar Hops | Ankle, Knee, Balance | Plyometric and agility | 5 to 7 | Dr. Carson |
| Pogo Hops | Ankle, Knee, Balance | Plyometric and agility | 5 to 7 | new |
| Single-Leg Hops in Place | Ankle, Knee, Hip, Balance | Plyometric and agility | 5 to 7 | new |
| Tib Bar Raises | Ankle | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Toe Raises | Ankle | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Weighted Calf Raise | Ankle, Knee | Resistance · Concentric | 5 to 7 | new |
| Single-Leg Balance with Ball Catch | Balance, Hip, Knee, Ankle | Balance | 5 to 7 | new |
| Ab Wheel Rollout from Knees | Core, Low back | Resistance · Concentric | 5 to 7 | new |
| Bear Crawl | Core, Hip, Knee, Low back, Shoulder, Whole body | Resistance · Concentric | 5 to 7 | new |
| Side Plank with Rotation | Core, Hip, Low back, Shoulder | Resistance · Concentric | 5 to 7 | new |
| Grip Carry with Thick Handles | Hand, Whole body | Resistance · Concentric | 5 to 7 | new |
| Copenhagen Side Plank | Hip | Resistance · Isometric | 5 to 7 | new |
| Hip Airplane | Hip, Knee, Ankle | Resistance · Concentric | 5 to 7 | new |
| Hip Hikes | Hip | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Single-Leg Dumbbell Romanian Deadlift | Hip, Knee, Ankle, Balance | Resistance · Concentric | 5 to 7 | new |
| Cable Decels | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 5 to 7 | Dr. Carson |
| Deceleration Snap-Downs | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 5 to 7 | new |
| Double-Leg Machine Knee Extension, Full Range | Knee | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Eccentric Shuttle Press | Knee | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Forward Lunge | Knee, Hip, Ankle | Resistance · Concentric | 5 to 7 | new |
| Forward Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Goblet Squat | Knee, Hip, Ankle | Resistance · Concentric | 5 to 7 | new |
| Heavy Single-Leg Machine Knee Extension | Knee | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Hop and Stick | Knee, Hip, Ankle, Balance | Plyometric and agility · Eccentric | 5 to 7 | new |
| Jog-Walk Progression | Knee, Hip, Ankle | Gait and cardio | 5 to 7 | new |
| Ladder Decels | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 5 to 7 | Dr. Carson |
| Lateral Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Leg Press Machine | Knee | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Mini Jumps | Knee, Ankle | Plyometric and agility | 5 to 7 | Dr. Carson |
| Nordic Hamstring Curl | Knee | Resistance · Eccentric | 5 to 7 | new |
| Single-Leg Pallof Press on Foam | Knee, Ankle, Balance | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Slantboard Step Downs | Knee, Hip, Ankle | Resistance · Eccentric | 5 to 7 | Dr. Carson |
| Split Squat | Knee, Hip, Ankle | Resistance · Concentric | 5 to 7 | Dr. Carson |
| Split Squat Isometric Holds | Knee, Hip, Ankle | Resistance · Isometric | 5 to 7 | Dr. Carson |
| Arnold Press | Shoulder | Resistance · Concentric | 5 to 7 | new |
| Ball Dribbles at 90/90 | Shoulder | Plyometric and agility | 5 to 7 | new |
| Half-Kneeling Landmine Press | Shoulder | Resistance · Concentric | 5 to 7 | new |
| Medicine Ball Chest Pass to Wall | Shoulder | Plyometric and agility | 5 to 7 | new |
| Overhead Ball Dribbles | Shoulder | Plyometric and agility | 5 to 7 | new |
| Overhead Carry | Shoulder, Hip, Knee, Ankle, Whole body | Resistance · Concentric | 5 to 7 | new |
| Plyometric Wall Push-Up | Shoulder | Plyometric and agility | 5 to 7 | new |

## Starts in phase 6: Agility and deceleration (37)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| 3-way Hurdle Hop | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | Dr. Carson |
| Cone Cutting | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Cutting Footwork Drill | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Hop Over Hurdle | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | Dr. Carson |
| Lateral Line Hops | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | new |
| Lateral Shuffles | Ankle | Plyometric and agility | 6 to 7 | Dr. Carson |
| Medicine Ball Drops | Ankle | Plyometric and agility | 6 to 7 | Dr. Carson |
| Pro Agility | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Reactive Cutting | Ankle, Knee | Plyometric and agility | 6 to 7 | Dr. Carson |
| Single-Leg Forward Hop Over Hurdle | Ankle, Hip, Knee, Balance | Plyometric and agility | 6 to 7 | Dr. Carson |
| Single-Leg Pogo Hops | Ankle, Knee, Balance | Plyometric and agility | 6 to 7 | new |
| Toe Walks | Ankle | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Single-Leg Balance with Perturbations | Balance, Hip, Knee, Ankle | Balance | 6 to 7 | new |
| Medicine Ball Slams | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 6 to 7 | new |
| Rotational Medicine Ball Throw | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 6 to 7 | new |
| Suitcase Carry | Core, Hip, Knee, Ankle, Low back, Whole body | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Turkish Get-Up | Core, Hip, Knee, Low back, Shoulder, Whole body | Resistance · Concentric | 6 to 7 | new |
| Kettlebell Swings | Hip | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Rotational Deadlift | Hip, Knee | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Box Jump | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | new |
| Broad Jump | Knee, Hip, Ankle | Plyometric and agility | 6 to 7 | new |
| Bulgarian Split Squat | Knee, Hip, Ankle | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Depth Drop to Stick | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 6 to 7 | new |
| Flywheel Squat (Exxentric) | Knee, Hip, Ankle | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Lateral Bounds | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Single-Leg Lateral Hop | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Skater Hops | Knee, Hip, Ankle, Balance | Plyometric and agility | 6 to 7 | new |
| Sprint to Deceleration Stop | Knee, Hip, Ankle | Plyometric and agility · Eccentric | 6 to 7 | new |
| Bottoms-Up Kettlebell Press | Shoulder | Resistance · Concentric | 6 to 7 | new |
| D2 Diagonal with Band | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Dumbbell Chest Press | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Overhead Medicine Ball Throw | Shoulder | Plyometric and agility | 6 to 7 | new |
| Prone Ball Drops at 90/90 | Shoulder | Plyometric and agility | 6 to 7 | new |
| Standing Scaption (Full Can) | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Standing Shoulder Abduction with Dumbbells | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |
| Standing Shoulder Flexion with Dumbbell | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |
| TRX Ys | Shoulder | Resistance · Concentric | 6 to 7 | Dr. Carson |

## Starts in phase 7: Compete (56)

| Exercise | Body areas | Type | Fits phases | Set from |
|---|---|---|---|---|
| Depth Jump to Vertical Jump | Ankle, Hip, Knee | Plyometric and agility | 7 | new |
| Repeated Single-Leg Lateral Hops | Ankle, Hip, Knee, Balance | Plyometric and agility | 7 | new |
| Single-Leg Multidirectional Hop Circuit | Ankle, Hip, Knee, Balance | Plyometric and agility | 7 | new |
| Sprint Acceleration Starts | Ankle, Hip, Knee | Plyometric and agility | 7 | new |
| Sprinting Drills | Ankle, Knee | Plyometric and agility | 7 | Dr. Carson |
| Single-Leg Balance with Sport Task | Balance, Hip, Knee, Ankle | Balance | 7 | new |
| Single-Leg Landing with Partner Push | Balance, Hip, Knee, Ankle | Plyometric and agility · Eccentric | 7 | new |
| Hanging Knee Raise | Core, Low back | Resistance · Concentric | 7 | new |
| Landmine Rotation | Core, Hip, Low back | Resistance · Concentric | 7 | new |
| Loaded Carry Medley | Core, Hip, Knee, Ankle, Low back, Whole body | Resistance · Concentric | 7 | new |
| Max-Effort Rotational Medicine Ball Throw | Core, Hip, Low back, Shoulder, Whole body | Plyometric and agility | 7 | new |
| Leverage Bar Rotations | Elbow/Wrist | Resistance · Concentric | 7 | new |
| Medicine Ball Forearm Snap Passes | Elbow/Wrist | Plyometric and agility | 7 | new |
| One-Hand Reactive Ball Catches | Elbow/Wrist | Plyometric and agility | 7 | new |
| Swing Progression with Bat, Racket, or Club | Elbow/Wrist | Resistance · Concentric | 7 | new |
| Wrist Flick Ball Throws | Elbow/Wrist | Plyometric and agility | 7 | new |
| Grip Power Catch and Squeeze | Hand | Resistance · Concentric | 7 | new |
| Max-Effort Towel Wring | Hand | Resistance · Isometric | 7 | new |
| Rubber Band Finger Snaps for Speed | Hand | Resistance · Concentric | 7 | new |
| Supported Bar Hang | Hand | Resistance · Isometric | 7 | new |
| Barbell Hip Thrust | Hip | Resistance · Concentric | 7 | new |
| Lateral Bound to Sprint | Hip, Knee, Ankle, Balance | Plyometric and agility | 7 | new |
| Single-Leg Box Jump | Hip, Knee, Ankle, Balance | Plyometric and agility | 7 | new |
| Single-Leg Broad Jump | Hip, Knee, Ankle, Balance | Plyometric and agility | 7 | new |
| Accelerated Jumps | Knee, Ankle | Plyometric and agility | 7 | Dr. Carson |
| Bounding | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Contrast Pair: Heavy Squat then Jump | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Countermovement Jump | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Crossover Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Shuttle Run | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Single-Leg Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Sport-Specific Drills | Knee, Hip, Ankle, Whole body | Plyometric and agility | 7 | new |
| T-Test Agility Drill | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Timed 6-Meter Single-Leg Hop | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Triple Hop for Distance | Knee, Hip, Ankle, Balance | Plyometric and agility | 7 | new |
| Tuck Jumps | Knee, Hip, Ankle | Plyometric and agility | 7 | new |
| Trap Bar Deadlift | Low back, Hip, Knee | Resistance · Concentric | 7 | new |
| Four-Point Neck Stability with Arm Reach | Neck | Resistance · Isometric | 7 | new |
| Heavy Band Neck Strengthening, 4-Way | Neck | Resistance · Concentric | 7 | new |
| Neck Bracing on Cue | Neck | Resistance · Isometric | 7 | new |
| Neck Stability with Partner Pushes | Neck | Resistance · Isometric | 7 | new |
| Barbell Inverted Row | Shoulder | Resistance · Concentric | 7 | Dr. Carson |
| Interval Throwing Program | Shoulder | Plyometric and agility | 7 | new |
| Overhead Sport Swing Progression | Shoulder | Resistance · Concentric | 7 | new |
| Plyometric Push-Up | Shoulder | Plyometric and agility | 7 | new |
| Pull-Ups | Shoulder | Resistance · Concentric | 7 | new |
| Push Press | Shoulder | Resistance · Concentric | 7 | Dr. Carson |
| Push Ups | Shoulder | Resistance · Concentric | 7 | Dr. Carson |
| Reverse Catch Deceleration Throws | Shoulder | Plyometric and agility · Eccentric | 7 | new |
| Single-Arm Overhead Medicine Ball Throw | Shoulder | Plyometric and agility | 7 | new |
| Single-Arm Plyometric Ball Throws at 90/90 | Shoulder | Plyometric and agility | 7 | new |
| Backpedal with Head Turns | Vestibular, Balance | Vestibular | 7 | new |
| Cutting to Visual Targets | Vestibular, Balance | Vestibular | 7 | new |
| Head Turns While Jogging | Vestibular, Balance | Vestibular | 7 | new |
| Scanning While Dribbling or Carrying a Ball | Vestibular, Balance | Vestibular | 7 | new |
| Turn and Catch | Vestibular, Balance | Vestibular | 7 | new |
