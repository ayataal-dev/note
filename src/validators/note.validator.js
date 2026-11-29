export const validateNote = (title) => {
    if (typeof title !== "string" || title.trim() === "") {
        return {
            valid: false,
            message: "Title wajib diisi"
        };
    }

    if (title.trim().length < 3) {
        return {
            valid: false,
            message: "Title minimal 3 karakter"
        };
    }

    if (title.trim().length > 100) {
        return {
            valid: false,
            message: "Title maksimal 100 karakter"
        };
    }

    return {
        valid: true
    };
};
