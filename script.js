/* ---------------- SCROLL ANIMATION WITH INTERSECTION OBSERVER ---------------- */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries){
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all scroll items
document.querySelectorAll('.scroll-item').forEach(item => {
    observer.observe(item);
});


/* ---------------- HAMBURGER MENU TOGGLE ---------------- */
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

if(hamburger){
    hamburger.addEventListener("click", function(){
        hamburger.classList.toggle("active");
        nav.classList.toggle("active");
    });
    
    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", function(){
            hamburger.classList.remove("active");
            nav.classList.remove("active");
        });
    });
}


/* ---------------- TYPING EFFECT ---------------- */
const words = [
"Full Stack Developer",
"Web Application Builder",
"Problem Solver",
"Software Developer"
];

let i = 0, j = 0, deleting = false;
const typing = document.querySelector(".typing-text");

function type(){
    if(!typing) return; // prevents crash if element missing

    let word = words[i];

    if(!deleting){
        typing.textContent = word.substring(0, j++);
    } else {
        typing.textContent = word.substring(0, j--);
    }

    if(j === word.length){
        deleting = true;
        setTimeout(type, 1200);
        return;
    }

    if(j === 0){
        deleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(type, deleting ? 40 : 80);
}

if(typing){
    type();
}


/* ---------------- CONTACT FORM ---------------- */
const form = document.getElementById("contact-form");

if(form){
form.addEventListener("submit", async function(e){
    e.preventDefault();

    const statusEl = document.getElementById('form-status');
    if(statusEl) statusEl.textContent = 'Sending message...';

    const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
    };

    try {
        const res = await fetch('/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();

        if(res.ok){
            if(statusEl) statusEl.textContent = 'Message sent successfully!';
            form.reset();
        } else {
            if(statusEl) statusEl.textContent = data.error || 'Failed to send message';
        }

    } catch(err){
        if(statusEl) statusEl.textContent = 'Error sending message';
        console.error(err);
    }
});
}


/* ---------------- 3D PARTICLE BACKGROUND ---------------- */
const canvas = document.getElementById("bg");

if(canvas && typeof THREE !== "undefined"){

const renderer = new THREE.WebGLRenderer({canvas: canvas, alpha:true});
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
1,
1000
);

camera.position.z = 400;

const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2500;

const posArray = new Float32Array(particlesCount * 3);

for(let i=0;i<particlesCount*3;i++){
    posArray[i] = (Math.random() - 0.5) * 1000;
}

particlesGeometry.setAttribute(
'position',
new THREE.BufferAttribute(posArray,3)
);

const particlesMaterial = new THREE.PointsMaterial({
    size: 1.2,
    color: 0x00ffff
});

const particlesMesh = new THREE.Points(
particlesGeometry,
particlesMaterial
);

scene.add(particlesMesh);

/* mouse movement */
document.addEventListener("mousemove",(event)=>{
    let x = (event.clientX/window.innerWidth - 0.5);
    let y = (event.clientY/window.innerHeight - 0.5);

    particlesMesh.rotation.y = x * 0.6;
    particlesMesh.rotation.x = y * 0.6;
});

/* animation */
function animate(){
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.0008;
    renderer.render(scene,camera);
}
animate();

/* resize */
window.addEventListener("resize",()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth,window.innerHeight);
});

}