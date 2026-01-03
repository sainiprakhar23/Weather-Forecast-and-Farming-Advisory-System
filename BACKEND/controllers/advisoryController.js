import Advisory from "../models/Advisory.js";

export const createAdvisory = async (req, res) => {
  try {
    const advisory = await Advisory.create(req.body);
    res.status(201).json(advisory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdvisories = async (req, res) => {
  try {
    const advisories = await Advisory.find();
    res.json(advisories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
