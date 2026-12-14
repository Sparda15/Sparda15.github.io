# Content sources — updated 14 December 2026

## Gallery refresh — 14 December 2026

- ThermalBufferLab supplied Sea level (`03_Horizonte`), Aerial (`06_Aerial`) and Water (`01_Mar`) from `Portfolio/Mar_Aerial_4K_087` at 3840 × 2160. Orbit, Metal and Niagara come from `Portfolio/Demo_2026-12-14` at 2560 × 1440. Each scene retains its original Lit, LWIR and MWIR filenames under `src/assets/thermal/`. The comparison uses consecutive renders with independent display scales.
- VTuber Lab's local `Docs/Images` supplied the four updated puppet and panel PNGs. Three additional poses came from `artifacts/Comparison/Seed_{neutral,wink,mouth}.png`. Local validation notes describe synthetic test input. The public repository at `b5cccce` predates these renders.
- [Seed-san](https://github.com/vrm-c/vrm-specification/tree/master/samples/Seed-san) © VirtualCast, Inc. [VRM Public License 1.0](https://vrm.dev/en/licenses/1.0/). Only the renders are included. No model files or SDKs are distributed here.

Earlier entries below record previous gallery versions.

## Modern Send2UE

- Public repository: https://github.com/Sparda15/modern-send2ue
- README observed: active development; version 0.1.21 prerelease; JMF attribution; GPL-3.0-or-later.
- Description and scope were curated from the visible README. No repository code was copied or executed. No automatic synchronisation is enabled. Recheck the README before updating compatibility or release claims.
- Portfolio status remains **In Development**, even though source and prerelease downloads are public. The portfolio does not claim integration tests were rerun.

### Development update — 9 December 2026

GitHub API review confirmed public `main` at `a8f669bee836a23af30199335a4049253a4863f3` and prerelease `v0.1.21` (published 2 December). The owner's local BlenderPlugin README, CHANGELOG and PROJECT_STATUS describe **0.1.22 development preview**, dated 7 December. Those local changes are not presented as a public release. The plugin checkout was read only; no plugin files, commits or releases were changed.

Selected existing 1280 × 900 Blender UI captures from its `test_cache` directory:

| Portfolio file under `src/assets/send2ue/` | Original file | Recorded file date |
| --- | --- | --- |
| surface.png | ui_material_SURFACE.png | 7 December 2026 |
| orientation.png | ui_material_ORIENTATION.png | 2 December 2026 |
| material-sync.png | ui_material_ROUNDTRIP.png | 1 December 2026 |

Images were inspected and copied unchanged. They show test-scene UI, not a live Unreal transfer or validated shader results. Surface settings and material-sync captures explicitly identify the lack of a real Unreal connection. Local development notes report Blender and simulated Unreal tests; the portfolio does not claim those tests were rerun. Astro generates responsive WebP delivery images.

## ThermalSimulation / ThermalBufferLab

The owner supplied the local ThermalBufferLab project for this update. The lab README and linked `ThermalSimulation/README.md` were inspected read-only. Source code and private operational data were not copied into the portfolio. No employer project is attributed to these independent demos.

Copied existing lab captures into `src/assets/thermal/`:

| Portfolio file | Original file under `Saved/Screenshots/WindowsEditor/` |
| --- | --- |
| scene.png | mcp_ThermalBufferLab_Scene_Ready.png |
| temperature.png | mcp_Thermal_Temperature.png |
| lwir.png | mcp_Thermal_LWIR.png |

These are existing 640 × 360 editor previews, not newly captured frames, raw radiance data or calibrated sensor images. Framing and editor icons are preserved. Astro produces WebP versions for delivery. The Unreal MCP connection was unavailable during this update; no new editor run or thermal validation is claimed. No public repository URL was found or invented.

## Supporting ArtStation gallery

Original project: https://lastknight.artstation.com/projects/Rymmem — **Mustang GT 2015**, Juan M Fernandez. These are the owner's published renders, reused at the owner's request. They are independent visual work, not ThermalSimulation captures or Modern Send2UE integration results.

| Local source file | Original image |
| --- | --- |
| mustang-04.jpg | https://cdna.artstation.com/p/assets/images/images/073/342/858/large/j-mf-04.jpg?1709455066 |
| mustang-03.jpg | https://cdna.artstation.com/p/assets/images/images/073/342/716/large/j-mf-03.jpg?1709454503 |
| mustang-01.jpg | https://cdnb.artstation.com/p/assets/images/images/073/342/713/large/j-mf-01.jpg?1709454493 |
| mustang-02.jpg | https://cdna.artstation.com/p/assets/images/images/073/342/714/large/j-mf-02.jpg?1709454498 |

The original JPGs are stored in `src/assets/artstation/`. Responsive WebP output is generated at build time. Visitors do not load an ArtStation iframe, tracking scripts or remote images; only the original-project link leaves the site.

## VTuber Lab

- Public repository: https://github.com/Sparda15/VTuber-UE5.7
- Public README reviewed on 8 December 2026: Unreal Engine 5.7.4 / Win64 starter with VTuber_API and VRM4U, OpenCV, fake tracking smoke test and external tracking integration paths.
- Status **In Development**. No repository code was copied or executed. Build and validation statements are attributed to the repository; camera, avatar and external-tracker validation is not claimed by this portfolio.

### Expression gallery update — 9 December 2026

Reviewed README, `Docs/TestAvatars.md` and `VALIDATION.md` at public commit `8276a742658c021a124d88cc8f2af6105b5c792a`. Reused the owner's three original 1600 × 900 renders from `Docs/Images/`: `01_neutral.png`, `02_wink_smile.png` and `03_mouth_pose.png`, stored unchanged in `src/assets/vtuber/`. The wink/smile render is the project cover; all three appear in the detail gallery with optimised WebP output.

The repository records offscreen D3D12 rendering of geometric 2D/3D test puppets driven by synthetic face frames. These are not Live2D/VRM models or evidence of live webcam accuracy. The portfolio now describes the test gallery and attributed parser/UDP validation; no Unreal build, render or integration test was rerun for this update.

## MP40 — Technical Art

Original project: https://lastknight.artstation.com/projects/x3oxR2 — **MP 40 3D model**, Juan M Fernandez. Selected from the top of the owner's public ArtStation portfolio on 8 December 2026. Its description identifies a game-ready model for Unreal Engine; no polygon count, performance result or production use is inferred.

| Local source file | Original image |
| --- | --- |
| mp40-04.jpg | https://cdna.artstation.com/p/assets/images/images/086/092/690/large/juan-m-fernandez-04.jpg?1742374292 |
| mp40-01.jpg | https://cdnb.artstation.com/p/assets/images/images/086/092/671/large/juan-m-fernandez-01.jpg?1742374275 |

Original renders reused at the owner's request, stored locally and optimised by Astro. They illustrate 3D asset and material work, not simulation results.
