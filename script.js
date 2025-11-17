// Global variable to track music state
let isPlaying = false;

// 🖼️ Slideshow Array (FIXED)
// This array now includes all four images and will cycle correctly.
const images = ["best.jpg", "pic 1.jpg", "pic 4.jpg",]; 
let index = 0;
const slide = document.getElementById("slideshow");

/**
 * Initializes and runs the image slideshow.
 * Cycles through the images array with a fade effect.
 */
function startSlideshow() {
    if (!slide) {
        console.error("Slideshow element not found.");
        return;
    }

    // Cycle to the next image every 4 seconds
    setInterval(() => {
        // 1. Fade out effect (using CSS transition: opacity 1s)
        slide.style.opacity = 0; 
        
        // 2. Change image after fade out completes (1 second delay)
        setTimeout(() => {
            // Move to the next index, wrapping around to 0
            index = (index + 1) % images.length;
            slide.src = images[index];
            
            // 3. Fade in effect
            slide.style.opacity = 1; 
        }, 1000); 
    }, 4000); // Total cycle time: 4s (1s fade + 3s display)
}

// Start the slideshow when the window loads
window.addEventListener('load', startSlideshow);


// 🎵 Main function to trigger effects
function celebrate() {
  // Fire the effects first
  confettiBurst();
  createBalloons();
  launchFireworks();
  
  // Start music automatically on celebrate click (if not playing)
  if (!isPlaying) {
    toggleMusic(); 
  }
}

// 🔊 Function to toggle music ON/OFF
function toggleMusic() {
  const music = document.getElementById("music");
  const musicBtn = document.getElementById("musicButton");

  if (music && musicBtn) {
    if (isPlaying) {
      music.pause();
      musicBtn.textContent = '🎵 Music Off';
      // Reset button style
      musicBtn.style.background = 'linear-gradient(90deg, #ff66b3, #ffb3cc)'; 
      isPlaying = false;
    } else {
      // Attempt to play music
      music.play().catch(error => {
          console.warn("Audio auto-play prevented:", error);
      });
      musicBtn.textContent = '🔇 Music On';
      // Change button style when ON (e.g., green for active)
      musicBtn.style.background = 'linear-gradient(90deg, #32cd32, #6be66b)'; 
      isPlaying = true;
    }
  }
}

// 🎈 Balloons (CSS driven)
function createBalloons() {
  const colors = ['#f87171', '#fb923c', '#fcd34d', '#4ade80', '#60a5fa', '#a78bfa', '#ec4899'];
  for (let i = 0; i < 15; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    // Setting background color via JS for variety
    balloon.style.background = `radial-gradient(circle, ${randomColor} 40%, ${randomColor}cc 100%)`;
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration = 5 + Math.random() * 3 + "s";
    balloon.style.animationDelay = Math.random() * 2 + "s"; 
    document.body.appendChild(balloon);
    // Remove the element after the animation finishes
    setTimeout(() => balloon.remove(), 8000);
  }
}

// 🎆 Fireworks (Canvas)
const canvas = document.getElementById("fireworks");
let ctx;
if (canvas) {
    ctx = canvas.getContext("2d");
    // Initial size setup
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

/**
 * Launches a series of fireworks bursts on the canvas.
 */
function launchFireworks() {
  if (!ctx) return;
  // Clear canvas for a fresh start (optional, but good for quick bursts)
  ctx.clearRect(0, 0, canvas.width, canvas.height); 
  for (let i = 0; i < 10; i++) { 
    setTimeout(() => drawFirework(), i * 150);
  }
}

/**
 * Draws a single firework burst using canvas particles.
 */
function drawFirework() {
  if (!ctx) return;
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6; // Upper half
  const hue = Math.random() * 360;
  
  for (let i = 0; i < 50; i++) { 
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 2; 
    const tx = x + Math.cos(angle) * speed * 15; 
    const ty = y + Math.sin(angle) * speed * 15;
    
    ctx.beginPath();
    ctx.arc(tx, ty, 2, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${hue}, 100%, 70%)`;
    ctx.fill();
  }
  // Reset global alpha after a short delay
  ctx.globalAlpha = 0.8;
  setTimeout(() => ctx.globalAlpha = 1, 100);
}


// 🎊 Confetti Burst (CSS driven via JS injection)
function confettiBurst() {
  for (let i = 0; i < 70; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti"); 
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = `hsl(${Math.random() * 360},100%,70%)`; 
    confetti.style.opacity = Math.random() * 0.8 + 0.2; 
    confetti.style.animationDuration = `${3 + Math.random() * 2}s`; 
    confetti.style.animationDelay = `${Math.random() * 1}s`; 
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

// Adjust canvas size on window resize for responsiveness
window.addEventListener('resize', () => {
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});
