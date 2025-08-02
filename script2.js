 
const questions = [
      'Shreya is considering different types of cloud services for her startup. She learns about a type of cloud that is managed by a third-party provider and shared among multiple customers. What type of cloud is she looking into?',
      'Which service model provides virtual machine and storage but leaves OS and apps to user?',
      'Which of the following is NOT a cloud deployment model?',
      'Which cloud provider is known for services like EC2, S3, and Lambda?',
      'How many Availability Zones does each AWS region typically contain?',
      'AWS recommends placing resources in multiple Availability Zones for what reason?',
      'What is an AWS region?'
    ];

    const options = [
      ['Public cloud', 'Community Cloud', 'Hybrid Cloud', 'Private Cloud'],
      ['Database as a service(DBaaS)', 'Software as a service (SaaS)', 'Platform as a service (PaaS)', 'Infrastructure as a service (IaS)'],
      ['Hybrid cloud', 'on-premises', 'Public cloud', 'Private cloud'],
      ['Amazon Web Services (AWS)', 'IBM Cloud', 'Microsoft Azure', 'Google Cloud Platform (GCP)'],
      ['3 to 4 Availability Zones per region', '1 to 3 Availability Zones per region', '5 to 10 Availability Zones per region', 'Typically 2 to 6 Availability Zones per region'],
      ['To improve network latency', 'To reduce operational costs', 'To enhance fault tolerance and availability', 'To simplify resource management'],
      ['A collection of services in a single data center', 'A virtual machine instance in the Cloud', 'A type of AWS services for data storage', 'An AWS region is a geographical area containing multiple Availability Zones']
    ];

    const correctAnswers = {
      q1: 'Public cloud',
      q2: 'Infrastructure as a service (IaS)',
      q3: 'on-premises',
      q4: 'Amazon Web Services (AWS)',
      q5: 'Typically 2 to 6 Availability Zones per region',
      q6: 'To enhance fault tolerance and availability',
      q7: 'An AWS region is a geographical area containing multiple Availability Zones'
    };

    let currentQuestion = 0;
    let userAnswers = [];
    let timer;

    const questionContainer = document.getElementById('quiz-question-container');
    const resultPopup = document.getElementById('quiz-result-popup');
    const timerDisplay = document.getElementById('quiz-timer');
    const nextBtn = document.getElementById('quiz-next-btn');
    const quizSection = document.getElementById('quiz-section');
    const startBtn = document.getElementById('quiz-start-btn');

    document.getElementById('quiz-start-btn').onclick = () => {
      alert('ggggggggg')
      startBtn.style.display = "none";
      quizSection.style.display = 'block';
      showQuestion(currentQuestion);
    };

    function startTimer() {
      let timeLeft = 30;
      timerDisplay.innerText = `Time Left: ${timeLeft}s`;
      timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = `Time Left: ${timeLeft}s`;
        if (timeLeft === 0) {
          clearInterval(timer);
          userAnswers.push(null);
          showNextQuestion();
        }
      }, 1000);
    }

    function showQuestion(index) {
      clearInterval(timer);
      questionContainer.innerHTML = '';

      const questionCard = document.createElement('div');
      questionCard.className = 'question-box';

      const questionText = document.createElement('div');
      questionText.className = 'question-text';
      questionText.textContent = `${index + 1}) ${questions[index]}`;
      questionCard.appendChild(questionText);

      const optionList = document.createElement('div');
      optionList.className = 'option-list';

      options[index].forEach(option => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.className = 'option-radio';
        radio.name = `q${index + 1}`;
        radio.value = option;

        const label = document.createElement('span');
        label.textContent = option;

        optionItem.appendChild(radio);
        optionItem.appendChild(label);
        optionList.appendChild(optionItem);
      });

      questionCard.appendChild(optionList);
      questionContainer.appendChild(questionCard);
      nextBtn.style.display = 'block';
      startTimer();
    }

    nextBtn.onclick = () => {
      const selected = document.querySelector(`input[name="q${currentQuestion + 1}"]:checked`);
      clearInterval(timer);
      userAnswers.push(selected ? selected.value : null);
      showNextQuestion();
    };

    function showNextQuestion() {
      currentQuestion++;
      if (currentQuestion < questions.length) {
        showQuestion(currentQuestion);
      } else {
        finishQuiz();
      }
    }

    function finishQuiz() {
      questionContainer.innerHTML = '';
      nextBtn.style.display = 'none';
      timerDisplay.style.display = 'none';

      let correct = 0;
      Object.keys(correctAnswers).forEach((key, i) => {
        if (userAnswers[i] === correctAnswers[key]) correct++;
      });

      // resultPopup.innerHTML = `
      //   <div style="text-align:center">
      //     <p><strong>Reg. No:</strong> 234567</p>
      //     <p><strong>Score:</strong> ${correct} out of ${questions.length}</p>
      //     <p>
      //       ${correct >= 1
      //         ? '<button class="quiz-btn">✅ <p class="animated-button" style="background-color: #28a745; color: white;" onclick="nextlevel()"> click to rlrgible next level</p></button>'
      //         : '<button class="quiz-btn">❌  <p class="animated-button" style="background-color: #dc3545; color: white;">Not Eligible for Next level</p></button>'}
      //     </p>
      //   </div>`;
      let u_name=document.getElementById('u_name').innerText
      let u_number=document.getElementById('u_number').innerText
      document.getElementById('reg').innerText=u_name
      document.getElementById('score').innerText=`${correct} out of ${questions.length}`
      let rignt=document.getElementById('rignt')
      let wrong=document.getElementById('wrong')
      if(correct>=1){
        wrong.style.display="none"
      }
      else{
        rignt.style.display="none"
      }
      resultPopup.style.display = 'block';
    }



 