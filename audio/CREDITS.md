# Splash intro sounds

The HVAC Ready trailer one-shots in this folder are mixes of **Mixkit** recordings (free Mixkit License, same family as the UI click). They were trimmed, layered, lightly equalized, peak-limited, and loudnormed for a trailer-style mix, then encoded as stereo mp3 + m4a. The in-app intro video stays muted; these files play on cue via `Sound.playSplash` after the iOS “Tap to start” unlock.

Cue times (v45, 8.80 s trailer; tighter mix, no overlap):

| File | Cue | Role | Mix sources (Mixkit) | Target |
|---|---|---|---|---|
| `splash-whoosh.mp3` / `.m4a` | 1.00 s (0.24 s clip, ends before 1.25) | Tight torch whoosh on the flare | 1345 Short fire whoosh, 1342 Ignition metal fire, 1492 Cinematic whoosh fast transition (high-passed, no long burning tail) | peak ≈ −2.2 dBTP |
| `splash-rattle.mp3` / `.m4a` | 1.25 s (0.82 s clip, faded out by ≈ 2.07) | Welding sparks / crackle locked to the spark burst | 824 Welding and sparks, with a light 833 Metal hammer tick (high-passed so it does not muddy the slam) | peak ≈ −2.7 dBTP |
| `splash-impact.mp3` / `.m4a` | 2.20 s (attack at 0.06 s in the clip; 1.85 s polished ring tail) | Stamp slam on the impact frame, richer sub, clean trailer tail | 2980 Factory metal hard hit, 2908 Movie trailer epic impact (leaner mid), 2900 Movie logo intro impact, 2609 Whoosh resonating metallic hit, 833 Metal hammer hit, plus a deeper 34–68 Hz kick | peak −1.1 dBTP |

