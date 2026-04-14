export default function handler(req, res) {
  return res.status(200).json({
    status: "working 🔥",
    number: req.query.number || "no number"
  });
}
