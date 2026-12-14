// ========================================
// STEP 1: ACCESS HTML ELEMENTS
// ========================================

// User container
const usersContainer = document.getElementById("usersContainer");

// Search input
const searchInput = document.getElementById("searchInput");

// Filter elements
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");

// Sorting element
const sortFilter = document.getElementById("sortFilter");

// Pagination elements
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

// Statistics elements
const totalUsers = document.getElementById("totalUsers");
const maleUsers = document.getElementById("maleUsers");
const femaleUsers = document.getElementById("femaleUsers");

// Other elements
const refreshBtn = document.getElementById("refreshBtn");
const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const departmentStats = document.getElementById("departmentStats");


// ========================================
// STEP 2: GLOBAL VARIABLES
// ========================================

const API_URL = "https://dummyjson.com/users";

let allUsers = [];

let filteredUsers = [];

let currentPage = 1;

const usersPerPage = 10;

// ========================================
// STEP 3: FETCH USERS FROM API
// ========================================

async function fetchUsers() {

    try {

        // Display loading message
        usersContainer.innerHTML =
            '<p class="message">Loading users...</p>';

        // Fetch users from API with pagination
        let users = [];

        let skip = 0;
        const limit = 100;

        while (true) {

            const response = await fetch(
                `${API_URL}?limit=${limit}&skip=${skip}`
            );

            // Check HTTP response
            if (!response.ok) {
                throw new Error("Failed to fetch users from API");
            }

            // Convert response into JSON
            const data = await response.json();

            // Retrieve users array
            users = users.concat(data.users);

            // Stop when all users are retrieved
            if (users.length >= data.total) {
                break;
            }

            skip += limit;
        }

        // Store all users
        allUsers = users;

        // Initially display all users
        filteredUsers = [...allUsers];

        // Update dashboard statistics
        updateStatistics();

        // Populate department dropdown
        populateDepartments();

        // Update department statistics
        updateDepartmentStatistics();

        // Reset search and filters after refreshing
        searchInput.value = "";
        genderFilter.value = "all";
        ageFilter.value = "all";
        departmentFilter.value = "all";
        sortFilter.value = "default";

        // Reset pagination
        currentPage = 1;

        // Display user cards
        applyFilters();

    }

    catch (error) {

        console.error("API Error:", error);

        usersContainer.innerHTML = `
            <p class="message error-message">
                Unable to load users.
                Please check your internet connection and try again.
            </p>
        `;

    }

}


// ========================================
// STEP 4: DISPLAY USERS DYNAMICALLY
// ========================================

function displayUsers() {

    // Clear existing content
    usersContainer.innerHTML = "";

    // Calculate total pages
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    // Handle empty search results
    if (filteredUsers.length === 0) {

        usersContainer.innerHTML = `
            <p class="message">
                No users found!
            </p>
        `;

        pageNumber.textContent = "Page 0 of 0";

        prevBtn.disabled = true;
        nextBtn.disabled = true;

        return;
    }

    // Ensure current page is valid
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    // Calculate starting and ending indexes
    const startIndex = (currentPage - 1) * usersPerPage;

    const endIndex = startIndex + usersPerPage;

    // Get users for current page
    const currentUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );

    // Create cards dynamically
    currentUsers.forEach(user => {

        const userCard = document.createElement("div");

        userCard.classList.add("user-card");

        userCard.innerHTML = `

            <img
                src="${user.image}"
                alt="${user.firstName}"
            >

            <h3>${user.firstName} ${user.lastName}</h3>

            <p><strong>User ID:</strong> ${user.id}</p>

            <p><strong>Age:</strong> ${user.age}</p>

            <p><strong>Gender:</strong> ${user.gender}</p>

            <p><strong>Email:</strong> ${user.email}</p>

            <p><strong>Phone:</strong> ${user.phone}</p>

            <p><strong>Address:</strong>
                ${user.address.address}, ${user.address.city}
            </p>

            <p><strong>Company:</strong> ${user.company.name}</p>

            <span class="department">
                ${user.company.department}
            </span>

            <button class="view-btn" data-id="${user.id}">
                View Details
            </button>

        `;

        // Append card to container
        usersContainer.appendChild(userCard);

    });

    // Update pagination information
    pageNumber.textContent =
        `Page ${currentPage} of ${totalPages}`;

    // Enable or disable pagination buttons
    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;

}