License: [Mixkit License](https://mixkit.co/license/#sfxFree) (free to use in this app).

The optional **riser** in `preview-intro.html` (not the live launch trailer) is still synthesized in the Web Audio API. It is not used on the shipped intro.

# Music beds and stings (v44 loudness pass)

Menu / quiz / arcade / study / sim / exam loops were two-pass `loudnorm`’d to ≈ −16 LUFS (true peak under −1.5 dB) so the menu song stays clearly audible but sits under the intro and game SFX. `ending` and `fanfare-pass` stings were lifted from ≈ −19 LUFS to ≈ −16 LUFS. `ui-click` was left at its designed subtle level (true peak ≈ −16 dBFS).

# UI click

| File | Role | Source | License |
|---|---|---|---|
| `ui-click.mp3` / `.m4a` | Soft mouse-click for UI taps (short, low volume; no synth beep) | Mixkit “Mouse click close” (asset 1113), trimmed to the down/up click and peak-normalized to −16 dBFS | [Mixkit License](https://mixkit.co/license/#sfxFree) (free to use in this app) |

## v47 intro SFX (hvac-v47)

App stems `splash-impact`, `splash-drill`, and `splash-torch` are mixed from the following, locked to the 9.2 s full-bleed intro (slam 1.45 s, impact-driver 2.05 s, torch 3.20 s). No music in the intro. Integrated loudness of the preview mix is about −14 LUFS, true peak −1.2 dBTP.

### Mixkit Sound Effects Free License (sfxFree)

https://mixkit.co/license/ — free for commercial and personal use in an end product; not redistributed on their own. Attribution is not required; it is given here for traceability.

| ID | Title | Use |
|----|-------|-----|
| 817 | Garage pneumatic screwer | Impact-driver / rattle-gun body |
| 855 | Electrical drill | Driver metallic buzz |
| 815 | Quick drilling machine hum | Driver body hum |
| 1342 | Ignition metal fire | Torch ignite pop |
| 1341 | Intense long fire beam | Sustained torch roar |
| 1345 | Short fire whoosh | Torch onset |
| 824 | Welding and sparks | Spark flicks under driver and torch |
| 2980 | Factory metal hard hit | Slam body |
| 833 | Metal hammer hit | Slam transient |
| 2908 | Movie trailer epic impact | Slam weight |
| 2900 | Movie logo intro impact | Slam layer |
| 2609 | Whoosh resonating metallic hit | Slam ring-out |

Local copies: `/workspace/report/sfx/`. Mix script: `/workspace/report/intro-v47/mix_sfx.py`.

## v49 intro SFX (hvac-v49)

The intro is the v38 8.80 s badge animation (slam at 2.20 s, silver letter hold) composited onto the v47 foundry wall, with wrenches removed. Music is not used. The in-app video stays muted; stems play on cue via `Sound.playSplash` after “Tap to start.” The same mix is baked into `video/intro.mp4` and the 390×844 preview at `/workspace/report/hvac-v49-intro.mp4`. Integrated loudness of the preview mix is about −15.5 LUFS, true peak −1.2 dBTP.

| File | Cue | Role | Source |
|---|---|---|---|
| `splash-drone.mp3` / `.m4a` | 0.04 s (≈ 5.2 s stem) | Low building suspense note: sine drone at C0 / C1 / C2 with a trace of G1, a slow swell into the 2.20 s slam, then a decay that is silent by ≈ 5 s. Felt, not loud. No sawtooth musical riser and no late music bed. | Synthesized for HVAC Ready (this file). |
| `splash-whoosh.mp3` / `.m4a` | 2.00 s | Short spark / flare whoosh just ahead of the slam (existing Mixkit stem, unchanged). | Mixkit 1345 / 1342 / 1492 (see the Splash intro sounds table above). |
| `splash-impact.mp3` / `.m4a` | 2.14 s (attack 0.06 s into the clip, lands on the 2.20 s slam frame) | Stamp slam (existing Mixkit stem, unchanged). | Mixkit 2980 / 2908 / 2900 / 2609 / 833 plus the 34–68 Hz kick (see above). |

v47 `splash-drill` and `splash-torch` stems remain in the folder but are not cued in the v49 intro.

## v51 intro SFX (hvac-v51)

The synthesized v49/v50 sine drone (`splash-drone`) is removed. In-app and baked-into-`video/intro.mp4` audio is a single 8.80 s stem, `splash-intro.mp3` / `.m4a`, rebuilt from **option B / v38's actual recorded trailer mix** — the audio track of `/workspace/intro-history/v38/video/intro.mp4` (commit `767843fafe837da87872c9a606ae0a5d92790e62`, extracted to `/tmp/v38frames/v38-audio.wav`, 44.1 kHz stereo, 8.80 s).

That baked mix is what the user heard and liked as option B. It is one file: the low building suspenseful note, the whoosh, the rattle/impact, the slam at 2.20 s, the spark decay, and (later) a music bed. Separate 8.8 s stems were not in the repo or v38 history. v38 `audio/CREDITS.md` notes that an earlier short-trailer whoosh/rattle/impact and a live Web Audio riser were synthesized then, but the 8.80 s video mix is the recording the user signed off on.

v51 keeps that recording through the slam and its decay, and removes the music:

- 0.00–4.70 s: B's mix unfiltered, so the low building note (the sub/low rise that swells into the 2.20 s slam) and B's whoosh / rattle / slam / sparks stay at B's timing.
- 4.70–5.15 s: fade to silence, before the music bed returns at ~5.5 s.
- 5.15–8.80 s: silence.
- Two-pass ffmpeg `loudnorm` I=−14, TP=−1.0. Measured on the shipped mix: **−14.0 LUFS integrated, true peak −1.0 dBTP**. No clipping. No new synthesized sine.

The low building suspenseful note therefore comes from **B's recorded v38 trailer mix itself** (the pre-slam portion of `/tmp/v38frames/v38-audio.wav` / v38 `video/intro.mp4`), not from a Mixkit riser and not from a new synth. Mix script: `/workspace/report/intro-v51/mix_sfx.py`.

## v76 intro

`splash-intro.mp3` / `.m4a` are the same recorded v51 master (`/workspace/report/intro-v51/sfx/mix-loudnorm.wav`, from B's v38 trailer mix), trimmed to start 1.00 s in so the slam lands at 1.20 s, cut to 4.40 s with a 0.06 s fade-in and the original fade-out moved to 3.70–4.15 s. Nothing new was synthesized. The intro sparks in `video/intro.mp4` (behind the plate) and `video/intro-fx.mp4` (in front of it) are rendered for HVAC Ready by a physics simulation: slam-edge jets, rivet bursts, breakups, floor bounces and embers. No stock footage was used.

## v76 letters

Same timing, sparks and recorded stem as the v76 lab proof. The HVAC READY letters now heat to a molten yellow at the 1.20 s slam and stay that way through the end frame. `img/intro-emblem.webp` is that molten-yellow resting art (also the static fallback), and `img/intro-emblem-hot.webp` is a briefly brighter slam flash. The cherry-red cooling layer is no longer used.
