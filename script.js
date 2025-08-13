 // Get the input elements
 const nameInput = document.getElementById("name");
 const titleInput = document.getElementById("title");
 const summaryInput = document.getElementById("summary");
 const contactInput = document.getElementById("contact");
 const educationInput = document.getElementById("education");
 const skillsInput = document.getElementById("skills");
 const interestsInput = document.getElementById("interests");
 const experienceInput = document.getElementById("experience");

 // Get the preview elements
 const previewName = document.getElementById("previewName");
 const previewTitle = document.getElementById("previewTitle");
 const previewSummary = document.getElementById("previewSummary");
 const previewContact = document.getElementById("previewContact");
 const previewEducation = document.getElementById("previewEducation");
 const previewSkills = document.getElementById("previewSkills");
 const previewInterests = document.getElementById("previewInterests");
 const previewExperience = document.getElementById("previewExperience");

 // Function to save all form data to session storage
 function saveToSessionStorage() {
   const formData = {
     name: nameInput.value,
     title: titleInput.value,
     summary: summaryInput.value,
     contact: contactInput.value,
     education: educationInput.value,
     skills: skillsInput.value,
     interests: interestsInput.value,
     experience: experienceInput.value,
   };
   sessionStorage.setItem('resumeData', JSON.stringify(formData));
 }

 // Function to load data from session storage and populate fields
 function loadFromSessionStorage() {
   const savedData = sessionStorage.getItem('resumeData');
   if (savedData) {
     const formData = JSON.parse(savedData);
     nameInput.value = formData.name || "";
     titleInput.value = formData.title || "";
     summaryInput.value = formData.summary || "";
     contactInput.value = formData.contact || "";
     educationInput.value = formData.education || "";
     skillsInput.value = formData.skills || "";
     interestsInput.value = formData.interests || "";
     experienceInput.value = formData.experience || "";

     // Trigger input events to update the preview
     const event = new Event('input');
     nameInput.dispatchEvent(event);
     titleInput.dispatchEvent(event);
     summaryInput.dispatchEvent(event);
     contactInput.dispatchEvent(event);
     educationInput.dispatchEvent(event);
     skillsInput.dispatchEvent(event);
     interestsInput.dispatchEvent(event);
     experienceInput.dispatchEvent(event);
   }
 }

 // Helper function to create a comma-separated list
 function createList(inputElement, previewElement, defaultText) {
   const itemsArray = inputElement.value.split(",").map(item => item.trim()).filter(item => item !== "");
   previewElement.innerHTML = "";
   if (itemsArray.length === 0) {
     const defaultItem = document.createElement("li");
     defaultItem.textContent = defaultText;
     previewElement.appendChild(defaultItem);
   } else {
     itemsArray.forEach(item => {
       const li = document.createElement("li");
       li.className = "resume-list-item";
       li.textContent = item;
       previewElement.appendChild(li);
     });
   }
 }

 // Helper function for general text content
 function updateText(inputElement, previewElement, defaultText) {
   previewElement.textContent = inputElement.value || defaultText;
 }
 
 // Add event listeners to update the preview and save to session storage
 nameInput.addEventListener("input", () => { updateText(nameInput, previewName, "Your Name"); saveToSessionStorage(); });
 titleInput.addEventListener("input", () => { updateText(titleInput, previewTitle, "Your Title"); saveToSessionStorage(); });
 summaryInput.addEventListener("input", () => { updateText(summaryInput, previewSummary, "A short professional summary will appear here."); saveToSessionStorage(); });
 contactInput.addEventListener("input", () => { createList(contactInput, previewContact, "Contact info will appear here."); saveToSessionStorage(); });
 educationInput.addEventListener("input", () => { createList(educationInput, previewEducation, "Education will appear here."); saveToSessionStorage(); });
 skillsInput.addEventListener("input", () => { createList(skillsInput, previewSkills, "Skills will be dynamically added here."); saveToSessionStorage(); });
 interestsInput.addEventListener("input", () => { createList(interestsInput, previewInterests, "Interests will be dynamically added here."); saveToSessionStorage(); });
 experienceInput.addEventListener("input", () => { updateText(experienceInput, previewExperience, "Your professional experience will appear here. Use bullet points or paragraphs in the input field to format it."); saveToSessionStorage(); });

 // Load data when the page is loaded
 window.onload = loadFromSessionStorage;

    // This function triggers the browser's native print dialog
    function downloadPDF() {
      window.print();
    }