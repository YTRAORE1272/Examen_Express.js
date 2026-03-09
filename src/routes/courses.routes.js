import { Router } from "express";
import { courses } from "../data/courses.data.js";
import { authMock } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/stats", (req, res) => {
  const total       = courses.length;
  const published   = courses.filter(c => c.published === true).length;
  const unpublished = total - published;

  return res.status(200).json({
    totalCourses:       total,
    publishedCourses:   published,
    unpublishedCourses: unpublished
  });
});

router.get("/", (req, res) => {
  const q         = String(req.query.q || "").trim().toLowerCase();
  const category  = req.query.category;
  const level     = req.query.level;
  const published = req.query.published;   
  const rawLimit  = req.query.limit;

  let results = [...courses];

  if (q) {
    results = results.filter(c => c.title.toLowerCase().includes(q));
  }

  if (category) {
    results = results.filter(c => c.category === category);
  }

  if (level) {
    results = results.filter(c => c.level === level);
  }

  if (published !== undefined) {
    const isPublished = published === "1" || published === "true";
    results = results.filter(c => c.published === isPublished);
  }

  if (rawLimit !== undefined) {
    const limit = Number(rawLimit);
    if (isNaN(limit) || limit <= 0) {
      return res.status(400).json({ error: "limit doit être un nombre > 0" });
    }
    results = results.slice(0, limit);
  }

  return res.status(200).json({
    count:       results.length,
    requestTime: req.requestTime,
    results
  });
});

router.post("/", authMock(["INSTRUCTOR", "ADMIN"]), (req, res) => {
  const { title, category, level } = req.body || {};

  if (!title || String(title).trim().length < 2) {
    return res.status(400).json({ error: "title est requis (min 2 caractères)" });
  }

  const validCategories = ["web", "mobile", "data"];
  if (!category || !validCategories.includes(category)) {
    return res.status(400).json({
      error: `category doit être l'un de : ${validCategories.join(", ")}`
    });
  }

  const validLevels = ["beginner", "intermediate", "advanced"];
  if (!level || !validLevels.includes(level)) {
    return res.status(400).json({
      error: `level doit être l'un de : ${validLevels.join(", ")}`
    });
  }

  const lastId    = courses.length > 0 ? courses[courses.length - 1].id : 0;
  const newCourse = {
    id:        lastId + 1,
    title:     String(title).trim(),
    category,
    level,
    published: false
  };

  courses.push(newCourse);

  return res.status(201).json({
    message: "Formation créée avec succès",
    course:  newCourse
  });
});

router.delete("/:id", authMock("ADMIN"), (req, res) => {
  const courseId = Number(req.params.id);

  if (isNaN(courseId)) {
    return res.status(400).json({ error: "L'id doit être un nombre" });
  }

  const index = courses.findIndex(c => c.id === courseId);

  if (index === -1) {
    return res.status(404).json({ error: "Formation non trouvée" });
  }

  const deleted = courses.splice(index, 1)[0];

  return res.status(200).json({
    message: "Formation supprimée",
    deleted
  });
});

export default router;
