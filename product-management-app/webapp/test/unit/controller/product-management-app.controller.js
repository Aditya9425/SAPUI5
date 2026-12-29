/*global QUnit*/

sap.ui.define([
	"com/aditya/productmanagement/productmanagementapp/controller/product-management-app.controller"
], function (Controller) {
	"use strict";

	QUnit.module("product-management-app Controller");

	QUnit.test("I should test the product-management-app controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
