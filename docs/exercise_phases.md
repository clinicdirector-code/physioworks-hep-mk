# Exercise phases (COMEBACK 1 to 7)

Every exercise in `exercises.json` has a `phase` from 1 to 7: the earliest COMEBACK phase it usually fits. The builder shows it as a numbered, color-coded badge and can filter by it, and Round Out suggests only exercises at or below the phase you pick. The clinician still decides what each patient is ready for.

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

- **protocols**: the earliest phase where a surgeon protocol in `protocols.json` uses the exercise (protocol phase names were matched to COMEBACK phases).
- **clinical call**: the protocol placement was protocol-specific or odd, so it was set by judgment (for example, Supine Passive External Rotation is PROM, so phase 1).
- **rule**: not in any protocol; set from the movement type (PROM and AAROM 1, stretches 2, closed-chain work 3, machines and heavy loading 4, impact 5, agility 6).
- **new**: added in the December 2026 review.

Please mark any you would place in a different phase. Change the `phase` number in `exercises.json`; nothing else needs to change.

## Phase 1: Calm and protect (86)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| Ankle Alphabet | Ankle | AROM | new |
| Ankle Circles | Ankle | AROM | clinical call |
| Ankle Inversion and Eversion AROM | Ankle | AROM | new |
| Ankle Pumps | Ankle | AROM | protocols |
| Gentle Ankle Circles | Ankle | AROM | protocols |
| Long-Sitting Calf Stretch with Towel | Ankle | Stretch | new |
| Short Foot | Ankle | Resisted | protocols |
| Toe Curling | Ankle | AROM | protocols |
| Toe Lifts | Ankle | AROM | protocols |
| Toe Spreading | Ankle | AROM | protocols |
| Towel Scrunch | Ankle | Resisted | protocols |
| Quadruped Transverse Abdominis Drawing-In | Core | Resisted | rule |
| Supine Transversus Abdominis Bracing | Core | Resisted | protocols |
| Forearm Pronation and Supination AROM | Elbow/Wrist | AROM | new |
| Wrist Radial and Ulnar Deviation AROM | Elbow/Wrist | AROM | new |
| Wrist and Hand AROM | Elbow/Wrist | AROM | protocols |
| Ball Squeezes | Hand | Resisted | protocols |
| Finger Spread | Hand | AROM | clinical call |
| Make a Fist and Open (Finger AROM) | Hand | AROM | new |
| Tendon Glides | Hand | Stretch | clinical call |
| Thumb Opposition AROM | Hand | AROM | new |
| Ball-Assisted Hip Flexion | Hip | AAROM | protocols |
| Contract-Relax for Hip Rotation (Assisted) | Hip | Stretch | protocols |
| Hip Circumduction at 30 Degrees (Assisted) | Hip | AROM | protocols |
| Hooklying Hip Abduction and Adduction Holds | Hip | Resisted | protocols |
| Long Sitting Isometric Hip Adduction and Extension with Ball at Knees | Hip | Resisted | rule |
| Prone Lying | Hip | Stretch | protocols |
| Seated Hip Rotations on Stool | Hip | Resisted | protocols |
| Side-Lying Clamshell | Hip | Resisted | protocols |
| Stationary Bike (Upright; No Recumbent Bike) | Hip | AROM | protocols |
| Supine Bridge | Hip | Resisted | clinical call |
| Supine Glute Bridge | Hip | Resisted | protocols |
| Supine Gluteal Sets | Hip | Resisted | protocols |
| Supine Hip Adduction Isometric with Ball | Hip | Resisted | rule |
| Supine Hip Internal Rotation | Hip | AROM | protocols |
| Hamstring Curls | Knee | Resisted | protocols |
| Heel Slide | Knee | AAROM | protocols |
| Long Arc Quad | Knee | AROM | protocols |
| NuStep or Stationary Bike | Knee | AROM | protocols |
| Physioball Knee Flexion | Knee | AAROM | protocols |
| Prone Knee Extension Hang | Knee | PROM | protocols |
| Quad Set with Towel Roll | Knee | Resisted | protocols |
| Seated Inferior Patellar Glide | Knee | PROM | rule |
| Seated Knee Bend Off Table | Knee | AAROM | protocols |
| Seated Knee Extension Isometric into Ball | Knee | Resisted | protocols |
| Seated Patellar Glides | Knee | PROM | rule |
| Standing Hamstring Curl | Knee | Resisted | protocols |
| Straight Leg Raise (Supine) | Knee | Resisted | protocols |
| Supine Heel Prop (Knee Extension Stretch) | Knee | PROM | new |
| Supine Isometric Hamstring Set | Knee | Resisted | rule |
| Walking with Crutches | Knee | Resisted | protocols |
| Wall Slides for Knee Bend | Knee | AAROM | protocols |
| Cat-Camel | Low back | Stretch | clinical call |
| Child's Pose Stretch | Low back | Stretch | clinical call |
| Hooklying Single Knee to Chest Stretch | Low back | Stretch | clinical call |
| Pelvic Tilt | Low back | AROM | rule |
| Prone Press-Up (McKenzie Extension) | Low back | Stretch | clinical call |
| Prone Press-Up on Elbows | Low back | Stretch | clinical call |
| Seated Lumbar Extension | Low back | Stretch | clinical call |
| Seated Lumbar Flexion | Low back | Stretch | clinical call |
| Seated Trunk Rotation AROM | Low back | AROM | new |
| Standing Lumbar Extension | Low back | Stretch | clinical call |
| Supine Double Knee to Chest | Low back | Stretch | clinical call |
| Supine Lower Trunk Rotation | Low back | Stretch | clinical call |
| Seated Thoracic Extension over Chair | Mid back | AROM | new |
| Cervical Isometric Extension | Neck | Resisted | new |
| Cervical Isometric Flexion | Neck | Resisted | new |
| Cervical Isometric Rotation | Neck | Resisted | new |
| Cervical Isometric Side Bend | Neck | Resisted | new |
| Gentle Levator Scapulae Stretch | Neck | Stretch | clinical call |
| Levator Scapulae Stretch | Neck | Stretch | clinical call |
| Scapular Retraction and Depression | Neck | Resisted | protocols |
| Seated Cervical Extension AROM | Neck | AROM | rule |
| Seated Cervical Flexion AROM | Neck | AROM | rule |
| Seated Cervical Rotation AROM | Neck | AROM | rule |
| Seated Cervical Sidebending AROM | Neck | AROM | rule |
| Seated Chin Tuck with Retraction | Neck | AROM | rule |
| Upper Trapezius Stretch | Neck | Stretch | clinical call |
| Arm Hangs Out of the Sling | Shoulder | PROM | protocols |
| Rhythmic Stabilization (Assisted) | Shoulder | Resisted | protocols |
| Scaption to Shoulder Height (Under 90 Degrees) | Shoulder | AROM | protocols |
| Shoulder Isometrics In Neutral | Shoulder | Resisted | protocols |
| Standing Pendulum | Shoulder | PROM | protocols |
| Supine Passive External Rotation | Shoulder | PROM | clinical call |
| Supine Shoulder Flexion with Dowel | Shoulder | AAROM | protocols |
| Table Slide Shoulder Flexion | Shoulder | AAROM | new |

