import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color('grey');

const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled = true;//影
//camera
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 10, 20)
camera.lookAt(scene.position);
const controls = new OrbitControls(camera, renderer.domElement);
//座標
const axes = new THREE.AxisHelper(20);
scene.add(axes);
//AmbientLight
const light = new THREE.AmbientLight(0x999999);
scene.add(light)
// spotlight
const spotLight = new THREE.SpotLight(0xFFFFFF, 2, 100, Math.PI / 8, 1);
spotLight.position.set(0, 20, 10);
spotLight.castShadow = true;
scene.add(spotLight);
const lightHelper = new THREE.SpotLightHelper(spotLight);
scene.add(lightHelper);
const dLightShadowHelper = new THREE.CameraHelper(spotLight.shadow.camera);
scene.add(dLightShadowHelper);
//plane
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshPhongMaterial({ color: 0xbbbbbb, side:THREE.DoubleSide });
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -110 * (Math.PI / 180 );
plane.position.y = -2.5;
plane.receiveShadow = true;//影
scene.add(plane);
//ジオメトリ
const material = new THREE.MeshStandardMaterial({color: 'green', flatShading:true});
addGeometries(scene)
 
function addGeometries(scene) {
   const geoms = [];
   geoms.push(new THREE.BoxGeometry(1, 1, 1))
   geoms.push( new THREE.SphereGeometry(0.5))
   geoms.push(new THREE.ConeGeometry(0.5, 1))
   geoms.push(new THREE.CylinderGeometry(0.5, 0.5,1))
   geoms.push(new THREE.TorusGeometry(0.5, 0.25))
   geoms.push(new THREE.IcosahedronGeometry(0.5))
   geoms.push(new THREE.DodecahedronGeometry(0.5))
   geoms.push(new THREE.OctahedronGeometry(0.5))
   geoms.push(new THREE.TetrahedronGeometry(0.5))
   geoms.push(new THREE.CircleGeometry(0.5))
   geoms.forEach((geom, index)=>{
     let y,z;
     index % 2 === 0 ? y = 2.5 : y = 5
     index % 2 === 0 ? z = 5 : z = 0
     const mesh = new THREE.Mesh(geom,  material);
     mesh.position.set(-4 + (index * 1), y, z)
     mesh.castShadow = true; //影
     scene.add(mesh)
   }) 
}

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  controls.update();
  lightHelper.update();
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}

