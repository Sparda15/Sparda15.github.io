---
title: "Modern Send2UE"
description: "A Blender extension for transferring meshes, animations and materials to Unreal Editor through GLB and Interchange."
category: "Tools & Plugins"
status: "In Development"
technologies: ["Python", "Blender", "Unreal Engine", "GLB / Interchange"]
featured: true
order: -10
repository: "https://github.com/Sparda15/modern-send2ue"
---

## Overview

Modern Send2UE is my independent Blender-to-Unreal pipeline extension. Its public repository describes an active-development prerelease, rather than a finished production release.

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

These are repository-documented capabilities. This portfolio update did not rerun the extension's integration tests.

## Technical Challenges

Editor compatibility, axis conventions and material translation need explicit boundaries. Parameter synchronisation is not a reconstruction of arbitrary Unreal shader graphs and does not download texture images.

## Performance & Results

Source and prerelease downloads are public. No performance benchmark is claimed here; consult the repository for current compatibility notes and validation status.

## Screenshots & Videos

A dedicated capture of the Blender-to-Unreal workflow will be added when available. The separate ArtStation gallery is visual work, not evidence that these assets were transferred with the extension.

## Repository / Source Code

[Modern Send2UE on GitHub](https://github.com/Sparda15/modern-send2ue). The repository identifies JMF as author and uses GPL-3.0-or-later. This is an independent project, not an official Epic Games or Blender Foundation release.

## Lessons Learned

The documentation makes compatibility and material limitations explicit. A more detailed engineering retrospective will accompany future implementation notes.
