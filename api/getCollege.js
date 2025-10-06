import axios from "axios";

export default async function handler(req, res) {
  const { name } = req.query;
  try {
    const response = await axios.get(`https://universities.hipolabs.com/search?name=${name}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: "API fetch failed" });
  }
}
