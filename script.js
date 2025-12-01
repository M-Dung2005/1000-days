// Intro Screen - Envelope and Celebration
function initIntroScreen() {
    const introScreen = document.getElementById('introScreen');
    const envelope = document.getElementById('envelope');
    const envelopeFront = document.getElementById('envelopeFront');
    const envelopeFlap = document.getElementById('envelopeFlap');
    const openText = document.getElementById('openText');
    const letter = document.getElementById('letter');
    const celebrationText = document.getElementById('celebrationText');
    const celebrationHearts = document.getElementById('celebrationHearts');
    const mainContainer = document.getElementById('mainContainer');
    
    // Create celebration text
    const textElement = document.createElement('h1');
    textElement.textContent = '1000 Days My Love';
    celebrationText.appendChild(textElement);
    
    let isOpened = false;
    
    // Create heart explosion effect
    function createHeartExplosion() {
        const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💞', '💟'];
        const radius = 150;
        const numHearts = 30;
        
        for (let i = 0; i < numHearts; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'celebration-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                
                // Calculate random position in circle
                const angle = (Math.PI * 2 * i) / numHearts;
                const distance = radius + Math.random() * 100;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                heart.style.setProperty('--tx', `${tx}px`);
                heart.style.setProperty('--ty', `${ty}px`);
                heart.style.left = '50%';
                heart.style.top = '50%';
                
                celebrationHearts.appendChild(heart);
                
                // Remove after animation
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.remove();
                    }
                }, 1500);
            }, i * 30);
        }
    }
    
    // Handle envelope opening - click on envelope
    function openEnvelope() {
        if (isOpened) return;
        isOpened = true;
        
        // Hide open text
        if (openText) {
            openText.style.opacity = '0';
        }
        
        // Open envelope
        envelopeFront.classList.add('opened');
        envelopeFlap.classList.add('opened');
        
        // Show letter after envelope opens
        setTimeout(() => {
            letter.classList.add('show');
        }, 1500);
        
        // Show celebration text and hearts
        setTimeout(() => {
            celebrationText.classList.add('show');
            createHeartExplosion();
        }, 2300);
        
        // Remove intro screen and show main content
        setTimeout(() => {
            introScreen.style.opacity = '0';
            introScreen.style.visibility = 'hidden';
            introScreen.style.transition = 'opacity 0.5s ease-out, visibility 0.5s ease-out';
            
            // Show main content
            setTimeout(() => {
                if (mainContainer) {
                    mainContainer.style.opacity = '1';
                    mainContainer.style.visibility = 'visible';
                    mainContainer.style.transition = 'opacity 1s ease-out, visibility 1s ease-out';
                    mainContainer.classList.add('show');
                }
            }, 500);
        }, 4000);
    }
    
    // Add click event to envelope
    if (envelope) {
        envelope.style.cursor = 'pointer';
        envelope.addEventListener('click', openEnvelope);
    }
    
    // Also allow clicking on flap
    if (envelopeFlap) {
        envelopeFlap.addEventListener('click', (e) => {
            e.stopPropagation();
            openEnvelope();
        });
    }
}

// Particles System
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Stars Background
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const numberOfStars = 100;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

createStars();

// Countdown Timer
function updateCountdown() {
    // Set your anniversary date here (adjust as needed)
    // For 1000 days, you can calculate from your start date
    const startDate = new Date('2021-06-01'); // Change this to your actual start date
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(3, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Confetti Effect
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#4facfe', '#00f2fe', '#ff9ff3', '#feca57'];
    const confettiCount = 150;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 10);
    }
}

// Floating Hearts
function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = ['❤️', '💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 6)];
    heart.style.left = x + 'px';
    heart.style.bottom = y + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.querySelector('.floating-hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts on click
document.addEventListener('click', (e) => {
    if (Math.random() > 0.7) {
        createFloatingHeart(e.clientX, window.innerHeight - e.clientY);
    }
});

// Auto-create floating hearts
setInterval(() => {
    if (Math.random() > 0.8) {
        createFloatingHeart(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight
        );
    }
}, 2000);

// Button Events
document.getElementById('confettiBtn').addEventListener('click', () => {
    createConfetti();
    createConfetti(); // Double confetti for more effect
});

document.getElementById('heartBtn').addEventListener('click', () => {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFloatingHeart(
                Math.random() * window.innerWidth,
                window.innerHeight
            );
        }, i * 50);
    }
});

// Title Animation on Load
window.addEventListener('load', () => {
    const title = document.getElementById('mainTitle');
    title.style.animation = 'pulse 2s ease-in-out infinite, gradientText 5s ease infinite';
    
    // Add sparkle effect
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = 'white';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        document.querySelector('.title-section').appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }, 500);
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 0;
            transform: scale(0);
        }
        50% {
            opacity: 1;
            transform: scale(1.5);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);

