/*  ---------------------------------------------------
  Template Name: Hiroto
  Description:  Hiroto Hotel HTML Template
  Author: Colorlib
  Author URI: https://colorlib.com
  Version: 1.0
  Created: Colorlib
---------------------------------------------------------  */

"use strict";

(function ($) {
  /*------------------
        Preloader
    --------------------*/
  $(window).on("load", function () {
    $(".loader").fadeOut();
    $("#preloder").delay(200).fadeOut("slow");
  });

  /*------------------
        Background Set
    --------------------*/
  $(".set-bg").each(function () {
    var bg = $(this).data("setbg");
    $(this).css("background-image", "url(" + bg + ")");
  });

  //Canvas Menu
  $(".canvas__open").on("click", function () {
    $(".offcanvas-menu-wrapper").addClass("active");
    $(".offcanvas-menu-overlay").addClass("active");
  });

  $(".offcanvas-menu-overlay").on("click", function () {
    $(".offcanvas-menu-wrapper").removeClass("active");
    $(".offcanvas-menu-overlay").removeClass("active");
  });

  /*------------------
		Navigation
	--------------------*/
  $(".menu__class").slicknav({
    appendTo: "#mobile-menu-wrap",
    allowParentLinks: true,
  });

  /*--------------------------
        Gallery Slider
    ----------------------------*/
  $(".gallery__slider").owlCarousel({
    loop: true,
    margin: 10,
    items: 4,
    dots: false,
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: true,
    responsive: {
      992: {
        items: 4,
      },
      768: {
        items: 3,
      },
      576: {
        items: 2,
      },
      0: {
        items: 1,
      },
    },
  });

  /*--------------------------
        Room Pic Slider
    ----------------------------*/
  $(".room__pic__slider").owlCarousel({
    loop: true,
    margin: 0,
    items: 1,
    dots: false,
    nav: true,
    navText: [
      "<i class='arrow_carrot-left'></i>",
      "<i class='arrow_carrot-right'></i>",
    ],
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: false,
  });

  /*--------------------------
        Room Details Pic Slider
    ----------------------------*/
  $(".room__details__pic__slider").owlCarousel({
    loop: true,
    margin: 10,
    items: 2,
    dots: false,
    nav: true,
    navText: [
      "<i class='arrow_carrot-left'></i>",
      "<i class='arrow_carrot-right'></i>",
    ],
    autoHeight: false,
    autoplay: false,
    mouseDrag: false,
    responsive: {
      576: {
        items: 2,
      },
      0: {
        items: 1,
      },
    },
  });

  /*--------------------------
        Testimonial Slider
    ----------------------------*/
  var testimonialSlider = $(".testimonial__slider");
  testimonialSlider
    .owlCarousel({
      loop: true,
      margin: 30,
      items: 1,
      dots: true,
      nav: true,
      navText: [
        "<i class='fa fa-angle-left'></i>",
        "<i class='fa fa-angle-right'></i>",
      ],
      smartSpeed: 1200,
      autoHeight: false,
      autoplay: true,
      mouseDrag: false,
      onInitialized: function (e) {
        var a = this.items().length;
        $("#snh-1").html("<span>01</span><span>" + "0" + a + "</span>");
        var presentage = Math.round(100 / a);
        $(".slider__progress span").css("width", presentage + "%");
      },
    })
    .on("changed.owl.carousel", function (e) {
      var b = --e.item.index,
        a = e.item.count;
      $("#snh-1").html(
        "<span> " +
          "0" +
          (1 > b ? b + a : b > a ? b - a : b) +
          "</span><span>" +
          "0" +
          a +
          "</span>",
      );

      var current = e.page.index + 1;
      var presentage = Math.round((100 / e.page.count) * current);
      $(".slider__progress span").css("width", presentage + "%");
    });

  /*--------------------------
        Logo Slider
    ----------------------------*/
  $(".logo__carousel").owlCarousel({
    loop: true,
    margin: 100,
    items: 5,
    dots: false,
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: false,
    responsive: {
      992: {
        items: 5,
      },
      768: {
        items: 3,
      },
      320: {
        items: 2,
      },
      0: {
        items: 1,
      },
    },
  });

  /*--------------------------
        Select
    ----------------------------*/
  $("select").niceSelect();

  /*--------------------------
        Datepicker
    ----------------------------*/
  var today = new Date();
  var dd = today.getDate();
  var mm = today.getMonth() + 1;

  var yyyy = today.getFullYear();
  if (dd < 10) {
    dd = "0" + dd;
  }
  var mS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  var month;

  for (let i = 0; i <= 12; i++) {
    const element = mS[i];
    if (mm == mS.indexOf(mS[i])) {
      month = mS[i - 1];
    }
  }
  var today = dd + " " + month + " " + yyyy;

  $(".check__in").val(today);
  $(".check__out").val(today);

  $(".datepicker_pop").datepicker({
    dateFormat: "dd M yy",
    minDate: 0,
  });
})(jQuery);

//_______________ Formulaire de réservation

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservationForm");

  if (!form) return;

  const checkin = document.getElementById("checkin");
  const checkout = document.getElementById("checkout");

  const PRICE_PER_NIGHT = 20500;
  const TOTAL_ROOMS = 20;

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  checkin.min = localToday;
  checkout.min = localToday;

  checkin.addEventListener("change", function () {
    checkout.min = checkin.value || localToday;

    if (checkout.value && checkout.value <= checkin.value) {
      checkout.value = "";
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const arrival = checkin.value;
    const departure = checkout.value;

    const adults = Number(document.getElementById("adults").value);
    // const children = Number(document.getElementById("children").value);
    const rooms = Number(document.getElementById("rooms").value);

    if (!arrival || !departure) {
      alert("Veuillez sélectionner vos dates.");
      return;
    }

    if (departure <= arrival) {
      alert("La date de départ doit être après la date d'arrivée.");
      return;
    }

    if (rooms < 1 || rooms > TOTAL_ROOMS) {
      alert("Nombre de chambres invalide.");
      return;
    }

    // Calcul du séjour
    const start = new Date(arrival + "T00:00:00");
    const end = new Date(departure + "T00:00:00");

    const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));

    const total = PRICE_PER_NIGHT * nights * rooms;

    // Formatage des dates
    const formatDate = (date) => {
      const [year, month, day] = date.split("-");
      return `${day}/${month}/${year}`;
    };

    const formatPrice = (price) => new Intl.NumberFormat("fr-FR").format(price);

    // Message WhatsApp
    const message = `
Bonjour Hôtel le Destin,

Je souhaite effectuer une demande de réservation.

🏨 Type : Chambre standard climatisée

📅 Arrivée : ${formatDate(arrival)}
📅 Départ : ${formatDate(departure)}

🌙 Durée : ${nights} nuit(s)
🛏️ Chambres : ${rooms}
👤 Nombre de personne : ${adults}

💰 Tarif par chambre : ${formatPrice(PRICE_PER_NIGHT)} FCFA / nuit

💵 Montant estimatif : ${formatPrice(total)} FCFA

Merci de me confirmer vos disponibilités et les modalités de réservation.

Cordialement.
        `.trim();

    const phone = "22958050564";

    const whatsappURL =
      "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  });
});
//_______________ Formulaire de réservation

