const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));


// Desktop interactive rotation
const logo3d = document.getElementById('logo3d');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        const xPercent = (e.clientX / window.innerWidth - 0.5) * 2;
        const yPercent = (e.clientY / window.innerHeight - 0.5) * 2;
        const rotateY = xPercent * 40;
        const rotateX = -yPercent * 40;
        logo3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
}













// Get the canvas inside area1
const canvas = document.getElementById("scene");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);

// Lighting
const light = new THREE.PointLight(0xffffff, 1.5);
light.position.set(10, 10, 10);
scene.add(light);

// Cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ffff });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Camera position
camera.position.z = 5;

// Particles
const particleCount = 600;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) positions[i] = 0;

const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.05,
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Cube explode animation
function explodeCube() {
    gsap.to(cube.scale, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.5,
        onComplete: () => scene.remove(cube)
    });

    const positions = particleGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const spread = 3;
        const targetX = (Math.random() - 0.5) * spread * 5;
        const targetY = (Math.random() - 0.5) * spread * 5;
        const targetZ = (Math.random() - 0.5) * spread * 5;

        gsap.to(positions, {
            [i3]: targetX,
            [i3 + 1]: targetY,
            [i3 + 2]: targetZ,
            duration: 3,
            ease: "power2.out",
            onUpdate: () => (particleGeometry.attributes.position.needsUpdate = true)
        });
    }
}

// Bounce cube then explode
cube.scale.set(0, 0, 0);
gsap.to(cube.scale, {
    x: 1,
    y: 1,
    z: 1,
    duration: 1,
    ease: "bounce.out",
    onComplete: explodeCube
});

// Mouse movement effect
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / canvas.clientWidth) * 2 - 1;
    const y = -(e.clientY / canvas.clientHeight) * 2 + 1;
    gsap.to(camera.position, { x: x * 2, y: y * 2, duration: 0.5 });
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;
    renderer.render(scene, camera);
}
animate();

// Resize handler
window.addEventListener("resize", () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
});


















const header = document.querySelector('header');
const links = document.querySelectorAll('header a');
const sections = document.querySelectorAll('div[id^="area"]'); // all sections with id starting with area

function getBackgroundBrightness(element) {
    const style = getComputedStyle(element);
    let bg = style.backgroundColor;

    // Convert rgb(a) to numbers
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return 255; // fallback to bright
    const r = parseInt(match[1]);
    const g = parseInt(match[2]);
    const b = parseInt(match[3]);

    // Standard formula to compute brightness
    return (r * 299 + g * 587 + b * 114) / 1000;
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const brightness = getBackgroundBrightness(entry.target);
            const color = brightness < 128 ? '#ffffff' : '#111111'; // dark bg → white text, light bg → dark text
            header.style.color = color;
            links.forEach(link => link.style.color = color);
        }
    });
}, { threshold: 0.3 }); // trigger when 30% of section visible

sections.forEach(section => observer.observe(section));













const projects = [
    {
        title: "Project Title 1",
        desc: "Project 1. Movie trailer "
    },
    {
        title: "Project Title 2",
        desc: "Project 2. Comic Book"
    },
    {
        title: "Project Title 3",
        desc: "Project 3. Web Development"
    }
];

// Function to update text when an image is clicked
function selectWork(index) {
    document.getElementById("work-title").innerText = projects[index].title;
    document.getElementById("work-desc").innerText = projects[index].desc;
}










const galleryImgs = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector("#lightbox .close");
const prevBtn = document.querySelector("#lightbox .prev");
const nextBtn = document.querySelector("#lightbox .next");

let currentIndex = 0;

// Open lightbox
galleryImgs.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Prev & Next
function showImage(index) {
  if (index < 0) index = galleryImgs.length - 1;
  if (index >= galleryImgs.length) index = 0;
  lightboxImg.src = galleryImgs[index].src;
  currentIndex = index;
}

prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

// Close on background click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

