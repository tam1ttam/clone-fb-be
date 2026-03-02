const redis = require("redis");
const { REDIS_HOST, REDIS_PORT, REDIS_CLOUD_URI } = process.env;

let client;

// Check if REDIS_CLOUD_URI is a valid URL (not a template)
if (REDIS_CLOUD_URI && !REDIS_CLOUD_URI.includes('username:password@host:port')) {
    client = redis.createClient({
        url: REDIS_CLOUD_URI
    });
} else {
    client = redis.createClient({
        legacyMode: true,
        socket: {
            port: parseInt(REDIS_PORT) || 6379,
            host: REDIS_HOST || "127.0.0.1"
        }
    });
}

client
    .connect()
    .then(() => {
        console.log("REDIS connected");
    })
    .catch((e) => {
        console.log("REDIS error: ", JSON.stringify(e));
    });

module.exports = client;
