"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([[1461],{

/***/ 71028
/*!*********************************************************************!*\
  !*** ./src/app/journey-feedback/journey-feedback-routing.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JourneyFeedbackPageRoutingModule: () => (/* binding */ JourneyFeedbackPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var _journey_feedback_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./journey-feedback.page */ 29966);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
var _JourneyFeedbackPageRoutingModule;




const routes = [{
  path: '',
  component: _journey_feedback_page__WEBPACK_IMPORTED_MODULE_1__.JourneyFeedbackPage
}];
class JourneyFeedbackPageRoutingModule {}
_JourneyFeedbackPageRoutingModule = JourneyFeedbackPageRoutingModule;
_JourneyFeedbackPageRoutingModule.ɵfac = function JourneyFeedbackPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JourneyFeedbackPageRoutingModule)();
};
_JourneyFeedbackPageRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
  type: _JourneyFeedbackPageRoutingModule
});
_JourneyFeedbackPageRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
});
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](JourneyFeedbackPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 61461
/*!*************************************************************!*\
  !*** ./src/app/journey-feedback/journey-feedback.module.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JourneyFeedbackPageModule: () => (/* binding */ JourneyFeedbackPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 74474);
/* harmony import */ var _journey_feedback_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./journey-feedback-routing.module */ 71028);
/* harmony import */ var _journey_feedback_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./journey-feedback.page */ 29966);
/* harmony import */ var _components_date_picker_modal_date_picker_modal_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/date-picker-modal/date-picker-modal.component */ 51281);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 17705);
var _JourneyFeedbackPageModule;







class JourneyFeedbackPageModule {}
_JourneyFeedbackPageModule = JourneyFeedbackPageModule;
_JourneyFeedbackPageModule.ɵfac = function JourneyFeedbackPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JourneyFeedbackPageModule)();
};
_JourneyFeedbackPageModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
  type: _JourneyFeedbackPageModule
});
_JourneyFeedbackPageModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _journey_feedback_routing_module__WEBPACK_IMPORTED_MODULE_3__.JourneyFeedbackPageRoutingModule, _components_date_picker_modal_date_picker_modal_component__WEBPACK_IMPORTED_MODULE_5__.DatePickerModalComponent]
});
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](JourneyFeedbackPageModule, {
    declarations: [_journey_feedback_page__WEBPACK_IMPORTED_MODULE_4__.JourneyFeedbackPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _journey_feedback_routing_module__WEBPACK_IMPORTED_MODULE_3__.JourneyFeedbackPageRoutingModule, _components_date_picker_modal_date_picker_modal_component__WEBPACK_IMPORTED_MODULE_5__.DatePickerModalComponent]
  });
})();

/***/ },

/***/ 29966
/*!***********************************************************!*\
  !*** ./src/app/journey-feedback/journey-feedback.page.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JourneyFeedbackPage: () => (/* binding */ JourneyFeedbackPage)
/* harmony export */ });
/* harmony import */ var _Users_sivashankar_Documents_OfficeProjects_Ionic_ts_operator_ionic4_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @capacitor/core */ 15083);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! moment */ 97586);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _services_validator_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/validator-service */ 1863);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 74474);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 70600);
/* harmony import */ var _services_api_factory__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../services/api-factory */ 59348);
/* harmony import */ var _services_authentication__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/authentication */ 82491);
/* harmony import */ var _services_common_storage__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../services/common-storage */ 96970);
/* harmony import */ var _services_loader_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../services/loader-service */ 65894);
/* harmony import */ var _services_plugin_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../services/plugin.service */ 65765);
/* harmony import */ var _services_util_provider__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../services/util-provider */ 81101);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _components_date_picker_modal_date_picker_modal_component__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../components/date-picker-modal/date-picker-modal.component */ 51281);

var _JourneyFeedbackPage;
















