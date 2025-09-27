const quizData = [
  // --- DAY 1: KINEMATICS ---
  {
    subject: "Day 1: Kinematics (Motion Description)",
    question:
      "Which of the following physical quantities is a VECTOR, requiring both magnitude and direction?",
    options: ["A) Distance", "B) Speed", "C) Mass", "D) Displacement"],
    answer: "D) Displacement",
    explanation:
      "Displacement ($Delta d$) is defined as a vector, representing the change in position relative to a reference frame, and must include direction. Distance is a scalar, only having magnitude [1].",
    citation: "[1]",
  },
  {
    subject: "Day 1: Kinematics (Motion Description)",
    question:
      "For an object undergoing one-dimensional motion, what physical quantity is represented by the slope of a position vs. time graph?",
    options: ["A) Acceleration", "B) Velocity", "C) Mass", "D) Distance"],
    answer: "B) Velocity",
    explanation:
      "The slope of a position ($d$) vs. time ($t$) graph is $Delta d / Delta t$, which is the rate of change of displacement, or velocity ($v$) [2].",
    citation: "[2]",
  },
  {
    subject: "Day 1: Kinematics (Motion Description)",
    question:
      "What is the acceleration experienced by any object moving only under the influence of gravity (freefall), ignoring air resistance?",
    options: [
      "A) It is zero at the peak of the trajectory.",
      "B) $9.80 , m/s^2$ downwards.",
      "C) It depends on the object's mass.",
      "D) Varies inversely with height.",
    ],
    answer: "B) $9.80 , m/s^2$ downwards.",
    explanation:
      "Free fall is when an object is moving only under the influence of gravity. Any object thrown up, down, or dropped has this constant acceleration: $g = mathbf{9.80 , m/s^2}$ down [3].",
  },
  // --- DAY 2: DYNAMICS ---
  {
    subject: "Day 2: Dynamics (Forces and Newton’s Laws)",
    question:
      "According to Newton's First Law (Law of Inertia), what is 'mass' a measure of?",
    options: [
      "A) Weight",
      "B) Acceleration",
      "C) Inertia",
      "D) Force magnitude",
    ],
    answer: "C) Inertia",
    explanation:
      "Inertia is the property of objects to remain in constant motion or rest. Mass is explicitly defined as the **measure of inertia** [4].",
    citation: "[4]",
  },
  {
    subject: "Day 2: Dynamics (Forces and Newton’s Laws)",
    question:
      "A football player (Al) exerts a 1500 N force on an opposing player (Bob). According to Newton's Third Law, what is the magnitude of the force Bob exerts back on Al?",
    options: [
      "A) 0 N",
      "B) Greater than 1500 N",
      "C) Less than 1500 N",
      "D) 1500 N",
    ],
    answer: "D) 1500 N",
    explanation:
      "Newton’s Third Law dictates that every force has an **equal in magnitude** and opposite in direction reaction force [5, 6]. The force on Al is 1500 N [6].",
    citation: "[5, 6]",
  },
  {
    subject: "Day 2: Dynamics (Forces and Newton’s Laws)",
    question:
      "How is kinetic friction ($f_k$) generally related to static friction ($f_s$)?",
    options: [
      "A) Kinetic friction is always greater than static friction.",
      "B) Kinetic friction cancels out applied force until it gets too big.",
      "C) Kinetic friction is usually less than static friction.",
      "D) They are always equal.",
    ],
    answer: "C) Kinetic friction is usually less than static friction.",
    explanation:
      "Static friction keeps things from moving, while kinetic friction occurs once motion happens. Kinetic friction ($f_k$) is usually less than static friction ($f_s$) [7].",
  },
  // --- DAY 3: WORK, ENERGY, POWER ---
  {
    subject: "Day 3: Work, Energy, and Power",
    question:
      "A student carries a heavy backpack (force applied upward) 100 meters horizontally down a hall. How much work is the student doing on the backpack?",
    options: [
      "A) A large positive amount, because force and distance are large.",
      "B) Zero work (0 J).",
      "C) A negative amount of work.",
      "D) Work equals potential energy change.",
    ],
    answer: "B) Zero work (0 J).",
    explanation:
      "Work is calculated as $W = Fd cos \theta$. Since the force (lifting) is vertical and the displacement (walking) is horizontal, $\theta = 90^circ$. Because $cos 90^circ = 0$, the work done is 0 J [8].",
  },
  {
    subject: "Day 3: Work, Energy, and Power",
    question:
      "What is the correct formula for Kinetic Energy ($KE$), the energy due to motion?",
    options: [
      "A) $KE = mgh$",
      "B) $KE = Fd$",
      "C) $KE = \frac{1}{2}mv^2$",
      "D) $KE = \frac{W}{t}$",
    ],
    answer: "C) $KE = \frac{1}{2}mv^2$",
    explanation:
      "Kinetic Energy is the energy due to motion, and its formula is $mathbf{KE = \frac{1}{2}mv^2}$ [9].",
  },
  // --- DAY 4: ROTATIONAL MECHANICS ---
  {
    subject: "Day 4: Rotational Mechanics (UCM and Torque)",
    question:
      "When an object is undergoing Uniform Circular Motion (UCM), where does the Centripetal Acceleration ($a_C$) vector always point?",
    options: [
      "A) Tangent to the circle (in the direction of velocity).",
      "B) Away from the center of the circle.",
      "C) Towards the center of the circle.",
      "D) In the direction of the gravitational force.",
    ],
    answer: "C) Towards the center of the circle.",
    explanation:
      "Centripetal acceleration ($a_C$) is always pointing **towards the center** of the circle [10]. If the force causing this acceleration were removed, the object would travel in a straight line tangent to the circle [10].",
  },
  {
    subject: "Day 4: Rotational Mechanics (UCM and Torque)",
    question:
      "Torque ($\tau$) is maximized when the force is applied at what angle relative to the radius (lever arm)?",
    options: ["A) $0^circ$", "B) $30^circ$", "C) $90^circ$", "D) $180^circ$"],
    answer: "C) $90^circ$",
    explanation:
      "Torque is calculated by $\tau = r F sin \theta$. Since $sin 90^circ = 1$ (the maximum value), maximum torque occurs when the force is perpendicular to the lever arm [11].",
  },
  // --- DAY 5: MOMENTUM & COLLISIONS ---
  {
    subject: "Day 5: Momentum and Collisions",
    question:
      "Crash safety features (like airbags or crumple zones) save lives by achieving what relationship, given that the change in momentum is constant?",
    options: [
      "A) Decreasing the time of collision, which increases the force.",
      "B) Increasing the time of collision, which decreases the average force.",
      "C) Increasing the mass, which decreases the acceleration.",
      "D) Decreasing the final velocity ($v_f$).",
    ],
    answer:
      "B) Increasing the time of collision, which decreases the average force.",
    explanation:
      "The Impulse-Momentum Theorem is $FDelta t = p_f - p_0$. If the change in momentum ($p_f - p_0$) is constant, increasing the time of collision ($Delta t$) must decrease the average force ($F$). Crumple zones and airbags increase the time of the collision [12].",
    citation: "[12]",
  },
  {
    subject: "Day 5: Momentum and Collisions",
    question: "What defines a 'Completely Inelastic Collision'?",
    options: [
      "A) Kinetic energy is conserved.",
      "B) Momentum is not conserved.",
      "C) The objects stick together after the collision.",
      "D) The collision involves subatomic particles.",
    ],
    answer: "C) The objects stick together after the collision.",
    explanation:
      "Collisions where kinetic energy is not conserved are inelastic. A **completely inelastic collision** is specifically defined as the state where the colliding objects stick together [13].",
  },
  // --- DAY 6: WAVES AND SOUND ---
  {
    subject: "Day 6: Waves and Sound",
    question:
      "Sound waves are characterized by the molecular disturbance and the direction of wave travel being parallel. This means sound is classified as what type of wave?",
    options: [
      "A) Transverse wave",
      "B) Standing wave",
      "C) Longitudinal wave",
      "D) Electromagnetic wave",
    ],
    answer: "C) Longitudinal wave",
    explanation:
      "Sound is a **longitudinal wave**, meaning the disturbance (compression/rarefaction) and the direction of wave travel are parallel [14].",
    citation: "[14]",
  },
  {
    subject: "Day 6: Waves and Sound",
    question:
      "Due to the Doppler effect, when a sound source (like a siren) moves toward a stationary observer, what happens to the pitch heard by the observer?",
    options: [
      "A) The pitch drops (lower frequency).",
      "B) The pitch remains constant.",
      "C) The pitch increases (higher frequency).",
      "D) The speed of the sound wave decreases.",
    ],
    answer: "C) The pitch increases (higher frequency).",
    explanation:
      "When the source is approaching, the sound waves are closer together (compressed), resulting in a **higher frequency** which the brain interprets as a higher pitch [15]. This uses the sign rule in the Doppler formula ($f_o = f_s (\frac{v_w pm v_o}{v_w mp v_s})$) [16].",
  },
  // --- DAY 7: ELECTRICITY ---
  {
    subject: "Day 7: Electricity and Circuits",
    question:
      "In a circuit wired in PARALLEL, which property is the same across all individual devices (resistors)?",
    options: [
      "A) Current (I)",
      "B) Resistance (R)",
      "C) Voltage (V)",
      "D) Total Power (P)",
    ],
    answer: "C) Voltage (V)",
    explanation:
      "In parallel wiring (typical house wiring), the devices are wired across separate branches, meaning they share the same starting and ending electric potential, so the **voltage ($V$) is the same** across several devices [17].",
  },
];

