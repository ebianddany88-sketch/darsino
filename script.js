
const searchInput = document.getElementById("searchInput");
const notesGrid = document.getElementById("notesGrid");
const emptyMessage = document.getElementById("emptyMessage");
const filters = document.querySelectorAll(".filter");
const notes = document.querySelectorAll(".note-card");

let selectedCategory = "all";

// Search and filter
function filterNotes() {

    const searchText = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    notes.forEach(note => {

        const title = note.querySelector("h3").textContent.toLowerCase();
        const description = note.querySelector("p").textContent.toLowerCase();
        const category = note.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            note.style.display = "block";
            visibleCount++;
        } else {
            note.style.display = "none";
        }

    });

    emptyMessage.hidden = visibleCount !== 0;
}

// Search input
searchInput.addEventListener("input", filterNotes);

// Category buttons
filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterNotes();

    });

});

// Initial setup
filterNotes();
