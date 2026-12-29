
sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {

    "use strict";

    return Controller.extend(
        "com.aditya.que1.controller.View1",
        {

            onInit() {
                // Initial view setup
            },

            onOpenShipment() {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteShipment");

            }

        }
    );

});
