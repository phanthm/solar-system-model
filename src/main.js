import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const otherPlanetRotationSpeeds = {
  Venus: 0.005,
  Earth: 0.02,
  Mars: 0.025,
  Jupiter: 0.05,
  Saturn: 0.045,
  Uranus: 0.03,
  Neptune: 0.035,
};

const planets = [
  {
    name: "Mercury",
    texturePath: "static/textures/mercury.jpg",
    position: 2,
    radius: 0.1,
    speed: 1,
    rotationSpeed: 0,
  },
  {
    name: "Venus",
    texturePath: "static/textures/venus.jpg",
    position: 4,
    radius: 0.2,
    speed: 0.75,
    rotationSpeed: 0.005,
  },
  {
    name: "Earth",
    texturePath: "static/textures/earth_daymap.jpg",
    position: 7,
    radius: 0.25,
    speed: 0.7,
    rotationSpeed: 0.02,
  },
  {
    name: "Mars",
    texturePath: "static/textures/mars.jpg",
    position: 10,
    radius: 0.13,
    speed: 0.5,
    rotationSpeed: 0.025,
  },
  {
    name: "Jupiter",
    texturePath: "static/textures/jupiter.jpg",
    position: 15,
    radius: 0.5,
    speed: 0.25,
    rotationSpeed: 0.015,
  },
  {
    name: "Saturn",
    texturePath: "static/textures/saturn.jpg",
    position: 22,
    radius: 0.45,
    speed: 0.2,
    rotationSpeed: 0.01,
  },
  {
    name: "Uranus",
    texturePath: "static/textures/uranus.jpg",
    position: 29,
    radius: 0.35,
    speed: 0.15,
    rotationSpeed: 0.02,
  },
  {
    name: "Neptune",
    texturePath: "static/textures/neptune.jpg",
    position: 36,
    radius: 0.32,
    speed: 0.1,
    rotationSpeed: 0.02,
  },
];

const loader = new THREE.TextureLoader();
const cubeTextureLoader = new THREE.CubeTextureLoader();
cubeTextureLoader.setPath("static/textures/cubeMap/");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

const backgroundCubemap = cubeTextureLoader.load([
  "px.png",
  "nx.png",
  "py.png",
  "ny.png",
  "pz.png",
  "nz.png",
]);
scene.background = backgroundCubemap;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

const sunTexture = loader.load("static/textures/sun.jpg");
sunTexture.colorSpace = THREE.SRGBColorSpace;
const geometry = new THREE.SphereGeometry(1, 32, 16);
const sunMaterial = new THREE.MeshBasicMaterial({
  map: sunTexture,
});
const sun = new THREE.Mesh(geometry, sunMaterial);
scene.add(sun);

function createSaturnRing(saturnMesh, radius, width) {
  const ringGeometry = new THREE.RingGeometry(radius, radius + width, 32, 1);
  const ringTexture = loader.load("static/textures/saturn_ring.jpg");
  const ringMaterial = new THREE.MeshStandardMaterial({
    map: ringTexture,
    side: THREE.DoubleSide,
  });
  const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
  ringMesh.rotation.x = Math.PI / 2;
  saturnMesh.add(ringMesh);
}

let planetMeshes = [];
planets.forEach((planet) => {
  const planetTexture = loader.load(planet.texturePath);
  const planetMaterial = new THREE.MeshStandardMaterial({ map: planetTexture });
  planetMaterial.colorSpace = THREE.SRGBColorSpace;
  const sphere = new THREE.Mesh(geometry, planetMaterial);
  sphere.scale.setScalar(planet.radius);
  sphere.position.x = planet.position;
  planetMeshes.push(sphere);
  if (planet.name == "Saturn") createSaturnRing(sphere, 1.5, 1);
  sun.add(sphere);
});

const pointLight = new THREE.PointLight(0xffffff, 80);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);
scene.add(pointLight);

camera.position.z = 50;
camera.position.y = 5;
const controls = new OrbitControls(camera, renderer.domElement);

function animate() {
  const time = performance.now() * 0.001;
  planetMeshes.forEach((planetMesh, i) => {
    planetMesh.rotation.y += planets[i].rotationSpeed;
    planetMesh.position.x =
      Math.sin(time * planets[i].speed) * planets[i].position;
    planetMesh.position.z =
      Math.cos(time * planets[i].speed) * planets[i].position;
  });
  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener("resize", onWindowResize, false);

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
