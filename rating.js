const ratingSection = document.getElementById('rate-card');
const thankyouSection = document.getElementById('thank-card');
const submit = document.getElementById('submit-btn');
const rate = document.querySelectorAll('.rate-btn');

let ratingResult = 0

submit.addEventListener("click", function () {
    if (ratingResult === 0) {
        return;
    }
    
    showThankYouCard();
});

const UpdateDiv = () => {
    document.getElementById("ratingResult").textContent = ratingResult;
};

rate.forEach((item) => {
    item.addEventListener("click", (event) => {
      ratingResult = parseInt(event.target.value)
        UpdateDiv();

    });
});



function showThankYouCard() {
    ratingSection.style.display = 'none';
    thankyouSection.style.display = 'block';
};
