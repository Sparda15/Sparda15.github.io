---
title: "ThermalSimulation"
description: "An Unreal Engine thermal-buffer and sensor prototype, explored through the ThermalBufferLab test scene."
category: "Simulation"
status: "In Development"
technologies: ["C++", "Unreal Engine", "HLSL", "Sensor Simulation"]
featured: true
order: -20
cover: "../../assets/thermal/lwir.png"
coverAlt: "LWIR preview of the ThermalBufferLab scene, with a cube and sphere rendered at different grey levels."
galleryNote: "Existing captures from the local ThermalBufferLab test project. The selector switches recorded views; it does not run a thermal simulation or change physical parameters. These are display previews, not calibrated sensor imagery."
gallery:
  - src: "../../assets/thermal/scene.png"
    label: "Scene"
    alt: "Unreal Editor test scene containing a cube and sphere on a plane, with editor icons visible."
    caption: "Scene — the simple geometric test environment used by ThermalBufferLab."
  - src: "../../assets/thermal/temperature.png"
    label: "Temperature"
    alt: "Temperature preview of the same plane, cube and sphere in different grey levels."
    caption: "Temperature — a greyscale display of the registered thermal objects."
  - src: "../../assets/thermal/lwir.png"
    label: "LWIR"
    alt: "LWIR radiance preview of the scene, with a bright sphere and darker cube and plane."
    caption: "LWIR radiance — a recorded preview from the laboratory, shown without a numerical measurement overlay."
---

## Overview

ThermalSimulation is an independent Unreal Engine prototype for inspecting thermal properties and sensor outputs. ThermalBufferLab provides a small C++ test environment with simple geometry, separate from employer work.

**In development.** The current portfolio preview uses captures already saved in the local laboratory. No public repository is linked yet.

## Problem / Objective

Make temperature, emissivity and infrared output inspectable alongside geometric scene buffers, while keeping physical radiance separate from optional sensor effects.

## Architecture

The plugin registers C++ providers with the Scene Buffers system. Thermal components associate scene objects with thermal material data. Separate providers expose temperature, emissivity, MWIR/LWIR radiance and MWIR/LWIR sensor views.

## Technologies

C++, Unreal Engine rendering, HLSL shaders and editable sensor profiles. Python scripts in the laboratory support scene setup and capture validation.

## Implementation Details

The local documentation describes thermal property inspection, band-integrated emission and optional atmosphere, noise, response and quantisation effects. It also describes local constant-density thermal volumes. The gallery above shows only the base scene, temperature and LWIR previews; it is not evidence for every documented mode.

## Technical Challenges

Keeping scene identifiers, thermal data and rendering consistent is central to the prototype. Display previews must also remain distinct from raw physical outputs. The current model does not provide calibrated sensor imagery, arbitrary volumetric cloud sampling or scattering.

## Performance & Results

The project contains local validation scripts and records. They were not rerun for this portfolio update. No GPU timing, frame-rate improvement, large-scene performance or cross-platform certification is claimed.

## Screenshots & Videos

Use the view selector above to inspect the saved laboratory captures. These images retain their original framing and editor overlays. Dedicated presentation captures and videos can be added later without changing the page template.

## Repository / Source Code

The project is currently represented from local documentation and captures supplied through the owner's project path. A public source link will be added if one becomes available.

## Lessons Learned

The prototype documents a distinction between physical quantities, sensor processing and display mapping. Further conclusions will be added as development and validation continue.
