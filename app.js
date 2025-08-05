// Romantic Love Story Interactive Application

// Application State
let currentStep = 1;
let totalSteps = 7;
let musicPlaying = false;
let heartsCanvas;
let heartsCtx;
let hearts = [];
let animationFrame;

// Poem content for typewriter effect
const poemContent = `In every sunrise, I see your face,
In every sunset, your warm embrace.
You are my heart, my soul, my light,
The reason everything feels right.

With you, forever is not long enough,
Through joy and sorrow, smooth and rough.
You are my always, my everything true,
My heart beats only because of you.`;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('💖 Romantic Love Story Initializing...');
    
    // Small delay to ensure all elements are loaded
    setTimeout(() => {
        initializeCanvas();
        setupEventListeners();
        startHeartAnimation();
        
        console.log('✨ Love Story Ready! ✨');
    }, 100);
});

// Setup all event listeners
function setupEventListeners() {
    console.log('🎯 Setting up event listeners...');
    
    // Start Story Button - multiple event types for better compatibility
    const startBtn = document.getElementById('start-story-btn');
    if (startBtn) {
        // Remove any existing listeners and clone
        const newStartBtn = startBtn.cloneNode(true);
        startBtn.parentNode.replaceChild(newStartBtn, startBtn);
        
        // Add all event types
        newStartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🚀 Start button clicked!');
            startJourney();
        });
        
        newStartBtn.addEventListener('touchstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('📱 Start button touched!');
            startJourney();
        });
        
        newStartBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                console.log('⌨️ Start button activated via keyboard!');
                startJourney();
            }
        });
        
        console.log('✅ Start button listeners added');
    }
    
    // Next buttons for milestones - use event delegation
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('next-btn')) {
            e.preventDefault();
            e.stopPropagation();
            
            const nextStep = e.target.getAttribute('data-next');
            console.log(`➡️ Next button clicked, going to: ${nextStep}`);
            
            if (nextStep === 'final') {
                showFinalPage();
            } else {
                goToStep(parseInt(nextStep));
            }
        }
    });
    
    // Secret message decode button
    const decodeBtn = document.getElementById('decode-btn');
    if (decodeBtn) {
        decodeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🔓 Decode button clicked!');
            decodeSecretMessage();
        });
    }
    
    // Reveal surprise button
    const revealBtn = document.getElementById('reveal-surprise-btn');
    if (revealBtn) {
        revealBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🎁 Reveal button clicked!');
            revealSurprise();
        });
    }
    
    // Restart journey button
    const restartBtn = document.getElementById('restart-journey-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🔄 Restart button clicked!');
            restartJourney();
        });
    }
    
    // Music toggle
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMusic();
        });
    }
    
    // Add sparkle effects to interactive elements
    addSparkleEffects();
    
    console.log('🎯 All event listeners setup complete');
}

// Initialize hearts canvas
function initializeCanvas() {
    heartsCanvas = document.getElementById('hearts-canvas');
    if (!heartsCanvas) return;
    
    heartsCtx = heartsCanvas.getContext('2d');
    resizeCanvas();
    
    // Handle window resize
    window.addEventListener('resize', resizeCanvas);
    
    // Initialize hearts
    for (let i = 0; i < 15; i++) {
        hearts.push(createHeart());
    }
    
    console.log('💕 Hearts canvas initialized');
}

function resizeCanvas() {
    if (!heartsCanvas) return;
    heartsCanvas.width = window.innerWidth;
    heartsCanvas.height = window.innerHeight;
}

function createHeart() {
    return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 20 + 10,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2,
        opacity: Math.random() * 0.5 + 0.3,
        color: getRandomHeartColor()
    };
}

