// /js/form-validation.js
// Validación progresiva del formulario y envío compatible con sitio estático

const FORM_CONFIG = {
    name: {
        validator: (value) => value.trim() !== "",
        errorMessage: "Por favor ingresa tu nombre.",
        initialMessage: "El nombre es un campo obligatorio."
    },
    institution: {
        validator: (value) => value.trim() !== "",
        errorMessage: "Por favor ingresa el nombre de tu institución.",
        initialMessage: "La institución ayuda a contextualizar tu mensaje."
    },
    email: {
        validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
        errorMessage: "Ingresa un correo electrónico válido.",
        initialMessage: "Introduce una dirección de correo válida."
    },
    booking: {
        validator: (value) => value.trim() !== "",
        errorMessage: "Por favor, selecciona una hora de reserva.",
        initialMessage: "Selecciona la hora de docencia."
    },
    interests: {
        validator: (checkboxes) => checkboxes.length > 0,
        errorMessage: "Selecciona al menos una opción.",
        initialMessage: "Selecciona al menos una opción."
    },
    message: {
        validator: (value) => value.trim() !== "",
        errorMessage: "Por favor ingresa un mensaje.",
        initialMessage: "Este campo es obligatorio."
    }
};

function validateField(fieldId, value, showErrors = true) {
    const config = FORM_CONFIG[fieldId];
    const field = document.getElementById(fieldId);
    const messageElement = document.getElementById(`${fieldId}Message`);

    if (!config || !messageElement) return false;

    const isValid = config.validator(value);
    const displayError = !isValid && showErrors;

    if (field) {
        field.classList.toggle("error", displayError);
        field.setAttribute("aria-invalid", String(displayError));
    }

    messageElement.classList.toggle("error", displayError);
    messageElement.textContent = displayError ? config.errorMessage : config.initialMessage;

    return isValid;
}

const validateAllFields = (form, touchedFields, forceShowErrors = false) => {
    const isNameValid = validateField(
        "name",
        form.name.value,
        forceShowErrors || touchedFields.has("name")
    );
    const isEmailValid = validateField(
        "email",
        form.email.value,
        forceShowErrors || touchedFields.has("email")
    );
    const isMessageValid = validateField(
        "message",
        form.message.value,
        forceShowErrors || touchedFields.has("message")
    );

    const interestsCheckboxes = Array.from(
        form.querySelectorAll('input[name="interests[]"]:checked')
    );
    const isInterestsValid = validateField(
        "interests",
        interestsCheckboxes,
        forceShowErrors || touchedFields.has("interests")
    );

    const isStudent = form.querySelector("#student").checked;
    const institutionValue = form.querySelector("#institution").value;
    const isInstitutionValid =
        !isStudent ||
        validateField(
            "institution",
            institutionValue,
            forceShowErrors || touchedFields.has("institution")
        );

    const bookingValue = form.querySelector("#booking").value;
    const isBookingValid =
        !isStudent ||
        validateField(
            "booking",
            bookingValue,
            forceShowErrors || touchedFields.has("booking")
        );

    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isMessageValid &&
        isInterestsValid &&
        isInstitutionValid &&
        isBookingValid;

    const submitButton = form.querySelector("#submitButton");
    if (submitButton) {
        submitButton.disabled = !isFormValid;
    }

    return isFormValid;
};

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const touchedFields = new Set();
    const studentCheckbox = document.getElementById("student");
    const teachingHourDiv = document.getElementById("teaching-hour");
    const formStatus = document.getElementById("formStatus");

    if (studentCheckbox && teachingHourDiv) {
        studentCheckbox.addEventListener("change", (event) => {
            const isChecked = event.target.checked;
            teachingHourDiv.style.display = isChecked ? "flex" : "none";

            const institutionField = document.getElementById("institution");
            const bookingField = document.getElementById("booking");

            if (institutionField) institutionField.required = isChecked;
            if (bookingField) bookingField.required = isChecked;

            validateAllFields(form, touchedFields, false);
        });
    }

    ["name", "institution", "email", "booking", "message"].forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const markAndValidate = () => {
            touchedFields.add(id);
            validateAllFields(form, touchedFields, false);
        };

        element.addEventListener("input", markAndValidate);
        element.addEventListener("blur", markAndValidate);
    });

    form.querySelectorAll('input[name="interests[]"]').forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            touchedFields.add("interests");
            validateAllFields(form, touchedFields, false);
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateAllFields(form, touchedFields, true)) {
            return;
        }

        const name = form.name.value.trim();
        const institution = form.institution.value.trim();
        const email = form.email.value.trim();
        const isStudent = studentCheckbox ? studentCheckbox.checked : false;
        const booking = form.booking ? form.booking.value : "";
        const interests = Array.from(
            form.querySelectorAll('input[name="interests[]"]:checked')
        ).map((el) => el.value);
        const message = form.message.value.trim();

        const subject = encodeURIComponent(`Contacto Portafolio — ${name}`);
        const bodyLines = [
            `Nombre: ${name}`,
            `Correo: ${email}`,
            institution ? `Institución: ${institution}` : null,
            `Áreas de interés: ${interests.join(", ")}`,
            isStudent ? `Reserva estudiante: ${booking}` : null,
            "",
            "Mensaje:",
            message
        ].filter((line) => line !== null);

        const mailtoHref = `mailto:nicolastroncoso@gmail.com?subject=${subject}&body=${encodeURIComponent(
            bodyLines.join("\n")
        )}`;

        if (formStatus) {
            formStatus.innerHTML = `
                <strong>Tu mensaje está listo para enviarse.</strong>
                <span>Si tu cliente de correo no se abrió automáticamente, escribe directamente a <a href="${mailtoHref}">nicolastroncoso@gmail.com</a>.</span>
            `;
            formStatus.hidden = false;
        }

        window.location.href = mailtoHref;
    });

    validateAllFields(form, touchedFields, false);
});
