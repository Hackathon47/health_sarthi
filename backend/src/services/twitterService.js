const { TwitterApi } = require("twitter-api-v2");

function getTwitterClient() {
  const {
    TWITTER_APP_KEY,
    TWITTER_APP_SECRET,
    TWITTER_ACCESS_TOKEN,
    TWITTER_ACCESS_SECRET,
  } = process.env;

  if (!TWITTER_APP_KEY) {
    throw new Error("Twitter API keys missing in .env");
  }

  return new TwitterApi({
    appKey: TWITTER_APP_KEY,
    appSecret: TWITTER_APP_SECRET,
    accessToken: TWITTER_ACCESS_TOKEN,
    accessSecret: TWITTER_ACCESS_SECRET,
  });
}

async function postAlertTweet(text) {
  const client = getTwitterClient();
  const rwClient = client.readWrite;
  const tweet = await rwClient.v2.tweet(text.slice(0, 260)); // safety limit
  return tweet;
}

module.exports = {
  postAlertTweet,
};