## Phase 2: Open up loading (109)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| 4-Way Ankle with Elastic Band | Ankle | Resisted | rule |
| Ankle Inversion and Eversion Isometrics | Ankle | Resisted | clinical call |
| Band Ankle Dorsiflexion | Ankle | Resisted | new |
| Band Ankle Eversion | Ankle | Resisted | new |
| Band Ankle Inversion | Ankle | Resisted | new |
| Band Ankle Plantarflexion | Ankle | Resisted | new |
| Exaggerated Ankle Circles | Ankle | AROM | protocols |
| Great Toe ROM | Ankle | AROM | protocols |
| Half-Kneeling Ankle Circles | Ankle | AROM | clinical call |
| Seated BAPS Board | Ankle | Resisted | protocols |
| Standing Gastrocnemius Wall Stretch | Ankle | Stretch | clinical call |
| Standing Short Foot (Arch Lift) | Ankle | Resisted | protocols |
| Standing Soleus Wall Stretch | Ankle | Stretch | rule |
| Tibial Rotation | Ankle | AROM | clinical call |
| Treadmill Walking | Ankle | Resisted | clinical call |
| Lateral Weight Shift on Airex Pad | Balance | Resisted | protocols |
| Single-Leg Stance | Balance | Resisted | protocols |
| Cable Column Rotation | Core | Resisted | protocols |
| Modified Curl-Up (McGill) | Core | Resisted | rule |
| Pallof Press | Core | Resisted | protocols |
| Plank on Knees | Core | Resisted | clinical call |
| Side Plank from Knees | Core | Resisted | clinical call |
| Supine Marching with Core Brace | Core | Resisted | rule |
| Band Bicep Curl | Elbow/Wrist | Resisted | new |
| Band Tricep Pushdown | Elbow/Wrist | Resisted | new |
| Band Wrist Extension | Elbow/Wrist | Resisted | new |
| Band Wrist Flexion | Elbow/Wrist | Resisted | new |
| Eccentric Wrist Extension | Elbow/Wrist | Resisted | clinical call |
| Elbow AROM | Elbow/Wrist | AROM | protocols |
| Forearm Pronation and Supination with Hammer or Weight | Elbow/Wrist | Resisted | rule |
| Standing Ulnar Nerve Glide | Elbow/Wrist | Stretch | rule |
| Wrist Extensor Stretch | Elbow/Wrist | Stretch | rule |
| Wrist Flexor Stretch | Elbow/Wrist | Stretch | new |
| Finger Extension with Rubber Band | Hand | Resisted | new |
| Putty Grip Squeeze | Hand | Resisted | clinical call |
| Putty Pinch | Hand | Resisted | new |
| Bent Knee Fallouts | Hip | AROM | rule |
| Figure-4 Piriformis Stretch | Hip | Stretch | rule |
| Gentle Hip Circles | Hip | AROM | protocols |
| Half-Kneeling Hip Flexor Stretch | Hip | Stretch | protocols |
| Hip and Knee AAROM with Ball | Hip | AAROM | protocols |
| Modified Thomas Stretch | Hip | Stretch | rule |
| Prone Hip Extension | Hip | Resisted | rule |
| Prone Hip Extension on Table | Hip | Resisted | rule |
| Prone Hip Rotation with Band | Hip | Resisted | protocols |
| Rolling Patterns | Hip | AAROM | clinical call |
| Seated Hip Flexion | Hip | AROM | clinical call |
| Seated Hip Internal and External Rotation | Hip | AROM | protocols |
| Sidelying Hip Adduction | Hip | Resisted | rule |
| Sidelying TFL Stretch | Hip | Stretch | rule |
| Standing Hip Abduction | Hip | AROM | new |
| Standing Hip Extension | Hip | Resisted | protocols |
| Standing Hip Flexion | Hip | AROM | clinical call |
| Standing Hip Flexion with Band | Hip | Resisted | new |
| Standing Hip Rotations On Stool | Hip | Resisted | protocols |
| Supine Piriformis Stretch with Foot on Ground | Hip | Stretch | rule |
| Thomas Stretch on Table | Hip | Stretch | rule |
| Double Leg Shuttle Press | Knee | Resisted | protocols |
| High Hurdle Step-Overs | Knee | Resisted | protocols |
| Knee Bend Stretch on Step | Knee | AAROM | protocols |
| Knee Circles | Knee | AROM | clinical call |
| Low Hurdle Drill | Knee | Resisted | protocols |
| Low Hurdle Step-Overs | Knee | Resisted | clinical call |
| NuStep | Knee | AROM | protocols |
| Prone Quad Stretch | Knee | Stretch | protocols |
| Quadruped Rock Backs | Knee | Stretch | protocols |
| Seated Hamstring Curl with Band | Knee | Resisted | new |
| Seated Hamstring Stretch | Knee | Stretch | rule |
| Seated Knee Extension with Band | Knee | Resisted | new |
| Seated Table Hamstring Stretch | Knee | Stretch | rule |
| Single-Leg Balance Reaches | Knee | Resisted | protocols |
| Sled Push and Pull | Knee | Resisted | protocols |
| Standing Hamstring Activation | Knee | Resisted | clinical call |
| Standing Knee Flexion | Knee | AROM | protocols |
| Supine Leg Press into Ball | Knee | Resisted | protocols |
| Terminal Knee Extension (Band) | Knee | Resisted | protocols |
| Tibial Rotations with Slider | Knee | AROM | clinical call |
| Walking with a Cane or Assistive Device | Knee | Resisted | clinical call |
| Walking with a Rolling Walker | Knee | Resisted | protocols |
| Bird Dog | Low back | Resisted | protocols |
| Dead Bug | Low back | Resisted | protocols |
| Standing Sidebends | Low back | Stretch | rule |
| Foam Roller Thoracic Extension | Mid back | Stretch | rule |
| Quadruped Thread the Needle | Mid back | Stretch | rule |
| Side-Lying Open Book | Mid back | Stretch | rule |
| Arm Bike (UBE), Light Resistance | Shoulder | Resisted | clinical call |
| Band External Rotation at 0° with Towel Roll | Shoulder | Resisted | clinical call |
| Band Internal Rotation at 0° | Shoulder | Resisted | rule |
| Band Internal Rotation in Scapular Plane | Shoulder | Resisted | clinical call |
| Band Resisted Seated Row | Shoulder | Resisted | clinical call |
| Band Shoulder Abduction | Shoulder | Resisted | new |
| Band Shoulder Extension | Shoulder | Resisted | clinical call |
| Band Shoulder Flexion | Shoulder | Resisted | new |
| Behind-the-Back Stretch with Strap | Shoulder | Stretch | clinical call |
| Cross Symmetry Walk Outs | Shoulder | Resisted | protocols |
| Cross-Body Shoulder Stretch | Shoulder | Stretch | new |
| Hand Behind Back Reach (Internal Rotation AROM) | Shoulder | AROM | new |
| Prone Scapular Row off Table | Shoulder | Resisted | protocols |
| Rotator Cuff Series | Shoulder | Resisted | clinical call |
| Serratus Wall Slide with Band | Shoulder | Resisted | rule |
| Shoulder Doorway Isometrics (25 to 50% Effort) | Shoulder | Resisted | protocols |
| Sidelying Shoulder External Rotation AROM | Shoulder | AROM | new |
| Sleeper Stretch | Shoulder | Stretch | rule |
| Standing Band Horizontal Abduction | Shoulder | Resisted | rule |
| Standing Shoulder Abduction AROM | Shoulder | AROM | new |
| Standing Shoulder Extension AROM | Shoulder | AROM | new |
| Standing Shoulder Flexion AROM | Shoulder | AROM | new |
| Standing Shoulder Horizontal Abduction with Resistance | Shoulder | Resisted | rule |
| Supine Serratus Punch with Dumbbell | Shoulder | Resisted | new |

