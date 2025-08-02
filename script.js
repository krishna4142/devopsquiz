const questionsL1 = [
      'Shreya is considering different types of cloud services for her startup...?',
      'Which service model provides virtual machine and storage but leaves OS and apps to user?',
      'Which of the following is NOT a cloud deployment model?',
      'Which cloud provider is known for services like EC2, S3, and Lambda?',
      'How many Availability Zones does each AWS region typically contain?',
      'AWS recommends placing resources in multiple Availability Zones for what reason?',
      'What is an AWS region?'
    ];

    const optionsL1 = [
      ['Public cloud', 'Community Cloud', 'Hybrid Cloud', 'Private Cloud'],
      ['Database as a service(DBaaS)', 'Software as a service (SaaS)', 'Platform as a service (PaaS)', 'Infrastructure as a service (IaS)'],
      ['Hybrid cloud', 'on-premises', 'Public cloud', 'Private cloud'],
      ['Amazon Web Services (AWS)', 'IBM Cloud', 'Microsoft Azure', 'Google Cloud Platform (GCP)'],
      ['3 to 4', '1 to 3', '5 to 10', 'Typically 2 to 6 Availability Zones per region'],
      ['To improve latency', 'To reduce costs', 'To enhance fault tolerance and availability', 'To simplify management'],
      ['A single data center', 'A virtual machine', 'A type of AWS service', 'An AWS region is a geographical area containing multiple Availability Zones']
    ];

    const answersL1 = [
      'Public cloud',
      'Infrastructure as a service (IaS)',
      'on-premises',
      'Amazon Web Services (AWS)',
      'Typically 2 to 6 Availability Zones per region',
      'To enhance fault tolerance and availability',
      'An AWS region is a geographical area containing multiple Availability Zones'
    ];

    const questionsL2 = [
      'Which best describes Region and Availability Zones?',
      'What is an EC2 instance?',
      'What does HTTP stand for?',
      'Which protocol is used to access Windows EC2?',
      'Purpose of key pair in EC2?',
      'Command to connect to Linux EC2?',
      'Port for SSH?',
      'Port for RDP?',
      'What is a Security Group?',
      'What does .pem stand for?',
      'What does .ppk stand for?',
      'Key file used by PuTTY?',
      'Key file used by OpenSSH?',
      'Tool to convert .pem to .ppk?',
      'Key file AWS gives by default?'
    ];

    const optionsL2 = [
      ['One region has only one AZ', 'AZ belongs to many regions', 'One region has multiple AZs', 'They are the same'],
      ['Billing service', 'Virtual server', 'Database engine', 'DNS server'],
      ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hosting Transfer Text Protocol', 'HyperText Transaction Process'],
      ['SSH', 'FTP', 'HTTP', 'RDP'],
      ['To transfer costs', 'To manage DNS', 'To store backup', 'To securely connect via SSH'],
      ['connect-ec2', 'rdp', 'ssh -i <key>.pem ec2-user@<ip>', 'aws-cli login'],
      ['80', '22', '23', '21'],
      ['8080', '3389', '22', '443'],
      ['IAM user group', 'Key pair collection', 'Billing group', 'Virtual firewall'],
      ['Personal Email Message', 'Public Encrypted Method', 'Private Enhanced Mail', 'Private Electronic Mail'],
      ['PuTTY Key Pair', 'Public Key Format', 'PuTTY Private Key', 'Private Key Protocol'],
      ['PPK file', 'PEM file', 'SSH key file', 'CRT file'],
      ['DER format', 'JKS format', 'TXT file', 'PEM format'],
      ['PuTTYgen', 'FileZilla', 'WinSP', 'OpenSSL'],
      ['SSH key', 'Password file', 'Key pair', 'Access token']
    ];

    const answersL2 = [
      'One region has multiple AZs',
      'Virtual server',
      'HyperText Transfer Protocol',
      'RDP',
      'To securely connect via SSH',
      'ssh -i <key>.pem ec2-user@<ip>',
      '22',
      '3389',
      'Virtual firewall',
      'Private Enhanced Mail',
      'PuTTY Private Key',
      'PPK file',
      'PEM format',
      'PuTTYgen',
      'Key pair'
    ];

    const questionsL4=[
      ''
    ]
     const optionsL4 = [
      []
     ]

     const answersL4 = [

     ]

     const questionsL5=[
      'which command will display the contents of file1.txt and file2.txt together',
      'what is the pupose of cat > newfile.txt?',
      'which option with cat shows line numbers?',
      'what does cat -E file.txt shows',
      'what is the output of cat file1.txt >> file2.txt?',
      'what does the touc command do in Linux?',
      'Ria is working on her project and wants to ensure that the file file1.txt is up to date . What does the command touch file1.txt if the file already exists?',
      'what is the result of file{1..3}.txt?',
      'What does the option -a in ls -a do?',
      'what does ls -lh do?'
    ]
     const optionsL5 = [
      ['cat file1.txt file2.txt','display file1.txt file2.txt','cat file2.txt','cat file1.txt'],
      ['to display the contents of a file','to copy a file to a new location','to delete on existing file','to create a new file and input text into it'],
      ['cat -p','cat --number','cat -l','cat -n'],
      ['outputs the file size bytes','Displays file contents with line numbers','Displays file contents with line ending marcked by $','Shows file metadata and permissions'],
      ['file1.txt is displayed on the screen','the contents of file1.txt are appeding to file2.txt','file1.txt is overwritten be file2.txt','file2.txt is deleted'],
      ['the touch command deletes files ','the touch command create on empty file','the touch command compresses files','the touch command changes file permissions'],
      ['it deletes file1.txt','it create a new file named file1.txt','it moves file1.txt to a different directory. ','it updates the lase modified timestamp of file1.txt'],
      ['file1.txt file2.txt file3.txt','file2.txt file3.txt','file2.txt','file3.txt'],
      ["The -a option in 'ls' shows file sizes only.","The -a option in 'ls' sort files by date.","The -a option 'ls' lists all files include hidden ones.","The -a option 'ls' display file permissions"],
      ['Deletes files and directories permonently','Shows file permossions without sizes','Lists files and directories with detailed, human-readable sizes.','Display only hidden files']
     ]

     const answersL5 = [
      'cat file1.txt file2.txt',
      'to create a new file and input text into it',
      'cat -n',
      'Displays file contents with line ending marcked by $',
      'the contents of file1.txt are appeding to file2.txt',
      'the touch command create on empty file',
      'it updates the lase modified timestamp of file1.txt',
      'file1.txt file2.txt file3.txt',
      "The -a option 'ls' lists all files include hidden ones.",
      'Lists files and directories with detailed, human-readable sizes.'
     ]
    let currentLevel = 1;
    let currentIndex = 0;
    let score = 0;
    let selectedQuestions = [];
    let selectedOptions = [];
    let selectedAnswers = [];
    let timer;
    let timeLeft = 300; // 5 minutes in seconds


    let container=document.querySelector('.quiz-wrapper')


    function startExam() {
      const level =document.querySelector('#btnq');
       alert(level.value)
      currentLevel = document;
      currentIndex = 0;
      score = 0;
      // level.style.display="none"
      level.remove()
      if (level === '0') {
        selectedQuestions = questionsL1;
        selectedOptions = optionsL1;
        selectedAnswers = answersL1;
      } else if(level=='1') {
        selectedQuestions = questionsL2;
        selectedOptions = optionsL2;
        selectedAnswers = answersL2;
      }
      else if(level=='4'){
        selectedQuestions = questionsL5;
        selectedOptions = optionsL5;
        selectedAnswers = answersL5;
      }
      else{}
      document.getElementById('exam-container').classList.remove('hidden');
      document.getElementById('result').classList.add('hidden');
      showQuestion();
      startTimer();
    }

    function showQuestion() {
      const box = document.getElementById('question-box');
      box.innerHTML = `<div class="question-box">
        <p><strong>Q${currentIndex + 1}:</strong> ${selectedQuestions[currentIndex]}</p>
        ${selectedOptions[currentIndex].map(opt => `<div class="option"><input type="radio" name="option" value="${opt}" /> ${opt}</div>`).join('')}
      </div>`;
    }

    function nextQuestion() {
      const selected = document.querySelector('input[name="option"]:checked');
      if (!selected) {
        alert('Please select an answer.');
        return;
      }
      if (selected.value === selectedAnswers[currentIndex]) {
        score++;
      }
      currentIndex++;
      if (currentIndex < selectedQuestions.length) {
        showQuestion();
      } else {
        clearInterval(timer);
        showResult();
      }
    }

    function showResult() {
      const result = document.getElementById('result');
      result.classList.remove('hidden');
      document.getElementById('exam-container').classList.add('hidden');
      const percentage = (score / selectedQuestions.length) * 100;
      result.innerHTML += `<h3>Your Score: ${score} / ${selectedQuestions.length}</h3>
        <p>Percentage: ${percentage.toFixed(2)}%</p>`;
        if(score>=[selectedQuestions.length-2]){
          // result.innerHTML+='<button class="quiz-btn">✅ Eligible for Next Round</button>'
          // let right=document.getElementById('right').style.display="block"
          // let block=document.createElement("div")
          //                    block.innerHTML='<button class="quiz-btn" id="right" onclick="nextlevel()">✅ Must Be Click This Button</button>'
          // result.appendChild(block)
        }
        else{
          result.innerHTML+='<button class="quiz-btn">❌ Not Eligible for Next Round</button>'
        }
    }

    function startTimer() {
      timeLeft = 300;
      updateTimerDisplay();
      timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
          clearInterval(timer);
          alert('Time is up! Submitting your answers.');
          showResult();
        }
        updateTimerDisplay();
      }, 1000);
    }

    function updateTimerDisplay() {
      const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
      const seconds = String(timeLeft % 60).padStart(2, '0');
      document.getElementById('timer').innerText = `Time Left: ${minutes}:${seconds}`;
    }