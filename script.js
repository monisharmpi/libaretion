function updateDateTime() {
  const now = new Date();
  const year = document.getElementById("currentYear");
  const dateTime = document.getElementById("liveDateTime");

  if (year) year.textContent = now.getFullYear();
  if (dateTime) dateTime.textContent = now.toLocaleString();
}
updateDateTime();
setInterval(updateDateTime, 1000);


const documentType = document.getElementById("documentType");
const documentSearch = document.getElementById("documentSearch");

function filterDocuments() {
  const cards = document.querySelectorAll(".document-item");
  const selectedType = documentType ? documentType.value : "all";
  const searchText = documentSearch ? documentSearch.value.toLowerCase() : "";
  let visibleCount = 0;

  cards.forEach(function (card) {
    const matchesType = selectedType === "all" || card.dataset.type === selectedType;
    const matchesText = card.textContent.toLowerCase().includes(searchText);
    if (matchesType && matchesText) {
      card.classList.remove("d-none");
      visibleCount++;
    } else {
      card.classList.add("d-none");
    }
  });

  const noResults = document.getElementById("noDocuments");
  if (noResults) noResults.classList.toggle("d-none", visibleCount !== 0);
}
if (documentType) documentType.addEventListener("change", filterDocuments);
if (documentSearch) documentSearch.addEventListener("input", filterDocuments);


const galleryFilter = document.getElementById("galleryFilter");
if (galleryFilter) {
  galleryFilter.addEventListener("change", function () {
    document.querySelectorAll(".gallery-item").forEach(function (item) {
      const showItem = galleryFilter.value === "all" || item.dataset.category === galleryFilter.value;
      item.classList.toggle("d-none", !showItem);
    });
  });
}

const contributionForm = document.getElementById("contributionForm");
if (contributionForm) {
  const fileInput = document.getElementById("archiveFile");
  const fileFeedback = document.getElementById("fileFeedback");

  fileInput.addEventListener("change", function () {
    const files = fileInput.files;
    let totalMessage = "";
    for (let i = 0; i < files.length; i++) {
      if (files[i].size > 10 * 1024 * 1024) {
        totalMessage = "Each file must be 10 MB or smaller. Please choose smaller files.";
        fileInput.value = "";
        fileFeedback.className = "small mt-1 text-danger";
        fileFeedback.textContent = totalMessage;
        return;
      }
    }
    if (files.length > 0) {
      fileFeedback.className = "small mt-1 text-success";
      fileFeedback.textContent = files.length + " file(s) selected.";
    } else {
      fileFeedback.textContent = "";
    }
  });

  contributionForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");

    if (!contributionForm.checkValidity()) {
      contributionForm.classList.add("was-validated");
      feedback.className = "mt-3 text-danger";
      feedback.textContent = "Please complete the required fields and confirm submission permission.";
      return;
    }

    feedback.className = "mt-3 text-success";
    feedback.textContent = "The form is valid. This practice website does not send or store submissions. Connect a secure backend before accepting real contributions.";
    contributionForm.reset();
    contributionForm.classList.remove("was-validated");
    fileFeedback.textContent = "";
  });
}