// Memory Cards Animation
document.querySelectorAll('.memory-card').forEach((card, index) => {
    card.style.animationDelay = (index * 0.1) + 's';
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05) rotate(2deg)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1) rotate(0deg)';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars = document.querySelector('.stars');
    if (stars) {
        stars.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add more interactive effects
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create subtle glow effect
    if (Math.random() > 0.95) {
        const glow = document.createElement('div');
        glow.style.position = 'fixed';
        glow.style.left = mouseX + 'px';
        glow.style.top = mouseY + 'px';
        glow.style.width = '20px';
        glow.style.height = '20px';
        glow.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)';
        glow.style.borderRadius = '50%';
        glow.style.pointerEvents = 'none';
        glow.style.transform = 'translate(-50%, -50%)';
        glow.style.animation = 'fadeOut 1s ease-out forwards';
        document.body.appendChild(glow);
        
        setTimeout(() => glow.remove(), 1000);
    }
});

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Initialize intro screen on page load
function initPage() {
    // Hide main content initially
    const mainContainer = document.getElementById('mainContainer');
    if (mainContainer) {
        mainContainer.style.opacity = '0';
        mainContainer.style.visibility = 'hidden';
    }
    initIntroScreen();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    // DOM is already ready
    initPage();
}

// After intro, start celebration
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti();
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createFloatingHeart(
                    Math.random() * window.innerWidth,
                    window.innerHeight
                );
            }, i * 100);
        }
    }, 5500);
});

// Update title with dynamic effect
setInterval(() => {
    const title = document.getElementById('mainTitle');
    title.style.textShadow = `
        0 0 ${20 + Math.random() * 20}px rgba(255, 255, 255, 0.8),
        0 0 ${40 + Math.random() * 30}px rgba(255, 192, 203, 0.6),
        0 0 ${60 + Math.random() * 40}px rgba(255, 20, 147, 0.4)
    `;
}, 2000);

// Photo Upload Functionality
function setupPhotoUpload(photoElement, photoId) {
    // Check if input already exists
    let input = document.getElementById(`upload-${photoId}`);
    if (!input) {
        input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.className = 'photo-upload';
        input.id = `upload-${photoId}`;
        document.body.appendChild(input);
    }
    
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Vui lòng chọn file ảnh!');
                input.value = '';
                return;
            }
            
            const reader = new FileReader();
            reader.onerror = () => {
                alert('Có lỗi xảy ra khi đọc file ảnh!');
                input.value = '';
            };
            
            reader.onload = (event) => {
                const img = document.getElementById(photoId);
                if (!img) {
                    console.error(`Không tìm thấy ảnh với ID: ${photoId}`);
                    input.value = '';
                    return;
                }
                
                const wrapper = img.parentElement;
                const placeholder = wrapper.querySelector('.photo-placeholder');
                
                // Remove placeholder if exists
                if (placeholder) {
                    placeholder.style.transition = 'opacity 0.3s ease';
                    placeholder.style.opacity = '0';
                    setTimeout(() => placeholder.remove(), 300);
                }
                
                // Set image
                img.onerror = null; // Remove error handler temporarily
                img.src = event.target.result;
                img.style.display = 'block';
                img.style.opacity = '0';
                
                // Verify image loaded
                img.onload = function() {
                    setTimeout(() => {
                        img.style.transition = 'opacity 0.5s ease';
                        img.style.opacity = '1';
                    }, 10);
                    
                    // Save to localStorage
                    localStorage.setItem(photoId, event.target.result);
                    
                    // Create hearts effect
                    setTimeout(() => {
                        const rect = photoElement.getBoundingClientRect();
                        for (let i = 0; i < 5; i++) {
                            setTimeout(() => {
                                createFloatingHeart(
                                    rect.left + rect.width / 2,
                                    window.innerHeight - (rect.top + rect.height / 2)
                                );
                            }, i * 100);
                        }
                    }, 200);
                };
                
                // Reset input to allow selecting same file again
                input.value = '';
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // Add click event to photo element and wrapper
    const wrapper = photoElement.querySelector('.photo-wrapper');
    const clickHandler = (e) => {
        e.stopPropagation();
        input.click();
    };
    
    if (photoElement) {
        photoElement.style.cursor = 'pointer';
        photoElement.addEventListener('click', clickHandler);
    }
    
    if (wrapper) {
        wrapper.style.cursor = 'pointer';
        wrapper.addEventListener('click', clickHandler);
    }
    
    // Also add to image
    const img = document.getElementById(photoId);
    if (img) {
        img.style.cursor = 'pointer';
        img.addEventListener('click', clickHandler);
    }
}

