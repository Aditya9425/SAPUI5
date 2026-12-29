
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/aditya/productmanagement/productmanagementapp/model/models"
], function (UIComponent, JSONModel, models) {
    "use strict";

    return UIComponent.extend(
        "com.aditya.productmanagement.productmanagementapp.Component",
        {
            metadata: {
                manifest: "json",
                interfaces: [
                    "sap.ui.core.IAsyncContentCreation"
                ]
            },

            init: function () {
                // Initialize the base component
                UIComponent.prototype.init.apply(this, arguments);

                // Set the device model
                this.setModel(
                    models.createDeviceModel(),
                    "device"
                );

                // Create the products JSON model
                var oProductsModel = new JSONModel();

                // Register the model before loading the view
                this.setModel(oProductsModel, "products");

                // Resolve the products JSON file URL
                var sProductsUrl = sap.ui.require.toUrl(
                    "com/aditya/productmanagement/productmanagementapp/model/products.json"
                );

                var that = this;

                // Load products before initializing routing
                oProductsModel.loadData(sProductsUrl)
                    .then(function () {

                        console.log(
                            "Products loaded successfully:",
                            oProductsModel.getProperty("/products")
                        );

                        // Initialize routing after model loading
                        that.getRouter().initialize();

                    })
                    .catch(function (oError) {

                        console.error(
                            "Failed to load products.json:",
                            oError
                        );

                        // Keep application usable if loading fails
                        oProductsModel.setData({
                            products: []
                        });

                        that.getRouter().initialize();
                    });
            }
        }
    );
});
