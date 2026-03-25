const axios = require("axios");
const Insight = require("../models/insightModel");

// ======================
// 🔹 Generate Insights
// ======================
exports.getInsights = async (req, res) => {
    try {
        const username = req.query.username || "octocat";

        // ======================
        // 🔹 1. Fetch GitHub User
        // ======================
        const githubRes = await axios.get(
            `https://api.github.com/users/${username}`
        );
        const githubData = githubRes.data;

        // ======================
        // 🔹 2. Fetch User Repositories
        // ======================
        const repoRes = await axios.get(
            `https://api.github.com/users/${username}/repos`
        );
        const repos = repoRes.data;

        // Extract repo names
        const repoNames = repos.map(repo => repo.name.toLowerCase());

        console.log("Repo Names:", repoNames);

        // ======================
        // 🔹 3. Detect User Interest
        // ======================
        let interest = "technology";

        if (repoNames.some(name => name.includes("ai") || name.includes("ml"))) {
            interest = "Artificial Intelligence";
        } 
        else if (repoNames.some(name => name.includes("web"))) {
            interest = "Web Development";
        } 
        else if (repoNames.some(name => name.includes("data"))) {
            interest = "Data Science";
        }

        console.log("Detected Interest:", interest);
// ======================
// 🔹 Smart Activity Scoring
// ======================
let score = githubData.public_repos * 2 + githubData.followers;

let activityLevel;

if (score < 3) activityLevel = "Beginner";
else if (score < 5) activityLevel = "Intermediate";
else activityLevel = "Advanced";

console.log("Score:", score, "Level:", activityLevel);

        // ======================
        // 🔹 5. News API (still old for now)
        // ======================
  const newsRes = await axios.get(
    `https://newsapi.org/v2/everything?q=${interest}&language=en&sortBy=publishedAt&apiKey=${process.env.NEWS_API_KEY}`
);
        const articles = newsRes.data.articles;

       const trending =
    articles && articles.length > 0
        ? articles[0].title
        : `No latest ${interest} news found`;
        // ======================
        // 🔹 6. Recommendation (new)
        // ======================
   

       let recommendation;

if (activityLevel === "Beginner") {
    recommendation = `Start building more projects in ${interest}. Also explore: ${trending}`;
} 
else if (activityLevel === "Intermediate") {
    recommendation = `You're improving in ${interest}. Try contributing to open source. Stay updated with: ${trending}`;
} 
else {
    recommendation = `Great work in ${interest}! Focus on advanced topics like: ${trending}`;
}

        // ======================
        // 🔹 7. Save to DB (old + new mixed)
        // ======================
        const savedInsight = await Insight.create({
            userId: req.user.id,
            githubUser: githubData.login,
            publicRepos: githubData.public_repos,
            activityLevel,
            interest, // ✅ NEW FIELD
            trendingTopic: trending,
            recommendation
        });

        // ======================
        // 🔹 8. Response
        // ======================
        res.status(200).json({
            message: "Insight generated (Step 3) ✅",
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