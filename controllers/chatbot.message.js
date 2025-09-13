import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";
import botResponses from "../data/botData.js";   // <-- import here

export const Message = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: "Text cannot be empty" });
    }

    const user = await User.create({
      sender: "user",
      text,
    });

    const normalizedText = text.toLowerCase().trim();

    // ---------- Levenshtein fuzzy matching ----------
    function levenshtein(a, b) {
      const dp = Array.from({ length: a.length + 1 }, () =>
        Array(b.length + 1).fill(0)
      );
      for (let i = 0; i <= a.length; i++) dp[i][0] = i;
      for (let j = 0; j <= b.length; j++) dp[0][j] = j;

      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          dp[i][j] = Math.min(
            dp[i - 1][j] + 1,
            dp[i][j - 1] + 1,
            dp[i - 1][j - 1] + cost
          );
        }
      }
      return dp[a.length][b.length];
    }

    function similarity(a, b) {
      const dist = levenshtein(a, b);
      const maxLen = Math.max(a.length, b.length);
      return maxLen === 0 ? 1 : 1 - dist / maxLen;
    }

    function getClosestMatch(input, responses) {
      let bestKey = null;
      let bestScore = 0;
      for (const key of Object.keys(responses)) {
        const score = similarity(input, key.toLowerCase());
        if (score > bestScore) {
          bestScore = score;
          bestKey = key;
        }
      }
      return bestScore >= 0.2 ? responses[bestKey] : null;
    }
    // ------------------------------------------------

    let botResponse = botResponses[normalizedText];
    if (!botResponse) {
      const close = getClosestMatch(normalizedText, botResponses);
      botResponse = close || "Sorry, I don't understand that!!!";
    }

    const bot = await Bot.create({ text: botResponse });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.error("Error in Message Controller:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