function getRandomHeartColor() {
    const colors = ['#FFB6C1', '#FF69B4', '#FF1493', '#DC143C', '#F08080'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function startHeartAnimation() {
    if (!heartsCtx) return;
    
    function animate() {
        heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
        
        hearts.forEach(heart => {
            // Update position
            heart.x += heart.speedX;
            heart.y += heart.speedY;
            
            // Bounce off edges
            if (heart.x < 0 || heart.x > heartsCanvas.width) heart.speedX *= -1;
            if (heart.y < 0 || heart.y > heartsCanvas.height) heart.speedY *= -1;
            
            // Keep hearts in bounds
            heart.x = Math.max(0, Math.min(heartsCanvas.width, heart.x));
            heart.y = Math.max(0, Math.min(heartsCanvas.height, heart.y));
            
            // Draw heart
            drawHeart(heart);
        });
        
        animationFrame = requestAnimationFrame(animate);
    }
    
    animate();
    console.log('💖 Heart animation started');
}

function drawHeart(heart) {
    heartsCtx.save();
    heartsCtx.globalAlpha = heart.opacity;
    heartsCtx.fillStyle = heart.color;
    heartsCtx.font = `${heart.size}px Arial`;
    heartsCtx.textAlign = 'center';
    heartsCtx.fillText('❤️', heart.x, heart.y);
    heartsCtx.restore();
}

// Start the romantic journey
function startJourney() {
    console.log('🎭 Starting romantic journey...');
    
    const landing = document.getElementById('landing');
    const progressNav = document.getElementById('progress-nav');
    const timelineContainer = document.getElementById('timeline-container');
    
    if (!landing || !progressNav || !timelineContainer) {
        console.error('❌ Required elements not found');
        return;
    }
    
    // Hide landing page with animation
    landing.style.transition = 'all 0.8s ease';
    landing.style.opacity = '0';
    landing.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        landing.style.display = 'none';
        
        // Show timeline and progress
        progressNav.classList.remove('hidden');
        timelineContainer.classList.remove('hidden');
        
        // Start at first milestone
        showMilestone(1);
        updateProgress();
        
        // Add sparkles for celebration
        createCelebrationSparkles();
        
        console.log('🎭 Journey started successfully!');
    }, 800);
}

// Show specific milestone
function showMilestone(step) {
    console.log(`📍 Showing milestone ${step}`);
    
    // Hide all milestones
    document.querySelectorAll('.milestone').forEach(milestone => {
        milestone.classList.remove('active');
    });
    
    // Show current milestone
    const currentMilestone = document.getElementById(`milestone-${step}`);
    if (currentMilestone) {
        currentMilestone.classList.add('active');
        currentStep = step;
        
        console.log(`✅ Milestone ${step} is now active`);
    } else {
        console.error(`❌ Milestone ${step} not found`);
    }
}

// Go to specific step
function goToStep(step) {
    if (step > totalSteps) return;
    
    console.log(`➡️ Moving to step ${step}`);
    
    // Fade out current milestone
    const currentMilestone = document.getElementById(`milestone-${currentStep}`);
    if (currentMilestone) {
        currentMilestone.style.transition = 'all 0.5s ease';
        currentMilestone.style.opacity = '0';
        currentMilestone.style.transform = 'translateY(-30px)';
    }
    
    // Show next milestone after transition
    setTimeout(() => {
        showMilestone(step);
        updateProgress();
    }, 500);
}

// Update progress bar
function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const currentStepSpan = document.getElementById('current-step');
    
    if (progressFill) {
        const percentage = (currentStep / totalSteps) * 100;
        progressFill.style.width = `${percentage}%`;
    }
    
    if (currentStepSpan) {
        currentStepSpan.textContent = currentStep;
    }
    
    console.log(`📊 Progress: ${currentStep}/${totalSteps} (${Math.round((currentStep / totalSteps) * 100)}%)`);
}

// Decode secret message
function decodeSecretMessage() {
    console.log('🔓 Decoding secret message...');
    
    const encodedMessage = document.getElementById('encoded-message');
    const decodeBtn = document.getElementById('decode-btn');
    const decodedMessage = document.getElementById('decoded-message');
    const secretNext = document.getElementById('secret-next');
    
    if (!encodedMessage || !decodedMessage || !decodeBtn) {
        console.error('❌ Secret message elements not found');
        return;
    }
    
    // Add decoding animation
    decodeBtn.style.opacity = '0.5';
    decodeBtn.style.pointerEvents = 'none';
    decodeBtn.textContent = 'Decoding...';
    
    // Simulate decoding delay
    setTimeout(() => {
        // Show decoded message
        decodedMessage.classList.remove('hidden');
        
        // Hide encode button and show next button
        decodeBtn.style.display = 'none';
        if (secretNext) {
            secretNext.classList.remove('hidden');
        }
        
        // Add celebration sparkles
        createCelebrationSparkles();
        
        console.log('✨ Secret message revealed!');
    }, 1500);
}

