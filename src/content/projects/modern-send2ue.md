---
title: "Modern Send2UE"
description: "A Blender extension for transferring meshes, animations and materials to Unreal Editor through GLB and Interchange."
category: "Tools & Plugins"
status: "In Development"
technologies: ["Python", "Blender", "Unreal Engine", "GLB / Interchange"]
featured: true
order: -10
repository: "https://github.com/Sparda15/modern-send2ue"
cover: ../../assets/send2ue/surface.png
coverAlt: "Modern Send2UE material settings in Blender, showing Masked mode, alpha cutoff and two-sided rendering controls."
galleryNote: "Recorded Blender 5.3 UI previews from development test scenes, not a live Unreal connection or evidence of shader appearance in Unreal."
gallery:
  - src: ../../assets/send2ue/surface.png
    alt: "Blender material settings for Leaf_Cutout with Masked surface mode, alpha cutoff 0.50 and Two sided enabled."
    label: "Surface modes"
    caption: "7 December 2026 — local 0.1.22 development preview. Surface and transparency controls for generated materials."
  - src: ../../assets/send2ue/orientation.png
    alt: "Modern Send2UE orientation settings showing Blender axes, the Unreal reference and the selected import offset."
    label: "Orientation"
    caption: "2 December 2026 — visual axis guide with signed Forward and Up selectors. The diagrams show reference axes, not a mesh preview."
  - src: ../../assets/send2ue/material-sync.png
    alt: "Modern Send2UE material instance panel with Read from Unreal, Send parameter changes, roughness override and Capture controls."
    label: "Material sync"
    caption: "1 December 2026 — material parameter workflow in a Blender UI test scene, with inherited values and explicit capture of pending node edits."
---

## Overview

Modern Send2UE is my independent Blender-to-Unreal pipeline extension. Its public repository describes an active-development prerelease, rather than a finished production release.

As reviewed on **9 December 2026**, the public release is **0.1.21**, while the local **0.1.22 development preview** adds surface and transparency controls for generated materials. The screenshots above include this newer local work; it is not yet a public release.

[Browse the public source and README](https://github.com/Sparda15/modern-send2ue) or [view the available releases](https://github.com/Sparda15/modern-send2ue/releases).

## Problem / Objective

Move assets between Blender and a running Unreal Editor through a repeatable workflow, with control over names, orientation and materials.

## Architecture

The documented workflow has three stages:

1. Select the objects or rigs in Blender.
2. Export assets as GLB to a file path accessible to both editors.
3. Send them to Unreal Editor using its Python connection and Interchange import support.

## Technologies

Python, Blender extensions, Unreal Editor scripting, GLB and Interchange.

## Implementation Details

The public README documents static and skeletal meshes, animation clips and shape keys. Material workflows include Blender PBR materials, existing Unreal materials and material instances, plus a limited basic-node translator and parameter synchronisation.

The orientation guide compares Blender and Unreal reference axes with the selected import offset. Signed Forward/Up selectors support 24 valid axis combinations, with an advanced angle mode for other rotations.

The local 0.1.22 preview adds **Auto, Opaque, Masked and Translucent** modes, an **alpha cutoff** for masked materials and **two-sided** rendering settings. These settings belong to the generated master material; shared instances use their source's settings. The first Push creates a missing master, while changing an existing generated graph requires an explicit rebuild.

These capabilities are described in the public README and local development notes. This portfolio update did not rerun the extension's integration tests.

## Technical Challenges

Editor compatibility, axis conventions and material translation need explicit boundaries. Parameter synchronisation is not a reconstruction of arbitrary Unreal shader graphs and does not download texture images.

Generated-material changes are checked before replacing a graph. Local tests exercise Blender data and simulated Unreal APIs; real shader compilation and visual acceptance of the new surface modes remain pending in Unreal.

## Performance & Results

Source and the 0.1.21 prerelease are public. The 7 December local development notes report Blender 5.3 testing of the new surface settings, persistence and shared material sources, plus compiler tests using a simulated Unreal API. These are development records, not tests rerun for this portfolio or proof of rendering results in Unreal.

No performance benchmark is claimed here. Full compatibility checks across the target Unreal versions and visual validation of the newer material paths remain work in progress.

## Screenshots & Videos

The gallery contains saved Blender UI captures from 1–7 December 2026: surface settings, the orientation guide and material parameter synchronisation. They show the actual extension interface in development test scenes without a live Unreal connection. A recorded end-to-end transfer and Unreal render comparison remain future additions.

## Repository / Source Code

[Modern Send2UE on GitHub](https://github.com/Sparda15/modern-send2ue). The repository identifies JMF as author and uses GPL-3.0-or-later. This is an independent project, not an official Epic Games or Blender Foundation release.

## Lessons Learned

The current implementation separates geometry transfer from material parameter updates and makes graph replacement an explicit action. The development notes also distinguish Blender validation, simulated Unreal tests and engine acceptance, so each result has a clear scope.
