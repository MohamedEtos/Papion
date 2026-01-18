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
/*!*************************************************!*\
  !*** ./resources/js/scripts/tooltip/tooltip.js ***!
  \*************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: tooltip.js
    Description: Tooltips are an updated version, which don’t rely on images, 
                use CSS3 for animations, and data-attributes for local title storage.
    ----------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: Pixinvent
    Author URL: hhttp://www.themeforest.net/user/pixinvent
==========================================================================================*/
(function (window, document, $) {
  'use strict';

  /******************/
  // Tooltip events //
  /******************/

  // onShow event
  $('#show-tooltip').tooltip({
    title: 'Tooltip Show Event',
    trigger: 'click',
    placement: 'right'
  }).on('show.bs.tooltip', function () {
    alert('Show event fired.');
  });

  // onShown event
  $('#shown-tooltip').tooltip({
    title: 'Tooltip Shown Event',
    trigger: 'click',
    placement: 'top'
  }).on('shown.bs.tooltip', function () {
    alert('Shown event fired.');
  });

  // onHide event
  $('#hide-tooltip').tooltip({
    title: 'Tooltip Hide Event',
    trigger: 'click',
    placement: 'bottom'
  }).on('hide.bs.tooltip', function () {
    alert('Hide event fired.');
  });

  // onHidden event
  $('#hidden-tooltip').tooltip({
    title: 'Tooltip Hidden Event',
    trigger: 'click',
    placement: 'left'
  }).on('hidden.bs.tooltip', function () {
    alert('Hidden event fired.');
  });

  /*******************/
  // Tooltip methods //
  /*******************/

  // Show method
  $('#show-method').on('click', function () {
    $(this).tooltip('show');
  });
  // Hide method
  $('#hide-method').on('mouseenter', function () {
    $(this).tooltip('show');
  });
  $('#hide-method').on('click', function () {
    $(this).tooltip('hide');
  });
  // Toggle method
  $('#toggle-method').on('click', function () {
    $(this).tooltip('toggle');
  });
  // Dispose method
  $('#dispose').on('click', function () {
    $('#dispose-method').tooltip('dispose');
  });

  /* Trigger*/
  $('.manual').on('click', function () {
    $(this).tooltip('show');
  });
  $('.manual').on('mouseout', function () {
    $(this).tooltip('hide');
  });

  /* Default template */
  $(".template").on('click', function () {
    console.log('<div class="tooltip" role="tooltip">' + '<div class="tooltip-arrow"></div>' + '<div class="tooltip-inner"></div>' + '</div>');
  });
})(window, document, jQuery);
/******/ })()
;