// ========================================
// STEP 6: SEARCH FUNCTIONALITY
// ========================================

// function searchUsers() {

//     const searchValue = searchInput.value
//         .toLowerCase()
//         .trim();

//     filteredUsers = allUsers.filter(user => {

//         return (
//             user.firstName.toLowerCase().includes(searchValue) ||
//             user.lastName.toLowerCase().includes(searchValue)
//         );

//     });

//     // Reset pagination
//     currentPage = 1;

//     // Display matching users
//     displayUsers();

// }


// ========================================
// STEP 10: APPLY ALL FILTERS
// ========================================

function applyFilters() {

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    // Start with all users
    let result = [...allUsers];

    // Search by first name or last name
    result = result.filter(user => {

        return (
            user.firstName.toLowerCase().includes(searchValue) ||
            user.lastName.toLowerCase().includes(searchValue)
        );

    });

    // Apply gender filter
    result = filterByGender(result);

    // Apply age filter
    result = filterByAge(result);

    // Apply department filter
    const selectedDepartment = departmentFilter.value;

    if (selectedDepartment !== "all") {

        result = result.filter(user =>
            user.company.department === selectedDepartment
        );

    }

    // Apply sorting to filtered results
    filteredUsers = sortUsers(result);

    // Reset pagination
    currentPage = 1;

    // Display matching and sorted users
    displayUsers();
}


// ========================================
// STEP 12: SORTING FUNCTIONALITY
// ========================================

function sortUsers(users) {

    const selectedSort = sortFilter.value;

    // Create a copy to avoid modifying original array
    let sortedUsers = [...users];

    switch (selectedSort) {

        case "name-asc":

            sortedUsers.sort((a, b) =>
                a.firstName.localeCompare(b.firstName)
            );

            break;


        case "name-desc":

            sortedUsers.sort((a, b) =>
                b.firstName.localeCompare(a.firstName)
            );

            break;


        case "age-asc":

            sortedUsers.sort((a, b) =>
                a.age - b.age
            );

            break;


        case "age-desc":

            sortedUsers.sort((a, b) =>
                b.age - a.age
            );

            break;

    }

    return sortedUsers;

}

// ========================================
// STEP 14: PAGINATION FUNCTIONALITY
// ========================================

// Previous Page
function previousPage() {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

    }

}


// Next Page
function nextPage() {

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

    }

}

// ========================================
// STEP 16: VIEW USER DETAILS
// ========================================

function showUserDetails(userId) {

    // Find the selected user
    const user = allUsers.find(
        user => user.id === Number(userId)
    );

    // Check whether user exists
    if (!user) {
        return;
    }

    // Display complete user information
    modalBody.innerHTML = `

        <img src="${user.image}" alt="${user.firstName}">

        <h2>${user.firstName} ${user.lastName}</h2>

        <p><strong>User ID:</strong> ${user.id}</p>

        <p><strong>First Name:</strong> ${user.firstName}</p>

        <p><strong>Last Name:</strong> ${user.lastName}</p>

        <p><strong>Age:</strong> ${user.age}</p>

        <p><strong>Gender:</strong> ${user.gender}</p>

        <p><strong>Email:</strong> ${user.email}</p>

        <p><strong>Phone:</strong> ${user.phone}</p>

        <p><strong>Address:</strong> ${user.address.address}</p>

        <p><strong>City:</strong> ${user.address.city}</p>

        <p><strong>State:</strong> ${user.address.state}</p>

        <p><strong>Postal Code:</strong> ${user.address.postalCode}</p>

        <p><strong>Company:</strong> ${user.company.name}</p>

        <p><strong>Department:</strong> ${user.company.department}</p>

        <p><strong>Job Title:</strong> ${user.company.title}</p>

    `;

    // Open modal
    userModal.style.display = "flex";

}


