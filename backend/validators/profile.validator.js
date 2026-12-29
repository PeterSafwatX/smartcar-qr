const { validatePassword } = require("../utils/password");
const { validateUsername } = require("./auth.validator");
const { validateRegistrationDetails } = require("./registration.validator");

function validateProfileUpdate(body) {
    return [
        ...validateUsername(body.username),
        ...validateRegistrationDetails({
            fullName: body.fullName,
            age: body.age,
            email: body.email,
            phone: body.phone,
            relativeName: body.relativeName,
            relativePhone: body.relativePhone,
            relationship: body.relationship,
            plateNumber: body.plateNumber,
            carName: body.carName,
            yearModel: body.yearModel
        })
    ];
}

function validateChangePassword({ currentPassword, newPassword, confirmPassword }) {
    const errors = [];

    if (typeof currentPassword !== "string" || currentPassword.length === 0) {
        errors.push("Current password is required.");
    }

    errors.push(...validatePassword(newPassword));

    if (typeof confirmPassword !== "string" || confirmPassword.length === 0) {
        errors.push("Password confirmation is required.");
    } else if (newPassword !== confirmPassword) {
        errors.push("Password confirmation does not match.");
    }

    if (
        typeof currentPassword === "string" &&
        currentPassword.length > 0 &&
        typeof newPassword === "string" &&
        newPassword.length > 0 &&
        currentPassword === newPassword
    ) {
        errors.push("New password must be different from the current password.");
    }

    return errors;
}

module.exports = {
    validateProfileUpdate,
    validateChangePassword
};
