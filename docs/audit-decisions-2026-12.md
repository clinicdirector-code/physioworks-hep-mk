# December 2026 exercise audit: what changed and what needs your decision

Sources: the staff clinical audit (Exercise Library Clinical Audit, December 22, 2026), the AI review workbook (PT/OT Exercise Library Audit Workbook), and the audit brief both followed (Comprehensive PT/OT Exercise Library Clinical Audit and Development). The staff audit was applied as the primary source. Every one of its 2,101 field changes matched the current library exactly before it was applied.

## What was applied

| Change | Count |
|---|---|
| Exercises changed (stage, motions, joints, weight-bearing, chain, impact, isometric, type, dose, frequency, names, cues, aliases, tags) | 574 (three single-field changes held, see section 0) |
| Stage moves | 139 (122 earlier, 17 later) |
| New exercises from the staff audit (hand therapy, OT, wrist and elbow, push-up progression, spine, lower body, balance, work rehab, running) | 69 |
| New exercise from the AI review (Reactive Multidirectional Step; the only AI proposal that was not a duplicate) | 1 |
| Duplicates retired (hidden from the library and Round Out; protocols now point to the surviving exercise) | 31 |
| Exercises with a clinician-only precaution (staff Section D list, new exercises, and three AI safety notes) | 164 |
| AI corrections that follow the staff's own rules (catch is not impact; pull-ups and bar hangs are weight-bearing on the arms) | 3 |

Library: 608 to 647 active exercises. Stage totals now: 1: 151, 2: 176, 3: 137, 4: 103, 5: 29, 6: 40, 7: 11.

Retired exercises stay in `exercises.json` with `"retired": true` and `"replaced_by"`, so old patient links, saved programs, and templates still open. Adding a retired exercise from an old template adds its replacement.

## 0. Staff audit changes that conflict with Dr. Carson's protocols (held, decide first)

With these three staff changes, the safety engine refused to add the exercise when a clinician loads the protocol phase that lists it. They are held at their old values so the protocols load whole. The staff tags are anatomically accurate; the problem is that the engine reads one yes or no field and a list of motions without knowing the range or which leg.

| Exercise | Staff change (held) | Protocol it breaks | Options |
|---|---|---|---|
| Standing Pendulum | Add shoulder extension, abduction, adduction to the motions | Rotator Cuff Repair phases 1 and 2 ("No extension or horizontal abduction") | Keep held (pendulum filed as flexion only), or apply and accept that pendulums need an override in RCR |
| Shoulder Doorway Isometrics (25 to 50% Effort) | Replace the generic shoulder_isometric tag with flexion, extension, ER and IR | Rotator Cuff Repair phase 2 ("No resisted ... shoulder flex" and "No extension") | Keep held, apply and accept the block, or change which isometric directions that RCR phase uses |
| Standing Hamstring Curl | Weight-bearing true (done standing) | MPFL Reconstruction and Tibial Plateau Fracture phase 1 ("NWB w/ crutches") | Keep held (the surgical leg swings free while the patient stands on the other leg), or apply and accept the block. A limb-specific weight-bearing field (S4) would settle it. |

## 1. Where the staff audit and the AI review disagree

The staff value is in the app now. Mark the one you want and it can be switched.

| # | Exercise | Staff audit (applied) | AI review | Note |
|---|---|---|---|---|
| 1 | Straight Leg Raise (Supine), `knee-102` | Stage 1 | Stage 2, only if there is no extension lag | Both agree it is not an isometric. Many post-op protocols use SLR in week 1. |
| 2 | Terminal Knee Extension (Band), `knee-104` | Closed chain (foot planted) | Open chain (knee moves freely) | Standing TKE keeps the foot on the floor, which reads as closed chain. |
| 3 | Split Squat Isometric Holds | Stage 3 | Stage 4 | Both move it down from 5. |
| 4 | Eccentric Shuttle Press | Stage 3 | Stage 4 | Both move it down from 5. |
| 5 | Single-Leg Hop for Distance | Stage 7 (hop testing) | Stage 5 | Staff keeps maximal hop testing in Compete. |
| 6 | Plyometric Push-Up | Stage 6 | Stage 5, after wall and incline versions | Both move it down from 7. |
| 7 | Putty Grip Squeeze, `hand-103` | Not isometric (concentric squeeze) | Isometric grip with 3 to 5 second holds | Depends on how your therapists teach it. |
| 8 | Rice Bucket Hand Exercises | One exercise, stage 2 | Split into 4 exercises (fingers, finger spread, wrist, forearm) | The split would let each movement be dosed and tagged. |
| 9 | Heavy Band Neck Strengthening, 4-Way | Stage 4, kept as a home exercise | Do not send as a general home exercise; replace with low-load neck isometrics or mark clinician-supervised | A precaution now says clinician-supervised. Retire it, keep it, or rename it to a lighter version. |
| 10 | Self-Epley and Semont maneuvers | Keep at stage 1; assign only with the handout and a clinic trial | Not a stage exercise; needs ear side and canal captured | A precaution now says clinician-directed only. There is no field for the ear side yet. |
| 11 | Smooth Pursuit, Near to Far | Retire (duplicate of Pencil Push-Ups) | Keep as a separate convergence and accommodation task | Retired for now. |

