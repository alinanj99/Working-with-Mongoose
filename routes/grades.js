import express from "express";
import Grade from "../models/grade.js";

const router = express.Router();

// Create a single grade entry
router.post("/", async (req, res) => {
  let newDocument = req.body;

  if (newDocument.student_id) {
    newDocument.learner_id = newDocument.student_id;
    delete newDocument.student_id;
  }

  let result = await Grade.create(newDocument);
  res.status(201).json(result);
});

// Get a single grade entry
router.get("/:id", async (req, res) => {
  let result = await Grade.findById(req.params.id);

  if (!result) {
    res.status(404).send("Not found");
  } else {
    res.status(200).json(result);
  }
});

// Add a score to a grade entry
router.patch("/:id/add", async (req, res) => {
  let result = await Grade.findByIdAndUpdate(
    req.params.id,
    { $push: { scores: req.body } },
    { new: true }
  );

  res.status(200).json(result);
});

// Remove a score from a grade entry
router.patch("/:id/remove", async (req, res) => {
  let result = await Grade.findByIdAndUpdate(
    req.params.id,
    {
      $pull: { scores: req.body }
    },
    { new: true }
  );

  res.status(200).json(result);
});

// Delete a single grade entry
router.delete("/:id", async (req, res) => {
  let result = await Grade.findByIdAndDelete(req.params.id);

  if (!result) res.status(404).send("Not found");
  else res.status(200).json(result);
});

// Get route for backwards compatibility
router.get("/student/:id", async (req, res) => {
  res.redirect(`/grades/learner/${req.params.id}`);
});

// Get a learner's grade data
router.get("/learner/:id", async (req, res) => {
  let query = { learner_id: Number(req.params.id) };

 // Check for class_id parameter
  if (req.query.class) query.class_id = Number(req.query.class);

  let result = await Grade.find(query);

  if (!result || result.length === 0) res.status(404).send("Not found");
  else res.status(200).json(result);
});

// Delete a learner's grade data
router.delete("/learner/:id", async (req, res) => {
  let result = await Grade.deleteOne({
    learner_id: Number(req.params.id)
  });

  if (result.deletedCount === 0) res.status(404).send("Not found");
  else res.status(200).json(result);
});

// Get a class's grade data
router.get("/class/:id", async (req, res) => {
  let query = { class_id: Number(req.params.id) };

  if (req.query.learner) {
    query.learner_id = Number(req.query.learner);
  }

  let result = await Grade.find(query);

  res.status(200).json(result);
});

// Update a class id
router.patch("/class/:id", async (req, res) => {
  let result = await Grade.updateMany(
    { class_id: Number(req.params.id) },
    {
      $set: { class_id: req.body.class_id }
    }
  );

  res.status(200).json(result);
});

// Delete a class
router.delete("/class/:id", async (req, res) => {
  let result = await Grade.deleteMany({
    class_id: Number(req.params.id)
  });

  res.status(200).json(result);
});

export default router;