import studio from '../assets/artstation/mustang-04.jpg';
import platform from '../assets/artstation/mustang-03.jpg';
import exterior from '../assets/artstation/mustang-01.jpg';
import side from '../assets/artstation/mustang-02.jpg';
import mp40Studio from '../assets/artstation/mp40-04.jpg';
import mp40Scene from '../assets/artstation/mp40-01.jpg';

// Original published images by Juan M Fernandez. Source checked 2026-12-08.
// Keep this supporting visual work separate from the engineering project status.
export const visualWorks = [{
  id: 'mustang',
  title: 'Mustang GT 2015',
  description: 'Vehicle modelling and presentation, with studio and exterior renders.',
  url: 'https://lastknight.artstation.com/projects/Rymmem',
  images: [
    { src: studio, label: 'Studio', alt: 'Red Mustang GT 2015 model on a reflective studio platform, front three-quarter view.', caption: 'Studio view — original render from the Mustang GT 2015 ArtStation project.' },
    { src: platform, label: 'Front', alt: 'Red Mustang model viewed from above the front on a dark circular display platform.', caption: 'Front view on a dark display platform.' },
    { src: exterior, label: 'Exterior', alt: 'Red Mustang model in an outdoor architectural setting, front three-quarter view.', caption: 'Exterior setting — the same vehicle presented with different lighting and surroundings.' },
    { src: side, label: 'Side', alt: 'Side view of the red Mustang model outside a modern building.', caption: 'Side view in the exterior setting.' },
  ],
}, {
  id: 'mp40',
  title: 'MP40 — Hard-surface asset',
  description: 'A game-ready 3D model for Unreal Engine, presented with weathered materials and contrasting lighting setups.',
  url: 'https://lastknight.artstation.com/projects/x3oxR2',
  images: [
    { src: mp40Studio, label: 'Studio', alt: 'MP40 3D model with weathered metal, red-brown panels and a black grip against a dark studio background.', caption: 'Studio render — original image from the MP 40 3D model ArtStation project.' },
    { src: mp40Scene, label: 'Scene', alt: 'Overhead render of the MP40 model and accessories arranged on a worn green surface.', caption: 'Scene presentation — overhead view with material wear and surrounding props.' },
  ],
}];
