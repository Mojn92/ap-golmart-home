
//------------------------------------------menu-----------------------------------------------------

// منوی کتگوری‌ها
document.querySelectorAll('.category-item').forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        // همه لایه‌ها رو پنهان کن
        document.querySelectorAll('.subcategory-content').forEach(content => {
            content.style.display = 'none';
        });
        
        // فقط لایه مربوط به این آیتم رو نمایش بده
        document.querySelector(`.subcategory-content:nth-child(${index + 1})`).style.display = 'block';
    });
});

//--------------------------first-slider----------------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    // ============= اسلایدر =============
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0;
    let slideInterval;

    // Initialize - اسلاید اول به صورت پیش‌فرض
    function initSlider() {
        // نمایش اسلاید اول در لود صفحه
        slides[0].classList.add('active');
        
        // اجرای انیمیشن‌ها برای اسلاید اول
        setTimeout(() => {
            slides[0].querySelector('.title1').style.animation = 'slideDown 0.6s ease-out forwards';
            
            // Check if it's right-aligned text
            const textContent = slides[0].querySelector('.text-content');
            if (textContent.classList.contains('text-content-right')) {
                slides[0].querySelector('.title2').style.animation = 'slideInRight 0.7s ease-out 0.2s forwards';
                slides[0].querySelector('.description').style.animation = 'slideInRight 0.7s ease-out 0.2s forwards';
            } else {
                slides[0].querySelector('.title2').style.animation = 'slideInLeft 0.7s ease-out 0.2s forwards';
                slides[0].querySelector('.description').style.animation = 'slideInLeft 0.7s ease-out 0.2s forwards';
            }
            
            slides[0].querySelector('.btn').style.animation = 'bounce 0.6s ease-out 0.5s forwards';
        }, 100);
        
        // فعال کردن دات اول
        dots[0].classList.add('active');
        
        startAutoRotate();
    }

    // Reset animations for all slides
    function resetAnimations() {
        slides.forEach(slide => {
            slide.classList.remove('active');
            const texts = slide.querySelectorAll('.title1, .title2, .description, .btn');
            texts.forEach(text => {
                text.style.animation = 'none';
                text.offsetHeight; // Trigger reflow
                text.style.animation = '';
            });
        });
        
        // غیرفعال کردن همه دات‌ها
        dots.forEach(dot => dot.classList.remove('active'));
    }

    // Show specific slide
    function showSlide(n) {
        resetAnimations();
        slides[n].classList.add('active');
        
        // Force reflow to restart animations
        slides[n].offsetHeight;
        
        // Add animation classes with delays
        setTimeout(() => {
            slides[n].querySelector('.title1').style.animation = 'slideDown 0.6s ease-out forwards';
            
            // Check if it's right-aligned text
            const textContent = slides[n].querySelector('.text-content');
            if (textContent.classList.contains('text-content-right')) {
                slides[n].querySelector('.title2').style.animation = 'slideInRight 0.7s ease-out 0.2s forwards';
                slides[n].querySelector('.description').style.animation = 'slideInRight 0.7s ease-out 0.2s forwards';
            } else {
                slides[n].querySelector('.title2').style.animation = 'slideInLeft 0.7s ease-out 0.2s forwards';
                slides[n].querySelector('.description').style.animation = 'slideInLeft 0.7s ease-out 0.2s forwards';
            }
            
            slides[n].querySelector('.btn').style.animation = 'bounce 0.6s ease-out 0.5s forwards';
        }, 50);
        
        // Update dots
        dots[n].classList.add('active');
    }

    // Auto-rotate slides
    function startAutoRotate() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
            startAutoRotate();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
            startAutoRotate();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            startAutoRotate();
        });
    });

    // Pause auto-rotate on hover
    const sliderContainer = document.querySelector('.container-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        sliderContainer.addEventListener('mouseleave', () => {
            startAutoRotate();
        });
    }

    // ============= منوی Categories =============
    const categoryItems = document.querySelectorAll('.category-item');
    const subcategoryContents = document.querySelectorAll('.subcategory-content');

    categoryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const index = this.getAttribute('data-index');
            
            // غیرفعال کردن همه
            subcategoryContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // فعال کردن مربوطه
            const targetContent = document.querySelector(`.subcategory-content[data-index="${index}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // جلوگیری از بسته شدن منو هنگام حرکت موس به سمت زیرمجموعه
    const categoriesDropdown = document.querySelector('.categories-dropdown');
    const categoriesBtnContainer = document.querySelector('.categories-btn-container');

    let timeout;
    if (categoriesDropdown) {
        categoriesDropdown.addEventListener('mouseenter', function() {
            clearTimeout(timeout);
        });

        categoriesDropdown.addEventListener('mouseleave', function() {
            timeout = setTimeout(() => {
                subcategoryContents.forEach(content => {
                    content.classList.remove('active');
                });
            }, 300);
        });
    }

    if (categoriesBtnContainer) {
        categoriesBtnContainer.addEventListener('mouseleave', function() {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                subcategoryContents.forEach(content => {
                    content.classList.remove('active');
                });
            }, 300);
        });
    }

    // Initialize the slider
    initSlider();
});

//--------------------------Deal-of-week-------------------------------------------
    
// ساده‌ترین نسخه برای تست
window.addEventListener('load', function() {
    console.log('صفحه کاملاً بارگذاری شد');
    
    const carouselInner = document.querySelector('.carousel .carousel-inner');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const slides = document.querySelectorAll('.carousel .carousel-slide');
    
    console.log('carouselInner:', carouselInner);
    console.log('prevBtn:', prevBtn);
    console.log('nextBtn:', nextBtn);
    console.log('slides:', slides.length);
    
    if (!carouselInner || !prevBtn || !nextBtn || slides.length === 0) {
        console.log('المان‌ها پیدا نشدند');
        return;
    }
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    function showSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        
        currentSlide = index;
        carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
        console.log('رفتم به اسلاید:', currentSlide);
    }
    
    prevBtn.onclick = function() {
        showSlide(currentSlide - 1);
    };
    
    nextBtn.onclick = function() {
        showSlide(currentSlide + 1);
    };
});

//------------------------------------Fashion-Design------------------------------------------------------


  let currentSlide = 0;
const totalSlides = 6;
const slidesPerPage = 4;

function changeSlide(direction) {
    const track = document.getElementById('sliderTrack');
    const maxSlide = totalSlides - slidesPerPage;
    
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = maxSlide;
    } else if (currentSlide > maxSlide) {
        currentSlide = 0;
    }
    
    const offset = -(currentSlide * (80 / slidesPerPage));
    track.style.transform = `translateX(${offset}%)`;
}





//-----------------------------------Menu(Category-left)--------------------------------------------------

     document.addEventListener('DOMContentLoaded', function() {
            const categoryItems = document.querySelectorAll('.category-item[data-index]');
            const subcontentArea = document.querySelector('.subcontent-area');
            
            categoryItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    const index = this.getAttribute('data-index');
                    
                    // مخفی کردن همه محتواها
                    const allContents = subcontentArea.querySelectorAll('.subcategory-content');
                    allContents.forEach(content => {
                        content.style.display = 'none';
                    });
                    
                    // فقط برای 3 دسته اصلی
                    if (index === '1' || index === '3' || index === '6') {
                        subcontentArea.style.display = 'block';
                        const targetContent = subcontentArea.querySelector(`.subcategory-content[data-index="${index}"]`);
                        if (targetContent) {
                            targetContent.style.display = 'block';
                        }
                    } else {
                        // برای بقیه دسته‌ها، subcontent-area را مخفی کن
                        subcontentArea.style.display = 'none';
                    }
                });
            });
        });

 //--------------------------------------------Electronics-&-Computers--------------------------------------------

let currentSlideElec = 0;
const totalSlidesElec = 6;
const slidesPerPageElec = 4;

function changeSlideElec(direction) {
    const track = document.getElementById('sliderTrackElec');
    const maxSlideElec = totalSlidesElec - slidesPerPageElec;
    
    currentSlideElec += direction;
    
    if (currentSlideElec < 0) {
        currentSlideElec = maxSlideElec;
    } else if (currentSlideElec > maxSlideElec) {
        currentSlideElec = 0;
    }
    
    const offset = -(currentSlideElec * (80 / slidesPerPageElec));
    track.style.transform = `translateX(${offset}%)`;
}


//--------------------------------------Toy-kids&babys-----------------------------------------------

let currentSlideTkb = 0;
const totalSlidesTkb = 6;
const slidesPerPageTkb = 4;

function changeSlideTkb(direction) {
    const track = document.getElementById('sliderTrackTkb');
    const maxSlideTkb = totalSlidesTkb - slidesPerPageTkb;
    
    currentSlideTkb += direction;
    
    if (currentSlideTkb < 0) {
        currentSlideTkb = maxSlideTkb;
    } else if (currentSlideTkb > maxSlideTkb) {
        currentSlideTkb = 0;
    }
    
    const offset = -(currentSlideTkb * (80 / slidesPerPageTkb));
    track.style.transform = `translateX(${offset}%)`;
}


//--------------------------------------Home,Garden-&Tools-----------------------------------------------

let currentSlideHgt = 0;
const totalSlidesHgt = 6;
const slidesPerPageHgt = 4;

function changeSlideHgt(direction) {
    const track = document.getElementById('sliderTrackHgt');
    const maxSlideHgt = totalSlidesHgt - slidesPerPageHgt;
    
    currentSlideHgt += direction;
    
    if (currentSlideHgt < 0) {
        currentSlideHgt = maxSlideHgt;
    } else if (currentSlideHgt > maxSlideHgt) {
        currentSlideHgt = 0;
    }
    
    const offset = -(currentSlideHgt * (80 / slidesPerPageHgt));
    track.style.transform = `translateX(${offset}%)`;
}



//--------------------------------------Decor&-Forniture----------------------------------------------

let currentSlideDf = 0;
const totalSlidesDf = 6;
const slidesPerPageDf = 4;

function changeSlideDf(direction) {
    const track = document.getElementById('sliderTrackDf');
    const maxSlideDf = totalSlidesDf - slidesPerPageDf;
    
    currentSlideDf += direction;
    
    if (currentSlideDf < 0) {
        currentSlideDf = maxSlideDf;
    } else if (currentSlideDf > maxSlideDf) {
        currentSlideDf = 0;
    }
    
    const offset = -(currentSlideDf * (80 / slidesPerPageDf));
    track.style.transform = `translateX(${offset}%)`;
}

//------------------------------------------Sports-&-Outdoors-----------------------------------------------

let currentSlideSo = 0;
const totalSlidesSo = 6;
const slidesPerPageSo = 4;

function changeSlideSo(direction) {
    const track = document.getElementById('sliderTrackSo');
    const maxSlideSo = totalSlidesSo - slidesPerPageSo;
    
    currentSlideSo += direction;
    
    if (currentSlideSo < 0) {
        currentSlideSo = maxSlideSo;
    } else if (currentSlideSo > maxSlideSo) {
        currentSlideSo = 0;
    }
    
    const offset = -(currentSlideSo * (80 / slidesPerPageSo));
    track.style.transform = `translateX(${offset}%)`;
}

//------------------------------------------gift,parties&Holiday-----------------------------------------------
let currentSlideGph = 0;
const totalSlidesGph = 6;
const slidesPerPageGph = 4;

function changeSlideGph(direction) {
    const track = document.getElementById('sliderTrackGph');
    const maxSlideGph = totalSlidesGph - slidesPerPageGph;
    
    currentSlideGph += direction;
    
    if (currentSlideGph < 0) {
        currentSlideGph = maxSlideGph;
    } else if (currentSlideGph > maxSlideGph) {
        currentSlideGph = 0;
    }
    
    const offset = -(currentSlideGph * (80 / slidesPerPageGph));
    track.style.transform = `translateX(${offset}%)`;
}

//------------------------------------------Beauty-&-Health---------------------------------------------

let currentSlideBh = 0;
const totalSlidesBh = 6;
const slidesPerPageBh = 4;

function changeSlideBh(direction) {
    const track = document.getElementById('sliderTrackBh');
    const maxSlideBh = totalSlidesBh - slidesPerPageBh;
    
    currentSlideBh += direction;
    
    if (currentSlideBh < 0) {
        currentSlideBh = maxSlideBh;
    } else if (currentSlideBh > maxSlideBh) {
        currentSlideBh = 0;
    }
    
    const offset = -(currentSlideBh * (80 / slidesPerPageBh));
    track.style.transform = `translateX(${offset}%)`;
}

//-----------------------------------------BlackScrollbar-------------------------------------------------
    const nav = document.querySelector('.vertical-nav');
    let ticking = false;
    
    function updateNavVisibility() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        // تنظیم فاصله از بالا و پایین (به پیکسل)
        const topThreshold = 200;
        const bottomThreshold = 200;
        
        const atTop = scrollY < topThreshold;
        const atBottom = (documentHeight - scrollY - windowHeight) < bottomThreshold;
        
        if (atTop || atBottom) {
            nav.style.opacity = '0';
            nav.style.visibility = 'hidden';
            nav.style.pointerEvents = 'none';
        } else {
            nav.style.opacity = '1';
            nav.style.visibility = 'visible';
            nav.style.pointerEvents = 'auto';
        }
        
        ticking = false;
    }
    
    // Event Listener برای اسکرول با بهینه‌سازی
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateNavVisibility();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // بررسی اولیه هنگام لود صفحه
    updateNavVisibility();

    //-------------------------------------want--------------------------------------------------

        const modalOverlay = document.getElementById('modalOverlay');
        const closeBtn = document.getElementById('closeBtn');

        // Open modal on page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }, 500);
        });

        // Close modal
        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        closeBtn.addEventListener('click', closeModal);

        // Close on overlay click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });