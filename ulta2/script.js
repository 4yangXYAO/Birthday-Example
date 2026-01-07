// State Management
let currentScreen = 'loading';
let sliderIndex = 0;
let isTabletOn = false;
let dandelionAnimation = null;
let finalAnimation = null;

// DOM Elements (will be initialized after DOM loads)
let powerButton;
let tabletScreen;
let screenContent;
let musicPlayer;
let musicClose;
let musicPlayPause;
let backgroundMusic;
let loadingProgress;
let loadingScreen;
let dandelionScreen;
let sliderScreen;
let textScreen;
let finalScreen;
let sliderWrapper;
let sliderIndicators;
let nextButton1;
let nextButton2;
let nextButton3;
let endButton;
let romanticText1;
let romanticText2;
let dandelionCanvas;
let finalCanvas;

// Initialize all DOM elements and event listeners
function initElements() {
    // Get all DOM elements
    powerButton = document.getElementById('powerButton');
    tabletScreen = document.getElementById('tabletScreen');
    screenContent = document.getElementById('screenContent');
    musicPlayer = document.getElementById('musicPlayer');
    musicClose = document.getElementById('musicClose');
    musicPlayPause = document.getElementById('musicPlayPause');
    backgroundMusic = document.getElementById('backgroundMusic');
    loadingProgress = document.getElementById('loadingProgress');
    loadingScreen = document.getElementById('loadingScreen');
    dandelionScreen = document.getElementById('dandelionScreen');
    sliderScreen = document.getElementById('sliderScreen');
    textScreen = document.getElementById('textScreen');
    finalScreen = document.getElementById('finalScreen');
    sliderWrapper = document.getElementById('sliderWrapper');
    sliderIndicators = document.getElementById('sliderIndicators');
    nextButton1 = document.getElementById('nextButton1');
    nextButton2 = document.getElementById('nextButton2');
    nextButton3 = document.getElementById('nextButton3');
    endButton = document.getElementById('endButton');
    romanticText1 = document.getElementById('romanticText1');
    romanticText2 = document.getElementById('romanticText2');
    dandelionCanvas = document.getElementById('dandelionCanvas');
    finalCanvas = document.getElementById('finalCanvas');
    
    // Check if all elements exist
    if (!powerButton) {
        console.error('Power button not found!');
        return;
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize features
    createSliderIndicators();
    initDandelionCanvas();
    initFinalCanvas();
}

// Setup all event listeners
function setupEventListeners() {
    // Power Button Event
    if (powerButton) {
        powerButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Power button clicked!');
            if (!isTabletOn) {
                turnOnTablet();
            }
        });
        console.log('Power button event listener attached');
    } else {
        console.error('Power button element not found!');
    }
    
    // Next Button 1 - From Dandelion to Slider
    if (nextButton1) {
        nextButton1.addEventListener('click', () => {
            showScreen('slider');
        });
    }
    
    // Next Button 2 - From Slider to Text
    if (nextButton2) {
        nextButton2.addEventListener('click', () => {
            showScreen('text');
        });
    }
    
    // Next Button 3 - Next Text
    if (nextButton3) {
        nextButton3.addEventListener('click', () => {
            romanticText1.classList.add('hidden');
            romanticText2.classList.remove('hidden');
            nextButton3.classList.add('hidden');
            endButton.classList.remove('hidden');
        });
    }
    
    // End Button - To Final Animation
    if (endButton) {
        endButton.addEventListener('click', () => {
            showScreen('final');
        });
    }
    
    // Music Player Controls
    if (musicClose) {
        musicClose.addEventListener('click', () => {
            musicPlayer.classList.remove('show');
        });
    }
    
    if (musicPlayPause) {
        musicPlayPause.addEventListener('click', () => {
            if (backgroundMusic.paused) {
                backgroundMusic.play();
                musicPlayPause.textContent = '⏸';
            } else {
                backgroundMusic.pause();
                musicPlayPause.textContent = '▶';
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initElements();
});

// Turn On Tablet
function turnOnTablet() {
    isTabletOn = true;
    tabletScreen.classList.add('on');
    powerButton.classList.add('active');
    
    // Show loading screen
    showScreen('loading');
    
    // Start loading animation
    setTimeout(() => {
        loadingProgress.style.width = '100%';
        
        // After loading, show dandelion screen
        setTimeout(() => {
            showScreen('dandelion');
            startDandelionAnimation();
            // Show music player and start music
            musicPlayer.classList.add('show');
            backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
        }, 2000);
    }, 100);
}

// Show Screen
function showScreen(screenName) {
    // Hide all screens
    document.querySelectorAll('.screen-view').forEach(screen => {
        screen.classList.remove('active');
    });
    
    currentScreen = screenName;
    
    // Show selected screen
    switch(screenName) {
        case 'loading':
            loadingScreen.classList.add('active');
            break;
        case 'dandelion':
            dandelionScreen.classList.add('active');
            break;
        case 'slider':
            sliderScreen.classList.add('active');
            initSlider();
            break;
        case 'text':
            // Reset text screen state
            romanticText1.classList.remove('hidden');
            romanticText2.classList.add('hidden');
            nextButton3.classList.remove('hidden');
            endButton.classList.add('hidden');
            textScreen.classList.add('active');
            break;
        case 'final':
            finalScreen.classList.add('active');
            startFinalAnimation();
            break;
    }
}

// Slider Functions
function createSliderIndicators() {
    if (!sliderIndicators) {
        console.error('Slider indicators container not found!');
        return;
    }
    
    // Clear existing indicators first
    sliderIndicators.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'slider-indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(i));
        sliderIndicators.appendChild(indicator);
    }
}

function initSlider() {
    sliderIndex = 0;
    updateSlider();
    
    // Auto-swipe functionality
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderScreen.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    sliderScreen.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    // Mouse drag support
    let isDragging = false;
    let startX = 0;
    
    sliderScreen.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX;
    });
    
    sliderScreen.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });
    
    sliderScreen.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const diff = e.pageX - startX;
        if (Math.abs(diff) > 50) {
            if (diff > 0 && sliderIndex > 0) {
                goToSlide(sliderIndex - 1);
            } else if (diff < 0 && sliderIndex < 4) {
                goToSlide(sliderIndex + 1);
            }
        }
    });
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (currentScreen === 'slider') {
            if (e.key === 'ArrowLeft' && sliderIndex > 0) {
                goToSlide(sliderIndex - 1);
            } else if (e.key === 'ArrowRight' && sliderIndex < 4) {
                goToSlide(sliderIndex + 1);
            }
        }
    });
}

