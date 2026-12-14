---
title: "VTuber Lab — Unreal Engine 5.7"
description: "A C++ lab for driving facial expressions and head poses on 2D puppets, 3D characters and VRM avatars in Unreal Engine."
category: "Unreal Engine Systems"
status: "In Development"
technologies: ["C++", "Unreal Engine 5.7", "OpenCV", "VRM4U"]
featured: true
order: -5
repository: "https://github.com/Sparda15/VTuber-UE5.7"
cover: ../../assets/vtuber/Panel.png
coverAlt: "Cyan 3D test puppet beside the facial tracking control panel in Unreal Engine."
galleryNote: "Unreal Engine 5.7.4 captures from 14 December 2026. The poses use synthetic input. Seed-san model © VirtualCast, Inc. · VRM Public License 1.0."
gallery:
  - src: ../../assets/vtuber/Seed_wink.png
    alt: "The Seed-san VRM avatar winking with a slight smile and a tilted head."
    label: "VRM wink"
    caption: "Seed-san by VirtualCast, Inc. — a synthetic wink and smile applied to the VRM avatar."
  - src: ../../assets/vtuber/Seed_neutral.png
    alt: "Seed-san facing forward with both eyes open and a relaxed mouth."
    label: "VRM neutral"
    caption: "Seed-san by VirtualCast, Inc. — reference pose before applying the expression controls."
  - src: ../../assets/vtuber/Seed_mouth.png
    alt: "Seed-san turning the head with an open mouth and both eyes open."
    label: "VRM pose"
    caption: "Seed-san by VirtualCast, Inc. — jaw opening combined with a head turn."
  - src: ../../assets/vtuber/Panel.png
    alt: "The 3D robot and the Spanish tracking panel with avatar, tracking provider and camera selectors."
    label: "Tracking panel"
    caption: "The in-engine control panel with the 3D demo selected and camera capture stopped."
  - src: ../../assets/vtuber/01_neutral.png
    alt: "A flat blue test robot and a shaded cyan 3D robot with open eyes and neutral mouths against a black background."
    label: "Neutral"
    caption: "Neutral pose — the same synthetic face frame applied to a flat 2D puppet and a volumetric 3D puppet."
  - src: ../../assets/vtuber/02_wink_smile.png
    alt: "The 2D and 3D test robots tilt their heads, close one eye and widen their mouths in a synthetic wink and smile pose."
    label: "Wink & smile"
    caption: "Wink and smile — independent eyelid control, mouth scaling and head pose rendered in Unreal."
  - src: ../../assets/vtuber/03_mouth_pose.png
    alt: "The flat and volumetric test robots show open round mouths and tilted heads."
    label: "Mouth & pose"
    caption: "Mouth and head pose — synthetic jaw opening and rotation applied to geometric components."
---

## Overview

An independent Unreal Engine 5.7.4 C++ starter project exploring the connection between camera input, facial tracking and VRM avatars. The public repository includes the VTuber_API plugin and VRM4U integration. It is an integration laboratory in development, not a finished avatar application.

The gallery compares the same kinds of expression on two procedural test puppets and a VRM avatar. A control panel inside Unreal lets me select the active character and tracking provider, choose a camera and calibrate the pose.

## Problem / Objective

Provide a foundation for testing tracking data in Unreal, exposing it to C++ and Blueprints and connecting it to an avatar animation workflow.

## Architecture

The components separate webcam capture, tracking providers and avatar import. `CameraTrackingComponent` exposes tracking frames through `OnFaceFrameUpdated` and `GetLatestFaceFrame`. VRM4U supplies avatar import. The local Seed-san integration maps expression channels to facial controls and distributes rotation across the neck and head.

The test puppets inherit from `VTuberTestAvatar` and receive frames through `ApplyTrackingFrame`. Separate geometric components represent the eyes, mouth and head. These puppets are not Live2D or VRM models, and they do not use skeletal meshes or morph targets.

## Technologies

C++, Unreal Engine 5.7.4, OpenCV 4.12.0 and VRM4U. The repository targets Windows x64 and documents the required Visual Studio toolchain and third-party dependencies.

## Implementation Details

Fake tracking mode exercises the data path without a webcam. The local gallery can load a separate VRM file and switch between avatars. Expression names and available controls vary by model.

The separate `L_ExpressionGallery` map creates both test puppets and cycles through neutral, wink/smile and open-mouth/head-pose frames. `BlinkL` and `BlinkR` control each eyelid, `JawOpen` scales the mouth and `Smile` widens it. The flat puppet uses planar tilt and small offsets; the 3D puppet uses yaw, pitch and roll.

The README also describes webcam capture, basic Haar face detection and an external OpenSeeFace UDP provider. Basic face detection is not a full facial performance tracker, and the external tracker runs separately from Unreal.

## Technical Challenges

Tracking providers, camera devices, avatar rigs and engine versions introduce different integration boundaries. The documented workflow requires explicit animation mapping and validation with real hardware and avatar assets.

## Performance & Results

The repository's [validation record](https://github.com/Sparda15/VTuber-UE5.7/blob/main/VALIDATION.md) reports a successful Editor Win64 build, expression parser tests and synthetic UDP integration through the real receiver. It also records three 1600 × 900 images rendered offscreen with Unreal 5.7.4 and D3D12 for the 2D/3D gallery.

The local development record for 14 December documents the Seed-san GPU reload test and simulated OpenSeeFace and VMC input. The poses shown here were generated with repeatable test data. Live webcam accuracy, support across other VRM models and packaged builds need separate validation.

## Screenshots & Videos

The 14 December gallery includes three VRM poses, the tracking panel and three paired puppet renders from the local development build. The [Seed-san sample model](https://github.com/vrm-c/vrm-specification/tree/master/samples/Seed-san) is © VirtualCast, Inc., used under the [VRM Public License 1.0](https://vrm.dev/en/licenses/1.0/). The portfolio includes rendered images only.

The [test-avatar guide](https://github.com/Sparda15/VTuber-UE5.7/blob/main/Docs/TestAvatars.md) explains the scene, reusable actors and capture script. Live OpenSeeFace input is connected to both actors through the `-VTuberLive` option, but visual validation with a person remains pending.

## Repository / Source Code

[Explore VTuber-UE5.7 on GitHub](https://github.com/Sparda15/VTuber-UE5.7). Consult the README and validation notes for the current setup, supported paths and limitations. Third-party components retain their own licences and notices.

## Lessons Learned

Separating capture, tracking data and avatar animation makes it possible to test each integration independently. A detailed retrospective will follow further validation.
