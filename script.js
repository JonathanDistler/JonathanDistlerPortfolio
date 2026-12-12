// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]:not(.project-expand-btn)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(102, 126, 234, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        navbar.style.backdropFilter = 'none';
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styles to CSS
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #e0e7ff !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in animation to sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Add hover effects to project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add click effects to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Dynamic purple↔blue gradient background for hero
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    let animationId = null;
    let startTime = performance.now();

    function hsl(h, s, l) {
        return `hsl(${h}, ${s}%, ${l}%)`;
    }

    function animate(now) {
        const t = (now - startTime) / 1000; // seconds
        // Hue oscillates smoothly between purple (~270) and blue (~215)
        const hueCenter = 242;       // midpoint hue
        const hueAmplitude = 27;     // swing range
        const speed = 0.25;          // cycles per second

        const hue1 = hueCenter + hueAmplitude * Math.sin(2 * Math.PI * speed * t);
        const hue2 = hueCenter - hueAmplitude * Math.sin(2 * Math.PI * speed * t + Math.PI / 6);

        const color1 = hsl(hue1.toFixed(1), 70, 62);
        const color2 = hsl(hue2.toFixed(1), 68, 54);

        hero.style.background = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
        animationId = requestAnimationFrame(animate);
    }

    function start() {
        if (animationId == null) {
            startTime = performance.now();
            animationId = requestAnimationFrame(animate);
        }
    }

    function stop() {
        if (animationId != null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    start();
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop(); else start();
    });
});

// Animated light blue oscillating background for project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectImages = document.querySelectorAll('.project-image');
    if (projectImages.length === 0) return;

    let animationId = null;
    let startTime = performance.now();

    function hsl(h, s, l) {
        return `hsl(${h}, ${s}%, ${l}%)`;
    }

    function animate(now) {
        const t = (now - startTime) / 1000; // seconds
        // Light blue oscillating between cyan-blue hues
        const hueCenter = 195;       // light blue/cyan midpoint
        const hueAmplitude = 15;     // swing range (lighter than hero)
        const speed = 0.3;           // cycles per second

        const hue1 = hueCenter + hueAmplitude * Math.sin(2 * Math.PI * speed * t);
        const hue2 = hueCenter - hueAmplitude * Math.sin(2 * Math.PI * speed * t + Math.PI / 6);

        // Lighter saturation and higher lightness for a softer look
        const color1 = hsl(hue1.toFixed(1), 50, 75);
        const color2 = hsl(hue2.toFixed(1), 45, 70);

        const gradient = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
        
        projectImages.forEach(img => {
            img.style.background = gradient;
        });
        
        animationId = requestAnimationFrame(animate);
    }

    function start() {
        if (animationId == null) {
            startTime = performance.now();
            animationId = requestAnimationFrame(animate);
        }
    }

    function stop() {
        if (animationId != null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    start();
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop(); else start();
    });
});

