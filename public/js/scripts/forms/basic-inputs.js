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
  !*** ./resources/js/scripts/forms/basic-inputs.js ***!
  \****************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
        File Name: basic-inputs.js
        Description: Input field js for label type
        ----------------------------------------------------------------------------------------
        Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
        Author: Pixinvent
        Author URL: hhttp://www.themeforest.net/user/pixinvent
==========================================================================================*/

(function (window, document, $) {
  'use strict';

  var $html = $('html');

  //label Positions
  $(".labelUp").labelinplace();
  $(".labelDown").labelinplace({
    labelPosition: "down"
  });

  // Label Icons
  $(".labelIcon").labelinplace({
    labelArrowRight: ' <i class="icon-hand-o-right"></i> ',
    labelArrowDown: ' <i class="icon-hand-o-down"></i> ',
    labelArrowUp: ' <i class="icon-hand-o-up"></i> '
  });

  // Icons After Label
  $(".labelIconAfter").labelinplace({
    labelArrowRight: ' <i class="icon-caret-right"></i> ',
    labelArrowDown: ' <i class="icon-caret-down"></i> ',
    labelArrowUp: ' <i class="icon-caret-up"></i> ',
    labelIconPosition: "after",
    inputAttr: "id"
  });
})(window, document, jQuery);
/******/ })()
;