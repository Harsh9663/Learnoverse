import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import axios from 'axios';

export default function App() {
  const [videos, setVideos] = useState([]);
  const [playingVideo, setPlayingVideo] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/videos') // backend URL
      .then(res => setVideos(res.data))
      .catch(err => console.log(err));
  }, []);

  if (playingVideo) {
    return (
      <View style={{ flex: 1 }}>
        <YoutubePlayer height={300} play={true} videoId={playingVideo.videoId} />
        <Text style={styles.title}>{playingVideo.title}</Text>
        <Text>{playingVideo.channel}</Text>
        <TouchableOpacity onPress={() => setPlayingVideo(null)}>
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      data={videos}
      keyExtractor={item => item.videoId}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => setPlayingVideo(item)} style={styles.item}>
          <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.channel}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', margin: 10 },
  thumbnail: { width: 120, height: 90, marginRight: 10 },
  title: { fontWeight: 'bold' },
  back: { color: 'blue', marginTop: 20, textAlign: 'center' }
});
