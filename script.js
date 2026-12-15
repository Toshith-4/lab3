// 1. THREE.JS 3D INTERACTIVE PARTICLE TORUS KNOT
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 28;

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create 3D Torus Knot Particle Mesh
const geometry = new THREE.TorusKnotGeometry(9, 2.6, 180, 24);
const material = new THREE.PointsMaterial({
  size: 0.14,
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.75,
  blending: THREE.AdditiveBlending
});

const particleMesh = new THREE.Points(geometry, material);
particleMesh.position.x = 8;
scene.add(particleMesh);

// Subtle Starfield
const starGeo = new THREE.BufferGeometry();
const starCount = 900;
const starPos = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
  starPos[i] = (Math.random() - 0.5) * 90;
}

starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({
  size: 0.08,
  color: 0xa78bfa,
  transparent: true,
  opacity: 0.5
});
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

// Mouse Parallax Tracking
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function animate() {
  requestAnimationFrame(animate);

  particleMesh.rotation.y += 0.0025;
  particleMesh.rotation.x += 0.0015;

  // Smooth cursor parallax
  particleMesh.rotation.y += (mouseX * 0.4 - particleMesh.rotation.y) * 0.03;
  particleMesh.rotation.x += (-mouseY * 0.4 - particleMesh.rotation.x) * 0.03;
  stars.rotation.y -= 0.0005;

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 2. 3D CARD TILT & SPOTLIGHT EFFECT
const cards = document.querySelectorAll('.tilt-card');

cards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spotlight coordinates
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    // 3D Tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

