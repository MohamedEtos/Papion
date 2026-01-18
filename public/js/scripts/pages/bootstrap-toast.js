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
  !*** ./resources/js/scripts/pages/bootstrap-toast.js ***!
  \*******************************************************/
__webpack_require__.r(__webpack_exports__);
$('.toast-toggler').on('click', function () {
  $(this).next('.toast').prependTo('.toast-bs-container .toast-position').toast('show');

  // if ($('.toast-bs-container .toast-position .toast').hasClass('hide')) {
  //   $('.toast-bs-container .toast-position .toast').toast('show')
  // }
});
$('.placement').on('click', function () {
  $('.toast-placement').toast('show');
  $('.toast-placement .toast').toast('show');
});
/******/ })()
;