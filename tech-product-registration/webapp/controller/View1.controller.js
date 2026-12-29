
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller, MessageToast, MessageBox) => {

    "use strict";

    return Controller.extend(
        "com.aditya.techproductregistration.controller.View1",
        {

            onInit() {
                // Controller initialization
            },

            onSubmit() {

                // Get the shared product model
                const oModel = this.getOwnerComponent()
                    .getModel("product");

                // Get product information
                const oProduct = oModel.getData();

                // Validate input fields
                if (
                    !oProduct.productName.trim() ||
                    !oProduct.productId.trim() ||
                    !oProduct.brand.trim() ||
                    !String(oProduct.price).trim()
                ) {
                    MessageBox.warning(
                        "Please fill in all fields."
                    );
                    return;
                }

                // Navigate to Product Details
                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteProductDetails");

                MessageToast.show(
                    "Product submitted successfully!"
                );
            }

        }
    );
});
