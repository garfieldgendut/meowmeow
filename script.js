// SERVICES PAGE: SIMPLE SERVICE CATEGORY FILTER

var filter = document.getElementById("service-filter");

if (filter) {

    // Display the filter only when JavaScript is available.
    document.getElementById("filter-area").hidden = false;

    filter.addEventListener("change", function () {

        var selectedCategory = filter.value;
        var cards = document.querySelectorAll(".service-card");
        var count = 0;

        // Check the category of each service card.
        for (var i = 0; i < cards.length; i++) {

            if (selectedCategory === "all" ||
                cards[i].getAttribute("data-category") === selectedCategory) {

                cards[i].hidden = false;
                count = count + 1;

            } else {

                cards[i].hidden = true;

            }

        }

        document.getElementById("filter-result").textContent =
            "Showing " + count + " service(s).";

    });

}


// CONTACT PAGE: FORM VALIDATION AND FEEDBACK

var contactForm = document.getElementById("contact-form");

if (contactForm) {

    // Enable the button only when JavaScript is available.
    document.getElementById("submit-button").disabled = false;

    contactForm.addEventListener("submit", function (event) {

        // Prevent the form from sending information to a server.
        event.preventDefault();

        // HTML required and email attributes validate the input first.
        // This message confirms validation, not a real submission.
        document.getElementById("form-result").textContent =
            "Your enquiry details are valid. No message has been sent.";

    });

}
