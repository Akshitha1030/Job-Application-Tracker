



let jobForm = document.getElementById("jobForm");
let jobList = document.getElementById("jobList");

// Get saved applications from Local Storage
let applications = JSON.parse(localStorage.getItem("applications")) || [];


// Update Dashboard
function updateDashboard() {

    // Total applications
    document.getElementById("totalCount").textContent =
        applications.length;

    // Count interviews
    let interviews = applications.filter(function(app) {
        return app.status === "Interview";
    }).length;

    // Count selected applications
    let selected = applications.filter(function(app) {
        return app.status === "Selected";
    }).length;

    // Count rejected applications
    let rejected = applications.filter(function(app) {
        return app.status === "Rejected";
    }).length;

    // Display dashboard counts
    document.getElementById("interviewCount").textContent = interviews;

    document.getElementById("selectedCount").textContent = selected;

    document.getElementById("rejectedCount").textContent = rejected;
}


// Display Applications in the Table
function displayApplications() {

    jobList.innerHTML = "";

    applications.forEach(function(application, index) {

        let newRow = jobList.insertRow();

        newRow.insertCell(0).textContent = application.company;
        newRow.insertCell(1).textContent = application.role;
        newRow.insertCell(2).textContent = application.date;
        newRow.insertCell(3).textContent = application.status;

        // Create Delete Button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        let actionCell = newRow.insertCell(4);

        actionCell.appendChild(deleteButton);

        // Delete Application
        deleteButton.addEventListener("click", function() {

            applications.splice(index, 1);

            localStorage.setItem(
                "applications",
                JSON.stringify(applications)
            );

            displayApplications();
            updateDashboard();

        });

    });

}


// Add New Application
jobForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let company = document.getElementById("company").value;

    let role = document.getElementById("role").value;

    let date = document.getElementById("date").value;

    let status = document.getElementById("status").value;


    // Create New Application Object
    let newApplication = {
        company: company,
        role: role,
        date: date,
        status: status
    };


    // Add Application to Array
    applications.push(newApplication);


    // Save Applications in Local Storage
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    // Refresh Table and Dashboard
    displayApplications();
    updateDashboard();


    // Clear Form
    jobForm.reset();

});


// Display Saved Applications When Page Loads
displayApplications();
updateDashboard();
