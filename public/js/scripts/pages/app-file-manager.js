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
  !*** ./resources/js/scripts/pages/app-file-manager.js ***!
  \********************************************************/
__webpack_require__.r(__webpack_exports__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/*=========================================================================================
    File Name: app-file-manager.js
    Description: app-file-manager js
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

// all the elements references
var sidebarFileManager = $('.sidebar-file-manager');
var sidebarToggler = $('.file-manager-toggler');
var fileManagerOverlay = $('.file-manager-content-overlay');
var sidebarRight = $('.right-sidebar');

// sidebar file manager list scrollbar
if ($('.list').length > 0) {
  var sidebarLeftList = new PerfectScrollbar('.list', {
    suppressScrollX: true
  });
}

// right-content-wrapper and rightside bar scrollbar 
if ($('.file-manager-main-content .right-sidebar').length > 0) {
  var rightsidebar = new PerfectScrollbar('.file-manager-main-content .right-sidebar .card-body', {
    suppressScrollX: true,
    wheelPropagation: false
  });
}
if ($('.file-manager-main-content').length > 0) {
  var rightContentWrapper = new PerfectScrollbar('.file-manager-main-content .bottom-content', {
    cancelable: true,
    wheelPropagation: false
  });
}

// click event for show sidebar
sidebarToggler.on("click", function () {
  sidebarFileManager.toggleClass('show');
  fileManagerOverlay.toggleClass('show');
});

// remove sidebar
$(".file-manager-content-overlay, .sidebar-close-icon").on("click", function () {
  sidebarFileManager.removeClass("show");
  fileManagerOverlay.removeClass("show");
  sidebarRight.removeClass('show');
});

// On click of "app-file-info and files-info" opening right sidebar
$('.folder-info, .files-info').on('click', function (e) {
  if (!e.target.classList.contains('icon-more-vertical') && !e.target.classList.contains('media-object')) {
    sidebarRight.addClass('show');
    fileManagerOverlay.addClass('show');
  }
});

// opening right sidebar on click of a table row
$('#data-list-view tbody > tr').on('click', function (e) {
  if (!e.target.classList.contains('icon-more-vertical')) {
    sidebarRight.addClass('show');
    fileManagerOverlay.addClass('show');
  }
});

// on screen Resize remove .show from overlay and sidebar
$(window).on('resize', function () {
  if ($(window).width() > 768) {
    if (fileManagerOverlay.hasClass('show')) {
      sidebarFileManager.removeClass('show');
      fileManagerOverlay.removeClass('show');
      sidebarRight.removeClass('show');
    }
  }
});

// making active to list item in links on click
$(".file-manager-application .sidebar-menu-list .list-group a").on('click', function () {
  if ($('.file-manager-application .sidebar-menu-list .list-group a').hasClass('active')) {
    $('.file-manager-application .sidebar-menu-list .list-group a').removeClass('active');
  }
  $(this).addClass("active");
});

// init list view datatable
var dataListView = $(".data-list-view").DataTable(_defineProperty({
  responsive: false,
  scrollCollapse: true,
  paging: false,
  searching: false,
  ordering: false,
  select: true,
  info: false
}, "select", {
  style: 'single'
}));
/******/ })()
;