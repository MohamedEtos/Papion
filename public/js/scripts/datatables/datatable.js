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
/*!******************************************************!*\
  !*** ./resources/js/scripts/datatables/datatable.js ***!
  \******************************************************/
__webpack_require__.r(__webpack_exports__);
/*=========================================================================================
    File Name: datatables-basic.js
    Description: Basic Datatable
    ----------------------------------------------------------------------------------------
    Item name: Vuexy  - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: PIXINVENT
    Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

$(document).ready(function () {
  /****************************************
  *       js of zero configuration        *
  ****************************************/

  $('.zero-configuration').DataTable();

  /********************************************
   *        js of Order by the grouping        *
   ********************************************/

  var groupingTable = $('.row-grouping').DataTable({
    "columnDefs": [{
      "visible": false,
      "targets": 2
    }],
    "order": [[2, 'asc']],
    "displayLength": 10,
    "drawCallback": function drawCallback(settings) {
      var api = this.api();
      var rows = api.rows({
        page: 'current'
      }).nodes();
      var last = null;
      api.column(2, {
        page: 'current'
      }).data().each(function (group, i) {
        if (last !== group) {
          $(rows).eq(i).before('<tr class="group"><td colspan="5">' + group + '</td></tr>');
          last = group;
        }
      });
    }
  });
  $('.row-grouping tbody').on('click', 'tr.group', function () {
    var currentOrder = groupingTable.order()[0];
    if (currentOrder[0] === 2 && currentOrder[1] === 'asc') {
      groupingTable.order([2, 'desc']).draw();
    } else {
      groupingTable.order([2, 'asc']).draw();
    }
  });

  /*************************************
  *       js of complex headers        *
  *************************************/

  $('.complex-headers').DataTable();

  /*****************************
  *       js of Add Row        *
  ******************************/

  var t = $('.add-rows').DataTable();
  var counter = 2;
  $('#addRow').on('click', function () {
    t.row.add([counter + '.1', counter + '.2', counter + '.3', counter + '.4', counter + '.5']).draw(false);
    counter++;
  });

  /**************************************************************
  * js of Tab for COLUMN SELECTORS WITH EXPORT AND PRINT OPTIONS *
  ***************************************************************/

  $('.dataex-html5-selectors').DataTable({
    dom: 'Bfrtip',
    buttons: [{
      extend: 'copyHtml5',
      exportOptions: {
        columns: [0, ':visible']
      }
    }, {
      extend: 'pdfHtml5',
      exportOptions: {
        columns: ':visible'
      }
    }, {
      text: 'JSON',
      action: function action(e, dt, button, config) {
        var data = dt.buttons.exportData();
        $.fn.dataTable.fileSave(new Blob([JSON.stringify(data)]), 'Export.json');
      }
    }, {
      extend: 'print',
      exportOptions: {
        columns: ':visible'
      }
    }]
  });

  /**************************************************
  *       js of scroll horizontal & vertical        *
  **************************************************/

  $('.scroll-horizontal-vertical').DataTable({
    "scrollY": 200,
    "scrollX": true
  });
});
/******/ })()
;