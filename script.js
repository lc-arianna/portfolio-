const darkModeButton = document.getElementById("darkModeButton");
const projectContainer = document.getElementById("projectContainer");
const filterButtons = document.querySelectorAll(".filter-button");

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const charCounter = document.getElementById("charCounter");
const thankYou = document.getElementById("thankYou");

const projects = [
  {
    title: "Decidesh",
    description: "Online website that helps users pick what to eat, with the intention of cutting down on choosing time",
    category: "Business",
    image: "decidesh.jpeg",
    skills: ["HTML", "CSS", "Database", "Business"]
  },
  {
    title: "Arianna's Travel Website",
    description: "Personally created website to display my own travel goals featuring 3 different countries with information on their own dishes and landmarks",
    category: "Web",
    image: "travels.jpeg",
    skills: ["HTML", "CSS", "Responsive design"]
  },
  {
    title: "Excel",
    description: "Analyze multiple spread sheets and clean up the data. Data must be formatted for easy review, organized, and then stored into manually tracked spread sheets away from raw data reports.",
    category: "Data",
    image: "excel.jpg",
    skills: ["Excel", "Data cleaning", "Charts"]
  },
  {
    title: "WDS Laundry Service",
    description: "Created as an online laundry service such as NimNim for example. Complete with online ordering, customer contact service, and online database",
    category: "Business",
    image: "wdslaundry.jpeg",
    skills: ["HTML", "Database", "Business", "CSS"]
  }
];

// FR1 Dark mode toggle
// Event: click
// Toggles the dark class on the body and updates the button text.
function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark");
  darkModeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

darkModeButton.addEventListener("click", toggleDarkMode);

// FR2 Projects built from an array
// Event: none (runs when the page loads)
// Builds one card per project object and adds the cards to the container.
function renderProjects(projectList) {
  projectContainer.textContent = "";

  for (const project of projectList) {
    let showingSkills = false;

    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Preview image for ${project.title}`;
    image.width = 320;
    image.height = 180;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = project.category;

    const description = document.createElement("p");
    description.textContent = project.description;

    const skillsButton = document.createElement("button");
    skillsButton.type = "button";
    skillsButton.textContent = "Technical Skills";

    // FR5 Technical Skills button on each project card
    // Event: click
    // Swaps the card text between the description and the skills line.
    skillsButton.addEventListener("click", () => {
      if (showingSkills) {
        description.textContent = project.description;
        skillsButton.textContent = "Technical Skills";
      } else {
        description.textContent =
          `Technical Skills: ${project.skills.join(", ")}`;
        skillsButton.textContent = "Description";
      }

      showingSkills = !showingSkills;
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(tag);
    card.appendChild(description);
    card.appendChild(skillsButton);

    projectContainer.appendChild(card);
  }
}

renderProjects(projects);

// FR3 Category filter buttons
// Event: click
// Shows only projects in the chosen category and marks the button active.
filterButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const category = event.target.dataset.category;

    const filteredProjects = category === "all"
      ? projects
      : projects.filter(
          (project) => project.category === category
        );

    renderProjects(filteredProjects);

    filterButtons.forEach((otherButton) => {
      otherButton.classList.remove("active");
    });

    event.target.classList.add("active");
  });
});

// FR4 Contact form validation and live counter (counter part)
// Event: input
// Updates the character counter on every keystroke.
function updateCounter() {
  charCounter.textContent =
    `${messageInput.value.length}/200`;
}

messageInput.addEventListener("input", updateCounter);

// FR4 Contact form validation and live counter (validation part)
// Event: submit
// Checks each field, shows red errors on the page, or shows a thank-you message.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  const atIndex = email.indexOf("@");

  if (atIndex < 1 || email.indexOf(".", atIndex) === -1) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 20) {
    messageError.textContent = "Your message must be at least 20 characters.";
    isValid = false;
  }

  if (isValid) {
    contactForm.classList.add("hidden");
    thankYou.textContent = `Thank you, ${name}! Your message has been received.`;
    thankYou.classList.remove("hidden");
  }
});

// Footer year
// Event: none
// Fills in the current year in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();
