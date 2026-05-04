sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        reprocess: function(oEvent) {
            // 1. Get the selected contexts from the extensionAPI
            var aSelectedContexts = this.extensionAPI.getSelectedContexts();

            if (aSelectedContexts.length === 0) {
                MessageToast.show("Please select at least one record.");
                return;
            }

            // 2. Use the V2 extensionAPI to invoke the action
           this.extensionAPI.invokeActions("/reprocess", aSelectedContexts)
                .then(function() {
                    MessageToast.show("Reprocessing successfully started.");
                })
                .catch(function(oError) {
                    MessageBox.error("Error during starting reprocessing.");
                });
        }
    }
});