Smaller differences where the staff version stands unless you say otherwise:

- Walking with Crutches: staff lists hip, knee and ankle; the AI also lists shoulder, elbow and wrist. Adding the arm joints would make shoulder or wrist restrictions flag crutch walking.
- Gaze Stabilization (VOR x2), Standing: the AI would add hip and knee to the joints.
- Dose ranges: the AI often gives ranges (for example 2 to 3 sets of 8 to 12, 2 to 3 times a week) where staff picked one number (3 x 10, 3 times a week). Same intent.

## 2. Open questions from the staff audit (Section G4)

| Exercise | Question |
|---|---|
| Bird Dog on Foam Roll | Cues say "shins or hands on the roll as directed". Those are two different exercises. Which one? |
| Cross Symmetry Walk Outs | Cues step back, then open the arms. Most walk-outs keep the arms still while stepping. Which version does the clinic use? |
| Supine Piriformis Stretch with Foot on Ground | Confirm the foot-down version is intended. |
| Accelerated Jumps | Retired into Squat Jump. Was a band-accelerated jump intended? If so it needs its own exercise. |
| Self-Epley and Semont maneuvers | See row 10 above. |
| Back Extension Holds and Back Extensions (45 degree bench) | Chain type is debatable (feet fixed, trunk free). Left as is. |
| NuStep, Stationary Bike, Upright Stationary Bike | Clinicians differ on whether cycling is closed chain. Left closed. |

## 3. App decisions

1. **Stage range filter.** Both reviews say an exercise belongs at its earliest stage and stays available after that. The staff audit recommends no longer hiding exercises past their `phase_max` (schema note S7). Today the Phase filter shows exercises whose range includes that phase, starting-there first. Options: keep that; show only exercises that start in the phase; or show everything that starts in that phase or earlier. Keeping it for now.
2. **"Needs review" flag not set.** The staff audit asks to set `needsReview` on every changed exercise until sign-off. In this app that flag also removes an exercise from Round Out and adds a safety caution, so setting it on 574 exercises would break Round Out. The changed exercises are listed in this document and the commit instead. If you want a visible "pending sign-off" marker, it needs its own field.
3. **Hold times stored as text** ("10 min", "30 sec") were left as they are. The staff audit's conversion to seconds (S5) would make the handout print "600s". It needs a duration field first.
4. **K (Keep it up).** Both reviews agree no exercise starts at K. The staff suggestion: build K as a discharge program template of 4 to 6 exercises the patient already knows, from stages 3 to 5, two to three days a week.
5. **Schema proposals not built** (both reviews suggest more field values; they differ in detail): more exercise types (nerve glide, dexterity, oculomotor, canalith repositioning, functional), limb-specific weight-bearing, chain "mixed" or "not applicable", segment-specific impact, a ballistic flag, side (left or right), a home or clinic-only setting, and separate hold, rest, and duration fields. Pick which matter for filtering and they can be added one at a time.
6. **Clinician precautions** (S6) are now a field and show in the exercise detail view and as a "Check precautions" tag on library cards. They are not on the handout or patient page.

## 4. Change that needs Karl's sign-off

The safety engine (`hep-safety.js`) now treats an abduction or adduction restriction as also covering horizontal abduction or adduction. Without it, the audit's corrected motion tags would have let push-ups past a "no horizontal adduction" restriction and pull-aparts past a "no shoulder abduction" restriction. The change can only block more, never less. Tests cover both cases.

## 5. Not applied from the AI review

- New type or movement values the app does not have yet (Oculomotor, Accessory mobilization, Canalith repositioning, Dynamic balance, mixed chain). The intent is covered where possible: eye-only drills no longer list a neck joint, and star drills and foam stance are typed Balance.
- 22 of the 23 proposed new exercises duplicate staff additions or existing exercises (for example DIP and PIP blocking, nerve sliders, key pinch, wrist resistance, deep neck flexor work, crate lifts and carries, sled push and pull). Thumb CMC isometric abduction duplicates the staff Thumb "C" Hold.
