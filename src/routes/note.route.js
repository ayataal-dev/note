import express from "express";
import { 
    getNotes, 
    getNoteById, 
    createNewNote, 
    updateNoteById, 
    deleteNoteById 
} from "../controllers/note.controller.js";

const router = express.Router();

router.param("id", (req, res, next, id) => {
    const noteId = Number(id);
    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(noteId)) {
        return res.status(400).json({
            success: false,
            message: "ID catatan tidak valid"
        });
    }
    next();
});

router.get("/", getNotes);
router.get("/:id", getNoteById);
router.post("/", createNewNote);
router.put("/:id", updateNoteById);
router.delete("/:id", deleteNoteById);

export default router;
