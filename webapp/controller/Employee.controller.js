sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"

], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("jsonmexample.controller.Employee", {
        onInit() {
            var jModel = {
                EmployeeData:[
                    {
                        empName: "A Srikanth",
                        empHomeTown: "Ponnur",
                        empDesignation: "Technical Analyst",
                        empSalary: "30,000"
                    },
                    {
                        empName: "S Masthan",
                        empHomeTown: "Hyderabad",
                        empDesignation: "Fiori Consultant",
                        empSalary: "80,000"
                    },
                    {
                        empName: "S Babllu",
                        empHomeTown: "Guntur",
                        empDesignation: "Software Engineer",
                        empSalary: "50,000"
                    }
                ]
            };

            var JModel = new JSONModel(jModel);
            this.getView().setModel(JModel, "Employee Model");
        },


        onExit(){},
        onBeforeRendering(){},
        onAfterRendering(){}

    });
});