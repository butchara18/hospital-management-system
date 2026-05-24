var app = angular.module("hospitalApp", [], function($interpolateProvider){

    $interpolateProvider.startSymbol('[[');
    $interpolateProvider.endSymbol(']]');

});

app.controller("mainController", function($scope, $http, $timeout){

    // Patients Array

    $scope.patients = [];

    // Form Object

    $scope.patient = {};

    // Validation Errors

    $scope.errors = {};

    // Success Message

    $scope.successMessage = "";

    // Edit Mode

    $scope.editMode = false;

    $scope.editId = null;

    // Load Patients

    $scope.loadPatients = function(){

        $http.get("/get_patients")

        .then(function(response){

            $scope.patients = response.data;

        });

    };

    // Load Automatically

    $scope.loadPatients();

    // Show Success Popup

    $scope.showMessage = function(message){

        $scope.successMessage = message;

        $timeout(function(){

            $scope.successMessage = "";

        }, 3000);

    };

    // Validate Required Fields

    $scope.validateField = function(field){

        if(!$scope.patient[field]){

            $scope.errors[field] = true;

        }else{

            $scope.errors[field] = false;

        }

    };

    // Validate Name

    $scope.validateName = function(){

        let regex = /^[A-Za-z ]+$/;

        if(
            $scope.patient.name &&
            !regex.test($scope.patient.name)
        ){

            $scope.errors.name = true;

        }else{

            $scope.errors.name = false;

        }

    };

    // Add / Update Patient

    $scope.addPatient = function(){

        // Validation

        if(

            !$scope.patient.name ||
            !$scope.patient.gender ||
            !$scope.patient.visit_reason

        ){

            $scope.errors.name =
                !$scope.patient.name;

            $scope.errors.gender =
                !$scope.patient.gender;

            $scope.errors.visit_reason =
                !$scope.patient.visit_reason;

            return;

        }

        // UPDATE PATIENT

        if($scope.editMode){

            $http.put(

                "/update_patient/" + $scope.editId,

                $scope.patient

            )

            .then(function(response){

                $scope.showMessage(
                    "Patient Updated Successfully"
                );

                $scope.loadPatients();

                $scope.patient = {};

                $scope.editMode = false;

                $scope.editId = null;

            });

        }

        // ADD PATIENT

        else{

            $http.post(

                "/add_patient",

                $scope.patient

            )

            .then(function(response){

                $scope.showMessage(
                    "Patient Added Successfully"
                );

                $scope.loadPatients();

                $scope.patient = {};

            });

        }

    };

    // Delete Patient

    $scope.deletePatient = function(id){

        $http.delete(

            "/delete_patient/" + id

        )

        .then(function(response){

            $scope.showMessage(
                "Patient Deleted Successfully"
            );

            $scope.loadPatients();

        });

    };

    // Edit Patient

    $scope.editPatient = function(patient){

        $scope.patient =
            angular.copy(patient);

        $scope.editMode = true;

        $scope.editId = patient.id;

        $scope.showMessage(
            "Editing Patient Details"
        );

    };

    // Search Patient

    $scope.searchPatient = function(){

        let found = false;

        for(
            let i = 0;
            i < $scope.patients.length;
            i++
        ){

            if(

                $scope.patients[i]
                .name
                .toLowerCase()
                .includes(

                    $scope.searchText
                    .toLowerCase()

                )

            ){

                found = true;

                break;

            }

        }

        $scope.searchError = !found;

    };

});