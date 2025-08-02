    const userButton = document.getElementById("userButton");
    const userDropdown = document.getElementById("userDropdown");
    const createUser = document.getElementById("createUser");
    const loginUser = document.getElementById("loginUser");
    const checkStatus = document.getElementById("checkStatus");
    let startbut=document.querySelector('#startbut')
    // let container=document.querySelector(".container")

    const header = document.getElementById("pageHeader");
    const mainContent = document.getElementById("mainContent");
    const userForm = document.getElementById("userForm");
    const loginForm = document.getElementById("loginForm");
    const statusForm = document.getElementById("statusForm");
    const startForm = document.getElementById("startForm");


    const formEl = document.getElementById("startFormFields");
    const levelSelect = document.getElementById("startLevel");


    userButton.addEventListener("click", () => {
      userDropdown.style.display =
        userDropdown.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", function (e) {
      if (!userButton.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.style.display = "none";
      }
    });

    createUser.addEventListener("click", (e) => {
      e.preventDefault();
      header.style.display = "none";
      mainContent.style.display = "none";
      userForm.style.display = "block";
      // loginForm.style.display = "none";
      statusForm.style.display = "none";
    });

    // loginUser.addEventListener("click", (e) => {
    //   e.preventDefault();
    //   header.style.display = "none";
    //   mainContent.style.display = "none";
    //   userForm.style.display = "none";
    //   loginForm.style.display = "block";
    //   statusForm.style.display = "none";
    // });

    checkStatus.addEventListener("click", (e) => {
      e.preventDefault();
      header.style.display = "none";
      mainContent.style.display = "none";
      userForm.style.display = "none";
    //   loginForm.style.display = "none";
      statusForm.style.display = "block";
    });
    startbut.addEventListener("click", (e) => {
      e.preventDefault();
      header.style.display = "none";
      mainContent.style.display = "none";
      userForm.style.display = "none";
      // loginForm.style.display = "none";
      statusForm.style.display = "none";
      startForm.style.display="block"
      
    });


    // ✅ Main logic: Form submission triggers level-specific function
  formEl.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent actual form submission
    const selectedLevel = levelSelect.value;

    if (selectedLevel === "level1") {
      header.style.display = "none";
      mainContent.style.display = "none";
      userForm.style.display = "none";
      loginForm.style.display = "none";
      statusForm.style.display = "none";
      startForm.style.display="none"
      
      handleLevel1();
    } else if (selectedLevel === "level2") {
      handleLevel2();
    } else if (selectedLevel === "level3") {
      handleLevel3();
    } else {
      alert("Please select a valid level");
    }
  });

  // ✅ Define the level-specific functions
//   function handleLevel1() {
//     alert("LEVEL1 function executed")

// function cloaseall(){
//     let certificate=document.querySelector('.certificate')
//       header.style.display = "none";
//       mainContent.style.display = "none";
//       userForm.style.display = "none";
//       loginForm.style.display = "none";
//       statusForm.style.display = "none";
//       certificate.style.display="block"
// }
// export function cloaseall();


  // Toggle Admin Dropdown
  document.getElementById("adminButton").addEventListener("click", function () {
    const dropdown = document.getElementById("adminDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  });

  // Hide dropdown if clicking outside
  window.addEventListener("click", function (e) {
    if (!document.getElementById("adminButton").contains(e.target)) {
      document.getElementById("adminDropdown").style.display = "none";
    }
  });


  document.getElementById("startbut").addEventListener("click", function () {
    // Hide all other sections
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("userForm").style.display = "none";
    document.getElementById("statusForm").style.display = "none";
    document.querySelector(".quiz-wrapper").style.display = "none";
    document.querySelector(".certificate").style.display = "none";

    // Show only the Start Form
    document.getElementById("startForm").style.display = "block";
  });


