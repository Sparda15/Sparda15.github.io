---
title: "VTuber Lab — Unreal Engine 5.7"
description: "A C++ integration laboratory for camera capture, tracking providers and VRM avatars in Unreal Engine."
category: "Unreal Engine Systems"
status: "In Development"
technologies: ["C++", "Unreal Engine 5.7", "OpenCV", "VRM4U"]
featured: true
order: -5
repository: "https://github.com/Sparda15/VTuber-UE5.7"
---

## Overview

An independent Unreal Engine 5.7.4 C++ starter project exploring the connection between camera input, facial tracking and VRM avatars. The public repository includes the VTuber_API plugin and VRM4U integration. It is an integration laboratory in development, not a finished avatar application.

## Problem / Objective

Provide a foundation for testing tracking data in Unreal, exposing it to C++ and Blueprints and connecting it to an avatar animation workflow.

## Architecture

The documented components separate webcam capture, tracking providers and avatar import. `CameraTrackingComponent` exposes tracking frames through `OnFaceFrameUpdated` and `GetLatestFaceFrame`. VRM4U supplies avatar import; mapping tracking values to bones and morph targets is a separate animation task.

## Technologies

C++, Unreal Engine 5.7.4, OpenCV 4.12.0 and VRM4U. The repository targets Windows x64 and documents the required Visual Studio toolchain and third-party dependencies.

## Implementation Details

Fake tracking mode provides a smoke-test path without requiring a webcam. The default game mode exercises tracking and logs results; it does not automatically spawn or animate an avatar. A VRM model must be supplied separately.

The README also describes webcam capture, basic Haar face detection and an external OpenSeeFace UDP provider. Basic face detection is not a full facial performance tracker, and the external tracker runs separately from Unreal.

## Technical Challenges

Tracking providers, camera devices, avatar rigs and engine versions introduce different integration boundaries. The documented workflow requires explicit animation mapping and validation with real hardware and avatar assets.

## Performance & Results

The repository documents an Editor Win64 build following migration to Unreal 5.7.4. This portfolio update did not build or execute the project. Real camera tracking, avatar rendering, external-provider compatibility and Shipping builds remain validation work; no performance measurements are claimed here.

## Screenshots & Videos

Dedicated captures will be added after a representative camera-to-avatar workflow has been validated. No stock or unrelated render is presented as evidence of this project.

## Repository / Source Code

[Explore VTuber-UE5.7 on GitHub](https://github.com/Sparda15/VTuber-UE5.7). Consult the README and validation notes for the current setup, supported paths and limitations. Third-party components retain their own licences and notices.

## Lessons Learned

Separating capture, tracking data and avatar animation makes it possible to test each integration independently. A detailed retrospective will follow further validation.
