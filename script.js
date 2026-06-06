// =====================================================
// MOBILNÉ MENU
// Otváranie menu na mobile
// =====================================================

$(".menu-toggle").click(function(){

    $("nav").toggleClass("active");

});

// =====================================================
// SLIDER
// Automatická zmena obrázkov
// =====================================================

const slides = [

    "./images/logo.png",

    "./images/dashboard.png",

    "./images/Cyberpunk.webp"

];

let currentSlide = 0;

// Kontrola existencie slidera
if($("#slider").length){

    setInterval(function(){

        currentSlide++;

        // Návrat na prvý obrázok
        if(currentSlide >= slides.length){

            currentSlide = 0;
        }

        // Fade animácia
        $("#slider").fadeOut(500,function(){

            $(this)

                .attr("src",slides[currentSlide])

                .fadeIn(500);

        });

    },3000);

}

// =====================================================
// PARALLAX HERO
// Pohyb obrázka pri scrollovaní
// =====================================================

$(window).scroll(function(){

    let scroll = $(this).scrollTop();

    $(".hero img").css({

        transform:
            "translateY(" + scroll * 0.2 + "px)"

    });

});

// =====================================================
// LIGHTBOX GALÉRIA
// Kliknutie otvorí obrázok
// =====================================================

$(".gallery-image").click(function(){

    // Získanie obrázka
    let imageSrc = $(this).attr("src");

    // Nastavenie obrázka
    $(".lightbox-image").attr("src", imageSrc);

    // Zobrazenie lightboxu
    $(".lightbox").fadeIn(300);

});

// =====================================================
// ZATVORENIE LIGHTBOXU
// =====================================================

// Kliknutie na X
$(".close-lightbox").click(function(){

    $(".lightbox").fadeOut(300);

});

// Kliknutie mimo obrázka
$(".lightbox").click(function(e){

    if($(e.target).is(".lightbox")){

        $(".lightbox").fadeOut(300);

    }

});