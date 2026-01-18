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
/*!********************************************************!*\
  !*** ./resources/js/scripts/modal/components-modal.js ***!
  \********************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: components-modal.js
    Description: Modals are streamlined, but flexible, dialog prompts with the minimum 
				required functionality and smart defaults.
    ----------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: Pixinvent
    Author URL: hhttp://www.themeforest.net/user/pixinvent
==========================================================================================*/
(function (window, document, $) {
  'use strict';

  // onShow event
  $('#onshowbtn').on('click', function () {
    $('#onshow').on('show.bs.modal', function () {
      alert('onShow event fired.');
    });
  });

  // onShown event
  $('#onshownbtn').on('click', function () {
    $('#onshown').on('shown.bs.modal', function () {
      alert('onShown event fired.');
    });
  });

  // onHide event
  $('#onhidebtn').on('click', function () {
    $('#onhide').on('hide.bs.modal', function () {
      alert('onHide event fired.');
    });
  });

  // onHidden event
  $('#onhiddenbtn').on('click', function () {
    $('#onhidden').on('hidden.bs.modal', function () {
      alert('onHidden event fired.');
    });
  });
})(window, document, jQuery);
/******/ })()
;