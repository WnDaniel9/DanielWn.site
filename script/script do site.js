/*==================================================
INICIALIZAÇÃO
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initTheme();
    initNavbar();
    initMobileMenu();
    initTypedText();
    initParticles();
    initReveal();
    initScrollEffects();
    initCursorGlow();
    initTechOrbit();
    initHeroParallax();
    initTiltEffect();

    /* CARROSSEL */
    initProjectCarousel();

    /* FAIXA DE TECNOLOGIAS */
    initSkillsMarquee();

    initAOS();
    updateFooterYear();

});


/*==================================================
FAIXA DE TECNOLOGIAS (MARQUEE)
==================================================*/

function initSkillsMarquee() {

    const marquee =
        document.querySelector(".skills-marquee");

    const track =
        marquee?.querySelector(".skills-track");

    const group =
        track?.querySelector(".skills-group");

    if (!marquee || !track || !group) {
        return;
    }

    /* velocidade da faixa em pixels por segundo */
    const SPEED = 90; /* pixels por segundo */


    /*
    Repete o grupo até a faixa ficar com pelo menos
    "largura visível + 1 grupo". A animação anda
    exatamente a largura de 1 grupo e recomeça,
    então o loop fica contínuo, sem buraco nem pulo.
    As cópias ficam escondidas dos leitores de tela.
    */

    function build() {

        track
            .querySelectorAll(".skills-group[aria-hidden]")
            .forEach(copy => copy.remove());

        const groupWidth =
            group.getBoundingClientRect().width;

        if (!groupWidth) {
            return;
        }

        const copies =
            Math.ceil(marquee.clientWidth / groupWidth) + 1;

        for (let i = 0; i < copies; i++) {

            const clone =
                group.cloneNode(true);

            clone.setAttribute("aria-hidden", "true");

            /* cópias não recebem foco pelo Tab */
            clone
                .querySelectorAll("[tabindex]")
                .forEach(card => card.setAttribute("tabindex", "-1"));

            track.appendChild(clone);

        }

        track.style.setProperty(
            "--skills-shift",
            `-${groupWidth}px`
        );

        track.style.setProperty(
            "--skills-speed",
            `${groupWidth / SPEED}s`
        );

        track.classList.add("is-running");

    }


    build();


    /* refaz quando a largura da tela muda */

    let lastWidth =
        marquee.clientWidth;

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            if (marquee.clientWidth !== lastWidth) {
                lastWidth = marquee.clientWidth;
                build();
            }

        }, 200);

    });


    /* refaz quando os ícones terminarem de carregar */

    document.fonts?.ready.then(build);


    /*
    Mouse em cima (ou card em foco): a faixa não para,
    só desacelera até HOVER_SPEED da velocidade normal.
    A velocidade muda aos poucos, sem tranco, e a
    posição da faixa não pula.
    */

    const HOVER_SPEED = 0.6;

    let targetRate = 1;
    let currentRate = 1;
    let rafId = null;

    function getAnimation() {
        return track.getAnimations?.()[0];
    }

    function easeSpeed() {

        currentRate +=
            (targetRate - currentRate) * 0.08;

        if (Math.abs(targetRate - currentRate) < 0.005) {
            currentRate = targetRate;
        }

        const animation = getAnimation();

        if (animation) {
            animation.playbackRate = currentRate;
        }

        rafId = currentRate === targetRate
            ? null
            : requestAnimationFrame(easeSpeed);

    }

    function setSpeed(rate) {

        targetRate = rate;

        if (!rafId) {
            rafId = requestAnimationFrame(easeSpeed);
        }

    }

    marquee.addEventListener("mouseenter", () => setSpeed(HOVER_SPEED));
    marquee.addEventListener("mouseleave", () => setSpeed(1));
    marquee.addEventListener("focusin", () => setSpeed(HOVER_SPEED));
    marquee.addEventListener("focusout", () => setSpeed(1));

}


/*==================================================
TECNOLOGIAS EM ÓRBITA AO REDOR DA FOTO
==================================================*/