## Phase 3: Move well (86)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| Backward Walking | Ankle | Resisted | protocols |
| Heel Walks and Toe Walks | Ankle | Resisted | clinical call |
| Seated Calf Raise with Weight | Ankle | Resisted | new |
| Standing BAPS Board | Ankle | Resisted | protocols |
| Standing Heel Raise (Double to Single Leg) | Ankle | Resisted | clinical call |
| Star Drill | Ankle | Resisted | protocols |
| Star Drill On Wedge | Ankle | Resisted | protocols |
| Tandem Walking | Ankle | Resisted | clinical call |
| Toe Raises | Ankle | Resisted | clinical call |
| Toe and Heel Walking | Ankle | Resisted | clinical call |
| 3 Way Balance Reaches | Balance | Resisted | protocols |
| 4 Corner Balance Reach | Balance | Resisted | clinical call |
| Tandem Romberg Stance with Head Turns | Balance | Resisted | protocols |
| Bird Dog on Foam Roll | Core | Resisted | clinical call |
| Half-Kneeling Diagonal Chops with Medicine Ball | Core | Resisted | rule |
| Half-Kneeling Diagonal Lift with Resistance | Core | Resisted | clinical call |
| Modified Side Plank with Hip Abduction | Core | Resisted | clinical call |
| Mountain Climbers, Slow | Core | Resisted | clinical call |
| Side Plank on Elbow | Core | Resisted | clinical call |
| Standard Plank | Core | Resisted | protocols |
| Standing Diagonal Chops with Medicine Ball | Core | Resisted | rule |
| Swiss Ball March | Core | Resisted | clinical call |
| Bicep Curl with Dumbbell | Elbow/Wrist | Resisted | new |
| Overhead Tricep Extension with Dumbbell | Elbow/Wrist | Resisted | new |
| Radial and Ulnar Deviation with Hammer | Elbow/Wrist | Resisted | new |
| Wrist Curl (Flexion) with Dumbbell | Elbow/Wrist | Resisted | new |
| Wrist Extension with Dumbbell | Elbow/Wrist | Resisted | new |
| Back Extension Holds (45 Degree Bench) | Hip | Resisted | protocols |
| Bridge with Heels on Swiss Ball | Hip | Resisted | clinical call |
| Bridge with Hip Abduction and Resistance | Hip | Resisted | rule |
| Cable Resisted 4 Way Hip Strengthening | Hip | Resisted | protocols |
| Clamshell with Resistance | Hip | Resisted | rule |
| Hip 90/90 Stretch | Hip | Stretch | clinical call |
| Hip Abduction with Resistance Loop | Hip | Resisted | rule |
| Hip Extension with Resistance Loop | Hip | Resisted | rule |
| Hip Hike Holds | Hip | Resisted | protocols |
| Hip Hike Reps | Hip | Resisted | protocols |
| Hip Hikes | Hip | Resisted | clinical call |
| Prone Hip Extension Holds over Bench | Hip | Resisted | protocols |
| Prone Hip Extension with Ankle Weight | Hip | Resisted | new |
| Quadruped Hip Extension On Bench | Hip | Resisted | protocols |
| Runner’s Stretch | Hip | Stretch | clinical call |
| Seated Hip Rotation with Band | Hip | Resisted | protocols |
| Side Stepping with Resistance at Ankles | Hip | Resisted | protocols |
| Side Stepping with Resistance at Feet | Hip | Resisted | rule |
| Side-Lying Hip Abduction | Hip | Resisted | protocols |
| Sidelying Hip Abduction with Ankle Weight | Hip | Resisted | new |
| Single-Leg Bridge with Leg Supported | Hip | Resisted | clinical call |
| Single-Leg Romanian Deadlift Reach | Hip | Resisted | protocols |
| Standing Hip Adduction with Band | Hip | Resisted | new |
| Wall Knee Drives | Hip | AROM | clinical call |
| World’s Greatest Stretch | Hip | Stretch | clinical call |
| 3-way Balance Reach | Knee | Resisted | clinical call |
| Feet Together On Foam | Knee | Resisted | protocols |
| Forward Step Up | Knee | Resisted | protocols |
| Lateral Step Downs | Knee | Resisted | clinical call |
| Long Arc Quad with Ankle Weight | Knee | Resisted | new |
| Lunge Matrix on Slider | Knee | Resisted | rule |
| Machine Leg Curls | Knee | Resisted | protocols |
| Marching On Foam | Knee | Resisted | protocols |
| Mini Squat with Counter Support | Knee | Resisted | rule |
| Prone Hamstring Curls | Knee | Resisted | clinical call |
| Shuttle Press | Knee | Resisted | protocols |
| Sidelying Shuttle Press | Knee | Resisted | protocols |
| Single-Leg Shuttle Press | Knee | Resisted | protocols |
| Split Squat | Knee | Resisted | clinical call |
| Split Squat Isometric Holds | Knee | Resisted | clinical call |
| Split Squat with Wedge | Knee | Resisted | protocols |
| Squat | Knee | Resisted | protocols |
| Standing Hamstring Curl with Ankle Weight | Knee | Resisted | new |
| Wall Sits | Knee | Resisted | protocols |
| Full Superman on Table | Low back | Resisted | clinical call |
| Standing Band Trunk Rotation | Low back | Resisted | new |
| Supine Chin Tuck with Head Lift | Neck | Resisted | new |
| Band Chest Fly (Horizontal Adduction) | Shoulder | Resisted | new |
| D2 Diagonal with Band | Shoulder | Resisted | clinical call |
| I, Y, T Wall Slides | Shoulder | Resisted | protocols |
| Prone Row on Incline Bench | Shoulder | Resisted | protocols |
| Prone Y, T, I, W | Shoulder | Resisted | clinical call |
| Shoulder Shrugs with Dumbbells | Shoulder | Resisted | new |
| Sidelying Shoulder External Rotation with Dumbbell | Shoulder | Resisted | new |
| Sidelying Shoulder Internal Rotation with Dumbbell | Shoulder | Resisted | new |
| Standing Scaption (Full Can) | Shoulder | Resisted | clinical call |
| Standing Shoulder Abduction with Dumbbells | Shoulder | Resisted | clinical call |
| Standing Shoulder Flexion with Dumbbell | Shoulder | Resisted | new |
| Wall End Range Isometrics | Shoulder | Resisted | clinical call |

