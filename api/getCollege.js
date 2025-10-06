import axios from "axios";

export default async function handler(req, res) {
  const { name } = req.query;

  if (!name) return res.status(400).json({ error: "Name parameter missing" });

  try {
    const response = await axios.get(`https://universities.hipolabs.com/search?name=${encodeURIComponent(name)}`);
    res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "API fetch failed" });
  }
}
