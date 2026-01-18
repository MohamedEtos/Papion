/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
/*!*******************************************************!*\
  !*** ./resources/js/scripts/pages/content-sidebar.js ***!
  \*******************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: content-sidebar.js
    Description: Invoices list datables configurations
    ----------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

$(document).ready(function () {
  /***********************************
  *        js of small Slider        *
  ************************************/

  var sm_options = {
    start: [30, 70],
    behaviour: 'drag',
    connect: true,
    range: {
      'min': 20,
      'max': 80
    }
  };
  var smallSlider = document.getElementById('small-slider');
  noUiSlider.create(smallSlider, sm_options);
  if ($(".sidebar-sticky").length) {
    var headerNavbarHeight, footerNavbarHeight;

    // Header & Footer offset only for right & left sticky sidebar
    if ($("body").hasClass('content-right-sidebar') || $("body").hasClass('content-left-sidebar')) {
      headerNavbarHeight = $('.header-navbar').height();
      footerNavbarHeight = $('footer.footer').height();
    }
    // Header & Footer offset with padding for detached right & left dsticky sidebar
    else {
      headerNavbarHeight = $('.header-navbar').height() + 24;
      footerNavbarHeight = $('footer.footer').height() + 10;
    }
    $(".sidebar-sticky").sticky({
      topSpacing: headerNavbarHeight,
      bottomSpacing: footerNavbarHeight
    });
  }
});
/******/ })()
;