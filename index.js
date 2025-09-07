// // // // const express = require("express");
// // // // const mongoose = require("mongoose");
// // // // const axios = require("axios");
// // // // const cors = require("cors");
// // // // require("dotenv").config();

// // // // const app = express();
// // // // app.use(cors());

// // // // // MongoDB Connection
// // // // mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// // // // const VideoSchema = new mongoose.Schema({ videoId: String });
// // // // const Video = mongoose.model("Video", VideoSchema);

// // // // // Fetch YouTube Metadata
// // // // app.get("/videos", async (req, res) => {
// // // //   try {
// // // //     const videos = await Video.find();
// // // //     const videoIds = videos.map(v => v.videoId).join(",");

// // // //     const url = `https://www.googleapis.com/youtube/v3/videos?id=${videoIds}&part=snippet,contentDetails&key=${process.env.YT_API_KEY}`;
// // // //     const { data } = await axios.get(url);

// // // //     const enriched = data.items.map(item => ({
// // // //       videoId: item.id,
// // // //       title: item.snippet.title,
// // // //       channel: item.snippet.channelTitle,
// // // //       thumbnail: item.snippet.thumbnails.medium.url,
// // // //       duration: item.contentDetails.duration
// // // //     }));

// // // //     res.json(enriched);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: err.message });
// // // //   }
// // // // });

// // // // app.listen(5000, () => console.log("✅ Server running on port 5000"));
// // // require("dotenv").config();
// // // const mongoose = require("mongoose");
// // // const express = require("express");
// // // const app = express();

// // // const PORT = process.env.PORT || 5000;

// // // mongoose.connect(process.env.MONGO_URI)
// // //   .then(() => console.log("✅ MongoDB connected"))
// // //   .catch((err) => console.error("❌ MongoDB error:", err));

// // // app.listen(PORT, () => {
// // //   console.log(`✅ Server running on port ${PORT}`);
// // // });








// // require("dotenv").config();
// // const mongoose = require("mongoose");
// // const express = require("express");
// // const axios = require("axios");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());

// // const PORT = process.env.PORT || 5000;

// // // ✅ MongoDB Connection
// // mongoose.connect(process.env.MONGO_URI)
// //   .then(() => console.log("✅ MongoDB connected"))
// //   .catch((err) => console.error("❌ MongoDB error:", err));

// // // ✅ Schema
// // const VideoSchema = new mongoose.Schema({ videoId: String });
// // const Video = mongoose.model("Video", VideoSchema);

// // // ✅ Test route
// // app.get("/", (req, res) => {
// //   res.send("Server is working ✅");
// // });

// // // ✅ Videos route (fetch YouTube metadata)
// // app.get("/videos", async (req, res) => {
// //   try {
// //     const videos = await Video.find();
// //     const videoIds = videos.map(v => v.videoId).join(",");

// //     if (!videoIds) return res.json({ message: "No videos found in DB" });

// //     const url = `https://www.googleapis.com/youtube/v3/videos?id=${videoIds}&part=snippet,contentDetails&key=${process.env.YT_API_KEY}`;
// //     const { data } = await axios.get(url);

// //     const enriched = data.items.map(item => ({
// //       videoId: item.id,
// //       title: item.snippet.title,
// //       channel: item.snippet.channelTitle,
// //       thumbnail: item.snippet.thumbnails.medium.url,
// //       duration: item.contentDetails.duration
// //     }));

// //     res.json(enriched);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // // ✅ Start server
// // app.listen(PORT, () => {
// //   console.log(`✅ Server running on port ${PORT}`);
// // });











// require("dotenv").config();
// const mongoose = require("mongoose");
// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();
// app.use(cors());

// const PORT = process.env.PORT || 5000;

// // ✅ MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ MongoDB error:", err));

// // ✅ Test Route
// app.get("/", (req, res) => {
//   res.send("🚀 Server is running successfully ✅");
// });

// // ✅ Videos Route
// app.get("/videos", async (req, res) => {
//   try {
//     // MongoDB se sabhi videos nikal lo
//     const VideoSchema = new mongoose.Schema({ videoId: String });
//     const Video = mongoose.model("Video", VideoSchema);

//     const videos = await Video.find();
//     const videoIds = videos.map(v => v.videoId).join(",");

//     if (!videoIds) {
//       return res.json({ message: "⚠️ No videos found in database" });
//     }

//     // YouTube API se details fetch karo
//     const url = `https://www.googleapis.com/youtube/v3/videos?id=${videoIds}&part=snippet,contentDetails&key=${process.env.YT_API_KEY}`;
//     const { data } = await axios.get(url);

//     const enriched = data.items.map(item => ({
//       videoId: item.id,
//       title: item.snippet.title,
//       channel: item.snippet.channelTitle,
//       thumbnail: item.snippet.thumbnails.medium.url,
//       duration: item.contentDetails.duration
//     }));

//     res.json(enriched);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ✅ Start Server
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);



// });








const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json()); // JSON requests ke liye

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// Video Schema
const VideoSchema = new mongoose.Schema({ videoId: String });
const Video = mongoose.model("Video", VideoSchema);

// Videos API Route
app.get("/videos", async (req, res) => {
  try {
    const videos = await Video.find(); // MongoDB se sab videoId fetch karo
    if (!videos.length) return res.json({ message: "No videos found in DB" });

    const videoIds = videos.map(v => v.videoId).join(",");

    // YouTube API call
    const url = `https://www.googleapis.com/youtube/v3/videos?id=${videoIds}&part=snippet,contentDetails&key=${process.env.YT_API_KEY}`;
    const { data } = await axios.get(url);

    const enriched = data.items.map(item => ({
      videoId: item.id,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails.medium.url,
      duration: item.contentDetails.duration
    }));

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
