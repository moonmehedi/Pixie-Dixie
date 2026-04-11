const doctors = [
  {
    id: 1,
    name: "Dr. Fathima Ashraf",
    specialty: "Psychiatrist",
    image: "https://thumbs.dreamstime.com/b/young-indian-female-doctor-showing-thumbs-up-white-background-62407006.jpg",
    summary: "Specializes in neurodevelopmental assessments and early diagnosis of learning difficulties.",
    description: "Dr. Sarah Jenkins is a board-certified child and adolescent psychiatrist with over 15 years of experience. She focuses on providing comprehensive developmental evaluations for children showing early signs of dyslexia, ADHD, and related learning differences. Her approach is compassionate and evidence-based, working closely with families to create supportive care plans.",
    location: "Sunrise Clinic, Room 3B\n120 Healthway Drive",
    availability: "Mon, Wed, Fri (9:00 AM - 4:00 PM)",
    contact: { phone: "(555) 123-4567", email: "dr.jenkins@pixiecare.com" }
  },
  {
    id: 2,
    name: "Dr. Mehedi Hasan",
    specialty: "Psychologist",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq5I-xyHmfagI7xxmo2A-3-RS4vIKMgKaVMg&s",
    summary: "Expert in cognitive behavioral therapy and supporting emotional regulation in dyslexic children.",
    description: "Dr. Marcus Chen is a child psychologist dedicated to helping children navigate the emotional challenges often associated with reading and learning struggles. He integrates play therapy with cognitive behavioral techniques to build self-esteem and resilience in neurodivergent learners.",
    location: "Wellness Center, Suite 10\n450 Maple Avenue",
    availability: "Tue, Thu (10:00 AM - 6:00 PM)",
    contact: { phone: "(555) 987-6543", email: "m.chen@pixiecare.com" }
  },
  {
    id: 3,
    name: " Sadia Jahan Moon, SLP",
    specialty: "Speech Delay",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3RP_GlGjVoq7Zjn4AdmSgsqUgLgcPYuysbw&s",
    summary: "Speech-Language Pathologist focusing on phonological processing and articulation.",
    description: "Emma Watson is an expert Speech-Language Pathologist who helps children breakdown words into sounds (phonological processing) to mitigate the underlying causes of reading struggles. She uses highly interactive games and verbal exercises to strengthen the brain's temporo-parietal region functions.",
    location: "Children's Therapy Hub\n88 Bright Street",
    availability: "Mon - Thu (8:00 AM - 3:00 PM)",
    contact: { phone: "(555) 246-8101", email: "emma.slp@pixiecare.com" }
  },
  {
    id: 4,
    name: "Fahim Shikder, OT",
    specialty: "Writing Issues",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv4RpoDeUN7w5SEok4cJdSI1Z1f8fRD5ryog&s",
    summary: "Occupational Therapist helping kids with dysgraphia and fine motor skill development.",
    description: "David Ross is a certified occupational therapist assisting children who struggle with phoneme-grapheme mapping, spelling inconsistencies, and letter reversals (like b/d). He provides tactile and engaging therapeutic exercises to improve writing fluency and reduce academic exhaustion.",
    location: "Milestone Clinic\n210 Cedar Blvd",
    availability: "Wed, Fri, Sat (9:00 AM - 1:00 PM)",
    contact: { phone: "(555) 369-1472", email: "d.ross@pixiecare.com" }
  }
];

// Expose to global scope for the profile page
window.doctorsData = doctors;

document.addEventListener("DOMContentLoaded", () => {
  const doctorList = document.getElementById("doctor-list");
  
  if (doctorList) {
    const renderDoctors = (filter) => {
      doctorList.innerHTML = "";
      const filtered = filter === "all" ? doctors : doctors.filter(d => d.specialty === filter);
      
      filtered.forEach(doc => {
        const badgeClass = `badge--${doc.specialty.replace(' ', '-').toLowerCase()}`;
        const card = document.createElement("article");
        card.className = "doctor-card";
        card.innerHTML = `
          <div class="card-image-wrap">
            <img src="${doc.image}" alt="${doc.name}" loading="lazy">
          </div>
          <div class="card-content">
            <h3>${doc.name}</h3>
            <span class="badge ${badgeClass}">${doc.specialty}</span>
            <p>${doc.summary}</p>
            <a href="profile.html?id=${doc.id}" class="primary-button">View Profile</a>
          </div>
        `;
        doctorList.appendChild(card);
      });
    };

    renderDoctors("all");

    // Filter logic
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        filterBtns.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        renderDoctors(e.target.getAttribute("data-filter"));
      });
    });
  }
});