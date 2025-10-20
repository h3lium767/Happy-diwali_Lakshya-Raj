// Interactive Diwali Firework Website
// Canvas-based animation system with Rocket and Particle classes

class Rocket {
    constructor(startX, startY, targetX, targetY) {
        this.startX = startX;
        this.startY = startY;
        this.x = startX;
        this.y = startY;
        this.targetX = targetX;
        this.targetY = targetY;
        
        // Calculate direction and distance
        this.dx = targetX - startX;
        this.dy = targetY - startY;
        this.distance = Math.sqrt(this.dx * this.dx + this.dy * this.dy);
        
        // Normalize direction and set speed
        this.speed = 8;
        this.vx = (this.dx / this.distance) * this.speed;
        this.vy = (this.dy / this.distance) * this.speed;
        
        // Visual properties
        this.color = this.getRandomColor();
        this.size = 4;
        this.trail = [];
        this.maxTrailLength = 15;
        
        // Animation properties
        this.lifespan = this.distance / this.speed;
        this.age = 0;
        this.reachedTarget = false;
    }
    
    getRandomColor() {
        const colors = [
            '#ff6b35', '#f7931e', '#ffd700', '#32cd32', 
            '#00bfff', '#ff1493', '#8a2be2', '#ff69b4',
            '#00ff7f', '#ff4500', '#daa520', '#ff6347'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        if (this.reachedTarget) return;
        
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        this.age++;
        
        // Add current position to trail
        this.trail.push({ x: this.x, y: this.y, age: 0 });
        
        // Update trail ages and remove old points
        this.trail.forEach(point => point.age++);
        this.trail = this.trail.filter(point => point.age < this.maxTrailLength);
        
        // Check if reached target
        const distanceToTarget = Math.sqrt(
            (this.x - this.targetX) ** 2 + (this.y - this.targetY) ** 2
        );
        
        if (distanceToTarget < 5 || this.age > this.lifespan) {
            this.reachedTarget = true;
            this.explode();
        }
    }
    
    explode() {
        // Create particle burst at current position
        const particleCount = 30 + Math.random() * 20;
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
            const speed = 2 + Math.random() * 4;
            const particle = new Particle(
                this.x, 
                this.y, 
                Math.cos(angle) * speed, 
                Math.sin(angle) * speed,
                this.color
            );
            particles.push(particle);
        }
    }
    
    draw(ctx) {
        if (this.reachedTarget) return;
        
        // Draw trail
        ctx.save();
        for (let i = 0; i < this.trail.length; i++) {
            const point = this.trail[i];
            const alpha = 1 - (point.age / this.maxTrailLength);
            const size = this.size * (1 - point.age / this.maxTrailLength);
            
            ctx.globalAlpha = alpha * 0.8;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        
        // Draw rocket head
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, vx, vy, color) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        
        // Visual properties
        this.size = 2 + Math.random() * 3;
        this.maxSize = this.size;
        this.lifespan = 60 + Math.random() * 40; // 1-1.67 seconds at 60fps
        this.age = 0;
        
        // Physics
        this.gravity = 0.1;
        this.friction = 0.98;
    }
    
    update() {
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Apply gravity
        this.vy += this.gravity;
        
        // Apply friction
        this.vx *= this.friction;
        this.vy *= this.friction;
        
        // Update age and size
        this.age++;
        this.size = this.maxSize * (1 - this.age / this.lifespan);
    }
    
    draw(ctx) {
        if (this.age >= this.lifespan || this.size <= 0) return;
        
        ctx.save();
        const alpha = 1 - (this.age / this.lifespan);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    
    isDead() {
        return this.age >= this.lifespan || this.size <= 0;
    }
}

// Global variables
let canvas, ctx;
let rockets = [];
let particles = [];
let animationId;

// Initialize the application
function init() {
    canvas = document.getElementById('fireworkCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    
    // Add event listeners
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchstart', handleTouch, { passive: false });
    window.addEventListener('resize', resizeCanvas);
    
    // Start animation loop
    animate();
}

// Handle canvas resizing
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Handle click events
function handleClick(event) {
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    launchRocket(x, y);
}

// Handle touch events
function handleTouch(event) {
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    launchRocket(x, y);
}

// Launch a rocket from bottom center to target position
function launchRocket(targetX, targetY) {
    const startX = canvas.width / 2;
    const startY = canvas.height - 50; // Start from near bottom
    
    const rocket = new Rocket(startX, startY, targetX, targetY);
    rockets.push(rocket);
}

// Main animation loop
function animate() {
    // Clear canvas with semi-transparent background for trail effect
    ctx.fillStyle = 'rgba(13, 13, 38, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw rockets
    rockets.forEach(rocket => {
        rocket.update();
        rocket.draw(ctx);
    });
    
    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
    });
    
    // Clean up dead objects
    rockets = rockets.filter(rocket => !rocket.reachedTarget);
    particles = particles.filter(particle => !particle.isDead());
    
    // Continue animation
    animationId = requestAnimationFrame(animate);
}

// Add some ambient particles for atmosphere
function addAmbientParticles() {
    for (let i = 0; i < 20; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const vx = (Math.random() - 0.5) * 0.5;
        const vy = (Math.random() - 0.5) * 0.5;
        const color = ['#ffd700', '#ff6b35', '#ff1493', '#00bfff'][Math.floor(Math.random() * 4)];
        
        const particle = new Particle(x, y, vx, vy, color);
        particle.lifespan = 300 + Math.random() * 200; // Longer lifespan for ambient
        particle.gravity = 0.02; // Lighter gravity
        particles.push(particle);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    init();
    
    // Add ambient particles after a short delay
    setTimeout(() => {
        addAmbientParticles();
    }, 1000);
});

// Add some sparkle effects on the canvas
function addSparkleEffect() {
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = '#ffd700';
    ctx.shadowColor = '#ffd700';
    ctx.shadowBlur = 5;
    
    for (let i = 0; i < 5; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 2;
        
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

// Enhanced animation loop with sparkle effects
function enhancedAnimate() {
    // Clear canvas with semi-transparent background for trail effect
    ctx.fillStyle = 'rgba(13, 13, 38, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add occasional sparkle effects
    if (Math.random() < 0.1) {
        addSparkleEffect();
    }
    
    // Update and draw rockets
    rockets.forEach(rocket => {
        rocket.update();
        rocket.draw(ctx);
    });
    
    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
    });
    
    // Clean up dead objects
    rockets = rockets.filter(rocket => !rocket.reachedTarget);
    particles = particles.filter(particle => !particle.isDead());
    
    // Continue animation
    animationId = requestAnimationFrame(enhancedAnimate);
}

// Replace the basic animate function with enhanced version
function init() {
    canvas = document.getElementById('fireworkCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    
    // Add event listeners
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchstart', handleTouch, { passive: false });
    window.addEventListener('resize', resizeCanvas);
    
    // Start enhanced animation loop
    enhancedAnimate();
}