## Phase 4: Expand the load (43)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| Star Drill On Unstable Surface | Ankle | Resisted | protocols |
| Tib Bar Raises | Ankle | Resisted | clinical call |
| Toe Walks | Ankle | Resisted | clinical call |
| Farmer Carries | Core | Resisted | protocols |
| Farmer Walks | Core | Resisted | protocols |
| Half-Kneeling Halos | Core | Resisted | protocols |
| Kettlebell Pass-Through | Core | Resisted | protocols |
| Suitcase Carry | Core | Resisted | clinical call |
| Tall Kneeling Halos | Core | Resisted | protocols |
| Back Extensions (45 Degree Bench) | Hip | Resisted | clinical call |
| Sumo Squat | Hip | Resisted | protocols |
| TRX Cossack Squat | Hip | Resisted | clinical call |
| Bulgarian Split Squat | Knee | Resisted | clinical call |
| Dip Bar Assisted Slantboard Squat | Knee | Resisted | protocols |
| Double-Leg Machine Knee Extension | Knee | Resisted | protocols |
| Eccentric Shuttle Press | Knee | Resisted | clinical call |
| Forward Step Downs | Knee | Resisted | clinical call |
| Hamstring Ball Curls | Knee | Resisted | protocols |
| Incline Treadmill Walking | Knee | Resisted | protocols |
| Kickstand Squat On Wall | Knee | Resisted | protocols |
| Lateral Lunge with Slider | Knee | Resisted | protocols |
| Leg Press Machine | Knee | Resisted | clinical call |
| Lunge Matrix | Knee | Resisted | protocols |
| Lunge on Slider | Knee | Resisted | protocols |
| Single-Leg Knee Extension Holds | Knee | Resisted | protocols |
| Single-Leg Machine Knee Extension | Knee | Resisted | protocols |
| Single-Leg Pallof Press on Foam | Knee | Resisted | clinical call |
| Single-Leg Squat to Box | Knee | Resisted | new |
| Slantboard Step Downs | Knee | Resisted | clinical call |
| Sled Pulls | Knee | Resisted | protocols |
| Sled Push and Pull (Heavy) | Knee | Resisted | protocols |
| Sled Pushes | Knee | Resisted | clinical call |
| Sled Pushes and Pulls | Knee | Resisted | protocols |
| Standing Side Bend with Dumbbell | Low back | Resisted | new |
| Barbell Inverted Row | Shoulder | Resisted | clinical call |
| Bent Over Rows | Shoulder | Resisted | protocols |
| Dumbbell Chest Press | Shoulder | Resisted | clinical call |
| Lat Pulldown | Shoulder | Resisted | protocols |
| Push Ups | Shoulder | Resisted | clinical call |
| Shoulder Press | Shoulder | Resisted | protocols |
| Shoulder Taps | Shoulder | Resisted | protocols |
| TRX Rows | Shoulder | Resisted | protocols |
| TRX Ys | Shoulder | Resisted | clinical call |