function initTechOrbit() {

    const photo =
        document.querySelector(".hero-photo");

    const img =
        photo?.querySelector("img");

    const techs =
        photo ? [...photo.querySelectorAll(".tech")] : [];

    if (!photo || !img || !techs.length) {
        return;
    }

    /* segundos para dar uma volta completa (sentido horário) */
    const SECONDS_PER_TURN = 40;

    /* velocidade com o mouse em cima de uma bolinha (0.15 = 15%) */
    const HOVER_SPEED = 0.15;

    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* espalha as bolinhas igualmente pelo círculo, começando no topo */

    const startAngles =
        techs.map((_, index) =>
            -Math.PI / 2 + (index / techs.length) * Math.PI * 2
        );

    let rotation = 0;
    let rate = 1;
    let targetRate = 1;
    let lastTime = performance.now();


    function place() {

        const centerX = photo.clientWidth / 2;
        const centerY = photo.clientHeight / 2;

        const photoRadius = img.offsetWidth / 2;

        techs.forEach((tech, index) => {

            const size = tech.offsetWidth;

            /* órbita encostada na borda da foto */
            const radius = photoRadius + size * 0.45;

            const angle = startAngles[index] + rotation;

            const x = centerX + Math.cos(angle) * radius - size / 2;
            const y = centerY + Math.sin(angle) * radius - size / 2;

            tech.style.setProperty("--orbit-x", `${x}px`);
            tech.style.setProperty("--orbit-y", `${y}px`);

        });

    }


    function tick(now) {

        /* limita o salto quando a aba volta do segundo plano */
        const delta =
            Math.min((now - lastTime) / 1000, 0.1);

        lastTime = now;

        /* troca de velocidade suave, sem tranco */
        rate += (targetRate - rate) * 0.08;

        rotation +=
            ((Math.PI * 2) / SECONDS_PER_TURN) * delta * rate;

        place();

        requestAnimationFrame(tick);

    }


    photo.classList.add("is-orbiting");

    place();

    if (!reduceMotion) {
        requestAnimationFrame(tick);
    }

    window.addEventListener("resize", place);


    /* mouse ou foco numa bolinha: órbita desacelera */

    techs.forEach(tech => {

        tech.addEventListener("mouseenter", () => { targetRate = HOVER_SPEED; });
        tech.addEventListener("mouseleave", () => { targetRate = 1; });
        tech.addEventListener("focus", () => { targetRate = HOVER_SPEED; });
        tech.addEventListener("blur", () => { targetRate = 1; });

    });

}


/*==================================================
IMPEDE ARRASTAR IMAGENS
==================================================*/

document.addEventListener("dragstart", event => {

    if (event.target.closest?.("img, svg, picture")) {
        event.preventDefault();
    }

});


/*==================================================
TEMA CLARO E ESCURO
==================================================*/

const THEME_STORAGE_KEY = "portfolio-theme";

function initTheme() {

    const themeButton =
        document.querySelector(".theme-btn") ||
        document.querySelector("#theme-toggle");

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    const prefersLight = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches;

    const shouldUseLight =
        savedTheme === "light" ||
        (!savedTheme && prefersLight);

    document.documentElement.classList.toggle(
        "light-mode",
        shouldUseLight
    );

    updateThemeIcon(themeButton, shouldUseLight);

    if (!themeButton) {
        return;
    }

    themeButton.addEventListener("click", () => {

        const isLight = document.documentElement.classList.toggle(
            "light-mode"
        );

        localStorage.setItem(
            THEME_STORAGE_KEY,
            isLight ? "light" : "dark"
        );

        updateThemeIcon(themeButton, isLight);

        initParticles();

    });

}


function updateThemeIcon(button, isLight) {

    if (!button) {
        return;
    }

    const icon = button.querySelector("i");

    if (!icon) {
        return;
    }

    icon.className = isLight
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";

    button.setAttribute(
        "aria-label",
        isLight
            ? "Ativar modo escuro"
            : "Ativar modo claro"
    );

    button.setAttribute(
        "title",
        isLight
            ? "Ativar modo escuro"
            : "Ativar modo claro"
    );

}


/*==================================================
NAVBAR
==================================================*/

function initNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) {
        return;
    }

    function updateNavbar() {

        const isScrolled = window.scrollY > 30;

        navbar.classList.toggle(
            "scrolled",
            isScrolled
        );

        navbar.classList.toggle(
            "navbar-scroll",
            isScrolled
        );

    }

    updateNavbar();

    window.addEventListener(
        "scroll",
        updateNavbar,
        { passive: true }
    );

}


/*==================================================
MENU MOBILE
==================================================*/

function initMobileMenu() {

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (!menuButton || !navigation) {
        return;
    }

    const menuIcon = menuButton.querySelector("i");

    function openMenu() {

        navigation.classList.add("menu-open");
        menuButton.classList.add("active");

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        document.body.classList.add("menu-active");

        if (menuIcon) {
            menuIcon.className = "fa-solid fa-xmark";
        }

    }


    function closeMenu() {

        navigation.classList.remove("menu-open");
        menuButton.classList.remove("active");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove("menu-active");

        if (menuIcon) {
            menuIcon.className = "fa-solid fa-bars";
        }

    }


    menuButton.addEventListener("click", () => {

        const menuIsOpen =
            navigation.classList.contains("menu-open");

        if (menuIsOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    navigation
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                closeMenu
            );

        });


    document.addEventListener("click", event => {

        const clickedInsideNavbar =
            event.target.closest(".navbar");

        if (!clickedInsideNavbar) {
            closeMenu();
        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}


/*==================================================
TEXTO DIGITADO
==================================================*/

function initTypedText() {

    const typedElement = document.querySelector(".typed-text");

    if (!typedElement) {
        return;
    }

    if (typeof window.Typed === "undefined") {

        typedElement.textContent =
            "Desenvolvedor em formação";

        return;

    }

    new Typed(".typed-text", {

        strings: [
            "Desenvolvedor",
            "Estudante de Ciência da computação",
            "Criador de experiências digitais",
            "Buscando novas oportunidades"
        ],

        typeSpeed: 48,
        backSpeed: 28,
        backDelay: 1700,
        startDelay: 350,
        loop: true,
        smartBackspace: true,
        showCursor: true,
        cursorChar: "|"

    });

}


/*==================================================
PARTÍCULAS
==================================================*/

async function initParticles() {

    const particlesContainer =
        document.querySelector("#particles-js");

    if (
        !particlesContainer ||
        typeof window.tsParticles === "undefined"
    ) {
        return;
    }

    const currentParticles =
        window.tsParticles.domItem?.(0);

    if (currentParticles) {

        try {
            currentParticles.destroy();
        } catch (error) {
            console.warn(
                "Não foi possível reiniciar as partículas.",
                error
            );
        }

    }

    const isLight =
        document.documentElement.classList.contains(
            "light-mode"
        );

    const particleColor =
        isLight ? "#15803d" : "#22c55e";

    const linkOpacity =
        isLight ? 0.12 : 0.16;

    const particleOpacity =
        isLight ? 0.28 : 0.40;

    try {

        await window.tsParticles.load(
            "particles-js",
            {

                fullScreen: {
                    enable: false
                },

                background: {
                    color: {
                        value: "transparent"
                    }
                },

                fpsLimit: 60,

                particles: {

                    number: {

                        value: 48,

                        density: {
                            enable: true,
                            area: 1000
                        }

                    },

                    color: {
                        value: particleColor
                    },

                    shape: {
                        type: "circle"
                    },

                    opacity: {

                        value: {
                            min: 0.08,
                            max: particleOpacity
                        }

                    },

                    size: {

                        value: {
                            min: 1,
                            max: 3
                        }

                    },

                    links: {

                        enable: true,
                        distance: 145,
                        color: particleColor,
                        opacity: linkOpacity,
                        width: 1

                    },

                    move: {

                        enable: true,
                        speed: 0.65,
                        direction: "none",
                        random: true,
                        straight: false,

                        outModes: {
                            default: "out"
                        }

                    }

                },

                interactivity: {

                    detectsOn: "window",

                    events: {

                        onHover: {
                            enable: true,
                            mode: "grab"
                        },

                        onClick: {
                            enable: true,
                            mode: "push"
                        },

                        resize: true

                    },

                    modes: {

                        grab: {

                            distance: 145,

                            links: {
                                opacity: 0.32
                            }

                        },

                        push: {
                            quantity: 2
                        }

                    }

                },

                detectRetina: true

            }
        );

    } catch (error) {

        console.warn(
            "As partículas não puderam ser carregadas.",
            error
        );

    }

}


/*==================================================
ANIMAÇÕES DE ENTRADA
==================================================*/

function initReveal() {

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    if (!revealElements.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

        return;

    }

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }

    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

}


/*==================================================
SCROLL, PROGRESSO E VOLTAR AO TOPO
==================================================*/

function initScrollEffects() {

    const progressBar =
        document.querySelector(".progress-bar");

    const scrollTopButton =
        document.querySelector(".scroll-top");

    function updateScrollElements() {

        const documentElement =
            document.documentElement;

        const scrollableHeight =
            documentElement.scrollHeight -
            window.innerHeight;

        const scrollPercentage =
            scrollableHeight > 0
                ? (
                    window.scrollY /
                    scrollableHeight
                ) * 100
                : 0;

        if (progressBar) {

            progressBar.style.width =
                `${Math.min(scrollPercentage, 100)}%`;

        }

        if (scrollTopButton) {

            scrollTopButton.classList.toggle(
                "show",
                window.scrollY > 450
            );

        }

    }

    updateScrollElements();

    window.addEventListener(
        "scroll",
        updateScrollElements,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateScrollElements
    );

    if (scrollTopButton) {

        scrollTopButton.addEventListener(
            "click",
            () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }

}


/*==================================================
CURSOR GLOW
==================================================*/

function initCursorGlow() {

    const cursorGlow =
        document.querySelector(".cursor-glow");

    const touchDevice =
        window.matchMedia(
            "(hover: none), (pointer: coarse)"
        ).matches;

    if (!cursorGlow || touchDevice) {
        return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener(
        "mousemove",
        event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

        },
        { passive: true }
    );

    function animateGlow() {

        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;

        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;

        requestAnimationFrame(animateGlow);

    }

    animateGlow();


    const interactiveElements =
        document.querySelectorAll(
            "a, button, .project-card, .skill-card, .info-card"
        );

    interactiveElements.forEach(element => {

        element.addEventListener("mouseenter", () => {
            cursorGlow.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", () => {
            cursorGlow.classList.remove("cursor-hover");
        });

    });

}


/*==================================================
PARALLAX DAS TECNOLOGIAS
==================================================*/

function initHeroParallax() {

    const techItems = document.querySelectorAll(".hero-photo .tech");

    const canUseParallax =
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

    if (!techItems.length || !canUseParallax) {
        return;
    }

    techItems.forEach((tech) => {

        const parallax = tech.querySelector(".parallax");

        if (!parallax) {
            return;
        }

        tech.addEventListener("mousemove", (event) => {

            const bounds = tech.getBoundingClientRect();

            const centerX =
                bounds.left + bounds.width / 2;

            const centerY =
                bounds.top + bounds.height / 2;

            const x =
                (event.clientX - centerX) /
                (bounds.width / 2);

            const y =
                (event.clientY - centerY) /
                (bounds.height / 2);

            const intensity = 5;

            parallax.style.setProperty(
                "--tx",
                `${x * intensity}px`
            );

            parallax.style.setProperty(
                "--ty",
                `${y * intensity}px`
            );

        });

        tech.addEventListener("mouseleave", () => {

            parallax.style.setProperty("--tx", "0px");
            parallax.style.setProperty("--ty", "0px");

        });

    });

}

/*==================================================
EFEITO 3D NOS CARDS
==================================================*/

function initTiltEffect() {

    const desktopPointer =
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

    if (
        !desktopPointer ||
        typeof window.VanillaTilt === "undefined"
    ) {
        return;
    }

    const tiltCards =
        document.querySelectorAll(
            ".project-card"
        );

    if (!tiltCards.length) {
        return;
    }

    window.VanillaTilt.init(
        tiltCards,
        {

            max: 4,
            speed: 500,
            scale: 1.015,
            glare: true,
            "max-glare": 0.08,
            perspective: 1100

        }
    );

}


/*==================================================
AOS
==================================================*/

function initAOS() {

    if (typeof window.AOS === "undefined") {
        return;
    }

    window.AOS.init({

        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 70

    });

}


/*==================================================
ANO AUTOMÁTICO DO FOOTER
==================================================*/

function updateFooterYear() {

    const yearElement =
        document.querySelector("#current-year");

    if (!yearElement) {
        return;
    }

    yearElement.textContent =
        new Date().getFullYear();

}


/*==================================================
TOAST
==================================================*/

window.mostrarToast = function (
    event,
    message = "Redirecionando..."
) {

    if (event?.preventDefault) {
        event.preventDefault();
    }

    const toast =
        document.querySelector(".toast");

    const destination =
        event?.currentTarget?.href;

    if (!toast) {

        if (destination) {
            window.location.href = destination;
        }

        return;

    }

    toast.textContent = message;
    toast.classList.add("show");

    window.setTimeout(() => {

        toast.classList.remove("show");

    }, 1600);

    if (destination) {

        window.setTimeout(() => {

            window.location.href = destination;

        }, 650);

    }

};
/*==================================================
FORMULÁRIO DE CONTATO
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const contactForm =
        document.querySelector("#contact-form");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name =
            document.querySelector("#contact-name").value.trim();

        const email =
            document.querySelector("#contact-email").value.trim();

        const subject =
            document.querySelector("#contact-subject").value.trim();

        const message =
            document.querySelector("#contact-message").value.trim();


        const emailSubject = encodeURIComponent(
            `Contato pelo portfólio — ${subject}`
        );


        const emailBody = encodeURIComponent(
`Olá, Winicius!

Meu nome é ${name}.

Email para resposta: ${email}

${message}`
        );


        const toast =
            document.querySelector("#toast");

        if (toast) {

            toast.textContent =
                "Abrindo seu aplicativo de email...";

            toast.classList.add("show");

            setTimeout(() => {
                toast.classList.remove("show");
            }, 1800);

        }


        setTimeout(() => {

            window.location.href =
                `mailto:winidrk@gmail.com?subject=${emailSubject}&body=${emailBody}`;

        }, 450);

    });

});

/*==================================================
CARROSSEL DE PROJETOS
==================================================*/

/*==================================================
CARROSSEL DE PROJETOS
==================================================*/

function initProjectCarousel() {

    const projectsGrid =
        document.querySelector(".projects-grid");

    const previousButton =
        document.querySelector(".project-arrow-left");

    const nextButton =
        document.querySelector(".project-arrow-right");


    if (
        !projectsGrid ||
        !previousButton ||
        !nextButton
    ) {
        console.warn(
            "Carrossel de projetos não encontrado."
        );

        return;
    }


    /*==================================================
    TAMANHO DO SCROLL
    ==================================================*/

    function getScrollAmount() {

        const card =
            projectsGrid.querySelector(".project-card");

        if (!card) {
            return 0;
        }


        const gridStyles =
            window.getComputedStyle(projectsGrid);


        const gap =
            parseFloat(gridStyles.columnGap) ||
            parseFloat(gridStyles.gap) ||
            0;


        return (
            card.getBoundingClientRect().width +
            gap
        );

    }


    /*==================================================
    ATUALIZA ESTADO DAS SETAS
    ==================================================*/

    function updateArrows() {

        const maxScroll =
            projectsGrid.scrollWidth -
            projectsGrid.clientWidth;


        const tolerance = 5;


        const isAtStart =
            projectsGrid.scrollLeft <= tolerance;


        const isAtEnd =
            projectsGrid.scrollLeft >=
            maxScroll - tolerance;


        previousButton.disabled =
            isAtStart;


        nextButton.disabled =
            isAtEnd;


        previousButton.setAttribute(
            "aria-disabled",
            String(isAtStart)
        );


        nextButton.setAttribute(
            "aria-disabled",
            String(isAtEnd)
        );

    }


    /*==================================================
    SETA DIREITA
    ==================================================*/

    nextButton.addEventListener(
        "click",
        () => {

            const amount =
                getScrollAmount();


            projectsGrid.scrollBy({

                left: amount,

                behavior: "smooth"

            });

        }
    );


    /*==================================================
    SETA ESQUERDA
    ==================================================*/

    previousButton.addEventListener(
        "click",
        () => {

            const amount =
                getScrollAmount();


            projectsGrid.scrollBy({

                left: -amount,

                behavior: "smooth"

            });

        }
    );


    /*==================================================
    ATUALIZA AO ROLAR
    ==================================================*/

    projectsGrid.addEventListener(
        "scroll",
        updateArrows,
        {
            passive: true
        }
    );


    window.addEventListener(
        "resize",
        updateArrows
    );


    /*==================================================
    RODINHA DO MOUSE
    ==================================================*/

    projectsGrid.addEventListener(
        "wheel",
        event => {

            const hasHorizontalScroll =
                projectsGrid.scrollWidth >
                projectsGrid.clientWidth;


            if (!hasHorizontalScroll) {
                return;
            }


            /*
            Se estiver usando trackpad e o movimento
            já for horizontal, deixa o navegador cuidar.
            */

            if (
                Math.abs(event.deltaX) >
                Math.abs(event.deltaY)
            ) {
                return;
            }


            const maxScroll =
                projectsGrid.scrollWidth -
                projectsGrid.clientWidth;


            const goingRight =
                event.deltaY > 0;


            const goingLeft =
                event.deltaY < 0;


            const canGoRight =
                projectsGrid.scrollLeft <
                maxScroll - 2;


            const canGoLeft =
                projectsGrid.scrollLeft > 2;


            if (
                (goingRight && canGoRight) ||
                (goingLeft && canGoLeft)
            ) {

                event.preventDefault();


                projectsGrid.scrollBy({

                    left: event.deltaY,

                    behavior: "auto"

                });

            }

        },
        {
            passive: false
        }
    );


    /*==================================================
    ARRASTAR COM O MOUSE
    ==================================================*/

    const canDrag =
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;


    if (canDrag) {

        let isDragging = false;

        let startX = 0;

        let initialScrollLeft = 0;


        /*==============================================
        COMEÇA O DRAG
        ==============================================*/

        projectsGrid.addEventListener(
            "pointerdown",
            event => {

                /*
                Não arrasta quando clicar
                nos botões GitHub / Projeto.
                */

                if (
                    event.target.closest(
                        "a, button"
                    )
                ) {
                    return;
                }


                isDragging = true;


                startX =
                    event.clientX;


                initialScrollLeft =
                    projectsGrid.scrollLeft;


                projectsGrid.classList.add(
                    "is-dragging"
                );


                projectsGrid.setPointerCapture(
                    event.pointerId
                );

            }
        );


        /*==============================================
        MOVIMENTO
        ==============================================*/

        projectsGrid.addEventListener(
            "pointermove",
            event => {

                if (!isDragging) {
                    return;
                }


                const distance =
                    event.clientX -
                    startX;


                projectsGrid.scrollLeft =
                    initialScrollLeft -
                    distance;

            }
        );


        /*==============================================
        TERMINA O DRAG
        ==============================================*/

        function stopDragging(event) {

            if (!isDragging) {
                return;
            }


            isDragging = false;


            projectsGrid.classList.remove(
                "is-dragging"
            );


            if (
                event?.pointerId !== undefined &&
                projectsGrid.hasPointerCapture(
                    event.pointerId
                )
            ) {

                projectsGrid.releasePointerCapture(
                    event.pointerId
                );

            }

        }


        projectsGrid.addEventListener(
            "pointerup",
            stopDragging
        );


        projectsGrid.addEventListener(
            "pointercancel",
            stopDragging
        );


        projectsGrid.addEventListener(
            "lostpointercapture",
            () => {

                isDragging = false;


                projectsGrid.classList.remove(
                    "is-dragging"
                );

            }
        );

    }


    /*==================================================
    ESTADO INICIAL
    ==================================================*/

    updateArrows();

}