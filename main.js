/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAboutPage: () => (/* binding */ loadAboutPage)\n/* harmony export */ });\nfunction loadAboutPage() {\n    const content = document.getElementById(\"content\");\n    content.innerHTML = \"\";\n\n    const aboutPageHeader = document.createElement('h1');\n    const aboutPageParagraph = document.createElement('p');\n\n    aboutPageHeader.textContent = \"This would be our about page, if we had one.\"\n    aboutPageParagraph.textContent = \"Unfortunately the health department shut us down, so no more restauraunt\"\n\n    content.append(aboutPageHeader, aboutPageParagraph);\n};\n\n//# sourceURL=webpack://resaurant-page/./src/about.js?\n}");

/***/ },

/***/ "./src/homepage.js"
/*!*************************!*\
  !*** ./src/homepage.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHomePage: () => (/* binding */ loadHomePage)\n/* harmony export */ });\nfunction loadHomePage() {\n    const content = document.getElementById(\"content\");\n    content.innerHTML = \"\";\n\n    const homePageHeader = document.createElement('h1');\n    const homePageImage = document.createElement('img');\n    const homePageParagraph = document.createElement('p');\n\n    homePageHeader.textContent = \"This is our restaurant!\"\n    homePageImage.src = \"https://restaurantden.wpenginepowered.com/wp-content/uploads/2017/09/free-stock-food-photography-websites.jpg\"\n    homePageImage.alt = \"Salmon plated with green scallions and sauce\"\n    homePageParagraph.textContent = \"Our A restaurant is a business that prepares and serves food and beverages to customers. Meals are generally served and eaten on the premises, but we also offer take-out and food delivery services. We feature a wide variety of cuisines and service models — ranging from inexpensive fast food to mid priced family meals to high priced luxury items.\"\n\n    content.append(homePageHeader, homePageImage, homePageParagraph);\n};\n\n//# sourceURL=webpack://resaurant-page/./src/homepage.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homepage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage.js */ \"./src/homepage.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\n(0,_homepage_js__WEBPACK_IMPORTED_MODULE_0__.loadHomePage)();\n\nconst buttons = document.querySelectorAll(\"button\");\n\nbuttons.forEach((btn) => {\n    btn.addEventListener(\"click\", (e) => {\n        let current_id = e.currentTarget.id;\n\n        if (current_id === \"home-btn\") {\n            (0,_homepage_js__WEBPACK_IMPORTED_MODULE_0__.loadHomePage)();\n        } else if (current_id === \"menu-btn\") {\n            (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.loadMenuPage)();\n        } else if (current_id === \"about-btn\") {\n            (0,_about_js__WEBPACK_IMPORTED_MODULE_2__.loadAboutPage)();\n        };\n    });\n});\n\n//# sourceURL=webpack://resaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenuPage: () => (/* binding */ loadMenuPage)\n/* harmony export */ });\nfunction loadMenuPage() {\n    const content = document.getElementById(\"content\");\n    content.innerHTML = \"\";\n\n    const menuPageHeader = document.createElement('h1');\n    const menuPageParagraph = document.createElement('p');\n\n    menuPageHeader.textContent = \"The menu goes on this page!\"\n    menuPageParagraph.textContent = \"Our menu is vast, and impressive.\"\n\n    content.append(menuPageHeader, menuPageParagraph);\n};\n\n//# sourceURL=webpack://resaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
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
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;