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
/*!*********************************************************!*\
  !*** ./resources/js/scripts/extensions/context-menu.js ***!
  \*********************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: context-menu.js
    Description: Context Menu
    --------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

// Basic Context Menu
$.contextMenu({
  selector: "#basic-context-menu",
  callback: function callback(key, options) {
    var r = "clicked " + key;
    window.console && toastr.success(r);
  },
  items: {
    "Option 1": {
      name: "Option 1"
    },
    "Option 2": {
      name: "Option 2"
    }
  }
});

// Left Click Trigger
$.contextMenu({
  selector: '#left-click-context-menu',
  trigger: "left",
  callback: function callback(key, options) {
    var r = "clicked " + key;
    window.console && toastr.success(r);
  },
  items: {
    "Option 1": {
      name: "Option 1"
    },
    "Option 2": {
      name: "Option 2"
    }
  }
});

// Hover Trigger
$.contextMenu({
  selector: '#hover-context-menu',
  trigger: 'hover',
  autoHide: true,
  callback: function callback(key, options) {
    var r = "clicked " + key;
    window.console && toastr.success(r);
  },
  items: {
    "Option 1": {
      name: "Option 1"
    },
    "Option 2": {
      name: "Option 2"
    }
  }
});

// Submenu
$.contextMenu({
  selector: '#submenu-context-menu',
  callback: function callback(key, options) {
    var r = "clicked " + key;
    window.console && toastr.success(r);
  },
  items: {
    "Option 1": {
      name: "Option 1"
    },
    "name": {
      name: "Option 2"
    },
    "fold1": {
      "name": "Sub Group",
      "items": {
        "Foo Bar": {
          "name": "Foo bar"
        },
        "fold1a": {
          "name": "Other group",
          "items": {
            "Echo": {
              "name": "echo"
            },
            "Foxtrot": {
              "name": "foxtrot"
            },
            "Golf": {
              "name": "golf"
            }
          }
        }
      }
    }
  }
});
/******/ })()
;