const _c0 = ["cameraInput"];
const _c1 = ["galleryInput"];
function JourneyFeedbackPage_ng_container_0_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("PNR ", ctx_r1.ticketNumber, "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_11_button_4_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.loadConfig());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Try again");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 19)(1, "section", 20)(2, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, JourneyFeedbackPage_ng_container_0_div_11_button_4_Template, 2, 0, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.pageError);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.isLoggedIn && ctx_r1.ticketNumber && ctx_r1.journeyDate);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("", ctx_r1.ticketDetails.bus_details.operator_name, " \u00B7 ");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("", ctx_r1.ticketDetails.bus_details.bus_type, " \u00B7 ");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.ticketDetails.bus_details.service_number);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" \u00B7 Seat ", ctx_r1.ticketDetails.bus_details.seats.join(", "), "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_1_Template, 2, 1, "ng-container", 4)(2, JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_2_Template, 2, 1, "ng-container", 4)(3, JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_3_Template, 2, 1, "ng-container", 4)(4, JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_ng_container_4_Template, 2, 1, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails.bus_details.operator_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails.bus_details.bus_type);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails.bus_details.service_number);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails.bus_details.seats == null ? null : ctx_r1.ticketDetails.bus_details.seats.length);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 36)(1, "div", 26)(2, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "div", 39)(7, "div")(8, "h2", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](12, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "div", 43)(14, "h2", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](16, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](18, JourneyFeedbackPage_ng_container_0_div_12_section_1_p_18_Template, 5, 4, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"]((ctx_r1.ticketDetails.bus_details == null ? null : ctx_r1.ticketDetails.bus_details.trip_status) || "Trip");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("PNR ", ctx_r1.ticketNumber, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.ticketDetails.boarding_details == null ? null : ctx_r1.ticketDetails.boarding_details.origin_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate3"]("", ctx_r1.ticketDetails.boarding_details == null ? null : ctx_r1.ticketDetails.boarding_details.boarding_at, " \u00B7 ", ctx_r1.ticketDetails.boarding_details == null ? null : ctx_r1.ticketDetails.boarding_details.boarding_date, ", ", ctx_r1.ticketDetails.boarding_details == null ? null : ctx_r1.ticketDetails.boarding_details.boarding_time, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.ticketDetails.dropping_details == null ? null : ctx_r1.ticketDetails.dropping_details.destination_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate3"]("", ctx_r1.ticketDetails.dropping_details == null ? null : ctx_r1.ticketDetails.dropping_details.dropping_at, " \u00B7 ", ctx_r1.ticketDetails.dropping_details == null ? null : ctx_r1.ticketDetails.dropping_details.dropping_date, ", ", ctx_r1.ticketDetails.dropping_details == null ? null : ctx_r1.ticketDetails.dropping_details.dropping_time, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails.bus_details);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("Reference: ", ctx_r1.submittedReference, "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 46)(1, "div", 26)(2, "h2", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "Feedback already submitted");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, JourneyFeedbackPage_ng_container_0_div_12_section_2_span_4_Template, 2, 1, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.submittedReference);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Tap any that apply");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.overallError);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate2"]("", section_r6.selectedTags.size, " tag", section_r6.selectedTags.size > 1 ? "s" : "", "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Comment");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate2"]("", section_r6.newPhotos.length, " photo", section_r6.newPhotos.length > 1 ? "s" : "", "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_1_Template, 2, 2, "span", 47)(2, JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_2_Template, 2, 0, "span", 47)(3, JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_span_3_Template, 2, 2, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.selectedTags.size);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.comment.trim());
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.newPhotos.length);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_template_6_p_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](section_r6.hint);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_template_6_p_0_Template, 2, 1, "p", 28);
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.hint);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_button_4_ion_icon_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-icon", 57);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_button_4_Template_button_click_0_listener() {
      const tag_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r7).$implicit;
      const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.toggleTag(section_r6, tag_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_button_4_ion_icon_1_Template, 1, 0, "ion-icon", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tag_r8 = ctx.$implicit;
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("sb-chip--selected", ctx_r1.isTagSelected(section_r6, tag_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-pressed", ctx_r1.isTagSelected(section_r6, tag_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", tag_r8.critical);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", tag_r8.label, " ");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "What happened?");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_button_4_Template, 3, 6, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", section_r6.tags);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 58)(1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Earlier comment");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](section_r6.serverComment);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Comment");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, "No comments added");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_4_p_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate2"]("", section_r6.comment.length, " / ", ctx_r1.commentMaxChars, "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 60)(2, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "Add details (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "ion-textarea", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ionInput", function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_4_Template_ion_textarea_ionInput_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r9);
      const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.onCommentInput(section_r6, $event.detail.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_4_p_5_Template, 2, 2, "p", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("autoGrow", true)("maxlength", ctx_r1.commentMaxChars)("value", section_r6.comment);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-label", section_r6.label + " comment");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.commentMaxChars !== undefined);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Photos");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, "No photos added");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" \u00B7 up to ", ctx_r1.maxPhotosPerSection, "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Photos");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_1_ng_container_2_Template, 2, 1, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, ", with location and time ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.maxPhotosPerSection !== undefined);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Photos");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "img", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const photo_r10 = ctx.$implicit;
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("src", photo_r10.url, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsanitizeUrl"])("alt", "Earlier photo for " + section_r6.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("jf-ph__flag--ok", !photo_r10.is_outside_trip_time);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](photo_r10.is_outside_trip_time ? "Outside trip time" : "During trip");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "ion-spinner", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Getting location\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const photo_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.formatCoord(photo_r12.lat, "N", "S"), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("", ctx_r1.formatCoord(photo_r12.lng, "E", "W"), " ");
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "No location");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_ng_container_0_Template, 4, 2, "ng-container", 76)(1, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_ng_template_1_Template, 2, 0, "ng-template", null, 3, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
  }
  if (rf & 2) {
    const noGps_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](2);
    const photo_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", photo_r12.lat !== null && photo_r12.lng !== null)("ngIfElse", noGps_r13);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const photo_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.formatTime(photo_r12.capturedAt));
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "img", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_Template_button_click_2_listener() {
      const photo_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11).$implicit;
      const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.removePhoto(section_r6, photo_r12));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-icon", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_div_4_Template, 2, 0, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "div", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_container_6_Template, 2, 0, "ng-container", 76)(7, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_template_7_Template, 3, 2, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"])(9, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_ng_container_9_Template, 3, 1, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const photo_r12 = ctx.$implicit;
    const gpsDone_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](8);
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("src", photo_r12.previewUrl, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsanitizeUrl"])("alt", "Photo for " + section_r6.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", photo_r12.pending);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", photo_r12.pending)("ngIfElse", gpsDone_r14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", photo_r12.capturedAt);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r15);
      const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.addPhoto(section_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "ion-icon", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, " Add photo ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_1_Template, 4, 1, "span", 64)(2, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_span_2_Template, 2, 0, "span", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_4_Template, 4, 5, "div", 66)(5, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_div_5_Template, 10, 6, "div", 67)(6, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_button_6_Template, 3, 0, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", section_r6.serverPhotos);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", section_r6.newPhotos)("ngForTrackBy", ctx_r1.trackByPhoto);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted && ctx_r1.canAddPhoto(section_r6));
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](section_r6.error);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Use the camera for best proof. Location and time are added only when we can confirm the photo was just taken.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_1_Template, 5, 1, "ng-container", 4)(2, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_div_2_Template, 5, 1, "div", 53)(3, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_3_Template, 5, 0, "ng-container", 4)(4, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_4_Template, 6, 5, "ng-container", 4)(5, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_5_Template, 5, 0, "ng-container", 4)(6, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_ng_container_6_Template, 7, 6, "ng-container", 4)(7, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_p_7_Template, 2, 1, "p", 29)(8, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_p_8_Template, 2, 0, "p", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.tags.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.serverComment.trim());
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.isSubmitted && !section_r6.serverComment.trim());
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.isSubmitted && !section_r6.serverPhotos.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted || section_r6.serverPhotos.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_section_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 36)(1, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_12_section_8_Template_button_click_1_listener() {
      const section_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.toggleSection(section_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "ion-icon", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, JourneyFeedbackPage_ng_container_0_div_12_section_8_div_5_Template, 4, 3, "div", 51)(6, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_template_6_Template, 1, 1, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"])(8, JourneyFeedbackPage_ng_container_0_div_12_section_8_ng_container_8_Template, 9, 8, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const section_r6 = ctx.$implicit;
    const hintTpl_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](7);
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("jf-card--error", section_r6.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-expanded", section_r6.open);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("jf-head__chev--open", section_r6.open);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](section_r6.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.hasUserFeedback(section_r6))("ngIfElse", hintTpl_r16);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", section_r6.open);
  }
}
function JourneyFeedbackPage_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_12_section_1_Template, 19, 11, "section", 24)(2, JourneyFeedbackPage_ng_container_0_div_12_section_2_Template, 5, 1, "section", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 26)(4, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "What would you like to tell us about?");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, JourneyFeedbackPage_ng_container_0_div_12_span_6_Template, 2, 0, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, JourneyFeedbackPage_ng_container_0_div_12_p_7_Template, 2, 1, "p", 29)(8, JourneyFeedbackPage_ng_container_0_div_12_section_8_Template, 9, 9, "section", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "div", 31)(10, "span", 32)(11, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "The operator can call me about this");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](14, "We share your registered mobile number only for this feedback.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](15, "ion-checkbox", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function JourneyFeedbackPage_ng_container_0_div_12_Template_ion_checkbox_ngModelChange_15_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r1.canContact, $event) || (ctx_r1.canContact = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketDetails);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.overallError);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r1.sections)("ngForTrackBy", ctx_r1.trackByKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.canContact);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.isSubmitted);
  }
}
function JourneyFeedbackPage_ng_container_0_div_13_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("Reference ", ctx_r1.result.referenceNo, "");
  }
}
function JourneyFeedbackPage_ng_container_0_div_13_section_9_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 87)(1, "span", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const category_r18 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](category_r18.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.summaryText(category_r18));
  }
}
function JourneyFeedbackPage_ng_container_0_div_13_section_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, JourneyFeedbackPage_ng_container_0_div_13_section_9_div_1_Template, 5, 2, "div", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r1.result.categories);
  }
}
function JourneyFeedbackPage_ng_container_0_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 19)(1, "section", 20)(2, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-icon", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "h2", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Thanks for your feedback");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "p", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](8, JourneyFeedbackPage_ng_container_0_div_13_span_8_Template, 2, 1, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](9, JourneyFeedbackPage_ng_container_0_div_13_section_9_Template, 2, 1, "section", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_13_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.goBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](11, "Done");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.canContact ? "The operator may call you on your registered number about it." : "The operator won't contact you about it.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.result.referenceNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.result.categories.length);
  }
}
function JourneyFeedbackPage_ng_container_0_ion_footer_16_ion_spinner_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-spinner", 78);
  }
}
function JourneyFeedbackPage_ng_container_0_ion_footer_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-footer", 90)(1, "button", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_ion_footer_16_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r19);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, JourneyFeedbackPage_ng_container_0_ion_footer_16_ion_spinner_2_Template, 1, 0, "ion-spinner", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "p", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Photos taken with the camera keep their location and time as proof. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.submitting || ctx_r1.hasPendingPhotos);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.submitting || ctx_r1.hasPendingPhotos);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.submitting ? "Submitting\u2026" : ctx_r1.hasPendingPhotos ? "Adding photo location\u2026" : "Submit feedback", " ");
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_p_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Enter your PNR.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_p_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Enter your email or phone number.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Enter a valid email or 10-digit phone number.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 60)(2, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "Email or phone number");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](4, "ion-input", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_p_5_Template, 2, 0, "p", 101)(6, JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_p_6_Template, 2, 0, "p", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifySubmitted && ((tmp_4_0 = ctx_r1.verifyForm.get("email_or_phone_number")) == null ? null : tmp_4_0.hasError("required")));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifySubmitted && ((tmp_5_0 = ctx_r1.verifyForm.get("email_or_phone_number")) == null ? null : tmp_5_0.hasError("invalidEmailAddress")));
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_p_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "Select your journey date.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_Template_div_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r21);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.datePickerOpen = true);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "Journey date");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](4, "ion-input", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_p_5_Template, 2, 0, "p", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "app-date-picker-modal", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("dateSelected", function JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_Template_app_date_picker_modal_dateSelected_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r21);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.onJourneyDateChange($event));
    })("isOpenChange", function JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_Template_app_date_picker_modal_isOpenChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r21);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.datePickerOpen = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("readonly", true)("value", ctx_r1.journeyDateDisplay);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifySubmitted && ((tmp_6_0 = ctx_r1.verifyForm.get("journey_date")) == null ? null : tmp_6_0.invalid));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", ctx_r1.verifyForm.value.journey_date)("max", undefined)("isOpen", ctx_r1.datePickerOpen);
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_p_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.verifyError);
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_ion_spinner_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-spinner", 78);
  }
}
function JourneyFeedbackPage_ng_container_0_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 94)(1, "div", 95)(2, "div", 96)(3, "h2", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, "Find your trip");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "button", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_17_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r20);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.goBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](6, "ion-icon", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8, "Enter your ticket details to share feedback about your trip.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "div", 60)(10, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](11, "PNR / Ticket number");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](12, "ion-input", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](13, JourneyFeedbackPage_ng_container_0_div_17_p_13_Template, 2, 0, "p", 101)(14, JourneyFeedbackPage_ng_container_0_div_17_ng_container_14_Template, 7, 2, "ng-container", 4)(15, JourneyFeedbackPage_ng_container_0_div_17_ng_container_15_Template, 7, 6, "ng-container", 4)(16, JourneyFeedbackPage_ng_container_0_div_17_p_16_Template, 2, 1, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "button", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_div_17_Template_button_click_17_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r20);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.verifyContinue());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](18, JourneyFeedbackPage_ng_container_0_div_17_ion_spinner_18_Template, 1, 0, "ion-spinner", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx_r1.verifyForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifySubmitted && ((tmp_4_0 = ctx_r1.verifyForm.get("ticket_number")) == null ? null : tmp_4_0.invalid));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.isLoggedIn);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.showDateField);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifyError);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.verifyLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.verifyLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.verifyLoading ? "Checking\u2026" : "Continue", " ");
  }
}
function JourneyFeedbackPage_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "ion-header", 5)(2, "ion-toolbar", 6)(3, "div", 7)(4, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function JourneyFeedbackPage_ng_container_0_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.goBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](5, "img", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "div", 10)(7, "h1", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](9, JourneyFeedbackPage_ng_container_0_p_9_Template, 2, 1, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "ion-content", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](11, JourneyFeedbackPage_ng_container_0_div_11_Template, 5, 2, "div", 14)(12, JourneyFeedbackPage_ng_container_0_div_12_Template, 16, 8, "div", 14)(13, JourneyFeedbackPage_ng_container_0_div_13_Template, 12, 3, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "input", 15, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function JourneyFeedbackPage_ng_container_0_Template_input_change_14_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.onFilesSelected($event, "camera"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](16, JourneyFeedbackPage_ng_container_0_ion_footer_16_Template, 6, 3, "ion-footer", 16)(17, JourneyFeedbackPage_ng_container_0_div_17_Template, 20, 8, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r1.view === "done" ? "Feedback sent" : "Share trip feedback");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.ticketNumber && ctx_r1.view !== "verify");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.view === "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.view === "form");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.view === "done" && ctx_r1.result);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.view === "form" && !ctx_r1.isSubmitted);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.view === "verify");
  }
}
class JourneyFeedbackPage {
  constructor(route, navCtrl, formBuilder, actionSheetCtrl, apiFactory, authenticate, commonStorage, loader, pluginProvider, zone, util) {
    this.route = route;
    this.navCtrl = navCtrl;
    this.formBuilder = formBuilder;
    this.actionSheetCtrl = actionSheetCtrl;
    this.apiFactory = apiFactory;
    this.authenticate = authenticate;
    this.commonStorage = commonStorage;
    this.loader = loader;
    this.pluginProvider = pluginProvider;
    this.zone = zone;
    this.util = util;
    this.NO_CONTENT_MSG = 'Add feedback to at least one section to submit.';
    this.metaData = {};
    this.isLoggedIn = false;
    this.fromPage = '';
    this.ticketNumber = '';
    this.journeyDate = '';
    this.view = 'loading';
    this.pageError = '';
    this.verifySubmitted = false;
    this.verifyError = '';
    this.verifyLoading = false;
    this.showDateField = false;
    this.datePickerOpen = false;
    this.maxDate = moment__WEBPACK_IMPORTED_MODULE_3___default()().format('YYYY-MM-DD');
    this.guestContact = '';
    this.canContact = false;
    this.ticketDetails = null;
    this.isSubmitted = false;
    this.submittedReference = '';
    this.sections = [];
    this.overallError = '';
    this.submitting = false;
    this.result = null;
    this.activePhotoSection = null;
    this.pickerOpenedAt = 0;
    this.photoSeq = 0;
    this.MAX_GPS_GAP_MS = 2 * 60 * 1000;
    this.CAPACITOR_CAPTURE_FILE = /^JPEG_(\d{8}_\d{6})_\d+\.jpg$/;
  }
  ngOnInit() {
    this.metaData = this.commonStorage.getItem('metaData') || {};
    this.isLoggedIn = this.authenticate.isLoggedIn();
    const params = this.route.snapshot.queryParamMap;
    this.fromPage = this.safeFromPage(params.get('from_page'));
    this.ticketNumber = (params.get('ticket_number') || '').trim();
    this.journeyDate = (params.get('journey_date') || '').trim();
    if (this.isLoggedIn && this.ticketNumber && this.journeyDate) {
      this.loadConfig({
        ticket_number: this.ticketNumber,
        journey_date: this.journeyDate
      });
    } else {
      this.openVerify();
    }
  }
  ngOnDestroy() {
    this.sections.forEach(s => s.newPhotos.forEach(p => URL.revokeObjectURL(p.previewUrl)));
  }
  safeFromPage(value) {
    if (!value) {
      return '';
    }
    const v = value.trim();
    return /^[\/a-zA-Z0-9_\-]+$/.test(v) ? v : '';
  }
  goBack() {
    if (this.fromPage) {
      this.navCtrl.navigateBack(this.fromPage);
    } else {
      this.navCtrl.back();
    }
  }
  openVerify() {
    this.showDateField = !this.journeyDate;
    this.verifyForm = this.formBuilder.group({
      ticket_number: [this.ticketNumber, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required],
      email_or_phone_number: ['', this.isLoggedIn ? [] : _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required, _services_validator_service__WEBPACK_IMPORTED_MODULE_4__.ValidatorService.emailOrPhoneValidator])],
      journey_date: [this.journeyDate, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required]
    });
    this.view = 'verify';
  }
  get journeyDateDisplay() {
    var _this$verifyForm;
    const v = (_this$verifyForm = this.verifyForm) === null || _this$verifyForm === void 0 || (_this$verifyForm = _this$verifyForm.value) === null || _this$verifyForm === void 0 ? void 0 : _this$verifyForm.journey_date;
    return v ? moment__WEBPACK_IMPORTED_MODULE_3___default()(v, 'YYYY-MM-DD').format('DD MMM YYYY') : '';
  }
  onJourneyDateChange(value) {
    const picked = Array.isArray(value) ? value[0] : value;
    if (picked) {
      this.verifyForm.patchValue({
        journey_date: moment__WEBPACK_IMPORTED_MODULE_3___default()(picked).format('YYYY-MM-DD')
      });
    }
    this.datePickerOpen = false;
  }
  verifyContinue() {
    this.verifySubmitted = true;
    this.verifyError = '';
    if (this.verifyForm.invalid || this.verifyLoading) {
      return;
    }
    const value = this.verifyForm.value;
    const params = {
      ticket_number: String(value.ticket_number).trim(),
      journey_date: value.journey_date
    };
    if (!this.isLoggedIn) {
      params.email_or_phone_number = String(value.email_or_phone_number).trim();
    }
    this.verifyLoading = true;
    this.apiFactory.getJourneyFeedbackConfig(params).subscribe({
      next: res => {
        this.verifyLoading = false;
        if (this.isSuccess(res)) {
          this.ticketNumber = params.ticket_number;
          this.journeyDate = params.journey_date;
          this.guestContact = params.email_or_phone_number || '';
          this.applyConfig(res.result);
          this.view = 'form';
        } else {
          this.verifyError = this.configErrorMessage(Number(res === null || res === void 0 ? void 0 : res.code), res === null || res === void 0 ? void 0 : res.message);
        }
      },
      error: err => {
        var _err$error;
        this.verifyLoading = false;
        this.verifyError = this.configErrorMessage(err === null || err === void 0 ? void 0 : err.status, err === null || err === void 0 || (_err$error = err.error) === null || _err$error === void 0 ? void 0 : _err$error.message);
      }
    });
  }
  loadConfig(params) {
    const p = params || this.requestParams();
    this.view = 'loading';
    this.loader.showLoadingDefault();
    this.apiFactory.getJourneyFeedbackConfig(p).subscribe({
      next: res => {
        this.loader.hideLoadingDefault();
        if (this.isSuccess(res)) {
          this.applyConfig(res.result);
          this.view = 'form';
        } else {
          this.view = 'error';
          this.pageError = this.configErrorMessage(Number(res === null || res === void 0 ? void 0 : res.code), res === null || res === void 0 ? void 0 : res.message);
        }
      },
      error: err => {
        var _err$error2;
        this.loader.hideLoadingDefault();
        this.view = 'error';
        this.pageError = this.configErrorMessage(err === null || err === void 0 ? void 0 : err.status, err === null || err === void 0 || (_err$error2 = err.error) === null || _err$error2 === void 0 ? void 0 : _err$error2.message);
      }
    });
  }
  applyConfig(result) {
    this.maxPhotosPerSection = this.toLimit(result === null || result === void 0 ? void 0 : result.max_photos_per_section);
    this.maxPhotosPerSubmission = this.toLimit(result === null || result === void 0 ? void 0 : result.max_photos_per_submission);
    this.maxPhotoMb = this.toLimit(result === null || result === void 0 ? void 0 : result.max_photo_mb);
    this.commentMaxChars = this.toLimit(result === null || result === void 0 ? void 0 : result.comment_max_chars);
    this.canContact = (result === null || result === void 0 ? void 0 : result.can_contact) === true;
    this.ticketDetails = (result === null || result === void 0 ? void 0 : result.ticket_details) || null;
    this.isSubmitted = (result === null || result === void 0 ? void 0 : result.is_feedback_submitted) === true;
    this.submittedReference = result !== null && result !== void 0 && result.reference_no ? String(result.reference_no) : '';
    const sections = Array.isArray(result === null || result === void 0 ? void 0 : result.sections) ? result.sections : [];
    this.sections = sections.map(s => {
      var _ref, _s$comment;
      return {
        key: s.key,
        label: s.label || '',
        hint: s.hint || '',
        tags: Array.isArray(s.tags) ? s.tags : [],
        serverPhotos: Array.isArray(s.photos) ? s.photos.filter(p => p && p.url) : [],
        serverComment: ((_ref = (_s$comment = s.comment) !== null && _s$comment !== void 0 ? _s$comment : s.Comment) !== null && _ref !== void 0 ? _ref : '').toString(),
        serverSelectedTags: new Set((Array.isArray(s.tags) ? s.tags : []).filter(t => t && t.selected === true).map(t => t.key)),
        selectedTags: new Set(),
        comment: '',
        newPhotos: [],
        open: false,
        error: ''
      };
    });
  }
  toLimit(value) {
    const n = Number(value);
    return value !== null && value !== undefined && value !== '' && isFinite(n) && n >= 0 ? n : undefined;
  }
  isSuccess(res) {
    return !!res && Number(res.code) === 200 && !!res.result;
  }
  requestParams() {
    const params = {
      ticket_number: this.ticketNumber,
      journey_date: this.journeyDate
    };
    if (!this.isLoggedIn) {
      params.email_or_phone_number = this.guestContact;
    }
    return params;
  }
  configErrorMessage(status, message) {
    if (message) {
      return message;
    }
    switch (status) {
      case 403:
        return 'You are not authorised to give feedback for this booking.';
      case 409:
        return 'Feedback has already been submitted for this PNR.';
      case 429:
        return 'Too many requests. Please try again later.';
      case 0:
        return 'Unable to connect. Please check your internet connection and try again.';
      default:
        return 'Unable to load feedback details. Please try again.';
    }
  }
  toggleSection(section) {
    section.open = !section.open;
  }
  isTagSelected(section, tag) {
    return section.serverSelectedTags.has(tag.key) || section.selectedTags.has(tag.key);
  }
  toggleTag(section, tag) {
    if (this.isSubmitted) {
      return;
    }
    if (section.selectedTags.has(tag.key)) {
      section.selectedTags.delete(tag.key);
    } else {
      section.selectedTags.add(tag.key);
    }
    this.clearErrors(section);
  }
  onCommentInput(section, value) {
    section.comment = (value !== null && value !== void 0 ? value : '').toString();
    this.clearErrors(section);
  }
  clearErrors(section) {
    section.error = '';
    this.overallError = '';
  }
  hasUserFeedback(section) {
    return section.selectedTags.size > 0 || section.comment.trim().length > 0 || section.newPhotos.length > 0;
  }
  get totalNewPhotos() {
    return this.sections.reduce((sum, s) => sum + s.newPhotos.length, 0);
  }
  canAddPhoto(section) {
    if (this.maxPhotosPerSection !== undefined && section.newPhotos.length >= this.maxPhotosPerSection) {
      return false;
    }
    if (this.maxPhotosPerSubmission !== undefined && this.totalNewPhotos >= this.maxPhotosPerSubmission) {
      return false;
    }
    return true;
  }
  addPhoto(section) {
    var _this = this;
    return (0,_Users_sivashankar_Documents_OfficeProjects_Ionic_ts_operator_ionic4_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.isSubmitted) {
        return;
      }
      if (!_this.canAddPhoto(section)) {
        section.error = _this.limitMessage(section);
        return;
      }
      _this.activePhotoSection = section;
      const sheet = yield _this.actionSheetCtrl.create({
        header: 'Add photo',
        buttons: [{
          text: 'Take photo',
          icon: 'camera-outline',
          handler: () => {
            _this.openPicker('camera');
          }
        }, {
          text: 'Cancel',
          role: 'cancel'
        }]
      });
      yield sheet.present();
    })();
  }
  openPicker(source) {
    var _this$cameraInput, _this$galleryInput;
    const input = source === 'camera' ? (_this$cameraInput = this.cameraInput) === null || _this$cameraInput === void 0 ? void 0 : _this$cameraInput.nativeElement : (_this$galleryInput = this.galleryInput) === null || _this$galleryInput === void 0 ? void 0 : _this$galleryInput.nativeElement;
    if (input) {
      input.value = '';
      this.pickerOpenedAt = Date.now();
      input.click();
    }
  }
  onFilesSelected(event, inputUsed) {
    const input = event.target;
    const section = this.activePhotoSection;
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    if (!section || files.length === 0) {
      return;
    }
    const openedAt = this.pickerOpenedAt;
    const receivedAt = Date.now();
    section.error = '';
    for (const file of files) {
      if (!this.canAddPhoto(section)) {
        section.error = this.limitMessage(section);
        break;
      }
      if (file.type && !file.type.startsWith('image/')) {
        section.error = `${file.name} is not a supported image.`;
        continue;
      }
      if (this.maxPhotoMb !== undefined && file.size > this.maxPhotoMb * 1024 * 1024) {
        section.error = `${file.name} is over ${this.maxPhotoMb} MB. Choose a smaller photo.`;
        continue;
      }
      if (section.newPhotos.some(p => p.file.name === file.name && p.file.size === file.size && p.file.lastModified === file.lastModified)) {
        section.error = `${file.name} is already added.`;
        continue;
      }
      const captureFileTime = inputUsed === 'camera' ? this.verifyCameraCapture(file, openedAt, receivedAt) : null;
      const isCamera = captureFileTime !== null;
      const capturedAtMs = isCamera ? this.captureTimestamp(file, captureFileTime, receivedAt) : null;
      const photo = {
        id: ++this.photoSeq,
        file,
        previewUrl: URL.createObjectURL(file),
        source: isCamera ? 'camera' : 'gallery',
        capturedAt: capturedAtMs !== null ? moment__WEBPACK_IMPORTED_MODULE_3___default()(capturedAtMs).format() : null,
        lat: null,
        lng: null,
        pending: isCamera
      };
      section.newPhotos.push(photo);
      if (isCamera) {
        this.attachFreshLocation(photo, capturedAtMs !== null && capturedAtMs !== void 0 ? capturedAtMs : openedAt);
      }
    }
    this.overallError = '';
  }
  verifyCameraCapture(file, openedAt, receivedAt) {
    if (!openedAt || !_capacitor_core__WEBPACK_IMPORTED_MODULE_2__.Capacitor.isNativePlatform() || _capacitor_core__WEBPACK_IMPORTED_MODULE_2__.Capacitor.getPlatform() !== 'android') {
      return null;
    }
    const match = this.CAPACITOR_CAPTURE_FILE.exec(file.name || '');
    if (!match) {
      return null;
    }
    const created = moment__WEBPACK_IMPORTED_MODULE_3___default()(match[1], 'YYYYMMDD_HHmmss', true);
    if (!created.isValid()) {
      return null;
    }
    const createdMs = created.valueOf();
    const openedSecond = Math.floor(openedAt / 1000) * 1000;
    return createdMs >= openedSecond && createdMs <= receivedAt ? createdMs : null;
  }
  captureTimestamp(file, createdMs, receivedAt) {
    const modified = Number(file.lastModified);
    if (!isFinite(modified) || modified <= 0) {
      return null;
    }
    return modified >= createdMs && modified <= receivedAt ? modified : null;
  }
  attachFreshLocation(photo, referenceTime) {
    var _this2 = this;
    return (0,_Users_sivashankar_Documents_OfficeProjects_Ionic_ts_operator_ionic4_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const fix = yield _this2.pluginProvider.getFreshLocation(5000);
      _this2.zone.run(() => {
        if (fix && fix.timestamp >= referenceTime - 1000 && fix.timestamp - referenceTime <= _this2.MAX_GPS_GAP_MS) {
          photo.lat = fix.latitude;
          photo.lng = fix.longitude;
        }
        photo.pending = false;
      });
    })();
  }
  get hasPendingPhotos() {
    return this.sections.some(s => s.newPhotos.some(p => p.pending));
  }
  removePhoto(section, photo) {
    URL.revokeObjectURL(photo.previewUrl);
    section.newPhotos = section.newPhotos.filter(p => p !== photo);
    section.error = '';
  }
  limitMessage(section) {
    if (this.maxPhotosPerSection !== undefined && section.newPhotos.length >= this.maxPhotosPerSection) {
      return `You can add up to ${this.maxPhotosPerSection} photos here.`;
    }
    return `You can add up to ${this.maxPhotosPerSubmission} photos in one feedback.`;
  }
  formatCoord(value, pos, neg) {
    return `${Math.abs(value).toFixed(5)}° ${value >= 0 ? pos : neg}`;
  }
  formatTime(iso) {
    return moment__WEBPACK_IMPORTED_MODULE_3___default()(iso).format('DD MMM YYYY, HH:mm');
  }
  buildFormData() {
    const formData = new FormData();
    formData.append('can_contact', String(this.canContact));
    const filled = this.sections.filter(s => this.hasUserFeedback(s));
    filled.forEach((section, categoryIndex) => {
      const base = `categories[${categoryIndex}]`;
      formData.append(`${base}[key]`, section.key);
      section.tags.filter(tag => section.selectedTags.has(tag.key)).forEach(tag => formData.append(`${base}[tags][]`, tag.key));
      formData.append(`${base}[comment]`, section.comment.trim());
      section.newPhotos.forEach((photo, photoIndex) => {
        const photoBase = `${base}[photos][${photoIndex}]`;
        const fileName = photo.file.name || `feedback_${Date.now()}_${photoIndex}.jpg`;
        formData.append(`${photoBase}[raw_image_data]`, photo.file, fileName);
        formData.append(`${photoBase}[source]`, photo.source);
        if (photo.capturedAt) {
          formData.append(`${photoBase}[captured_at]`, photo.capturedAt);
        }
        if (photo.lat !== null && photo.lng !== null) {
          formData.append(`${photoBase}[gps][lat]`, String(photo.lat));
          formData.append(`${photoBase}[gps][lng]`, String(photo.lng));
        }
      });
    });
    return formData;
  }
  submit() {
    if (this.submitting || this.isSubmitted) {
      return;
    }
    if (this.hasPendingPhotos) {
      return;
    }
    if (!this.sections.some(s => this.hasUserFeedback(s))) {
      this.overallError = this.NO_CONTENT_MSG;
      return;
    }
    this.overallError = '';
    this.submitting = true;
    this.loader.showLoadingDefault();
    this.apiFactory.submitJourneyFeedback(this.requestParams(), this.buildFormData()).subscribe({
      next: res => {
        this.submitting = false;
        this.loader.hideLoadingDefault();
        if (res && Number(res.code) === 200) {
          var _res$result, _res$result2;
          this.result = {
            referenceNo: ((_res$result = res.result) === null || _res$result === void 0 ? void 0 : _res$result.reference_no) || '',
            categories: Array.isArray((_res$result2 = res.result) === null || _res$result2 === void 0 ? void 0 : _res$result2.categories) ? res.result.categories : []
          };
          this.view = 'done';
        } else {
          this.handleSubmitError(Number(res === null || res === void 0 ? void 0 : res.code), res === null || res === void 0 ? void 0 : res.message);
        }
      },
      error: err => {
        var _err$error3;
        this.submitting = false;
        this.loader.hideLoadingDefault();
        this.handleSubmitError(err === null || err === void 0 ? void 0 : err.status, err === null || err === void 0 || (_err$error3 = err.error) === null || _err$error3 === void 0 ? void 0 : _err$error3.message);
      }
    });
  }
  handleSubmitError(status, message) {
    var _this$maxPhotoMb;
    switch (status) {
      case 400:
        this.overallError = message || this.NO_CONTENT_MSG;
        break;
      case 409:
        this.util.showAlert('Feedback', message || 'Feedback has already been submitted for this PNR.', () => this.goBack());
        break;
      case 413:
        this.util.showToast(message || `A photo is over ${(_this$maxPhotoMb = this.maxPhotoMb) !== null && _this$maxPhotoMb !== void 0 ? _this$maxPhotoMb : ''} MB. Choose a smaller photo.`);
        break;
      case 415:
        this.util.showToast(message || 'This photo format is not supported. Please use a JPG or PNG photo.');
        break;
      case 422:
        this.util.showToast(message || 'One of the photos was rejected. Please remove it and try again.');
        break;
      case 403:
        this.util.showToast(message || 'You are not authorised to submit feedback for this booking.');
        break;
      case 429:
        this.util.showToast(message || 'Photo upload limit reached. Please try again later.');
        break;
      case 0:
        this.util.showToast('Unable to connect. Please check your internet connection and try again.');
        break;
      default:
        this.util.showToast(message || 'Unable to submit feedback. Please try again.');
    }
  }
  summaryText(category) {
    const bits = [];
    const tags = Number(category === null || category === void 0 ? void 0 : category.tags) || 0;
    const photos = Number(category === null || category === void 0 ? void 0 : category.photos) || 0;
    if (tags) {
      bits.push(`${tags} tag${tags > 1 ? 's' : ''}`);
    }
    if (category !== null && category !== void 0 && category.comment && String(category.comment).trim()) {
      bits.push('comment');
    }
    if (photos) {
      bits.push(`${photos} photo${photos > 1 ? 's' : ''}`);
    }
    return bits.join(' · ');
  }
  trackByKey(_, section) {
    return section.key;
  }
  trackByPhoto(_, photo) {
    return photo.id;
  }
}
_JourneyFeedbackPage = JourneyFeedbackPage;
_JourneyFeedbackPage.ɵfac = function JourneyFeedbackPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JourneyFeedbackPage)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_8__.NavController), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__.UntypedFormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ActionSheetController), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_api_factory__WEBPACK_IMPORTED_MODULE_9__.ApiFactory), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_authentication__WEBPACK_IMPORTED_MODULE_10__.AuthenticationService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_common_storage__WEBPACK_IMPORTED_MODULE_11__.CommonStorage), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_loader_service__WEBPACK_IMPORTED_MODULE_12__.LoaderService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_plugin_service__WEBPACK_IMPORTED_MODULE_13__.PluginProvider), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_util_provider__WEBPACK_IMPORTED_MODULE_14__.UtilProvider));
};
_JourneyFeedbackPage.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
  type: _JourneyFeedbackPage,
  selectors: [["app-journey-feedback"]],
  viewQuery: function JourneyFeedbackPage_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c1, 5);
    }
    if (rf & 2) {
      let _t;
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.cameraInput = _t.first);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.galleryInput = _t.first);
    }
  },
  standalone: false,
  decls: 1,
  vars: 1,
  consts: [["cameraInput", ""], ["hintTpl", ""], ["gpsDone", ""], ["noGps", ""], [4, "ngIf"], [1, "sb-page-header"], [1, "sb-toolbar"], [1, "sb-results-appbar", "sb-pax-appbar"], ["type", "button", "aria-label", "Back", 1, "sb-icon-btn", 3, "click"], ["src", "./assets/seabird-new/back-arrow-navy.svg", "alt", "", "width", "20", "height", "20"], [1, "sb-appbar__text"], [1, "sb-appbar__title"], ["class", "sb-appbar__subtitle", 4, "ngIf"], [1, "sb-pax"], ["class", "sb-pax__form", 4, "ngIf"], ["type", "file", "accept", "image/*", "capture", "environment", "hidden", "", 3, "change"], ["class", "sb-pay-footer", 4, "ngIf"], ["class", "sb-dialog-backdrop", 4, "ngIf"], [1, "sb-appbar__subtitle"], [1, "sb-pax__form"], [1, "sb-pax-card", "jf-center"], [1, "sb-pax-warn"], ["type", "button", "class", "sb-btn-primary", 3, "click", 4, "ngIf"], ["type", "button", 1, "sb-btn-primary", 3, "click"], ["class", "sb-pax-card", 4, "ngIf"], ["class", "sb-pax-card", "role", "status", 4, "ngIf"], [1, "sb-pax-card__head"], [1, "sb-pax-section"], ["class", "sb-pax-note", 4, "ngIf"], ["class", "sb-pax-warn", "role", "alert", 4, "ngIf"], ["class", "sb-pax-card", 3, "jf-card--error", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "sb-pax-tile"], [1, "sb-pax-tile__text"], [1, "sb-pax-tile__title"], [1, "sb-pax-tile__sub"], ["mode", "md", "aria-label", "The operator can call me about this", 1, "sb-pax-check", 3, "ngModelChange", "ngModel", "disabled"], [1, "sb-pax-card"], [1, "sb-pfield__label"], [1, "sb-berth-pill"], [1, "jf-route"], [1, "sb-pax-card__title"], [1, "sb-pax-note"], ["aria-hidden", "true", 1, "jf-route__line"], [1, "jf-route__end"], ["class", "sb-pax-note jf-trip-meta", 4, "ngIf"], [1, "sb-pax-note", "jf-trip-meta"], ["role", "status", 1, "sb-pax-card"], ["class", "sb-berth-pill", 4, "ngIf"], ["role", "alert", 1, "sb-pax-warn"], ["type", "button", 1, "jf-head", 3, "click"], ["name", "chevron-forward-outline", "aria-hidden", "true", 1, "jf-head__chev"], ["class", "sb-pax-chips", 4, "ngIf", "ngIfElse"], [1, "sb-pax-chips"], ["class", "sb-pfield sb-pfield--readonly", 4, "ngIf"], ["type", "button", "class", "sb-pax-chip", 3, "sb-chip--selected", "disabled", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "sb-pax-chip", 3, "click", "disabled"], ["name", "alert-circle-outline", "class", "jf-critical", "aria-label", "Critical", 4, "ngIf"], ["name", "alert-circle-outline", "aria-label", "Critical", 1, "jf-critical"], [1, "sb-pfield", "sb-pfield--readonly"], [1, "sb-pfield__input", "jf-readonly-text"], [1, "sb-pfield"], ["rows", "3", "placeholder", "Tell us what happened", 1, "sb-pfield__input", 3, "ionInput", "autoGrow", "maxlength", "value"], ["class", "sb-pax-note jf-counter", 4, "ngIf"], [1, "sb-pax-note", "jf-counter"], ["class", "sb-pfield__label", 4, "ngIf"], [1, "jf-photos"], ["class", "jf-ph", 4, "ngFor", "ngForOf"], ["class", "jf-ph", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["type", "button", "class", "jf-add", 3, "click", 4, "ngIf"], [1, "jf-ph"], [3, "src", "alt"], [1, "jf-ph__flag"], ["type", "button", "aria-label", "Remove photo", 1, "jf-ph__x", 3, "click"], ["name", "close", "aria-hidden", "true"], ["class", "jf-ph__pending", "role", "status", "aria-label", "Getting location", 4, "ngIf"], [1, "jf-ph__stamp"], [4, "ngIf", "ngIfElse"], ["role", "status", "aria-label", "Getting location", 1, "jf-ph__pending"], ["name", "crescent"], [1, "jf-ph__nogps"], ["type", "button", 1, "jf-add", 3, "click"], ["name", "camera-outline", "aria-hidden", "true"], [1, "sb-confirm__icon", "sb-wallet-state-icon"], ["name", "checkmark", "aria-hidden", "true"], [1, "sb-confirm__title"], [1, "sb-confirm__text"], ["class", "sb-fare__row", 4, "ngFor", "ngForOf"], [1, "sb-fare__row"], [1, "sb-fare__value"], [1, "sb-fare__label"], [1, "sb-pay-footer"], ["type", "button", 1, "sb-btn-primary", "sb-pay-footer__btn", 3, "click", "disabled"], ["name", "crescent", 4, "ngIf"], [1, "sb-pay-footer__note", "jf-footer-note"], [1, "sb-dialog-backdrop"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "jfVerifyTitle", 1, "sb-dialog", 3, "formGroup"], [1, "sb-dialog__head"], ["id", "jfVerifyTitle", 1, "sb-pax-card__title"], ["type", "button", "aria-label", "Close", 1, "sb-icon-btn", "sb-dialog__close", 3, "click"], ["name", "close-outline", "aria-hidden", "true"], ["formControlName", "ticket_number", "type", "text", "placeholder", "Enter PNR", "aria-label", "PNR / Ticket number", 1, "sb-pfield__input"], ["class", "sb-pax-warn", 4, "ngIf"], ["type", "button", 1, "sb-btn-primary", 3, "click", "disabled"], ["formControlName", "email_or_phone_number", "type", "text", "placeholder", "Enter email or phone number", "aria-label", "Email or phone number", 1, "sb-pfield__input"], [1, "sb-pfield", 3, "click"], ["placeholder", "Select date", "aria-label", "Journey date", 1, "sb-pfield__input", 3, "readonly", "value"], [3, "dateSelected", "isOpenChange", "value", "max", "isOpen"]],
  template: function JourneyFeedbackPage_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, JourneyFeedbackPage_ng_container_0_Template, 18, 7, "ng-container", 4);
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", (ctx.metaData == null ? null : ctx.metaData.msiteFolder) === "seabirdThemeNew");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlName, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.TextValueAccessor, _components_date_picker_modal_date_picker_modal_component__WEBPACK_IMPORTED_MODULE_16__.DatePickerModalComponent],
  styles: [".jf-center[_ngcontent-%COMP%] {\n  align-items: center;\n  text-align: center;\n}\n\n.jf-route[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  gap: 8px;\n  align-items: start;\n}\n\n.jf-route[_ngcontent-%COMP%]   .sb-pax-note[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n\n.jf-route__end[_ngcontent-%COMP%] {\n  text-align: right;\n}\n\n.jf-route__line[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 2px;\n  margin-top: 9px;\n  background: repeating-linear-gradient(90deg, var(--sb-color-muted) 0 4px, transparent 4px 8px);\n}\n\n.jf-trip-meta[_ngcontent-%COMP%] {\n  padding-top: 8px;\n  border-top: 1px dashed var(--sb-color-border);\n}\n\n.jf-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  text-align: left;\n  cursor: pointer;\n}\n\n.jf-head__chev[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  font-size: 16px;\n  color: var(--sb-color-muted);\n  transition: transform 0.15s;\n}\n\n.jf-head__chev--open[_ngcontent-%COMP%] {\n  transform: rotate(90deg);\n}\n\n.jf-card--error[_ngcontent-%COMP%] {\n  outline: 1px solid var(--sb-color-danger);\n}\n\n.sb-pax-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.sb-pax-chip.sb-chip--selected[_ngcontent-%COMP%] {\n  background: var(--sb-color-navy);\n  border-color: var(--sb-color-navy);\n  color: var(--sb-color-white);\n}\n\n.jf-critical[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--sb-color-danger);\n}\n\n.sb-chip--selected[_ngcontent-%COMP%]   .jf-critical[_ngcontent-%COMP%] {\n  color: inherit;\n}\n\n.jf-readonly-text[_ngcontent-%COMP%] {\n  white-space: pre-line;\n  overflow-wrap: anywhere;\n  padding-bottom: 6px;\n}\n\n.jf-counter[_ngcontent-%COMP%] {\n  margin-top: -6px;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n\n.jf-photos[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.jf-ph[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 3/4;\n  overflow: hidden;\n  border: 1px solid var(--sb-color-border);\n  border-radius: var(--sb-radius-tile);\n  background: var(--sb-color-mist);\n}\n\n.jf-ph[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.jf-ph__flag[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 5px;\n  left: 5px;\n  padding: 1px 6px;\n  border-radius: 99px;\n  font-size: 9px;\n  font-weight: 700;\n  line-height: 14px;\n  background: var(--sb-color-warning-bg);\n  color: var(--sb-color-warning);\n}\n\n.jf-ph__flag--ok[_ngcontent-%COMP%] {\n  background: var(--sb-color-success-bg);\n  color: var(--sb-color-success);\n}\n\n.jf-ph__x[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 50%;\n  background: rgba(0, 0, 0, 0.6);\n  color: #fff;\n  cursor: pointer;\n}\n\n.jf-ph__stamp[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: auto 0 0 0;\n  padding: 16px 6px 5px;\n  background: linear-gradient(transparent, rgba(0, 0, 0, 0.78));\n  color: #fff;\n  font-size: 8.5px;\n  line-height: 1.35;\n}\n\n.jf-ph__nogps[_ngcontent-%COMP%] {\n  color: #FFC27A;\n}\n\n.jf-ph__pending[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.35);\n  color: #fff;\n}\n\n.jf-ph__pending[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  color: #fff;\n}\n\n.jf-add[_ngcontent-%COMP%] {\n  aspect-ratio: 3/4;\n  padding: 6px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  border: 1.5px dashed var(--sb-color-sea);\n  border-radius: var(--sb-radius-tile);\n  background: var(--sb-color-sea-tint);\n  color: var(--sb-color-sea);\n  font-family: var(--sb-font);\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.jf-add[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n\n.jf-footer-note[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n}"]
});

/***/ }

}]);