// Setup photo uploads
function initializePhotoUploads() {
    const photoLeft = document.querySelector('.photo-left');
    const photoCenter = document.querySelector('.photo-center');
    const photoRight = document.querySelector('.photo-right');
    
    console.log('Initializing photo uploads...', { photoLeft, photoCenter, photoRight });
    
    if (photoLeft) {
        setupPhotoUpload(photoLeft, 'photoLeft');
        console.log('Photo left setup complete');
    }
    if (photoCenter) {
        setupPhotoUpload(photoCenter, 'photoCenter');
        console.log('Photo center setup complete');
    }
    if (photoRight) {
        setupPhotoUpload(photoRight, 'photoRight');
        console.log('Photo right setup complete');
    }
    
    // Load saved photos from localStorage
    ['photoLeft', 'photoCenter', 'photoRight'].forEach(photoId => {
        const savedPhoto = localStorage.getItem(photoId);
        if (savedPhoto) {
            const img = document.getElementById(photoId);
            if (img) {
                img.src = savedPhoto;
                img.style.display = 'block';
                console.log(`Loaded saved photo for ${photoId}`);
            }
        }
    });
}

// Create placeholder element
function createPlaceholder(photoId) {
    const placeholder = document.createElement('div');
    placeholder.className = 'photo-placeholder';
    placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        min-height: ${photoId === 'photoCenter' ? '500px' : '400px'};
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
        color: white;
        font-size: 28px;
        text-align: center;
        padding: 40px;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 10;
    `;
    placeholder.innerHTML = `
        <div style="font-size: 60px; margin-bottom: 20px; animation: bounce 2s ease-in-out infinite;">📷</div>
        <div style="font-size: 20px; font-weight: 600; margin-bottom: 10px;">Nhấp để thêm ảnh</div>
        <div style="font-size: 16px; opacity: 0.8;">Chọn ảnh từ máy tính của bạn</div>
    `;
    
    placeholder.addEventListener('click', (e) => {
        e.stopPropagation();
        const input = document.getElementById(`upload-${photoId}`);
        if (input) {
            input.click();
        }
    });
    
    placeholder.addEventListener('mouseenter', () => {
        placeholder.style.transform = 'scale(1.02)';
        placeholder.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08))';
    });
    
    placeholder.addEventListener('mouseleave', () => {
        placeholder.style.transform = 'scale(1)';
        placeholder.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))';
    });
    
    return placeholder;
}

// Setup placeholders for photos
function setupPhotoPlaceholders() {
    ['photoLeft', 'photoCenter', 'photoRight'].forEach(photoId => {
        const img = document.getElementById(photoId);
        if (img) {
            const wrapper = img.parentElement;
            
            // Check if image failed to load
            img.onerror = function() {
                if (!localStorage.getItem(photoId)) {
                    this.style.display = 'none';
                    let placeholder = wrapper.querySelector('.photo-placeholder');
                    if (!placeholder) {
                        placeholder = createPlaceholder(photoId);
                        wrapper.style.position = 'relative';
                        wrapper.appendChild(placeholder);
                    }
                }
            };
            
            // Check if image needs placeholder immediately
            const savedPhoto = localStorage.getItem(photoId);
            if (!savedPhoto) {
                // Check if image src is a default path that might not exist
                if (img.src && (img.src.includes('images/') || img.src.includes('file://'))) {
                    // Set a timeout to check if image loaded
                    setTimeout(() => {
                        if (img.naturalHeight === 0 || !img.complete) {
                            // Image didn't load, show placeholder
                            img.style.display = 'none';
                            let placeholder = wrapper.querySelector('.photo-placeholder');
                            if (!placeholder) {
                                placeholder = createPlaceholder(photoId);
                                wrapper.style.position = 'relative';
                                wrapper.appendChild(placeholder);
                            }
                        }
                    }, 500);
                } else if (!img.src || img.src === window.location.href) {
                    // No src set, show placeholder immediately
                    img.style.display = 'none';
                    let placeholder = wrapper.querySelector('.photo-placeholder');
                    if (!placeholder) {
                        placeholder = createPlaceholder(photoId);
                        wrapper.style.position = 'relative';
                        wrapper.appendChild(placeholder);
                    }
                }
            } else {
                // Has saved photo, ensure it displays
                img.onload = function() {
                    const placeholder = this.parentElement.querySelector('.photo-placeholder');
                    if (placeholder) {
                        placeholder.remove();
                    }
                    this.style.display = 'block';
                };
            }
        }
    });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializePhotoUploads();
        setupPhotoPlaceholders();
    });
} else {
    // DOM is already ready
    initializePhotoUploads();
    setupPhotoPlaceholders();
}

// Add photo animation on scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const photoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.photo-item').forEach(item => {
    photoObserver.observe(item);
});

