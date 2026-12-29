
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {

    "use strict";

    return Controller.extend(
        "com.aditya.que1.controller.Shipment",
        {

            onInit() {

                // Step 1: Initialize shipment data
                const oShipmentData = {
                    shipmentId: "SH-1001",
                    customerName: "ABC Logistics",
                    origin: "Ahmedabad",
                    destination: "Mumbai",
                    weight: 1250,
                    expectedDelivery: "31 December 2026",
                    status: "In Transit"
                };

                // Step 2: Create JSONModel
                const oShipmentModel =
                    new JSONModel(oShipmentData);

                // Step 3: Attach model to the view
                this.getView().setModel(
                    oShipmentModel,
                    "shipment"
                );

            }

        }
    );

});