function handleSwipe() {
    if (touchEndX < touchStartX - 50 && sliderIndex < 4) {
        goToSlide(sliderIndex + 1);
    }
    if (touchEndX > touchStartX + 50 && sliderIndex > 0) {
        goToSlide(sliderIndex - 1);
    }
}

function goToSlide(index) {
    sliderIndex = index;
    updateSlider();
}

function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${sliderIndex * 20}%)`;
    
    // Update indicators
    document.querySelectorAll('.slider-indicator').forEach((indicator, index) => {
        if (index === sliderIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Dandelion Animation
function initDandelionCanvas() {
    const ctx = dandelionCanvas.getContext('2d');
    dandelionCanvas.width = dandelionCanvas.offsetWidth;
    dandelionCanvas.height = dandelionCanvas.offsetHeight;
    
    const particles = [];
    const numParticles = 50;
    
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: dandelionCanvas.width / 2,
            y: dandelionCanvas.height / 2 - 50,
            vx: (Math.random() - 0.5) * 2,
            vy: -Math.random() * 2 - 1,
            size: Math.random() * 3 + 2,
            life: 1,
            decay: Math.random() * 0.01 + 0.005
        });
    }
    
    function animate() {
        if (currentScreen !== 'dandelion') return;
        
        ctx.clearRect(0, 0, dandelionCanvas.width, dandelionCanvas.height);
        ctx.imageSmoothingEnabled = false;
        
        // Draw stem
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(dandelionCanvas.width / 2 - 5, dandelionCanvas.height / 2 + 50, 10, 100);
        
        // Draw flower head (base)
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(dandelionCanvas.width / 2, dandelionCanvas.height / 2 - 50, 30, 0, Math.PI * 2);
        ctx.fill();
        
        // Update and draw particles
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.05; // gravity
            particle.life -= particle.decay;
            
            if (particle.life > 0) {
                ctx.fillStyle = `rgba(255, 255, 255, ${particle.life})`;
                ctx.fillRect(
                    Math.floor(particle.x),
                    Math.floor(particle.y),
                    Math.floor(particle.size),
                    Math.floor(particle.size)
                );
            } else {
                // Reset particle
                particle.x = dandelionCanvas.width / 2 + (Math.random() - 0.5) * 60;
                particle.y = dandelionCanvas.height / 2 - 50 + (Math.random() - 0.5) * 60;
                particle.vx = (Math.random() - 0.5) * 2;
                particle.vy = -Math.random() * 2 - 1;
                particle.life = 1;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    dandelionAnimation = animate;
}

function startDandelionAnimation() {
    if (dandelionAnimation) {
        dandelionAnimation();
    }
}

// Final Animation - Pixel Boy Giving Flower
let flowerObj = null;
let boyObj = null;
let animationFrameCount = 0;

function initFinalCanvas() {
    const ctx = finalCanvas.getContext('2d');
    finalCanvas.width = finalCanvas.offsetWidth;
    finalCanvas.height = finalCanvas.offsetHeight;
    
    // Pixel art boy and flower data
    boyObj = {
        x: finalCanvas.width / 2 - 100,
        y: finalCanvas.height / 2,
        scale: 4
    };
    
    flowerObj = {
        x: finalCanvas.width / 2 + 100,
        y: finalCanvas.height / 2 - 50,
        scale: 4,
        angle: 0
    };
    
    // Pixel colors
    const colors = {
        skin: '#FFDBAC',
        hair: '#8B4513',
        shirt: '#4A90E2',
        pants: '#2C3E50',
        shoes: '#1A1A1A',
        flower1: '#FFB6C1',
        flower2: '#FF69B4',
        flower3: '#FF1493',
        stem: '#228B22',
        leaf: '#32CD32'
    };
    
    function drawPixel(x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, boyObj.scale, boyObj.scale);
    }
    
    function drawBoy(x, y) {
        const s = boyObj.scale;
        const px = (col, row) => ({ x: x + col * s, y: y + row * s });
        
        // Head (8x8)
        const head = [
            [0,0,0,1,1,0,0,0],
            [0,0,1,1,1,1,0,0],
            [0,1,1,2,2,1,1,0],
            [1,1,2,2,2,2,1,1],
            [1,1,2,2,2,2,1,1],
            [1,1,2,0,0,2,1,1],
            [0,1,1,1,1,1,1,0],
            [0,0,1,1,1,1,0,0]
        ];
        // 0=hair, 1=skin, 2=eyes
        
        head.forEach((row, rowIdx) => {
            row.forEach((pixel, colIdx) => {
                if (pixel === 0) drawPixel(px(colIdx, rowIdx).x, px(colIdx, rowIdx).y, colors.hair);
                else if (pixel === 1) drawPixel(px(colIdx, rowIdx).x, px(colIdx, rowIdx).y, colors.skin);
                else if (pixel === 2) drawPixel(px(colIdx, rowIdx).x, px(colIdx, rowIdx).y, '#000');
            });
        });
        
        // Body/Shirt (6x8)
        for (let row = 8; row < 16; row++) {
            for (let col = 1; col < 7; col++) {
                drawPixel(px(col, row).x, px(col, row).y, colors.shirt);
            }
        }
        
        // Arms (2x6 each)
        for (let row = 9; row < 15; row++) {
            drawPixel(px(0, row).x, px(0, row).y, colors.skin);
            drawPixel(px(7, row).x, px(7, row).y, colors.skin);
        }
        
        // Hand holding flower (right hand extended)
        drawPixel(px(8, 12).x, px(8, 12).y, colors.skin);
        drawPixel(px(9, 12).x, px(9, 12).y, colors.skin);
        
        // Pants (4x4)
        for (let row = 16; row < 20; row++) {
            for (let col = 2; col < 6; col++) {
                drawPixel(px(col, row).x, px(col, row).y, colors.pants);
            }
        }
        
        // Legs (2x4 each)
        for (let row = 20; row < 24; row++) {
            drawPixel(px(2, row).x, px(2, row).y, colors.pants);
            drawPixel(px(3, row).x, px(3, row).y, colors.pants);
            drawPixel(px(4, row).x, px(4, row).y, colors.pants);
            drawPixel(px(5, row).x, px(5, row).y, colors.pants);
        }
        
        // Shoes (4x2)
        for (let row = 24; row < 26; row++) {
            for (let col = 1; col < 7; col++) {
                if (col < 3 || col > 4) {
                    drawPixel(px(col, row).x, px(col, row).y, colors.shoes);
                }
            }
        }
    }
    
    function drawFlower(x, y, angle) {
        const s = flowerObj.scale;
        const centerX = x;
        const centerY = y;
        
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle);
        
        // Stem
        for (let i = 0; i < 30; i++) {
            drawPixel(0, i * s, colors.stem);
            if (i > 10 && i < 20) {
                drawPixel(-s, i * s, colors.leaf);
            }
        }
        
        // Flower petals (circular)
        const petals = 8;
        for (let i = 0; i < petals; i++) {
            const a = (i / petals) * Math.PI * 2;
            const px = Math.cos(a) * 12;
            const py = Math.sin(a) * 12;
            // Outer petals
            for (let j = -2; j <= 2; j++) {
                for (let k = -2; k <= 2; k++) {
                    if (Math.sqrt(j*j + k*k) <= 2) {
                        drawPixel(Math.floor(px + j * s), Math.floor(py + k * s), colors.flower1);
                    }
                }
            }
        }
        
        // Center
        for (let j = -3; j <= 3; j++) {
            for (let k = -3; k <= 3; k++) {
                if (Math.sqrt(j*j + k*k) <= 3) {
                    drawPixel(j * s, k * s, colors.flower2);
                }
            }
        }
        
        ctx.restore();
    }
    
    function animate() {
        if (currentScreen !== 'final') return;
        
        ctx.clearRect(0, 0, finalCanvas.width, finalCanvas.height);
        ctx.imageSmoothingEnabled = false;
        
        animationFrameCount++;
        
        // Animate flower moving towards center
        const targetX = finalCanvas.width / 2;
        const targetY = finalCanvas.height / 2;
        
        if (flowerObj.x > targetX) {
            flowerObj.x -= 1;
        }
        if (flowerObj.y < targetY) {
            flowerObj.y += 0.5;
        }
        
        flowerObj.angle += 0.02;
        
        // Draw boy
        drawBoy(boyObj.x, boyObj.y);
        
        // Draw flower
        drawFlower(flowerObj.x, flowerObj.y, flowerObj.angle);
        
        // Add text
        if (animationFrameCount > 60) {
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 32px Courier New';
            ctx.textAlign = 'center';
            ctx.fillText('Happy Birthday!', finalCanvas.width / 2, 50);
        }
        
        requestAnimationFrame(animate);
    }
    
    finalAnimation = animate;
}

function resetFinalAnimation() {
    if (finalCanvas) {
        flowerObj = {
            x: finalCanvas.width / 2 + 100,
            y: finalCanvas.height / 2 - 50,
            scale: 4,
            angle: 0
        };
        animationFrameCount = 0;
    }
}

function startFinalAnimation() {
    resetFinalAnimation();
    if (finalAnimation) {
        finalAnimation();
    }
}

