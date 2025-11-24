
class Slider {
    constructor(containerId, config) {
        this.container = document.getElementById(containerId);
        this.slides = config.slides || [
            { img: "images/pictures-1.jpg", alt: "Slide 1" },
            { img: "images/pictures-2.jpg", alt: "Slide 2" },
            { img: "images/pictures-3.jpg", alt: "Slide 3" }
        ];
        this.autoPlayInterval = config.autoPlayInterval || 3000;
        this.showIndicators = config.showIndicators !== undefined ? config.showIndicators : true;
        this.currentSlide = 0;
        this.isPaused = false;
        this.startX = 0;
        this.isDragging = false;

        this.init();
    }

    init() {
        this.createSlider();
        this.createControls();
        this.createIndicators();
        this.updateIndicators();
        this.startAutoPlay();
        this.setupEventListeners();
    }

    createSlider() {
        this.sliderElement = document.createElement('div');
        this.sliderElement.className = 'slider';

        this.slides.forEach(slide => {
            const slideElement = document.createElement('div');
            slideElement.className = 'slide';
            const imgElement = document.createElement('img');
            imgElement.src = slide.img;
            imgElement.alt = slide.alt;
            slideElement.appendChild(imgElement);
            this.sliderElement.appendChild(slideElement);
        });

        this.container.appendChild(this.sliderElement);
    }

    createControls() {
        const controls = document.createElement('div');
        controls.className = 'slider-controls';

        this.prevBtn = document.createElement('button');
        this.prevBtn.id = 'prevBtn';
        this.prevBtn.textContent = 'Previous';

        this.nextBtn = document.createElement('button');
        this.nextBtn.id = 'nextBtn';
        this.nextBtn.textContent = 'Next';

        controls.appendChild(this.prevBtn);
        controls.appendChild(this.nextBtn);
        this.container.appendChild(controls);

        this.pauseBtn = document.createElement('button');
        this.pauseBtn.className = 'pause-btn';
        this.pauseBtn.id = 'pauseBtn';
        this.pauseBtn.textContent = 'Pause';
        this.container.appendChild(this.pauseBtn);
    }

    createIndicators() {
        if (!this.showIndicators) return;

        this.indicatorsContainer = document.createElement('div');
        this.indicatorsContainer.className = 'slider-indicators';
        this.indicatorsContainer.id = 'indicators';

        this.slides.forEach((_, index) => {
            const indicator = document.createElement('span');
            indicator.dataset.index = index;
            indicator.addEventListener('click', () => this.goToSlide(index));
            this.indicatorsContainer.appendChild(indicator);
        });

        this.container.appendChild(this.indicatorsContainer);
    }

    updateIndicators() {
        if (!this.showIndicators) return;

        const indicators = this.indicatorsContainer.querySelectorAll('span');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentSlide);
        });
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.sliderElement.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        this.updateIndicators();
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(this.currentSlide);
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(this.currentSlide);
    }

    startAutoPlay() {
        this.autoPlayId = setInterval(() => this.nextSlide(), this.autoPlayInterval);
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayId);
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        this.pauseBtn.textContent = this.isPaused ? 'Resume' : 'Pause';
        this.isPaused ? this.stopAutoPlay() : this.startAutoPlay();
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        this.pauseBtn.addEventListener('click', () => this.togglePause());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });

        this.sliderElement.addEventListener('touchstart', (e) => {
            this.startX = e.touches[0].clientX;
            this.stopAutoPlay();
        });

        this.sliderElement.addEventListener('touchmove', (e) => {
            if (!this.startX) return;
            const x = e.touches[0].clientX;
            const diff = this.startX - x;
            if (diff > 5) {
                this.nextSlide();
                this.startX = x;
            } else if (diff < -5) {
                this.prevSlide();
                this.startX = x;
            }
        });

        this.sliderElement.addEventListener('touchend', () => {
            if (!this.isPaused) this.startAutoPlay();
        });

        this.sliderElement.addEventListener('mousedown', (e) => {
            this.startX = e.clientX;
            this.isDragging = true;
            this.stopAutoPlay();
        });

        this.sliderElement.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            const x = e.clientX;
            const diff = this.startX - x;
            if (diff > 5) {
                this.nextSlide();
                this.startX = x;
            } else if (diff < -5) {
                this.prevSlide();
                this.startX = x;
            }
        });

        this.sliderElement.addEventListener('mouseup', () => {
            this.isDragging = false;
            if (!this.isPaused) this.startAutoPlay();
        });

        this.sliderElement.addEventListener('mouseleave', () => {
            this.isDragging = false;
            if (!this.isPaused) this.startAutoPlay();
        });


        this.container.addEventListener('mouseenter', () => {
            if (!this.isPaused) {
                this.stopAutoPlay();
            }
        });

        this.container.addEventListener('mouseleave', () => {
            if (!this.isPaused) {
                this.startAutoPlay();
            }
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const classSliderConfig = {
        slides: [
            { img: "images/pictures-1.jpg", alt: "Slide A" },
            { img: "images/pictures-2.jpg", alt: "Slide B" },
            { img: "images/pictures-3.jpg", alt: "Slide C" }
        ],
        autoPlayInterval: 2000,
        showIndicators: true
    };

    new Slider('class-slider-container', classSliderConfig);
});
