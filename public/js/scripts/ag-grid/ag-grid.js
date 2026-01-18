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
  !*** ./resources/js/scripts/ag-grid/ag-grid.js ***!
  \*************************************************/
__webpack_require__.r(__webpack_exports__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/*=========================================================================================
    File Name: ag-grid.js
    Description: Aggrid Table
    --------------------------------------------------------------------------------------
    Item Name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

$(document).ready(function () {
  /*** COLUMN DEFINE ***/
  var columnDefs = [_defineProperty(_defineProperty(_defineProperty(_defineProperty({
    headerName: "First Name",
    field: "firstname",
    editable: true,
    sortable: true,
    filter: true,
    width: 175
  }, "filter", true), "checkboxSelection", true), "headerCheckboxSelectionFilteredOnly", true), "headerCheckboxSelection", true), {
    headerName: "Last Name",
    field: "lastname",
    editable: true,
    sortable: true,
    filter: true,
    width: 175
  }, {
    headerName: "Company",
    field: "company",
    editable: true,
    sortable: true,
    filter: true,
    width: 250
  }, {
    headerName: "City",
    field: "city",
    editable: true,
    sortable: true,
    filter: true,
    width: 125
  }, {
    headerName: "Country",
    field: "country",
    editable: true,
    sortable: true,
    filter: true,
    width: 150
  }, {
    headerName: "State",
    field: "state",
    editable: true,
    sortable: true,
    filter: true,
    width: 125
  }, {
    headerName: "Zip",
    field: "zip",
    editable: true,
    sortable: true,
    filter: true,
    width: 125
  }, {
    headerName: "Email",
    field: "email",
    editable: true,
    sortable: true,
    filter: true,
    width: 260,
    pinned: "left"
  }, {
    headerName: "Followers",
    field: "followers",
    editable: true,
    sortable: true,
    filter: true,
    width: 150
  }];

  /*** GRID OPTIONS ***/
  var gridOptions = {
    columnDefs: columnDefs,
    rowSelection: "multiple",
    floatingFilter: true,
    filter: true,
    pagination: true,
    paginationPageSize: 20,
    pivotPanelShow: "always",
    colResizeDefault: "shift",
    animateRows: true,
    resizable: true
  };

  /*** DEFINED TABLE VARIABLE ***/
  var gridTable = document.getElementById("myGrid");

  /*** GET TABLE DATA FROM URL ***/

  agGrid.simpleHttpRequest({
    url: "data/ag-grid-data.json"
  }).then(function (data) {
    gridOptions.api.setRowData(data);
  });

  /*** FILTER TABLE ***/
  function updateSearchQuery(val) {
    gridOptions.api.setQuickFilter(val);
  }
  $(".ag-grid-filter").on("keyup", function () {
    updateSearchQuery($(this).val());
  });

  /*** CHANGE DATA PER PAGE ***/
  function changePageSize(value) {
    gridOptions.api.paginationSetPageSize(Number(value));
  }
  $(".sort-dropdown .dropdown-item").on("click", function () {
    var $this = $(this);
    changePageSize($this.text());
    $(".filter-btn").text("1 - " + $this.text() + " of 500");
  });

  /*** EXPORT AS CSV BTN ***/
  $(".ag-grid-export-btn").on("click", function (params) {
    gridOptions.api.exportDataAsCsv();
  });

  /*** INIT TABLE ***/
  new agGrid.Grid(gridTable, gridOptions);

  /*** SET OR REMOVE EMAIL AS PINNED DEPENDING ON DEVICE SIZE ***/

  if ($(window).width() < 768) {
    gridOptions.columnApi.setColumnPinned("email", null);
  } else {
    gridOptions.columnApi.setColumnPinned("email", "left");
  }
  $(window).on("resize", function () {
    if ($(window).width() < 768) {
      gridOptions.columnApi.setColumnPinned("email", null);
    } else {
      gridOptions.columnApi.setColumnPinned("email", "left");
    }
  });
});
/******/ })()
;