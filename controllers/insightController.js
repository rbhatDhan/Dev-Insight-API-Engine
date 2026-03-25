const axios = require("axios");
const Insight = require("../models/insightModel");

// ======================
// 🔹 Generate Insights
// ======================
exports.getInsights = async (req, res) => {
    try {
        const username = req.query.username || "octocat";

        // 🔹 1. GitHub API
        const githubRes = await axios.get(
            `https://api.github.com/users/${username}`
        );

        const githubData = githubRes.data;

        let activity =
            githubData.public_repos < 10 ? "Low" : "Good";

        // 🔹 2. News API
        const newsRes = await axios.get(
            `https://newsapi.org/v2/top-headlines?category=technology&apiKey=${process.env.NEWS_API_KEY}`
        );

        const articles = newsRes.data.articles;

        const trending =
            articles && articles.length > 0
                ? articles[0].title
                : "Technology";

        // 🔹 3. Recommendation Logic
        let recommendation;

        if (activity === "Low") {
            recommendation = `You should code more. Also explore: ${trending}`;
        } else {
            recommendation = `Great work! Stay updated with: ${trending}`;
        }

        // 🔹 4. Save to Database
        const savedInsight = await Insight.create({
            userId: req.user.id,
            githubUser: githubData.login,
            publicRepos: githubData.public_repos,
            activity,
            trendingTopic: trending,
            recommendation
        });

        // 🔹 5. Response
        res.status(200).json({
            message: "Insight generated & saved ✅",
            data: savedInsight
        });

    } catch (error) {
        res.status(500).json({
            message: "Error generating insights",
            error: error.message
        });
    }
};


// ======================
// 🔹 Get History
// ======================
exports.getHistory = async (req, res) => {
    try {
        const history = await Insight.find({ userId: req.user.id })
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: history.length,
            data: history
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching history",
            error: error.message
        });
    }
};