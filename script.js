document.addEventListener('DOMContentLoaded', () => {
    // Set the date we're counting down to: November 12, 2026 09:00:00
    const countDownDate = new Date("Nov 12, 2026 09:00:00").getTime();

    const daysEl = document.querySelector('.countdown-days');
    const hoursEl = document.querySelector('.countdown-hours');
    const minutesEl = document.querySelector('.countdown-minutes');
    const secondsEl = document.querySelector('.countdown-seconds');

    // Update the countdown every 1 second
    const x = setInterval(function() {

        // Get today's date and time
        const now = new Date().getTime();

        // Find the distance between now and the countdown date
        const distance = countDownDate - now;

        // If the count down is finished, display zeros and stop the timer
        if (distance < 0) {
            clearInterval(x);
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            return;
        }

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result with leading zeros if necessary
        daysEl.innerText = days < 10 ? "0" + days : days;
        hoursEl.innerText = hours < 10 ? "0" + hours : hours;
        minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;

    }, 1000);
});

// Pingu Interaction & Physics Logic
document.addEventListener('DOMContentLoaded', () => {
    const pinguContainer = document.getElementById('pingu-container');
    const pinguImg = document.getElementById('pingu-img');
    const pinguBubble = document.getElementById('pingu-bubble');
    
    if (!pinguContainer || !pinguImg || !pinguBubble) return;

    // Physics state
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let vx = 0;
    let vy = 0;
    const speed = 2; // Waddling speed
    
    const pinguWidth = 96; // w-24 is 96px
    const pinguHeight = 96;

    let isPaused = false;
    let animationFrameId;

    const jokes = [
        "Noot noot!",
        "Got any fish?",
        "It's a bit warm here...",
        "Where is the ice?",
        "I'm late for the symposium!",
        "Stop poking me!",
        "I'm following you!",
        "Are you an Emperor too?",
        "Physics is fun!"
    ];

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    function updatePhysics() {
        if (!isPaused) {
            // Calculate distance to target (mouse)
            const dx = targetX - (x + pinguWidth / 2);
            const dy = targetY - (y + pinguHeight / 2);
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Move towards mouse if further than 50px away
            if (distance > 50) {
                vx = (dx / distance) * speed;
                vy = (dy / distance) * speed;
                
                x += vx;
                y += vy;
                
                flipPingu(vx);
            }

            // Keep within bounds
            if (x <= 0) x = 0;
            if (x + pinguWidth >= window.innerWidth) x = window.innerWidth - pinguWidth;
            if (y <= 0) y = 0;
            if (y + pinguHeight >= window.innerHeight) y = window.innerHeight - pinguHeight;

            // Apply position
            pinguContainer.style.transform = `translate(${x}px, ${y}px)`;
        }

        animationFrameId = requestAnimationFrame(updatePhysics);
    }

    function flipPingu(velocityX) {
        // Face the direction of travel
        if (velocityX > 0) {
            pinguImg.style.transform = 'scaleX(-1)'; // Assuming original faces left
        } else if (velocityX < 0) {
            pinguImg.style.transform = 'scaleX(1)';
        }
    }

    // Interaction
    pinguImg.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent bubbling
        
        if (isPaused) return; // Ignore clicks if already talking
        
        isPaused = true;
        
        // Face the user
        flipPingu(targetX - (x + pinguWidth / 2));
        
        // Set a random joke
        pinguBubble.innerText = jokes[Math.floor(Math.random() * jokes.length)];
        
        // Add the triangle tail back
        const tail = document.createElement('div');
        tail.className = "absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-t-white";
        pinguBubble.appendChild(tail);

        // Show bubble
        pinguBubble.classList.remove('opacity-0');
        pinguBubble.classList.add('opacity-100');
        
        // Shake animation
        const currentScaleX = pinguImg.style.transform.includes('-1') ? -1 : 1;
        pinguImg.style.transform = `scaleX(${currentScaleX}) scale(1.1)`;

        setTimeout(() => {
            pinguBubble.classList.remove('opacity-100');
            pinguBubble.classList.add('opacity-0');
            pinguImg.style.transform = `scaleX(${currentScaleX}) scale(1)`;
            
            setTimeout(() => {
                isPaused = false; // Resume movement
            }, 300);
        }, 3000);
    });

    // Start physics loop
    pinguContainer.style.left = '0px'; 
    pinguContainer.style.top = '0px';
    updatePhysics();

    // Handle window resize
    window.addEventListener('resize', () => {
        if (x + pinguWidth > window.innerWidth) x = window.innerWidth - pinguWidth;
        if (y + pinguHeight > window.innerHeight) y = window.innerHeight - pinguHeight;
    });
});

