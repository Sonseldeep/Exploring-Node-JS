const express = require("express");

const noteModel = require("../models/note.model");

const router = express.Router();


router.post("/", async (req, res) => {

    const data = req.body;
    const newNote = await noteModel.create({
        title: data.title,
        description: data.description,
    });
    res.status(201).location(`/notes/${newNote._id}`).json({
        message: "Note created successfully",
        id: newNote._id
    });

});

router.get("/",async (req, res) => {

    const notes = await noteModel.find();

    res.status(200).json({
        message: "Notes fetched successfully",
        data: notes
    });
});

router.patch("/:id", async (req, res) => {
    const id = req.params.id;
    const description = req.body.description;

    await noteModel.findOneAndUpdate({_id: id },{description: description});

    res.status(204).send();
});


router.delete("/:id", async (req, res) => {

    const id = req.params.id;
    await noteModel.findOneAndDelete({
        _id: id
    });

    res.status(204).send();
});

module.exports = router;