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
                        empDesignation: "Technical Analyst",
                        empState: "Tamilnadu",
                        empCity: "Madurai",
                        empSalary: "30,000"
                    },
                    {
                        empName: "S Masthan",
                        empDesignation: "Fiori Consultant",
                        empState: "Telangana",
                        empCity: "Hyderabad",
                        empSalary: "80,000"
                    },
                    {
                        empName: "S Babllu",
                        empDesignation: "Software Engineer",
                        empState: "Andhra Pradesh",
                        empCity: "Ponnur",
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