// Show final page
function showFinalPage() {
    console.log('🎯 Showing final page...');
    
    const timelineContainer = document.getElementById('timeline-container');
    const finalPage = document.getElementById('final-page');
    const progressNav = document.getElementById('progress-nav');
    
    if (!timelineContainer || !finalPage) {
        console.error('❌ Final page elements not found');
        return;
    }
    
    // Hide timeline with animation
    timelineContainer.style.transition = 'all 0.8s ease';
    timelineContainer.style.opacity = '0';
    timelineContainer.style.transform = 'scale(0.95)';
    
    // Update progress to 100%
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        progressFill.style.width = '100%';
    }
    
    setTimeout(() => {
        timelineContainer.style.display = 'none';
        finalPage.classList.add('active');
        finalPage.style.display = 'flex';
        
        // Force reflow and add entrance animation
        finalPage.offsetHeight;
        finalPage.style.opacity = '1';
        finalPage.style.transform = 'translateY(0)';
        
        console.log('🎯 Final page displayed successfully!');
    }, 800);
}

// Reveal the surprise
function revealSurprise() {
    console.log('🎁 Revealing surprise...');
    
    const revealBtn = document.getElementById('reveal-surprise-btn');
    const surpriseContent = document.getElementById('surprise-content');
    const fireworksContainer = document.getElementById('fireworks-container');
    
    if (!surpriseContent || !revealBtn) {
        console.error('❌ Surprise elements not found');
        return;
    }
    
    // Hide reveal button with animation
    revealBtn.style.transition = 'all 0.5s ease';
    revealBtn.style.opacity = '0';
    revealBtn.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        revealBtn.style.display = 'none';
        
        // Show surprise content
        surpriseContent.classList.remove('hidden');
        surpriseContent.style.display = 'block';
        
        // Start typewriter effect for poem
        startTypewriter();
        
        // Start fireworks
        startFireworks();
        
        // Create massive celebration sparkles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createCelebrationSparkles(), i * 200);
        }
        
        console.log('🎁 Surprise revealed successfully!');
    }, 500);
}

// Typewriter effect for poem
function startTypewriter() {
    const poemElement = document.getElementById('typewriter-poem');
    if (!poemElement) {
        console.error('❌ Poem element not found');
        return;
    }
    
    let i = 0;
    const speed = 50; // milliseconds per character
    
    function typeWriter() {
        if (i < poemContent.length) {
            poemElement.textContent += poemContent.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }
    
    poemElement.textContent = '';
    typeWriter();
    
    console.log('⌨️ Typewriter effect started');
}

// Start fireworks animation
function startFireworks() {
    const container = document.getElementById('fireworks-container');
    if (!container) {
        console.error('❌ Fireworks container not found');
        return;
    }
    
    const fireworkEmojis = ['🎆', '✨', '🎇', '💖', '💕', '🌟', '⭐', '💫'];
    
    function createFirework() {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.textContent = fireworkEmojis[Math.floor(Math.random() * fireworkEmojis.length)];
        
        // Random position
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        
        container.appendChild(firework);
        
        // Remove after animation
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 2000);
    }
    
    // Create multiple fireworks
    for (let i = 0; i < 15; i++) {
        setTimeout(createFirework, i * 300);
    }
    
    console.log('🎆 Fireworks started!');
}

// Restart the journey
function restartJourney() {
    console.log('🔄 Restarting journey...');
    
    // Reset state
    currentStep = 1;
    
    // Get all elements
    const finalPage = document.getElementById('final-page');
    const landing = document.getElementById('landing');
    const progressNav = document.getElementById('progress-nav');
    const timelineContainer = document.getElementById('timeline-container');
    
    if (!finalPage || !landing) {
        console.error('❌ Required elements not found for restart');
        return;
    }
    
    // Hide final page
    finalPage.classList.remove('active');
    finalPage.style.display = 'none';
    
    // Reset all milestones
    document.querySelectorAll('.milestone').forEach(milestone => {
        milestone.classList.remove('active');
    });
    
    // Reset secret message section
    const decodeBtn = document.getElementById('decode-btn');
    const decodedMessage = document.getElementById('decoded-message');
    const secretNext = document.getElementById('secret-next');
    
    if (decodeBtn) {
        decodeBtn.style.display = 'inline-block';
        decodeBtn.style.opacity = '1';
        decodeBtn.style.pointerEvents = 'auto';
        decodeBtn.textContent = 'Decode My Secret ❤️';
    }
    
    if (decodedMessage) {
        decodedMessage.classList.add('hidden');
    }
    
    if (secretNext) {
        secretNext.classList.add('hidden');
    }
    
    // Reset surprise content
    const revealBtn = document.getElementById('reveal-surprise-btn');
    const surpriseContent = document.getElementById('surprise-content');
    const poemElement = document.getElementById('typewriter-poem');
    
    if (revealBtn) {
        revealBtn.style.display = 'block';
        revealBtn.style.opacity = '1';
        revealBtn.style.transform = 'scale(1)';
    }
    
    if (surpriseContent) {
        surpriseContent.classList.add('hidden');
        surpriseContent.style.display = 'none';
    }
    
    if (poemElement) {
        poemElement.textContent = '';
    }
    
    // Clear fireworks
    const fireworksContainer = document.getElementById('fireworks-container');
    if (fireworksContainer) {
        fireworksContainer.innerHTML = '';
    }
    
    // Show landing page
    setTimeout(() => {
        if (progressNav) progressNav.classList.add('hidden');
        if (timelineContainer) timelineContainer.classList.add('hidden');
        
        landing.style.display = 'flex';
        landing.style.opacity = '1';
        landing.style.transform = 'scale(1)';
        
        console.log('🔄 Journey restarted successfully!');
    }, 500);
}

