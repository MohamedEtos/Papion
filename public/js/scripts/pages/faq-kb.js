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
/*!**********************************************!*\
  !*** ./resources/js/scripts/pages/faq-kb.js ***!
  \**********************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: app-todo.js
    Description: app-todo
    ----------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

$(function () {
  "use strict";

  // Filter
  $("#searchbar").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    if (value != "") {
      $(".search-content-info .search-content").filter(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
      });
      var search_row = $(".search-content-info .search-content:visible").length;

      //Check if search-content has row or not
      if (search_row == 0) {
        $('.search-content-info .no-result').removeClass('no-items');
      } else {
        if (!$('.search-content-info .no-result').hasClass('no-items')) {
          $('.search-content-info .no-result').addClass('no-items');
        }
      }
    } else {
      // If filter box is empty
      $(".search-content-info .search-content").show();
      if ($('.search-content-info .no-results').hasClass('no-items')) {
        $('.search-content-info .no-results').removeClass('no-items');
      }
    }
  });
});
/******/ })()
;