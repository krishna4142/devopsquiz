//  import firebase from "https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js";
// import "https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js";
 // Firebase Config
    const firebaseConfig = {
      apiKey: "AIzaSyBDKROSvSzPwXfostKb0lpzMSonRz_CCs",
      authDomain: "exam-71dac.firebaseapp.com",
      databaseURL: "https://exam-71dac-default-rtdb.firebaseio.com",
      projectId: "exam-71dac",
      storageBucket: "exam-71dac.appspot.com",
      messagingSenderId: "277973453768",
      appId: "1:277973453768:web:deb8493289262a324ea43fd",
      measurementId: "G-8TYS2GFJED"
    };

    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    const database = firebase.database();

    // Create / Update User
    document.getElementById('registerForm').addEventListener('submit', function (e) {
      e.preventDefault();

      const usernameRaw = document.getElementById('username').value.trim();
      const username = usernameRaw.replace(/[.#$\[\]]/g, "_"); // replaces invalid chars with "_"

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const number=document.getElementById('num').value.trim();
      
      const father=document.getElementById('fathername').value.trim()
      const address=document.getElementById('address').value.trim()
      const level=['one001']
      const htnum=`DEVEPS${Math.floor(Math.random()*100)}`
      // level.push('sec342')
      

      if (username === "") {
        alert("Username is required.");
        return;
      }
      database.ref('users/' + number).once('value')
        .then((snapshot) => {
            if (snapshot.exists()) {
              alert('user was already exit')
            }
            else{
                database.ref('users/' + number).set({
                  username: username,
                  email: email,
                  password: password,
                  father:father,
                  number:number,
                  level:level,
                  htnum:htnum,
                })
                .then(() => {
                  alert(`User "${username}" saved successfully.YOUR LEVEL PASSWORD"${level[level.length-1]}"`)
                })
                .catch((error) => {
                  alert('Error: ' + error.message)
                });
              }
        })
        .catch((error) => {
            console.error("Firebase Error:", error);
            alert('Error reading user data.');
        });   
    });


//view user detailes
document.getElementById("viewuserprofile").addEventListener("click", viewUser);

function viewUser(e) {
    e.preventDefault();  // Important to prevent form refresh

    const usernameRaw = document.getElementById('viewusername').value.trim();
    const username = usernameRaw.replace(/[.#$\[\]]/g, "_");
    const number = document.getElementById('viewnum').value.trim();

    if (!username || !number) {
        alert("Please enter both username and mobile number.");
        return;
    }

    console.log("Checking Firebase for number:", number);

    database.ref('users/' + number).once('value')
        .then((snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                console.log("Firebase Data Found:", data);

                if (data.username === username && data.number === number) {
                      
                   let body=document.querySelector('.body')
                   body.classList.add('closealltabs')
                    let certificateDiv = document.querySelector('.certificate');
                    certificateDiv.innerHTML = `
                         <div class="watermark">DEVOPS WITH AWS</div>

    <div class="header">Certificate of Achievement</div>

    <h1 class="name-heading">${data.username}</h1>

    <div class="info">
      <div><strong>Name:</strong> ${data.username}</div>
      <div><strong>Father:</strong> ${data.father}</div>
      <div><strong>Number:</strong> ${data.number}</div>
      <div><strong>Email:</strong> ${data.password}</div>
      <div><strong>Address:</strong> ${data.address}</div>
      <div><strong>H.T NUMBER:</strong> ${data.htnum}</div>
      <div>
        <strong>Level Code:</strong><br>
         `
         for(let i=0;i<data.level.length;i++){

         
         certificateDiv.innerHTML+=`
         <span> Level${i+1}_ → ${data.level[i]}</span>
        <button class="copy-btn" onclick="copyText('${data.level[i]}')">Copy</button><br>`
         }
        // certificateDiv.innerHTML+=`
        // Level${data.level.length}_ → ${data.level[(data.level.length) -1]}
        // <button class="copy-btn" onclick="copyText('${data.level[(data.level.length) -1]}')">Copy</button><br>`
         certificateDiv.innerHTML+=`
      </div>
    </div>

    <div class="ribbon-badge">
      Level
      <div class="level-number">${data.level.length}</div>
    </div>

    <div class="footer">
      <button class="download-btn" onclick="generatePDF()">Download Certificate</button>
    </div>
                    `
                } else {
                    alert('Username or Mobile Number does not match.');
                }
            } else {
                alert(`User not found for number: ${number}`);
            }
        })
        .catch((error) => {
            console.error("Firebase Error:", error);
            alert('Error reading user data.');
        });
}

window.copyText = function (text) {
      const tempInput = document.createElement("input");
      document.body.appendChild(tempInput);
      tempInput.value = text;
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      alert(`Copied: ${text}`);
    }
 window.generatePDF = function () {
  const fullBody = document.body;
  const originalContent = fullBody.innerHTML;
  const invoice = document.querySelector('.certificate');

  // Only keep the certificate div for PDF
  fullBody.innerHTML = '';
  fullBody.appendChild(invoice.cloneNode(true));

  // Wait a bit for DOM to update
  setTimeout(() => {
    const opt = {
      margin: 0.5,
      filename: 'certificate.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(document.body).save().then(() => {
      // Restore original page after PDF is generated
      fullBody.innerHTML = originalContent;

      // Optional: Reload the page to re-bind events if needed
      // location.reload();
    });
  }, 300);
};





//declare all level of div blocks
    const pageHeader = document.getElementById("pageHeader");
    const mainContent = document.getElementById("mainContent");
    const userForm = document.getElementById("userForm");
    const statusForm = document.getElementById("statusForm");
    const startForm = document.getElementById("startForm");
    let container=document.querySelector('.quiz-wrapper')
    let certificate=document.querySelector('.certificate')


//user login into the exam
document.getElementById("userstartquiz").addEventListener("click", openuserquiez);
function openuserquiez(e) {
    e.preventDefault();  // Important to prevent form refresh

    const usernameRaw = document.getElementById('startUsername').value.trim();
    const username = usernameRaw.replace(/[.#$\[\]]/g, "_");
    const number = document.getElementById('startMobile').value.trim();
    const level = document.getElementById('startLevel').value.trim();
    const code = document.getElementById('levelCode').value.trim();
    let adminblock=document.getElementById('adminblock')

    if (!username || !number) {
        alert("Please enter both username and mobile number.");
        return;
    }

    console.log("Checking Firebase for number:", number);

    database.ref('users/' + number).once('value')
        .then((snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                // console.log("Firebase Data Found:", data);

                if (data.username === username && data.number === number) {
                    if(level<data.level.length){
                      if(code==data.level[level]){
                         
                            alert('ok')
                            let block=document.createElement("div")
                             block.innerHTML=`
                              //  <marquee style="color: red;">Note: You must click 'Next' within 29 seconds after selecting an option.</marquee>

                              <div class="user-details-box">
                                <p><strong>Name:</strong> <span id="spanname">${data.username}</span></p>
                                
                                <p><strong>Mobile:</strong> <span id="spannum">${data.number}</span></p>
                                <p><strong>Level Code:</strong> <span id="spancode">${data.level[level]}</span></p>
                              </div>

                            `
                            const secondH1 = container.children[1]; // Line 2
                            container.insertBefore(block, secondH1);
                            let btnq=document.getElementById('btnq')
                            btnq.value=`${level}`
                        
                        // if (level=='1') {
                        //     container.innerHTML=`
                        //        <marquee style="color: red;">Note: You must click 'Next' within 29 seconds after selecting an option.</marquee>

                        //       <div class="user-details-box">
                        //         <p><strong>Name:</strong>${data.username}</p>
                        //         <p><strong>Reg. No:</strong>${data.htnum}</p>
                        //         <p><strong>Mobile:</strong>${data.number}</p>
                        //       </div>

                        //       <button id="quiz2-btn">Start Quiz 2</button>
                        //       <div id="quiz-section">
                        //         <div id="quiz-timer">Time Left: 30s</div>
                        //         <div id="quiz-question-container"></div>
                        //         <button id="quiz-next-btn" class="quiz-btn">Next</button>
                        //       </div>
                        //     `
                        // } else{

                          
                        // }
                        // let u_name=document.getElementById('u_name').innerText=`${data.username}`
                        // let u_number=document.getElementById('u_number').innerText=`${data.htnum}`
                        // let number=document.getElementById('number').innerText=`${data.number}`
                        container.style.display="block"
                        pageHeader.style.display="none"
                        mainContent.style.display="none"
                        userForm.style.display="none"
                        statusForm.style.display="none"
                        startForm.style.display="none"
                        
                      }
                      else{alert('enter valid code')}
                    }
                    else{
                      alert('choise valid level')
                    }
                }
                else{
                  alert('plese enter valid details')
                }
              }
              else{
                alert('dose not exit')
              }
             })
        .catch((error) => {
            console.error("Firebase Error:", error);
            alert('Error reading user data.');
        });            

}



// to apdate user data and create user code
// to apdate user data and create user code
  // document.getElementById('right').addEventListener("click",nextlevel) 



window.nextlevel = function () {
   let number=document.getElementById('spannum').innerText
  let username=document.getElementById("spanname").innerText
  let code=document.getElementById('spancode')
  database.ref('users/' + number).once('value')
        .then((snapshot) => {
            if (snapshot.exists()) {
                 const data = snapshot.val();
                // console.log("Firebase Data Found:", data);
                if (data.username === username && data.number === number) {
                  if(code==data.level[data.level.length-1]){
                      let level=data.level
                      level.push(`DEV${Math.floor(Math.random()*1000)}`)
                      database.ref('users/' + number).set({
                      username: data.username,
                      email: data.email,
                      password: data.password,
                      father:data.father,
                      number:data.number,
                      level:level,
                      htnum:data.htnum,
                      })
                      .then(() => {
                        alert(`User "${username}" saved successfully completed .YOUR NEXT LEVEL PASSWORD"${level[level.length-1]}"`)
                      })
                      .catch((error) => {
                        alert('Error: ' + error.message)
                      });
                  }
                  else{
                    alert('You Are Already Completed This Level !!!!!!!')
                    container.style.display="none"
                        pageHeader.style.display="block"
                        mainContent.style.display="block"
                        userForm.style.display="none"
                        statusForm.style.display="none"
                        startForm.style.display="none"

                  }
                }
            
                else{
                  alert('enter currect details')
                }
            }
              else{
                alert('user can not be exit ')
              }

         })
        .catch((error) => {
            console.error("Firebase Error:", error);
            alert('Error reading user data.');
        });            

      }


//admin login
document.getElementById('adminLogin').addEventListener('click',viewadmin)
function viewadmin(){
  let a=document.getElementById('adminblock')
  adminblock.style.display="block"
  pageHeader.style.display="block"
  mainContent.style.display="none"
  userForm.style.display="none"
  statusForm.style.display="none"
  startForm.style.display="none"
}
let a_submit=document.getElementById('a_submit').addEventListener('click',()=>{
  let a_name=document.getElementById('a_name').value.trim()
  if(a_name=='sai'){
   alert("Admin login successful");
    // let b=document.getElementById("adminLoginForm");
    // b.style.display="block"
    showAllUsers();
  } else {
    alert("Invalid admin credentials");
  }
});
function showAllUsers() {
  const userListSection = document.getElementById("userListSection");
  const userTableBody = document.getElementById("userTableBody");
  let t_admin=document.getElementById('t_admin')
  t_admin.style.display="block"
  adminblock.style.display="none"
database.ref('users').once('value')
    .then(snapshot => {
      userTableBody.innerHTML = ''; // clear previous content
      snapshot.forEach(childSnapshot => {
        const data = childSnapshot.val();
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${data.username || ''}</td>
          <td>${data.father || ''}</td>
          <td>${data.number || ''}</td>
          <td>${data.email || ''}</td>
          <td>${data.address || ''}</td>
          <td>${data.htnum || ''}</td>
          <td>${(data.level || []).join(", ")}</td>
        `;
        userTableBody.appendChild(tr);
      });
      userListSection.style.display = "block";
    })
    .catch(error => {
      console.error("Error fetching users:", error);
      alert("Failed to fetch user data.");
    })
  }