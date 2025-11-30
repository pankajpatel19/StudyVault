import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const getQuestion = async (req, res) => {
  try {
    const { category, limit = 10 } = req.query;
    console.log(req.query);

    const response = await axios.get("https://quizapi.io/api/v1/questions", {
      headers: { "X-Api-Key": process.env.QUIZ_API_KEY },
      params: { category, limit },
    });

    console.log("QuizAPI Response:", response.data);

    res.json(response.data); // send only the data array
    // res.send("done");
  } catch (error) {
    console.error("QuizAPI Error:", error.response?.data || error.message);
    res.status(500).json({ message: "Error fetching quiz data" });
  }
};
