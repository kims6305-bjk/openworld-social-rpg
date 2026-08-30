/**
 * [v0.1] scene_core — Three.js 씬/카메라/렌더러 초기화
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let _scene, _camera, _renderer, _composer, _controls;

export function getScene() { return _scene; }
export function getCamera() { return _camera; }
export function getRenderer() { return _renderer; }
export function getComposer() { return _composer; }
export function getControls() { return _controls; }

export async function init({ width = window.innerWidth, height = window.innerHeight, fov = 55, bgColor = 0x000000 } = {}) {
  _scene = new THREE.Scene();
  _scene.background = new THREE.Color(bgColor);

  _camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 1200);
  _camera.position.set(0, 60, 120);

  const canvas = document.getElementById('app');
  _renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  _renderer.setSize(width, height);
  _renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  _renderer.shadowMap.enabled = true;

  _controls = new OrbitControls(_camera, _renderer.domElement);
  _controls.enableDamping = true;
  _controls.dampingFactor = 0.08;
  _controls.maxPolarAngle = Math.PI / 2.05;
  _controls.target.set(0, 0, 0);
}

export function addToScene(obj) { _scene.add(obj); }
export function removeFromScene(obj) { _scene.remove(obj); }