// --- JAVASCRIPT FUNCTIONS ---

function loadQuiz() {
  const quizContainer = document.getElementById("quiz-container");
  const submitBtn = document.getElementById("submit-btn");
  quizContainer.innerHTML = "";

  quizData.forEach((q, index) => {
    const block = document.createElement("div");
    block.className = "question-block";
    block.innerHTML = `
            <h3>${index + 1}. ${q.subject}</h3>
            <p>${q.question}</p>
            <div class="options">
                ${q.options
                  .map(
                    (option, i) => `
                    <label>
                        <input type="radio" name="q${index}" value="${option}">
                        ${option}
                    </label>
                `
                  )
                  .join("")}
            </div>
        `;
    quizContainer.appendChild(block);
  });

  submitBtn.style.display = "block";
}

function submitQuiz() {
  let score = 0;
  const notesContent = document.getElementById("notes-content");
  const resultsDiv = document.getElementById("results");
  const scoreDisplay = document.getElementById("score-display");
  const totalQuestions = quizData.length;

  // Clear previous dynamic notes, but keep the initial warning note
  notesContent.innerHTML =
    document.querySelector(".note-item.warning").outerHTML;

  quizData.forEach((q, index) => {
    const selectedOption = document.querySelector(
      `input[name="q${index}"]:checked`
    );
    let userAnswer = null;
    let isCorrect = false;

    if (selectedOption) {
      userAnswer = selectedOption.value;
      if (userAnswer === q.answer) {
        score++;
        isCorrect = true;
      }
    }

    // Display detailed explanation/notes
    const noteItem = document.createElement("div");
    noteItem.className = "note-item" + (isCorrect ? " correct" : "");

    let feedback = `
            <h3>Question ${index + 1}. ${q.subject}</h3>
            <p><strong>Question:</strong> ${q.question}</p>
            <p><span class="correct-answer">Correct Answer:</span> ${
              q.answer
            }</p>
            <p><strong>Your Answer:</strong> ${
              userAnswer
                ? `<span class="user-answer ${
                    isCorrect ? "" : "incorrect"
                  }">${userAnswer}</span>`
                : "— Not answered —"
            }</p>
            <p><strong>Detailed Explanation:</strong> ${
              q.explanation
            } <span class="citation">(${q.citation})</span></p>
        `;

    noteItem.innerHTML = feedback;
    notesContent.appendChild(noteItem);
  });

  // Display results
  scoreDisplay.textContent = `You scored ${score} out of ${totalQuestions} (${(
    (score / totalQuestions) *
    100
  ).toFixed(0)}%).`;
  resultsDiv.style.display = "block";

  // Scroll to results
  resultsDiv.scrollIntoView({ behavior: "smooth" });
}

// Initialize the quiz when the page loads
window.onload = loadQuiz;