// Canvas sine waves oscillating background
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('heroWaves');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = null;
    let startTime = performance.now();

    const waves = Array.from({ length: 6 }).map((_, i) => ({
        amplitude: 14 + i * 4,
        wavelength: 120 - i * 10,
        speed: 0.7 + i * 0.08,
        phase: Math.random() * Math.PI * 2,
        color: `rgba(255,255,255,${0.05 + i * 0.012})`
    }));

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = Math.floor(rect.width);
        height = Math.floor(rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(t) {
        ctx.clearRect(0, 0, width, height);

        // oscillate a horizontal offset to create back-and-forth motion
        const xOffset = Math.sin(t * 0.0015) * 80; // +/- 80px shift

        waves.forEach((w, idx) => {
            ctx.beginPath();
            const baseline = height * (0.25 + 0.5 * (idx / (waves.length - 1)));
            const k = (Math.PI * 2) / w.wavelength;
            const omega = w.speed * 0.004; // time factor for vertical oscillation
            
            // oscillate amplitude over time - each wave has different frequency
            const amplitudeMultiplier = 0.1 + 0.9 * Math.sin(t * 0.0008 + idx * 0.5);
            const currentAmplitude = w.amplitude * amplitudeMultiplier;

            for (let x = 0; x <= width; x += 2) {
                const y = baseline + Math.sin(k * (x + xOffset) + w.phase + t * omega) * currentAmplitude;
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }

            ctx.strokeStyle = w.color;
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }

    function animate(now) {
        const t = now - startTime;
        draw(t);
        animationId = requestAnimationFrame(animate);
    }

    function start() {
        if (animationId == null) {
            startTime = performance.now();
            animationId = requestAnimationFrame(animate);
        }
    }

    function stop() {
        if (animationId != null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    resize();
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    z-index: 9999;
    transition: width 0.3s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// Add smooth reveal animation for elements
const revealElements = document.querySelectorAll('.cv-item, .class-item, .skill-item');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateX(-30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// Project data for modal
const projectData = {
    1: {
        title: "Soft Fish (SoFi) Prototype",
        description: "Soft robotic fish tail optimization project for ETH Zurich SRL, featuring computer vision analysis, MuJoCo simulation, and experimental validation.",
        tech: ["Python", "MATLAB", "C++", "MuJoCo", "Computer Vision"],
        images: [
            { src: "images/test_setup.png", caption: "Experimental Test Setup" },
            { src: "images/cv_output.png", caption: "Example CV-Output" },
            { src: "images/force_output.png", caption: "Thrust Components" },
            { src: "images/dynamic_deriv.png", caption: "Dynamical Derivation for Tail Angle" }
        ],
        videos: [
            { src: "images/Fish_Force_Test_8_30.mp4", caption: "Force Test Video" },
            { src: "assets/videos/full_fish_tail_ETHZ.MOV", caption: "Soft-Fish Tail Iteration" },
            { src: "assets/videos/fish_tail_control_dynamixel_ETHZ.MOV", caption: "Soft-Fish Tail Iteration with Dynamixel Commands" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This project was developed during my summer internship at ETH Zurich's Soft Robotics Laboratory (SRL). I was tasked with optimizing a soft-robotic tail for force-output and fish maneuverability, with a focus on creating an iterative design program for tail dimension optimization.  </p>
            
            <h3>Key Features</h3>
            <p>• Computer vision analysis for tail curvature measurement<br>
            • MuJoCo simulation with Nelder-Mead optimization<br>
            • Experimental validation within 10% accuracy<br>
            • Iterative design program for tail dimensions<br>
            • Material property analysis and selection<br>
            • Force-output optimization algorithms<br>
            • Real-time data collection and analysis</p>
            
            <h3>Technical Implementation</h3>
            <p>The project combines Python for data analysis and computer vision, MATLAB for simulation and optimization algorithms, and C++ for hardware control. The MuJoCo physics engine provides accurate simulation of the soft robotic tail dynamics, while computer vision tracks real-world performance.</p>
            
            <h3>Research Impact</h3>
            <p>This work contributes to the field of soft robotics by providing a systematic approach to optimizing soft robotic fish tails. The novel actuation method (based on scotch-yoke principles) along with the iterative design program helps researchers select optimal tail configurations based on user-specific radius-of-curvature requirements.</p>
            
            <h3>Experimental Setup</h3>
            <p>The test setup image shows the actual experimental configuration used for validating the soft robotic tail performance, including the computer vision system and data collection equipment.</p>
        `,
        links: [
            { text: "GitHub Repository", url: "https://github.com/JonathanDistler/SoftFishTail", type: "primary" },
            { text: "Open PDF", url: "assets/resume/Distler_ETHZ_Writeup.pdf", type: "primary" },
            { text: "Swim Platform PDF", url: "assets/resume/Distler_SRL_SwimPlatform.pdf", type: "primary" }
        ]
    },
    2: {
        title: "Adversary GPS Setup",
        description: "Experimental testing setup as a part of the Cornell Aerospace Adversary Lab. Involved the implementation of a GPS-localization system to accurately measure (and filter) positional data of a drone",
        tech: ["CAD Design", "Prototyping", "DFX", "Testing Protocols"],
        images: [
            { src: "images/gps_submap.png", caption: "GPS Setup" },
            { src: "images/example_positional_readout.png", caption: "Example Positional Data" }
        ],
        videos: [
            { src: "assets/videos/LowLatency.mp4", caption: "Marvelmind Localization" },
            { src: "assets/videos/drone_autonomous_flight.mp4", caption: "Drone Autonomous Flight" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This GPS setup involved the use of the Marvelmind system. The system needed to be configured to maximize the space between the stationary beacons (at a minimum of 3m), while avoiding the constraints of the laboratory including poor line-of-sight, sharp corners, and general clutter, all of which would invalidate the experimental results. </p>
            
            <h3>Key Features</h3>
            <p>
            • Room Modeling<br>
            • Realistic CAD Portrayls<br>
            • 3D-Printing<br>
            • Acoustic Principles</p>

            <h3>Innovation Impact</h3>
            <p>This GPS setup represents a very unique system in which research can be conducted at a very small-scale without losing the accuracy of larger setups. This provdides a baseline for decentralized research centers. </p>
            
            <h3>Design Process</h3>
            <p>The project follows a physics-based approach from start to finish. It required reading posted literature by the Marvelmind team to understand the acoustics of the setup, then it required developing a physics intutition to accurately position the beacons. Then, it required real-time serial communication and data-analysis in Python (as well as a basic tolerancing filter) to display the results. </p>
        
        `,
        links: [
            { text: "GitHub Repository", url: "https://github.com/JonathanDistler/AerospaceAdversarySP26/tree/main", type: "primary" },
            { text: "Open PDF", url: "assets/resume/AdversaryFA25.pdf", type: "primary" },
            { text: "Senior Design Report (PDF)", url: "assets/resume/Senior_Design.pdf", type: "primary" },
            { text: "Drone Rotation AIAA Abstract (PDF)", url: "assets/resume/Drone_Rotation_AIAA_Abstract.pdf", type: "primary" },
            { text: "MagpieMark GitHub", url: "https://github.com/JonathanDistler/MagpieMark", type: "primary" }
        ]
    },
    3: {
        title: "Hyperloop Project Team",
        description: "Cornell Project Team developing novel techniques and technologies to be implemented within the Hyperloop framework, such as battery-pack enclosures, wire-harnesses, and micro-controller holders",
        tech: ["CAD Design", "Prototyping", "DFX", "Testing Protocols"],
        images: [
            { src: "images/microcontroller_holder.png", caption: "Micro-Controller Holders" },
            { src: "images/hyperloop_pod.png", caption: "Hyperloop Carbon-Fiber Aeroshell" },
            { src: "images/wire_harnesses.png", caption: "Snap-Fit Wire Harnesses" },
            { src: "images/battery_pack_fea.png", caption: "Battery Pack Enclosure FEA" },
            { src: "images/battery_pack_top.png", caption: "Top View of Battery Pack Enclosure" },
            { src: "images/battery_pack_front.png", caption: "Front View of Battery Pack Enclosure" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This project represents a more hand-on approach to the engineering methodology. This project is multi-faceted with derivations influencing the design of the battery pack enclosure, machining brackets and other supports for the hyperloop pod, and helping to create a carbon-fiber aeroshell. </p>
            
            <h3>Key Features</h3>
            <p>• Statics Derivations<br>
            • CAD<br>
            • Technical Writing<br>
            • FEA<br>
            • Documentation of design process<br>
            • Machining and 3D Printing<br>
            • Carbon-Fiber Usage</p>
            
            <h3>Design Process</h3>
            <p>The project follows a rigorous mathematics based process through and through. For the battery pack enclosure, multiple designs were thought of, analogous statics setups were created, and FEA was implemented as a check on the stress and strain of the acrylic. For the micro-controller holders and wire-harnesses, precise CAD techniques were used to match the contours of the pod and provide precise tolerancing for the parts. </p>
            
            <h3>Innovation Impact</h3>
            <p>This project hopes to build on previously developed work on "mag-lev" locomotion to develop more energy efficient and faster transport. It also provides an R&D opportunity to develop new technologies in interdisciplinary fields. </p>
            
        `,
        links: [
            { text: "Open Hyperloop FA-25 Report PDF", url: "assets/resume/Hyperloop_FA_25.pdf", type: "primary" },
            { text: "Open Hyperloop SP-26 Aeroshell Technical Report PDF", url: "assets/resume/SQ5_Aero_Paper.pdf", type: "primary" },
            { text: "Hyperloop Changes PDF", url: "assets/resume/Hyperloop_Changes.pdf", type: "primary" }
        ]
    },
    4: {
        title: "HRC2: Human Robot Interaction",
        description: "Project as part of the Human-Robot Collaboration and Companionship Laboratory at Cornell University. My work involved developing a PDDL to represent a cooking task. Then, implementing an algorithm to follow the solved action space using the Stretch RE1 robot.",
        tech: ["Hello Robot", "Robotic Hardware", "ROS 2", "PDDL"],
        images: [],
        videos: [
            { src: "assets/videos/RVIZ.mp4", caption: "RVIZ example" },
            { src: "assets/videos/AutonomousNav.mp4", caption: "Nav2 Stack example" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This project is part of the Human-Robot Collaboration and Companionship Laboratory at Cornell University. My work involved developing a PDDL (Planning Domain Definition Language) to represent a cooking task, then implementing an algorithm to follow the solved action space using the Stretch RE1 robot.</p>
            
            <h3>Key Features</h3>
            <p>• PDDL domain and problem definition for cooking tasks<br>
            • Action space planning and execution<br>
            • Stretch RE1 robot integration<br>
            • ROS 2 implementation<br>
            • Human-robot collaborative task planning</p>
            
            <h3>Technical Implementation</h3>
            <p>The project utilizes PDDL for task planning, ROS 2 for robot communication and control, and focuses on creating effective human-robot collaborative workflows using the Hello Robot Stretch RE1 platform.</p>
        `,
        links: [
            { text: "Open PDF Report", url: "assets/resume/HRC2_SP26.pdf", type: "primary" }
        ]
    },
    5: {
        title: "Game of Life Simulation",
        description: "Interactive cellular automaton simulation with custom rule sets, featuring multiple generation tracking and Conway's Game of Life implementation.",
        tech: ["HTML", "JavaScript", "CSS", "Algorithms"],
        images: [
            { src: "images/example_output_1.png", caption: "Example Output of One Stage" },
            { src: "images/board_entropy.png", caption: "Positional Entropy Across the Board" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This project creates a Game of Life simulation with a different rule set than Conway's Game of Life, using hard thresholds for alive and dead states instead of the traditional rules. The simulation features multiple generation tracking and interactive controls.</p>
            
            <h3>Key Features</h3>
            <p>• Custom rule sets for cellular automaton behavior<br>
            • Multiple generation tracking and visualization<br>
            • Interactive grid manipulation<br>
            • Conway's Game of Life implementation<br>
            • Entropy Display<br>
            • Pattern saving and loading<br>
            • Performance optimization for large grids</p>
            
            <h3>Technical Implementation</h3>
            <p>Built entirely with HTML, CSS, and JavaScript, the simulation uses efficient algorithms for grid updates and rendering. The custom rule system allows for experimentation with different cellular automaton behaviors beyond Conway's original rules.</p>
            
            <h3>Algorithm Innovation</h3>
            <p>The project implements hard thresholds for cell states rather than the traditional neighbor-counting rules, creating unique patterns and behaviors that differ from standard Game of Life simulations. This approach allows for more predictable and controllable cellular evolution.</p>
        `,
        links: [
            { text: "GitHub Repository", url: "https://github.com/JonathanDistler/GameofLifeSim", type: "primary" },
            { text: "Play Simulation", url: "checkerboard.html", type: "embed" }
        ]
    },
    6: {
        title: "Original Design Prototype",
        description: "Innovative design prototype showcasing creative engineering solutions and novel approaches to complex technical challenges.",
        tech: ["CAD Design", "Prototyping", "DFX", "Testing Protocols"],
        images: [
            { src: "images/Chair_sketch.png", caption: "Initial Sketches" },
            { src: "images/CAD_Chair_render.png", caption: "CAD Render" },
            { src: "images/Chair_full.png", caption: "Complete Prototype" }
        ],
        videos: [
            { src: "assets/videos/ODP_test.MOV", caption: "Foldable Chair Iteration" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>As a part of MAE 2250, this original design prototype represents a creative engineering solution to a market-defined problem of user's lacking gym and that negatively affecting their mental health. The project showcases innovative thinking, problem-solving skills, and the ability to translate user needs and constraints into tangible prototypes.</p>
            
            <h3>Key Features</h3>
            <p>• Original concept development and ideation<br>
            • CAD modeling and design optimization<br>
            • Prototype fabrication and testing<br>
            • Performance analysis and iteration<br>
            • Documentation of design process<br>
            • Innovation in engineering approach<br>
            • Static Analysis (Euler's Beam Buckling Equation)<br>
            • Practical application focus</p>
            
            <h3>Technical Implementation</h3>
            <p>The project follows a systematic design process from initial concept through final prototype. This includes research, ideation, CAD modeling, material selection, fabrication, testing, and iterative improvement based on results.</p>
            
            <h3>Innovation Impact</h3>
            <p>This prototype demonstrates creative problem-solving and innovative engineering thinking. The design addresses real-world challenges with novel approaches, showcasing the ability to think outside conventional solutions and create practical, effective designs.</p>
            
            <h3>Design Process</h3>
            <p>The CAD chair render shows the final design iteration, while additional images (Chair_full.png and Chair_sketch.png) demonstrate the complete prototype and initial design sketches, illustrating the progression from concept to final product. Along the way there were many other problems that were solved, including market research, market evaluation, and a cost analysis.</p>
        `,
        links: [
            { text: "View Details", url: "#", type: "primary" }
        ]
    },
    7: {
        title: "Household CAD Practice",
        description: "Development of a 1:1 CAD to real-world model of a Seiko Arabic Dial Watch",
        tech: ["CAD Design", "Prototyping", "DFX", "Testing Protocols"],
        images: [
            { src: "images/watch_sketch.png", caption: "Seiko Watch Sketch" },
            { src: "images/watch_render_1.png", caption: "Seiko Watch Render Top-View" },
            { src: "images/watch_render_2.png", caption: "Seiko Watch Render Orthographic-View" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>The Household CAD Practice was an assignment as a part of MAE 2250, in which I was tasked with creating a 1:1 CAD to real-world model of a household item, in this case my Seiko watch. The parts are constrained so that all dynamical parts move in the CAD model. </p>
            
            <h3>Key Features</h3>
            <p>• CAD<br>
            • Rigorous Measurements<br>
            • CAD Best Practices</p>
            
            <h3>Design Process</h3>
            <p>The project followed a systematic design process, in which I sketched out the watch, measured all of the distances between the respective parts, made notes of constraints and DoFs, then CADed the model. </p>
            
            <h3>Innovation Impact</h3>
            <p>This prototype demonstrates a 1:1 CAD to real-world setup. This is important in developing accurate representations of systems that build on one another, where small tolerance issues result in catastrophic mismatches and design failures.</p>
            
        `,
        links: [
            { text: "View Details", url: "#", type: "primary" }
        ]
    },
    8: {
        title: "Mechanics of Materials (MAE 3270): Torque Wrench Analysis",
        description: "Comprehensive Mechanics of Materials notes and worked examples from MAE 3270, covering stress, strain, beams, torsion, and failure criteria for a beam in bending.",
        tech: ["Mechanics of Materials", "ANSYS", "Matlab","Granta"],
        images: [
            { src: "images/Stress_concentration.png", caption: "Stress Concentration Analysis" },
            { src: "images/constraints.png", caption: "Boundary Conditions and Constraints" },
            { src: "images/total_strain.png", caption: "Total Strain Distribution" }
        ],
        details: `
            <h3>Overview</h3>
            <p>This PDF collects my Mechanics of Materials final project results from MAE 3270, including key derivations, formulas, and ANSYS outputs. It is intended as a concise explanation on the relationship between beam-bending theory and FEA methodology.</p>

            <h3>Topics Included</h3>
            <p>• Stress and strain (normal)<br>
            • Beam bending theory including deflection via energy method<br>
            • Fatigue<br>
            • Fracture criteria<br>
            • Material selection<br>
            • Failure criteria and safety factors</p>
        `,
        links: [
            { text: "Open Mechanics of Materials PDF", url: "assets/resume/Mechanics_of_Materials.pdf", type: "primary" }
        ]
    },
    9: {
        title: "Fluid Mechanics (MAE 3230): Fluidic Machine Dissection",
        description: "Comprehensive final project for MAE 3230 (Introductory Fluid Mechanics) course. This project involved dissecting a weed-eater, then describing the fluid mechanics of the machine using comprehensive vocabulary, then developing a script and making a short-video.",
        tech: ["Fluid Mechanics", "Hardware Intuition", "Video Editing"],
        images: [
            { src: "images/bernoulli_graph.png", caption: "Bernoulli's Equation Graphical Analysis" },
            { src: "images/bernoulli_eq.png", caption: "Bernoulli's Equation Derivation" }
        ],
        details: `
            <h3>Key Features</h3>
            <p>• Hardware dissection and analysis<br>
            • Fluid mechanics principles application<br>
            • Technical vocabulary and documentation<br>
            
            <h3>Technical Implementation</h3>
            <p>The project involved hands-on dissection of a weed-eater to understand its internal fluid mechanics, including how fluids (air, fuel, exhaust) flow through the system. And how the user-inputs into the system, such as higher or lower throttle map to area differences within the carburetor, and an appropriate amount of fuel being mixed into oncoming air flow. We also investigated the role of the two-stroke internal combustion engine, and provided a relevant calculation given real-world measurements from our weed-wacker. The analysis required applying course concepts to real-world machinery, including Bernoulli's equation, the hydrostatic equation, and the Venturi effect.</p>
        `,
        links: [
            { text: "View Video", url: "https://www.youtube.com/watch?v=ayXWChBD-kg", type: "primary" }
        ]
    },
    10: {
        title: "System Dynamics (MAE 3260): LQR Control of Ball on a Ramp",
        description: "Linear Quadratic Regulator (LQR) control system implementation for stabilizing a ball on a ramp, demonstrating advanced control theory and system dynamics.",
        tech: ["Control Systems", "LQR", "Advanced System Dynamics", "MATLAB"],
        images: [
            { src: "images/Ball_on_Beam_FBDs.png", caption: "Free Body Diagrams for Ball on Beam System" },
            { src: "images/Ball_on_Beam_Model.png", caption: "Rigid Body Dynamics Model" },
            { src: "images/ball_beam_solution.png", caption: "LQR Control Solution" }
        ],
        details: `
            <h3>Project Overview</h3>
            <p>This project implements a Linear Quadratic Regulator (LQR) control system to stabilize a ball on a ramp via an applied torque, mimicing a linear-actuator. The LQR controller is an optimal control method that minimizes a quadratic cost function, providing an elegant solution to the control problem.</p>
            
            <h3>Key Features</h3>
            <p>• LQR controller design and implementation<br>
            • System dynamics modeling<br>
            • State-space representation<br>
            • Stability analysis<br>
            • Performance optimization</p>
            
            <h3>Technical Implementation</h3>
            <p>The project involves modeling the ball-on-ramp system using state-space equations, designing an LQR controller to stabilize the system, and analyzing the closed-loop performance. The implementation demonstrates understanding of modern control theory and optimal control techniques.</p>
        `,
        links: [
            { text: "Open PDF Report", url: "assets/resume/Report_Portfolio.pdf", type: "primary" }
        ]
    },
    11: {
        title: "Heat Transfer (MAE 3240): Problem Set Discussion and Derivation",
        description: "Project as a part of MAE 3240 (Heat Transfer). This project describes a derivation of a problem set question, as well as some of the takeaways from the problem set.",
        tech: ["Heat Transfer", "Figma", "Scientific Writing"],
        images: [],
        details: `
            <h3>Project as a part of MAE 3240 (Heat Transfer).</h3>
            <p>This project describes a derivation of a problem set question, as well as some of the takeaways from the problem set.</p>
            
            <h3>Key Features</h3>
            <p>• Figma designed graphic<br>
            • Fourier analysis heat transfer methodology including Kirchhoff's law</p>
            
            <h3>Technical Implementation</h3>
            <p>This project involved a mathematical derivation using 1D, steady-state approximations of a heat-transfer phenomena involving convection and radiation. This project also included work on improvizational learning tactics, and rules-of-thumb regarding heat transfer modes in different systems</p>
        `,
        links: [
            { text: "Write-up PDF", url: "assets/resume/heat_transfer_write_up.pdf", type: "primary" },
            { text: "Original Homework PDF", url: "assets/resume/Problem_set_1.pdf", type: "primary" }
        ]
    },

    12: {
    title: "Mechatronics Project",
    description: "Project is a part of MAE 3780 (Mechatronics). This project describes the process involved in the annual ASML Robot Competition in which teams compete to develop autonomous robots to pick up as many blocks as possible in a 1 minute time-frame.",
    tech: ["Mechatronics", "C", "Circuitry Design"],
    images: [],
    videos: [
            { src: "assets/videos/robot_video.mp4", caption: "Robot Functionality Example" },
        ],
    details: `
        <h3>Mechatronics System Overview</h3>
        <p>This project explores my contributions to the design and implementation of mechanical systems with electronics and control logic.</p>

        <h3>Key Features</h3>
        <p>• Sensor integration<br>
        • Actuator control<br>
        • Feedback loop implementation
        • H-Bridges for coordinated motor control
        </p>

        <h3>Technical Implementation</h3>
        <p>The system involved the use of a color sensor to detect the natural frequency (and period) of particular colors in the competition environment. Then, using a hand-derived algorithm, the robot would move accordingly depending on its world-view of the environment. The project also involved my personal designs of a passive arm structure to pick up blocks with many specifications influened via previous work in soft-robotics and control theory. </p>
    `,
    links: [
        { text: "Write-up PDF", url: "assets/resume/MAE_3780.pdf", type: "primary" }
    ]
},
13: {
    title: "MAE 4300 Ethics Essay: The Boeing 737 MAX Crisis",
    description: "I wrote this essay for Engineers and Society (MAE 4300). It analyzes the Boeing 737 MAX crisis and examines the ethical responsibilities of engineers and organizations, along with changes that could help prevent similar failures.",
    tech: ["Technical Writing", "Engineers and Society", "Ethics"],
    details: "",
    links: [
        { text: "Read Essay (PDF)", url: "assets/resume/Ethics_Final_Paper.pdf", type: "primary" }
    ]
},
14: {
    title: "MAE 4272 Fluids and Heat Transfer Lab: Wind Turbine Blade Design",
    description: "",
    tech: ["Technical Writing", "Fluid Dynamics", "Airfoils"],
    images: [
        { src: "images/blade_shape.png", caption: "Wind Turbine Blade Shape" },
        { src: "images/blade_power_results.png", caption: "Blade Power Results" },
        { src: "images/blade_fbd.png", caption: "Blade Free-Body Diagram" }
    ],
    details: `
        <h3>Design and My Contributions</h3>
        <p>Our goal was to design a wind turbine blade that produced peak power at 7 m/s and 1,000 RPM. The blade span was limited to 6 inches, the chord had to stay below 2 inches, and the rotor had to stay below 2,000 RPM during testing. We chose the NACA 6412 airfoil for its high lift-to-drag ratio and because its trailing edge was thick enough to 3D print. We used the full 6-inch span to maximize the swept area.</p>
        <p>We set the local pitch using θ(r) = arctan(V<sub>wind</sub> / (ωr)) − α, where ω is the rotor’s angular speed and α is the angle of attack that maximizes the NACA 6412 lift-to-drag ratio. At a Reynolds number of 50,000, that angle was 3.75°. We divided the blade into 20 radial sections and calculated the pitch at each section for 7 m/s and 1,000 RPM.</p>
        <p>We evaluated whether a taper was necessary and used MATLAB to check the untapered blade. The script divided the blade into sections, estimated flapwise and edgewise stresses, and checked the design against the material and B5Z torque-brake limits. My work included designing the blade’s radial pitch distribution, evaluating whether we could omit the taper, and drafting the experimental protocol.</p>

        <h3>Wind Tunnel Testing</h3>
        <p>We tested eight target wind speeds of 4, 5, 5.5, 6, 6.5, 7, 7.5, and 9 m/s. The corresponding mean measured speeds were 3.84, 4.89, 5.54, 6.17, 6.45, 7.01, 7.42, and 9.01 m/s. We tested more conditions below 7 m/s to reduce the likelihood of exceeding 2,000 RPM.</p>
        <p>At each wind speed, we adjusted the fan frequency until the flow stabilized. We increased the torque-brake voltage in 0.5 V increments to slow the rotor until it stalled or the brake reached its 16.5 V operating limit. At each steady operating point, we recorded power, wind speed, and rotational speed from the Lab VI. We used those measurements to build power curves and identify the highest recorded power at each wind speed.</p>

        <h3>Results and Limitations</h3>
        <p>The highest measured output was 2.962 W at 7.39 m/s and 1,747 RPM. Those values were 5.57% and 74.7% above the target wind speed and rotor speed, respectively. The sweeps were incomplete, so the true peak power and its corresponding RPM remain unverified. The CAD met the 6-inch span and axial-clearance limits, with a measured axial extent of 1.607 inches. The highest logged rotor speed was approximately 1,913 RPM.</p>
        <p>In the sweep nearest 7 m/s, the rotor produced 0.308 W at 997 RPM and 7.02 m/s. In that same sweep, it produced 1.433 W at 797 RPM, so 1,000 RPM did not maximize the measured power. We suspect that excitation of a blade bending mode may have reduced power near the design point. Further testing is needed to verify that hypothesis.</p>
    `,
    links: [
        { text: "Wind Turbine Blade Design Lab Report (PDF)", url: "assets/resume/Fluids_and_Heat_Transfer_Lab.pdf", type: "primary" }
    ]
},
15: {
    title: "MAE 4110 Legged Robotics: Unitree Go2 Handstand",
    description: "Our goal was to train the Unitree Go2 to shift its weight onto its front legs and balance in a handstand.",
    tech: ["Technical Writing", "Reinforcement Learning", "Robotics", "Simulation"],
    videos: [
        { src: "assets/resume/MAE_4110_Final_Video.mp4", caption: "Final project presentation" }
    ],
    details: `
        <h3>Experimental Design</h3>
        <p>I designed one of two experiments to study how the robot could transition from a stable four-legged stance into a handstand using reinforcement learning.</p>
        <h3>Hardware Test</h3>
        <p>The hardware test used an older software bundle. To verify the simulation results, we would need to repeat the test with the same bundle we evaluated in simulation.</p>
    `,
    links: [
        { text: "Handstand Experimental Design Report (PDF)", url: "assets/resume/Legged_Robotics_Final_Report.pdf", type: "primary" }
    ]
}
};

let modal, closeBtn, imageModal, imageCloseBtn, enlargedImage, imageCaption;
let activeProjectLink;

document.addEventListener('DOMContentLoaded', function() {
    modal = document.getElementById('projectModal');
    closeBtn = modal.querySelector('.close');
    imageModal = document.getElementById('imageModal');
    imageCloseBtn = document.querySelector('.image-close');
    enlargedImage = document.getElementById('enlargedImage');
    imageCaption = document.getElementById('imageCaption');

    const projectLinks = new Map();
    document.querySelectorAll('.project-expand-btn').forEach(link => {
        projectLinks.set(link.hash, link);
        const card = link.closest('.project-card');
        card.addEventListener('click', event => {
            if (event.target.closest('a, button') || window.getSelection()?.toString()) return;
            link.click();
        });
    });

    function syncProjectModal() {
        const link = projectLinks.get(window.location.hash);
        if (link) {
            activeProjectLink = link;
            openProjectModal(link.closest('.project-card'));
        } else if (activeProjectLink) {
            closeProjectModal();
        }
    }

    window.addEventListener('hashchange', syncProjectModal);
    syncProjectModal();

    // Close modal when X is clicked
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProjectModal);
    }
    
    // Image modal close
    if (imageCloseBtn) {
        imageCloseBtn.addEventListener('click', closeImageModal);
    }
    
    // Close modal when clicking outside of it
    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeProjectModal();
            }
        });
    }
    
    // Close image modal when clicking outside of it
    if (imageModal) {
        window.addEventListener('click', function(event) {
            if (event.target === imageModal) {
                closeImageModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            if (imageModal && imageModal.style.display === 'block') {
                closeImageModal();
            } else if (modal && modal.style.display === 'block') {
                closeProjectModal();
            }
        }
    });
});

function openImageModal(imageSrc, caption) {
    if (!imageModal) {
        imageModal = document.getElementById('imageModal');
        enlargedImage = document.getElementById('enlargedImage');
        imageCaption = document.getElementById('imageCaption');
    }
    if (enlargedImage && imageCaption && imageModal) {
        enlargedImage.src = imageSrc;
        enlargedImage.alt = caption;
        imageCaption.textContent = caption;
        imageModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeImageModal() {
    if (!imageModal) {
        imageModal = document.getElementById('imageModal');
    }
    if (imageModal) {
        imageModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function openProjectModal(card) {
    const project = projectData[card.dataset.project];
    if (!project) return;
    
    // Ensure modal is available
    if (!modal) {
        modal = document.getElementById('projectModal');
    }
    if (!modal) return;

    // Populate modal content
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalPlaceholder').textContent = card.querySelector('.project-placeholder').textContent.trim();
    document.getElementById('modalDescription').textContent = project.description;

    // Populate tech tags
    const techContainer = document.getElementById('modalTech');
    techContainer.innerHTML = '';
    project.tech.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = tech;
        techContainer.appendChild(tag);
    });

    // Populate detailed content
    document.getElementById('modalDetails').innerHTML = project.details;

    // Populate image cards
    const imageCardsContainer = document.getElementById('modalImageCards');
    imageCardsContainer.innerHTML = '';

    // Add images
    if (project.images && project.images.length > 0) {
        project.images.forEach(image => {
            const imageCard = document.createElement('div');
            imageCard.className = 'modal-image-card';
            imageCard.innerHTML = `
                <img src="${image.src}" alt="${image.caption}" onerror="this.style.display='none';">
                <div class="modal-image-card-caption">${image.caption}</div>
            `;
            imageCard.addEventListener('click', () => openImageModal(image.src, image.caption));
            imageCardsContainer.appendChild(imageCard);
        });
    }

    // Add videos
    if (project.videos && project.videos.length > 0) {
        project.videos.forEach(video => {
            const videoCard = document.createElement('div');
            videoCard.className = 'modal-video-card';
            videoCard.innerHTML = `
                <video class="modal-video" controls preload="metadata" playsinline>
                    <source src="${video.src}">
                    Your browser does not support the video tag.
                </video>
                <div class="modal-video-caption">${video.caption}</div>
                <a href="${video.src}" target="_blank" rel="noopener noreferrer" class="project-link">Open video directly</a>
            `;
            imageCardsContainer.appendChild(videoCard);
        });
    }

    // Populate links and embeds
    const linksContainer = document.getElementById('modalLinks');
    linksContainer.innerHTML = '';
    project.links.forEach(link => {
        if (link.type === "embed") {
            // Embed HTML content (e.g., Game of Life) in an iframe
            const iframe = document.createElement('iframe');
            iframe.src = link.url;
            iframe.width = "100%";
            iframe.height = "600px"; // adjust as needed
            iframe.style.border = "none";
            iframe.style.marginTop = "1rem";
            linksContainer.appendChild(iframe);
        } else {
            // Regular link
            const linkElement = document.createElement('a');
            linkElement.href = link.url;
            linkElement.className = `btn ${link.type === 'primary' ? 'btn-primary' : 'btn-secondary'}`;
            linkElement.textContent = link.text;
            linkElement.target = '_blank';
            linksContainer.appendChild(linkElement);
        }
    });

    modal.style.display = 'block';
    modal.querySelector('.modal-content').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
}


function closeProjectModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';

    if (activeProjectLink) {
        if (window.location.hash === activeProjectLink.hash) {
            const url = new URL(window.location.href);
            url.hash = '';
            window.history.replaceState(window.history.state, '', url);
        }
        activeProjectLink.focus({ preventScroll: true });
        activeProjectLink = null;
    }
}

// Reading year toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const yearButtons = document.querySelectorAll('.reading-year-btn');
    
    yearButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetYear = this.getAttribute('data-year');
            
            // Remove active class from all buttons
            yearButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all books sections
            document.querySelectorAll('.books-section').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show the selected year's books section
            const targetSection = document.getElementById(`books-${targetYear}`);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
    
    // Ensure 2025-2026 is shown by default
    const defaultSection = document.getElementById('books-2025-2026');
    if (defaultSection) {
        defaultSection.style.display = 'block';
    }

});

console.log('Personal website loaded successfully! 🚀');






// GitHub activity summary for the profile header.
(() => {
    const daysSlider = document.getElementById('activity-days');
    if (!daysSlider) return;

    const lastCommit = document.getElementById('github-last-commit');
    const mostActive = document.getElementById('github-most-active');
    const branchList = document.getElementById('github-branches');
    const graph = document.getElementById('github-commit-bars');
    const graphSummary = document.getElementById('github-commit-summary');
    const graphDates = document.getElementById('github-commit-dates');
    const windowNote = document.getElementById('activity-window-note');
    const daysValue = document.getElementById('activity-days-value');
    const username = 'JonathanDistler';
    const day = 86400000;
    const end = (Math.floor(Date.now() / day) + 1) * day;
    const api = 'https://api.github.com';
    const fullDate = new Intl.DateTimeFormat(undefined, {
        year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
    });
    const shortDate = new Intl.DateTimeFormat(undefined, {
        month: 'short', day: 'numeric', timeZone: 'UTC'
    });
    let activity;

    function link(label, url) {
        const anchor = document.createElement('a');
        anchor.textContent = label;
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        return anchor;
    }

    const commitCount = (count) => `${count} ${count === 1 ? 'commit' : 'commits'}`;

    function renderActivity() {
        const days = Number(daysSlider.value);
        daysValue.textContent = days;
        if (!activity) return;

        const start = end - days * day;
        const inWindow = (commit) => commit.date >= start && commit.date < end;
        const totals = activity.repositories.map((repo) => ({
            ...repo, recent: [...repo.commits.values()].filter(inWindow)
        })).sort((a, b) => b.recent.length - a.recent.length || a.name.localeCompare(b.name));
        const leader = totals[0];

        mostActive.textContent = 'No commits found in this window';
        if (leader?.recent.length) {
            mostActive.replaceChildren(link(leader.name, leader.html_url), ` · ${commitCount(leader.recent.length)}`);
        }

        branchList.replaceChildren();
        for (const { repo, name, pushed, commits } of activity.branches.filter((branch) => branch.pushed >= start).slice(0, 4)) {
            const item = document.createElement('li');
            const branchUrl = `${repo.html_url}/tree/${encodeURIComponent(name)}`;
            const count = commits?.filter(inWindow).length;
            const summary = count === undefined ? 'commit history unavailable' : commitCount(count) + ' in branch history';
            item.append(link(`${repo.name} / ${name}`, branchUrl), ` · pushed ${shortDate.format(pushed)} · ${summary}`);
            branchList.appendChild(item);
        }
        if (!branchList.children.length) {
            const item = document.createElement('li');
            item.textContent = activity.eventsAvailable ? 'No recent non-default branch pushes found' : 'Branch activity is temporarily unavailable';
            branchList.appendChild(item);
        }

        const daysPerBar = Math.ceil(days / 14);
        const commits = totals.flatMap((repo) => repo.recent);
        const counts = Array(Math.ceil(days / daysPerBar)).fill(0);
        for (const commit of commits) counts[Math.floor((commit.date - start) / (daysPerBar * day))]++;
        const peak = Math.max(1, ...counts);
        graph.replaceChildren(...counts.map((count, index) => {
            const bar = document.createElement('span');
            const from = start + index * daysPerBar * day;
            const to = Math.min(end, from + daysPerBar * day) - day;
            const dates = from === to ? shortDate.format(from) : `${shortDate.format(from)}–${shortDate.format(to)}`;
            bar.style.setProperty('--bar-height', `${100 * count / peak}%`);
            bar.title = `${dates}: ${commitCount(count)}`;
            return bar;
        }));
        graphDates.firstElementChild.textContent = shortDate.format(start);
        graphDates.lastElementChild.textContent = shortDate.format(end - day);
        graphSummary.textContent = `${commitCount(commits.length)} over ${days} days · up to ${daysPerBar} ${daysPerBar === 1 ? 'day' : 'days'} per bar`;
        graph.parentElement.hidden = false;
    }

    async function fetchList(path, emptyStatuses = []) {
        const response = await fetch(api + path);
        if (emptyStatuses.includes(response.status)) return [];
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
        return response.json();
    }

    async function loadActivity() {
        try {
            const [repos, events] = await Promise.all([
                fetchList(`/users/${username}/repos?type=owner&sort=pushed&per_page=100`),
                fetchList(`/users/${username}/events/public?per_page=100`).catch(() => null)
            ]);
            const repositories = repos.filter((repo) => !repo.fork).slice(0, 30);
            const byId = new Map(repositories.map((repo) => [repo.id, repo]));
            const recentBranches = new Map();
            for (const event of events ?? []) {
                const repo = byId.get(event.repo.id);
                const ref = event.payload.ref ?? '';
                if (event.type !== 'PushEvent' || !repo || !ref.startsWith('refs/heads/')) continue;
                const name = ref.slice('refs/heads/'.length);
                const pushed = Date.parse(event.created_at);
                const key = `${repo.id}/${name}`;
                if (name !== repo.default_branch && !recentBranches.has(key) && Number.isFinite(pushed)) {
                    recentBranches.set(key, { repo, name, pushed });
                }
            }
            const branches = [...recentBranches.values()].sort((a, b) => b.pushed - a.pushed).slice(0, 12);
            const histories = [...repositories.map((repo) => ({ repo })), ...branches];
            let loaded = 0;
            for (const repo of repositories) repo.commits = new Map();

            for (let index = 0; index < histories.length; index += 5) {
                await Promise.all(histories.slice(index, index + 5).map(async (history) => {
                    const { repo, name } = history;
                    const params = new URLSearchParams({ author: username, per_page: '100' });
                    if (name) params.set('sha', name);
                    try {
                        const items = await fetchList(`/repos/${username}/${encodeURIComponent(repo.name)}/commits?${params}`,
                            name ? [] : [409]);
                        history.commits = items.map((item) => ({
                            sha: item.sha,
                            date: Date.parse(item.commit.author?.date || item.commit.committer?.date),
                            message: item.commit.message,
                            url: item.html_url,
                            repository: repo.name
                        })).filter((commit) => Number.isFinite(commit.date));
                        for (const commit of history.commits) repo.commits.set(commit.sha, commit);
                        loaded++;
                    } catch {
                        // A deleted branch or failed request should leave other histories usable.
                    }
                }));
            }
            if (histories.length && !loaded) throw new Error('No commit histories loaded');

            activity = { repositories, branches, eventsAvailable: events !== null };
            const latest = repositories.flatMap((repo) => [...repo.commits.values()])
                .reduce((newest, commit) => !newest || commit.date > newest.date ? commit : newest, null);
            lastCommit.textContent = 'No public commits found';
            if (latest) {
                const subject = latest.message.split('\n')[0] || 'View commit';
                const commitLink = link(subject, latest.url);
                commitLink.title = latest.message;
                const metadata = document.createElement('span');
                metadata.textContent = `${latest.repository} · ${fullDate.format(latest.date)}`;
                lastCommit.replaceChildren(commitLink, metadata);
            }
            if (loaded < histories.length || events === null) windowNote.append(' Some GitHub activity could not be loaded.');
            renderActivity();
        } catch {
            lastCommit.textContent = 'Activity is temporarily unavailable';
            mostActive.textContent = 'Activity is temporarily unavailable';
            branchList.firstElementChild.textContent = 'Activity is temporarily unavailable';
        }
    }

    daysSlider.addEventListener('input', renderActivity);
    loadActivity();
})();
