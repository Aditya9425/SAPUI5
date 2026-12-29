
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    const STORAGE_KEY = "studentTaskManager";

    return Controller.extend(
        "com.aditya.myfirstfioriapp.myfirstfioriapp.controller.View1",
        {
            onInit() {
                const aDefaultTasks = [
                    { id: 1, title: "Complete SAPUI5 basics", done: true },
                    { id: 2, title: "Practice JavaScript", done: true },
                    { id: 3, title: "Learn XML Views", done: false },
                    { id: 4, title: "Build a mini project", done: false }
                ];

                let aTasks = aDefaultTasks;

                try {
                    const sStoredTasks = localStorage.getItem(STORAGE_KEY);

                    if (sStoredTasks !== null) {
                        const aParsedTasks = JSON.parse(sStoredTasks);

                        if (Array.isArray(aParsedTasks)) {
                            aTasks = aParsedTasks.filter(task =>
                                task &&
                                Number.isSafeInteger(task.id) &&
                                typeof task.title === "string" &&
                                typeof task.done === "boolean"
                            );
                        }
                    }
                } catch (error) {
                    console.error("Unable to load saved tasks:", error);
                }

                this.getView().setModel(
                    new JSONModel({
                        tasks: aTasks,
                        newTask: "",
                        totalTasks: 0,
                        pendingTasks: 0,
                        completedTasks: 0
                    }),
                    "tasks"
                );

                this._updateStats();
            },

            _saveTasks() {
                const oModel = this.getView().getModel("tasks");
                const aTasks = oModel.getProperty("/tasks");

                try {
                    localStorage.setItem(
                        STORAGE_KEY,
                        JSON.stringify(aTasks)
                    );
                } catch (error) {
                    console.error("Unable to save tasks:", error);
                }
            },

            onAddTask() {
                const oModel = this.getView().getModel("tasks");
                const sTitle = oModel.getProperty("/newTask").trim();

                if (!sTitle) {
                    return;
                }

                const aTasks = oModel.getProperty("/tasks");

                aTasks.push({
                    id: Date.now(),
                    title: sTitle,
                    done: false
                });

                oModel.setProperty("/tasks", aTasks);
                oModel.setProperty("/newTask", "");

                this._saveTasks();
                this._updateStats();
            },

            onToggleTask(oEvent) {
                const oModel = this.getView().getModel("tasks");
                const oContext = oEvent.getSource()
                    .getBindingContext("tasks");

                oModel.setProperty(
                    oContext.getPath() + "/done",
                    oEvent.getParameter("selected")
                );

                this._saveTasks();
                this._updateStats();
            },

            onDeleteTask(oEvent) {
                const oModel = this.getView().getModel("tasks");
                const oContext = oEvent.getSource()
                    .getBindingContext("tasks");

                const aTasks = oModel.getProperty("/tasks");
                const iIndex = Number(
                    oContext.getPath().split("/").pop()
                );

                aTasks.splice(iIndex, 1);

                oModel.setProperty("/tasks", aTasks);

                this._saveTasks();
                this._updateStats();
            },

            _updateStats() {
                const oModel = this.getView().getModel("tasks");
                const aTasks = oModel.getProperty("/tasks");

                const iCompleted = aTasks.filter(
                    task => task.done
                ).length;

                const iTotal = aTasks.length;

                oModel.setProperty("/totalTasks", iTotal);
                oModel.setProperty("/completedTasks", iCompleted);
                oModel.setProperty("/pendingTasks", iTotal - iCompleted);
            }
        }
    );
});