## Phase 5: Bound (16)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| Agility Ladder | Ankle | Resisted | protocols |
| Mini Hops | Ankle | Resisted | protocols |
| Multiplanar Hops | Ankle | Resisted | protocols |
| Single-Leg Hops in Place | Ankle | Resisted | new |
| Dumbbell Romanian Deadlift (DB RDL) | Hip | Resisted | clinical call |
| Kettlebell Swings | Hip | Resisted | clinical call |
| Rotational Deadlift | Hip | Resisted | clinical call |
| Deceleration Snap-Downs | Knee | Resisted | new |
| Double-Leg Machine Knee Extension, Full Range | Knee | Resisted | protocols |
| Forward Lunge | Knee | Resisted | new |
| Goblet Squat | Knee | Resisted | new |
| Heavy Single-Leg Machine Knee Extension | Knee | Resisted | protocols |
| Jog-Walk Progression | Knee | Resisted | new |
| Mini Jumps | Knee | Resisted | protocols |
| Arnold Press | Shoulder | Resisted | new |
| Push Press | Shoulder | Resisted | clinical call |

## Phase 6: Agility and deceleration (13)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| 3-way Hurdle Hop | Ankle | Resisted | protocols |
| Cone Cutting | Ankle | Resisted | protocols |
| Cutting Footwork Drill | Ankle | Resisted | protocols |
| Hop Over Hurdle | Ankle | Resisted | protocols |
| Lateral Shuffles | Ankle | Resisted | protocols |
| Medicine Ball Drops | Ankle | Resisted | protocols |
| Pro Agility | Ankle | Resisted | protocols |
| Reactive Cutting | Ankle | Resisted | protocols |
| Single-Leg Forward Hop Over Hurdle | Ankle | Resisted | protocols |
| Sprinting Drills | Ankle | Resisted | clinical call |
| Cable Decels | Knee | Resisted | clinical call |
| Flywheel Squat (Exxentric) | Knee | Resisted | protocols |
| Ladder Decels | Knee | Resisted | clinical call |

## Phase 7: Compete (4)

| Exercise | Body area | Type | Set from |
|---|---|---|---|
| Accelerated Jumps | Knee | Resisted | protocols |
| Countermovement Jump | Knee | Resisted | new |
| Single-Leg Hop for Distance | Knee | Resisted | new |
| Triple Hop for Distance | Knee | Resisted | new |
