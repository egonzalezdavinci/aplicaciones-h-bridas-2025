import { createGameSchema } from "../schema/validScoreJudge.js";

function validateGame(req, res, next) {
  const rawData = {
    name: req.body.name,
    genre: req.body.genre,
    edition: Number(req.body.edition),
    members: req.body.members
  };

  createGameSchema.validate(rawData, {
    stripUnknown: true,
    abortEarly: false
  }).then((data) => {
    req.body = data;
    next();
  }).catch((err) => {
    res.status(400).json({
      errorAuth: {
        message: "Revisá los campos. Algunos son inválidos o están vacíos.",
        details: err.errors
      }
    });
  });
}

export {
    validateGame
};
