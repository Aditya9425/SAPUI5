
sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {

    "use strict";

    return Controller.extend(
        "com.aditya.techproductregistration.controller.ProductDetails",
        {

            onNavBack() {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteView1");

            }

        }
    );
});
