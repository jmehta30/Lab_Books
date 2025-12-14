var app = angular.module("browseBooksApp", []);

app.controller("browseBooksCtrl", function($scope, $http) {

    $scope.books = [];
    $scope.index = 0;
    $scope.obj = {};

    $scope.hidePrev = true;
    $scope.hideNext = false;

    $http.get("/get-books").then(function(response) {
        $scope.books = response.data;

        if ($scope.books.length > 0) {
            $scope.obj = $scope.books[0]; // display first book
        }

        $scope.hideNext = ($scope.books.length <= 1);
    });

    // Changes the book
    $scope.changeBook = function(direction) {
        $scope.index += direction;

        if ($scope.index <= 0) {
            $scope.index = 0;
            $scope.hidePrev = true;
        } else {
            $scope.hidePrev = false;
        }
	if ($scope.index >= $scope.books.length - 1) {
            $scope.index = $scope.books.length - 1;
            $scope.hideNext = true;
        } else {
            $scope.hideNext = false;
        }

        // Update 
        $scope.obj = $scope.books[$scope.index];
    };

});
