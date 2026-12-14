---
title: "ThermalSimulation"
description: "Compare visible and infrared views of clouds, ocean surfaces, materials and Niagara effects in Unreal Engine."
category: "Simulation"
status: "In Development"
technologies: ["C++", "Unreal Engine", "HLSL", "Sensor Simulation"]
featured: true
order: -20
cover: ../../assets/thermal/01_Orbita_Lit.png
coverAlt: "Cloud formations over a blue ocean along the curved horizon in ThermalBufferLab."
galleryNote: "Recorded in Unreal Engine 5.7.4 on 14 December 2026. Each infrared band has its own display scale. Clouds, water and particles can move between consecutive captures."
comparisons:
  - label: "Orbit"
    description: "Clouds over the ocean along the curved horizon"
    visible: ../../assets/thermal/01_Orbita_Lit.png
    lwir: ../../assets/thermal/01_Orbita_LWIR.png
    mwir: ../../assets/thermal/01_Orbita_MWIR.png
  - label: "Sea level"
    description: "The ocean horizon seen from near the waterline"
    visible: ../../assets/thermal/02_Cielo_Lit.png
    lwir: ../../assets/thermal/02_Cielo_LWIR.png
    mwir: ../../assets/thermal/02_Cielo_MWIR.png
  - label: "Aerial"
    description: "Sunlight reflected on the ocean from an elevated viewpoint"
    visible: ../../assets/thermal/03_Altura_Lit.png
    lwir: ../../assets/thermal/03_Altura_LWIR.png
    mwir: ../../assets/thermal/03_Altura_MWIR.png
  - label: "Water"
    description: "Close view of a sphere with a rippled water surface"
    visible: ../../assets/thermal/04_Agua_Lit.png
    lwir: ../../assets/thermal/04_Agua_LWIR.png
    mwir: ../../assets/thermal/04_Agua_MWIR.png
  - label: "Metal"
    description: "Painted metal surfaces in the materials test scene"
    visible: ../../assets/thermal/05_Metal_Lit.png
    lwir: ../../assets/thermal/05_Metal_LWIR.png
    mwir: ../../assets/thermal/05_Metal_MWIR.png
  - label: "Niagara"
    description: "Smoke, flame and sparks in the Niagara test scene"
    visible: ../../assets/thermal/06_Niagara_Lit.png
    lwir: ../../assets/thermal/06_Niagara_LWIR.png
    mwir: ../../assets/thermal/06_Niagara_MWIR.png
---

## Overview

ThermalSimulation is my independent Unreal Engine prototype for inspecting thermal properties and sensor outputs. The ThermalBufferLab project brings together a georeferenced ocean and atmosphere, material samples and Niagara effects.

**In development.** The gallery shows six scenes from my local build of ThermalBufferLab.

## Problem / Objective

Make temperature, emissivity and infrared output inspectable alongside geometric scene buffers, while keeping physical radiance separate from optional sensor effects.

## Architecture

The plugin registers C++ providers with the Scene Buffers system. Thermal components associate scene objects with thermal material data. Separate providers expose temperature, emissivity, MWIR/LWIR radiance and MWIR/LWIR sensor views.

## Technologies

C++, Unreal Engine rendering, HLSL shaders and editable sensor profiles. Python scripts in the laboratory support scene setup and capture validation.

## Implementation Details

The lab combines thermal material properties with atmospheric and sensor effects. The comparison above pairs visible renders with long-wave infrared (LWIR) and mid-wave infrared (MWIR) previews. The orbital scene shows cloud cover over the ocean, while the Niagara scene shows smoke, flame and particles.

## Technical Challenges

Keeping scene identifiers, thermal data and rendering consistent is central to the prototype. Each band uses a separate display scale, so equal shades of grey across two views can represent different radiance values. The previews are qualitative and uncalibrated.

## Performance & Results

The images document the visual output of the prototype. Performance measurements are pending.

## Screenshots & Videos

Choose one of six scenes and a pair of views. Drag the divider to compare them or move it to either edge to see a single frame. The 18 source captures were recorded at 2560 × 1440 in ThermalBufferLab on 14 December 2026.

## Repository / Source Code

The source code is currently private.

## Lessons Learned

The prototype documents a distinction between physical quantities, sensor processing and display mapping. Further conclusions will be added as development and validation continue.
