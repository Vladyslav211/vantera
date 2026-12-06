
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    const submitButton = contactForm.querySelector(".contact-submit");
    const originalButtonText = submitButton.innerHTML;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        submitButton.disabled = true;
        submitButton.innerHTML = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                contactForm.reset();

                submitButton.innerHTML = "Inquiry Sent ✓";

                showFormMessage(
                    contactForm,
                    "Thank you! Your project inquiry has been sent.",
                    "success"
                );
            } else {
                throw new Error("Form submission failed.");
            }
        } catch (error) {
            submitButton.innerHTML = "Try Again";

            showFormMessage(
                contactForm,
                "Something went wrong. Please try again or email us directly.",
                "error"
            );
        } finally {
            submitButton.disabled = false;

            setTimeout(() => {
                submitButton.innerHTML = originalButtonText;
            }, 4000);
        }
    });
}

function showFormMessage(form, message, type) {
    let messageElement = form.querySelector(".form-status");

    if (!messageElement) {
        messageElement = document.createElement("p");
        messageElement.className = "form-status";
        messageElement.setAttribute("role", "status");
        form.appendChild(messageElement);
    }

    messageElement.textContent = message;
    messageElement.dataset.status = type;
}
