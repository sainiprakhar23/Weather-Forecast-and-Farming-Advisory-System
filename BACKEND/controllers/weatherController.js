import axios from "axios";

export const getWeather = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ message: "lat and lon required" });
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Weather fetch failed" });
  }
};
