import * as THREE from "https://unpkg.com/three@0.158.0/build/three.module.js?module";
import { OBJLoader } from "https://unpkg.com/three@0.158.0/examples/jsm/loaders/OBJLoader.js?module";
import { OrbitControls } from "https://unpkg.com/three@0.158.0/examples/jsm/controls/OrbitControls.js?module";

const initDropdowns = () => {
  const dropdowns = document.querySelectorAll(".dropdown");
  const closeAll = () => dropdowns.forEach((d) => d.classList.remove("open"));

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      const isOpen = dropdown.classList.contains("open");
      closeAll();
      if (!isOpen) dropdown.classList.add("open");
    });

    dropdown.addEventListener("mouseenter", () => dropdown.classList.add("open"));
    dropdown.addEventListener("mouseleave", () => dropdown.classList.remove("open"));
  });

  document.addEventListener("click", (event) => {
    const isDropdown = Array.from(dropdowns).some((d) => d.contains(event.target));
    if (!isDropdown) closeAll();
  });
};

const initMobileMenu = () => {
  const toggle = document.querySelector(".nav-toggle");
  const panel = document.querySelector(".nav-right");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    const open = !panel.classList.contains("open");
    panel.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => panel.classList.remove("open"));
  });
};

class OBJViewport {
  constructor(container) {
    this.container = container;
    this.src = container.dataset.objSrc;
    if (!this.src) return;

    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x0b0b0b, 1);
    this.container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    this.camera.position.set(0.6, 1.2, 2.2);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.6;

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(2, 2, 3);
    this.scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 0.4);
    backLight.position.set(-2, -1, -2);
    this.scene.add(backLight);

    this.container.classList.add("is-loading");
    this.loader = new OBJLoader();
    this.loadModel();

    this.onResize();
    window.addEventListener("resize", () => this.onResize());
    this.animate();
  }

  loadModel() {
    this.loader.load(
      this.src,
      (obj) => {
        obj.traverse((child) => {
          if (child.isMesh) {
            child.material = new THREE.MeshStandardMaterial({
              color: 0xf4f4f4,
              roughness: 0.65,
              metalness: 0.18,
            });
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const maxSide = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.6 / maxSide;
        obj.scale.setScalar(scale);

        box.setFromObject(obj);
        const center = box.getCenter(new THREE.Vector3());
        obj.position.sub(center);

        this.scene.add(obj);
        this.container.classList.remove("is-loading");
      },
      undefined,
      (error) => {
        console.error("OBJ load error", error);
        this.container.classList.remove("is-loading");
        this.container.classList.add("is-error");
      }
    );
  }

  onResize() {
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 450;
    this.renderer.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}

const initOBJViewers = () => {
  const viewers = document.querySelectorAll("[data-obj-src]");
  if (!viewers.length) return;
  viewers.forEach((container) => new OBJViewport(container));
};

const initSite = () => {
  initDropdowns();
  initMobileMenu();
  initOBJViewers();
};

document.addEventListener("DOMContentLoaded", initSite);
