document.addEventListener("DOMContentLoaded", function() {

    // 1. RESERVATION SYSTEM LOGIC
    const reservationForm = document.getElementById("reservation-form");
    const reservationMessage = document.getElementById("reservation-message");

    if (reservationForm) {
        reservationForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const guests = document.getElementById("guests").value;

            if (!name || !date || !time || !guests) {
                reservationMessage.textContent = "Please fill in all reservation fields.";
                reservationMessage.style.color = "red";
                return;
            }

            reservationMessage.textContent = `Thank you, ${name}! Your table for ${guests} guests on ${date} at ${time} is confirmed.`;
            reservationMessage.style.color = "green";
            reservationForm.reset();
        });
    }

    // 2. REVIEW SYSTEM LOGIC
    const reviewForm = document.getElementById("review-form");
    const reviewList = document.getElementById("review-list");

    if (reviewForm) {
        reviewForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const author = document.getElementById("review-author").value.trim();
            const text = document.getElementById("review-text").value.trim();

            if (!author || !text) {
                alert("Please enter your name and a valid review.");
                return;
            }

            const newReviewCard = document.createElement("div");
            newReviewCard.className = "review-card";
            newReviewCard.innerHTML = `<p class="review-text">"${text}"</p><p class="review-author">- ${author}</p>`;

            reviewList.prepend(newReviewCard);
            reviewForm.reset();
        });
    }

    // 3. LOGIN / SIGN-UP VALIDATION LOGIC
    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", function(event) {
            event.preventDefault();
            let isValid = true;

            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim();
            const password = document.getElementById("signup-password").value;

            const statusMsg = document.getElementById("signup-status");
            const errorName = document.getElementById("error-name");
            const errorEmail = document.getElementById("error-email");
            const errorPassword = document.getElementById("error-password");

            if(errorName) errorName.textContent = "";
            if(errorEmail) errorEmail.textContent = "";
            if(errorPassword) errorPassword.textContent = "";
            if(statusMsg) statusMsg.textContent = "";

            if (name.length < 2) {
                if(errorName) errorName.textContent = "Name must be at least 2 characters.";
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                if(errorEmail) errorEmail.textContent = "Invalid email address format.";
                isValid = false;
            }

            if (password.length < 6) {
                if(errorPassword) errorPassword.textContent = "Password must be at least 6 characters.";
                isValid = false;
            }

            if (isValid) {
                if(statusMsg) {
                    statusMsg.textContent = "Sign Up Successful! Welcome to rewards!";
                    statusMsg.style.color = "green";
                }
                signupForm.reset();
            } else {
                if(statusMsg) {
                    statusMsg.textContent = "Please correct the errors above.";
                    statusMsg.style.color = "red";
                }
            }
        });
    }
});