// Toggle background music
function toggleMusic() {
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    if (!backgroundMusic || !musicToggle) return;
    
    if (musicPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicPlaying = false;
        console.log('🎵 Music paused');
    } else {
        backgroundMusic.play().catch(e => {
            console.warn('Could not play background music:', e);
        });
        musicToggle.classList.add('playing');
        musicPlaying = true;
        console.log('🎵 Music started');
    }
}

// Add sparkle effects to interactive elements
function addSparkleEffects() {
    const interactiveSelectors = [
        '#start-story-btn',
        '.next-btn',
        '#decode-btn',
        '#reveal-surprise-btn',
        '#restart-journey-btn',
        '.photo-item'
    ];
    
    interactiveSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('mouseenter', function(e) {
                if (Math.random() < 0.7) {
                    createSparkle(e.pageX, e.pageY);
                }
            });
            
            element.addEventListener('click', function(e) {
                createCelebrationSparkles(e.pageX, e.pageY);
            });
        });
    });
}

// Create sparkle effect
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = getRandomSparkleEmoji();
    
    sparkle.style.left = (x - 8) + 'px';
    sparkle.style.top = (y - 8) + 'px';
    
    const container = document.getElementById('sparkles-container');
    if (container) {
        container.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }
}

// Create celebration sparkles
function createCelebrationSparkles(centerX, centerY) {
    const container = document.getElementById('sparkles-container');
    if (!container) return;
    
    // Use center of screen if no coordinates provided
    if (!centerX) centerX = window.innerWidth / 2;
    if (!centerY) centerY = window.innerHeight / 2;
    
    const sparkleCount = 8;
    const radius = 100;
    
    for (let i = 0; i < sparkleCount; i++) {
        const angle = (i / sparkleCount) * 2 * Math.PI;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        setTimeout(() => {
            createSparkle(x, y);
        }, i * 100);
    }
}

// Get random sparkle emoji
function getRandomSparkleEmoji() {
    const sparkles = ['✨', '💫', '⭐', '🌟', '💖', '💕', '🎆', '🎇'];
    return sparkles[Math.floor(Math.random() * sparkles.length)];
}

// Add mouse trail sparkles (throttled)
let lastSparkleTime = 0;
document.addEventListener('mousemove', function(e) {
    const now = Date.now();
    if (now - lastSparkleTime > 500 && Math.random() < 0.1) {
        createSparkle(e.pageX, e.pageY);
        lastSparkleTime = now;
    }
});

// Photo gallery interactions
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const photoItems = document.querySelectorAll('.photo-item');
        
        photoItems.forEach(item => {
            item.addEventListener('click', function() {
                // Add a gentle pulse effect
                this.style.transform = 'scale(1.1) rotate(5deg)';
                setTimeout(() => {
                    this.style.transform = 'scale(1) rotate(0deg)';
                }, 300);
                
                // Create heart sparkles
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                createCelebrationSparkles(centerX, centerY);
            });
        });
    }, 500);
});

// Window resize handler
window.addEventListener('resize', function() {
    resizeCanvas();
});

// Cleanup function
window.addEventListener('beforeunload', function() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
});

// Debug helpers
window.loveStory = {
    goToStep,
    showFinalPage,
    revealSurprise,
    restartJourney,
    toggleMusic,
    startJourney,
    currentStep: () => currentStep,
    showMilestone
};

console.log('💖✨ Romantic Love Story Application Ready! ✨💖');