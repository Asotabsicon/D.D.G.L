 document.addEventListener('DOMContentLoaded', () => {
            const music = document.getElementById('background-music');
            const musicToggleButton = document.getElementById('music-toggle');
            const navbar = document.getElementById('navbar');

            // Music toggle functionality
            musicToggleButton.addEventListener('click', () => {
                if (music.muted) {
                    music.muted = false;
                    musicToggleButton.innerHTML = '<i class="fas fa-volume-up"></i> Music On';
                    const playPromise = music.play(); 
                    if (playPromise !== undefined) {
                        playPromise.catch(error => {
                            console.log("Autoplay was prevented, but user unmuted.");
                        });
                    }
                } else {
                    music.muted = true;
                    musicToggleButton.innerHTML = '<i class="fas fa-volume-mute"></i> Music Off';
                    music.pause();
                }
            });

            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // Fade in animation on scroll
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const fadeInOnScroll = () => {
                fadeElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.classList.add('visible');
                    }
                });
            };
            
            window.addEventListener('scroll', fadeInOnScroll);
            fadeInOnScroll(); // Check on initial load
        });
        document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('background-music');
    const musicToggleButton = document.getElementById('music-toggle');

    // Music starts muted automatically. This function is triggered by the user interaction (click)
    musicToggleButton.addEventListener('click', () => {
        if (music.muted) {
            music.muted = false;
            musicToggleButton.innerHTML = '<i class="fas fa-volume-up"></i> Music On';
            // In case autoplay was blocked, this play() call will work now after user interaction
            const playPromise = music.play(); 
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Autoplay was prevented.
                    console.log("Autoplay was prevented, but user unmuted.");
                });
            }
        } else {
            music.muted = true;
            musicToggleButton.innerHTML = '<i class="fas fa-volume-mute"></i> Music Off';
            music.pause();
        }
    });
});