// ========================================
// STEP 19: UPDATE DASHBOARD STATISTICS
// ========================================

function updateStatistics() {

    // Total number of users
    totalUsers.textContent = allUsers.length;

    // Count male users
    const maleCount = allUsers.filter(user =>
        user.gender.toLowerCase() === "male"
    ).length;

    // Count female users
    const femaleCount = allUsers.filter(user =>
        user.gender.toLowerCase() === "female"
    ).length;

    // Display gender-wise count
    maleUsers.textContent = maleCount;

    femaleUsers.textContent = femaleCount;

}

// ========================================
// STEP 20: DEPARTMENT-WISE STATISTICS
// ========================================

function updateDepartmentStatistics() {

    // Clear previous statistics
    departmentStats.innerHTML = "";

    // Create department count object
    const departmentCounts = {};

    // Count users in each department
    allUsers.forEach(user => {

        const department = user.company.department;

        if (departmentCounts[department]) {

            departmentCounts[department]++;

        }

        else {

            departmentCounts[department] = 1;

        }

    });

    // Display department-wise count
    for (const department in departmentCounts) {

        const departmentItem = document.createElement("div");

        departmentItem.classList.add("department-item");

        departmentItem.textContent =
            `${department}: ${departmentCounts[department]} Users`;

        departmentStats.appendChild(departmentItem);

    }

}

// ========================================
// STEP 21: REFRESH BUTTON
// ========================================

refreshBtn.addEventListener("click", function() {

    fetchUsers();

});

// ========================================
// STEP 17: VIEW DETAILS EVENT
// ========================================

usersContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("view-btn")) {

        const userId = event.target.dataset.id;

        showUserDetails(userId);

    }

});

// ========================================
// STEP 18: CLOSE MODAL
// ========================================

// Close button event
closeModal.addEventListener("click", function() {

    userModal.style.display = "none";

});


// Close modal when clicking outside
userModal.addEventListener("click", function(event) {

    if (event.target === userModal) {

        userModal.style.display = "none";

    }

});


// Close modal using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        userModal.style.display = "none";

    }

});


// ========================================
// STEP 7: POPULATE DEPARTMENT DROPDOWN
// ========================================

function populateDepartments() {

    // Get unique department names
    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ];

    // Clear existing options except the first option
    departmentFilter.innerHTML =
        '<option value="all">All Departments</option>';

    // Add department options dynamically
    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);

    });

}


// ========================================
// STEP 8: GENDER FILTER
// ========================================

function filterByGender(users) {

    const selectedGender = genderFilter.value;

    if (selectedGender === "all") {
        return users;
    }

    return users.filter(user =>
        user.gender.toLowerCase() === selectedGender
    );

}


// ========================================
// STEP 9: AGE FILTER
// ========================================

function filterByAge(users) {

    const selectedAge = ageFilter.value;

    if (selectedAge === "above") {

        return users.filter(user => user.age > 30);

    }

    else if (selectedAge === "below") {

        return users.filter(user => user.age < 30);

    }

    return users;

}


// ========================================
// STEP 11: EVENT LISTENERS
// ========================================

// Search Event
searchInput.addEventListener("input", applyFilters);

// Gender Filter Event
genderFilter.addEventListener("change", applyFilters);

// Age Filter Event
ageFilter.addEventListener("change", applyFilters);

// Department Filter Event
departmentFilter.addEventListener("change", applyFilters);

// Sorting Event
sortFilter.addEventListener("change", applyFilters);

// Previous Button Event
prevBtn.addEventListener("click", previousPage);

// Next Button Event
nextBtn.addEventListener("click", nextPage);

// Initialize Dashboard
fetchUsers();

