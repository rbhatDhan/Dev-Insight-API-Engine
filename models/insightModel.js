const mongoose = require("mongoose");

const insightSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    githubUser: String,
    publicRepos: Number,
    activity: String,
    trendingTopic: String,
    recommendation: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Insight", insightSchema);