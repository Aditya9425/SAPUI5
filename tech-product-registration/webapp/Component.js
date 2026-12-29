
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/aditya/techproductregistration/model/models"
], (UIComponent, JSONModel, models) => {
    "use strict";

    return UIComponent.extend("com.aditya.techproductregistration.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            // Initialize base component
            UIComponent.prototype.init.apply(this, arguments);

            // Set device model
            this.setModel(models.createDeviceModel(), "device");

            // Create product JSONModel
            const oProductModel = new JSONModel({
                productName: "",
                productId: "",
                brand: "",
                price: ""
            });

            // Register shared product model
            this.setModel(oProductModel, "product");

            // Initialize routing
            this.getRouter().initialize();
        }
    });
});
