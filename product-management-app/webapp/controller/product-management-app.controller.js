
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/VBox",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button"
], function (
    Controller,
    Filter,
    FilterOperator,
    MessageToast,
    MessageBox,
    Dialog,
    VBox,
    Label,
    Input,
    Button
) {
    "use strict";

    return Controller.extend(
        "com.aditya.productmanagement.productmanagementapp.controller.product-management-app",
        {

            // INITIALIZATION
            onInit: function () {
                this._productInputs = {};
                this._editingPath = null;

                // Get products model from Component
                var oProductsModel =
                    this.getOwnerComponent().getModel("products");

                if (!oProductsModel) {
                    console.error("Products model not found in Component.");
                    return;
                }

                // Attach model explicitly to this view
                this.getView().setModel(
                    oProductsModel,
                    "products"
                );

                // Initialize product count
                this._updateProductCount();

                console.log(
                    "Products model connected to view successfully."
                );
            },

            // UPDATE PRODUCT COUNT
            _updateProductCount: function () {
                var oModel = this.getView().getModel("products");

                if (!oModel) {
                    console.error("Products model unavailable.");
                    return;
                }

                var aProducts =
                    oModel.getProperty("/products") || [];

                oModel.setProperty(
                    "/productCount",
                    aProducts.length
                );

                console.log("Total products:", aProducts.length);
            },

            // SEARCH PRODUCTS
            onSearch: function (oEvent) {
                var sQuery =
                    oEvent.getParameter("newValue") || "";

                var oTable = this.byId("productTable");
                var oBinding = oTable.getBinding("items");

                if (!sQuery.trim()) {
                    oBinding.filter([]);
                    return;
                }

                var oFilter = new Filter({
                    filters: [
                        new Filter(
                            "product",
                            FilterOperator.Contains,
                            sQuery
                        ),
                        new Filter(
                            "productId",
                            FilterOperator.Contains,
                            sQuery
                        )
                    ],
                    and: false
                });

                oBinding.filter([oFilter]);
            },

            // OPEN ADD PRODUCT DIALOG
            onAddProduct: function () {
                this._editingPath = null;
                this._openProductDialog({});
            },

            // OPEN EDIT PRODUCT DIALOG
            onEditProduct: function (oEvent) {
                var oContext = oEvent.getSource()
                    .getBindingContext("products");

                var oProduct = Object.assign(
                    {},
                    oContext.getObject()
                );

                this._editingPath = oContext.getPath();

                this._openProductDialog(oProduct);
            },

            // CREATE PRODUCT FORM
            _openProductDialog: function (oProduct) {
                var that = this;

                var aFields = [
                    { key: "product", label: "Product Name" },
                    { key: "productId", label: "Product ID" },
                    { key: "brand", label: "Brand" },
                    { key: "category", label: "Category" },
                    { key: "size", label: "Size" },
                    { key: "batchNumber", label: "Batch Number" },
                    {
                        key: "manufacturingDate",
                        label: "Manufacturing Date",
                        type: "Date"
                    },
                    {
                        key: "expiryDate",
                        label: "Expiry Date",
                        type: "Date"
                    },
                    {
                        key: "mrp",
                        label: "MRP",
                        type: "Number"
                    },
                    { key: "currency", label: "Currency" },
                    {
                        key: "validFrom",
                        label: "Valid From",
                        type: "Date"
                    },
                    {
                        key: "validTo",
                        label: "Valid To",
                        type: "Date"
                    }
                ];

                var oForm = new VBox({
                    class: "sapUiMediumMargin",
                    items: []
                });

                this._productInputs = {};

                aFields.forEach(function (oField) {
                    var oInput = new Input({
                        value: oProduct[oField.key] !== undefined
                            ? String(oProduct[oField.key])
                            : "",

                        placeholder: oField.label,
                        type: oField.type || "Text",
                        width: "100%"
                    });

                    that._productInputs[oField.key] = oInput;

                    oForm.addItem(
                        new Label({
                            text: oField.label,
                            required: true,
                            labelFor: oInput
                        })
                    );

                    oForm.addItem(oInput);
                });

                var oDialog = new Dialog({
                    title: this._editingPath
                        ? "Edit Product"
                        : "Add New Product",

                    contentWidth: "500px",
                    content: [oForm],
                    stretchOnPhone: true,

                    beginButton: new Button({
                        text: "Save",
                        type: "Emphasized",

                        press: function () {
                            that._saveProduct(oDialog);
                        }
                    }),

                    endButton: new Button({
                        text: "Cancel",

                        press: function () {
                            oDialog.close();
                        }
                    }),

                    afterClose: function () {
                        oDialog.destroy();
                        that._editingPath = null;
                        that._productInputs = {};
                    }
                });

                this.getView().addDependent(oDialog);
                oDialog.open();
            },

            // SAVE PRODUCT
            _saveProduct: function (oDialog) {
                var oModel = this.getView().getModel("products");
                var aProducts = oModel.getProperty("/products");
                var oNewProduct = {};

                Object.keys(this._productInputs).forEach(
                    function (sKey) {
                        oNewProduct[sKey] =
                            this._productInputs[sKey]
                                .getValue()
                                .trim();
                    },
                    this
                );

                // REQUIRED FIELD VALIDATION
                var aMissingFields = Object.keys(oNewProduct).filter(
                    function (sKey) {
                        return !oNewProduct[sKey];
                    }
                );

                if (aMissingFields.length > 0) {
                    MessageBox.error(
                        "Please fill in all required fields."
                    );
                    return;
                }

                // MRP VALIDATION
                var nMRP = Number(oNewProduct.mrp);

                if (!Number.isFinite(nMRP) || nMRP <= 0) {
                    MessageBox.error(
                        "MRP must be greater than zero."
                    );
                    return;
                }

                oNewProduct.mrp = nMRP;

                // UNIQUE PRODUCT ID VALIDATION
                var bDuplicate = aProducts.some(
                    function (oExisting, i) {
                        var bSameProduct = this._editingPath &&
                            this._editingPath === "/products/" + i;

                        return !bSameProduct &&
                            String(oExisting.productId).toLowerCase() ===
                            oNewProduct.productId.toLowerCase();
                    },
                    this
                );

                if (bDuplicate) {
                    MessageBox.error(
                        "This Product ID already exists."
                    );
                    return;
                }

                // DATE VALIDATION
                var aDateFields = [
                    "manufacturingDate",
                    "expiryDate",
                    "validFrom",
                    "validTo"
                ];

                var bInvalidDate = aDateFields.some(
                    function (sField) {
                        var sDate = oNewProduct[sField];

                        if (!/^\d{4}-\d{2}-\d{2}$/.test(sDate)) {
                            return true;
                        }

                        var aParts = sDate.split("-").map(Number);

                        var oDate = new Date(
                            Date.UTC(
                                aParts[0],
                                aParts[1] - 1,
                                aParts[2]
                            )
                        );

                        return oDate.getUTCFullYear() !== aParts[0] ||
                            oDate.getUTCMonth() !== aParts[1] - 1 ||
                            oDate.getUTCDate() !== aParts[2];
                    }
                );

                if (bInvalidDate) {
                    MessageBox.error(
                        "Enter valid dates in YYYY-MM-DD format."
                    );
                    return;
                }

                if (
                    oNewProduct.manufacturingDate >=
                    oNewProduct.expiryDate
                ) {
                    MessageBox.error(
                        "Expiry date must be after manufacturing date."
                    );
                    return;
                }

                if (
                    oNewProduct.validFrom >
                    oNewProduct.validTo
                ) {
                    MessageBox.error(
                        "Valid To must be on or after Valid From."
                    );
                    return;
                }

                // UPDATE EXISTING PRODUCT
                if (this._editingPath) {
                    oModel.setProperty(
                        this._editingPath,
                        oNewProduct
                    );

                    MessageToast.show(
                        "Product updated successfully."
                    );

                } else {
                    // ADD NEW PRODUCT
                    aProducts.push(oNewProduct);

                    oModel.setProperty(
                        "/products",
                        aProducts
                    );

                    MessageToast.show(
                        "Product added successfully."
                    );
                }

                this._updateProductCount();
                oDialog.close();
            },

            // DELETE PRODUCT
            onDeleteProduct: function (oEvent) {
                var oContext = oEvent.getSource()
                    .getBindingContext("products");

                var sPath = oContext.getPath();
                var that = this;

                MessageBox.confirm(
                    "Are you sure you want to delete this product?",
                    {
                        title: "Confirm Deletion",

                        actions: [
                            MessageBox.Action.DELETE,
                            MessageBox.Action.CANCEL
                        ],

                        emphasizedAction: MessageBox.Action.DELETE,

                        onClose: function (sAction) {
                            if (
                                sAction !== MessageBox.Action.DELETE
                            ) {
                                return;
                            }

                            var oModel = that.getView()
                                .getModel("products");

                            var aProducts =
                                oModel.getProperty("/products");

                            var iIndex = parseInt(
                                sPath.split("/").pop(),
                                10
                            );

                            if (
                                isNaN(iIndex) ||
                                iIndex < 0 ||
                                iIndex >= aProducts.length
                            ) {
                                return;
                            }

                            aProducts.splice(iIndex, 1);

                            oModel.setProperty(
                                "/products",
                                aProducts
                            );

                            that._updateProductCount();

                            MessageToast.show(
                                "Product deleted successfully."
                            );
                        }
                    }
                );
            }

        }
    );
});
