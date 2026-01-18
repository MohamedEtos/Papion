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
/*!****************************************************!*\
  !*** ./resources/js/scripts/pages/user-profile.js ***!
  \****************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: user-profile.js
    Description: User Profile jQuery Plugin Intialization
    --------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

$(document).ready(function () {
  /************************************
  *     Block Examples      *
  ************************************/
  $('.block-element').on('click', function () {
    var block_ele = $(this);
    $(block_ele).block({
      message: '<div class="spinner-border text-primary"></div>',
      timeout: 2000,
      //unblock after 2 seconds
      overlayCSS: {
        backgroundColor: '#fff',
        opacity: 0.8,
        cursor: 'wait'
      },
      css: {
        border: 0,
        padding: 0,
        backgroundColor: 'transparent'
      }
    });
  });

  // profile-header-nav toggle
  $('.navbar-toggler').on('click', function () {
    $('.navbar-collapse').toggleClass('show');
    $('.navbar-toggler-icon i').toggleClass('icon-x icon-align-justify');
  });
});
/******/ })()
;