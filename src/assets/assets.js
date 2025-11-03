
import img1p from './1p.jpeg'
import img2p from './2p.jpeg'
import img3p from './2p.jpeg'
import img4p from './4p.jpeg'
import imgP4 from './p4.jpeg'
import img5p from './5p.jpeg'
import img6p from './6p.jpeg'
import img7p from './7p.jpeg'
import img8p from './8p.jpeg'
import img9p from './9p.jpeg'
import img10p from './10p.jpeg'
import song1 from  './s1.jpeg'
import song2 from  './s2.jpeg'
import song3 from  './s3.jpeg'
import song11 from  './s11.jpeg'
import song12 from  './s12.jpeg'
import song13 from  './s13.jpeg'
import song14 from  './s14.jpeg'
import song15 from  './s15.jpeg'
import song16 from  './s16.jpeg'
import s1 from './songs/Tu Jaane Na - Lyrical _ Ajab Prem Ki Ghazab Kahani _ Atif Aslam _ Ranbir Kapoor, Katrina.mp3'
import s2 from './songs/Jeene Laga Hoon Lyrical - Ramaiya Vastavaiya_Girish Kumar, Shruti Haasan _Atif Aslam, Shreya Ghoshal.mp3'
import s3 from  './songs/raatan_lambiya.mp3'
import s11 from './songs/Baari by Bilal Saeed and Momina Mustehsan _ Official Music Video.mp3'
import s12 from './songs/LYRICAL_ Tera Ban Jaunga _ Kabir Singh _ Shahid K, Kiara A, Sandeep V _ Tulsi Kumar, Akhil Sachdeva.mp3'
import s13 from './songs/Asim Azhar - Jo Tu Na Mila _ Kunaal Vermaa.mp3'
import s14 from './songs/_Pee Loon_ Lyrical Song _ Once Upon A Time in Mumbai _ Pritam _ Emraan Hashmi, Prachi Desai.mp3'
import s15 from './songs/Bol Kaffara Kya Hoga Complete Song Extended _ Dil Galti Kar Baitha Hai _ Tumhe Humse Badhkar Duniya.mp3'
import s16 from './songs/AGAR TUM SAATH HO Full VIDEO song _ Tamasha _ Ranbir Kapoor, Deepika Padukone _ T-Series.mp3'
 import b1 from './Background Color.mp4'
 import b2 from './Background Color (1).mp4'
 import b3 from './7639588-hd_1080_1920_30fps.mp4'
 import b4 from './7606281-hd_1080_1920_30fps.mp4'
 import b5 from './6842626-uhd_2160_3840_25fps.mp4'
 import b6 from './12421321_3840_2160_30fps.mp4'
 import b7 from './12178690_1920_1080_24fps.mp4'

export const albumsData = [
    {
        id: 0,
        name: "Trending Global",
        image: img1p,
        desc:"Your weekly update of the most  player tracks",
        file:b1
        
    },
  {
    id: 1,
    name: "Bollywood Top 20",
    image: img2p,
    desc: "The most streamed Bollywood hits this week",
    file:b2
  },
  {
    id: 2,
    name: "Classical Ragas",
    image: img3p,
    desc: "Timeless Indian classical melodies to soothe your soul",
    file:b4
  },
  {
    id: 3,
    name: "Punjabi Power",
    image: img4p,
    file:b5,
   desc: "High-energy Punjabi tracks that rule the charts"
  },
  {
    id: 4,
    name: "South Beats",
    image: imgP4,
    file:b3,
    desc: "Top Tamil, Telugu, and Kannada hits from the South"
  },
  {
    id: 5,
    name: "Indie India",
    image: img5p,
    file:b6,
    desc: "Fresh sounds from India's independent music scene"
  },
  {
    id: 6,
    name: "Sufi Serenity",
    image: img6p,
    file:b7,
    desc: "Spiritual and soulful Sufi tracks to elevate your mood"
  },
  
  {
    id: 7,
    name: "Retro Rewind",
    image: img7p,
    file:b2,
    desc: "Golden era Bollywood classics from the 70s and 80s"
  },
  {
    id: 8,
    name: "Retro Rewind",
   image : img8p,
   file:b4,
    desc: "Golden era Bollywood classics from the 70s and 80s"
  },
  {
    id: 9,
    name: "Retro Rewind",
    image: img9p,
    file:b3,
    desc: "Golden era Bollywood classics from the 70s and 80s"
  },
  {
    id: 10,
    name: "Retro Rewind",
    image: img10p,
    file:b7,
    desc: "Golden era Bollywood classics from the 70s and 80s"
  }

];

export const songsData = [
    {
        id:0,
        name:"Tu Jaana Na ",
        desc: "Beautiful song in Aitif Aslam voice thst put a smile on your face you feel fresh and happy! ",
        duration:"3:00",
        image : song1,
        file:  s1,

    },
  {
    id: 1,
    name: "Jeene Laga Hoon",
    image: song2,
    file: s2,
    duration:"3.00",
    desc: "A romantic duet by Atif Aslam and Shreya Ghoshal from Ramaiya Vastavaiya"
  },
  {
    id: 2,
    name: "Raataan Lambiyan",
    image: song3,
    file:s3,
    duration: "3:00",
    desc: "A soothing love song by Jubin Nautiyal and Asees Kaur from Shershaah"
  },
  {
    id: 3,
    name: "Baari",
    image: song11 ,
    file: s11,
    duration:"3:00",
    desc: "A heartfelt collaboration between Bilal Saeed and Momina Mustehsan"
  },
  {
    id: 4,
    name: "Tera Ban Jaunga",
    image: song12,
    file:s12,
    duration:"3:00",
    desc: "A romantic ballad by Akhil and Tulsi Kumar from Kabir Singh"
  },
  {
    id: 5,
    name: "Jo Tu Na Mila",
    image: song13,
    file:s13,
    duration :"3:00",
    desc: "An emotional solo by Asim Azhar that struck a chord across borders"
  },
  {
    id: 6,
    name: "Pee Loon",
    image: song14,
    file:s14,
    duration:"3:00",
    desc: "A melodic hit by Mohit Chauhan from the movie Once Upon a Time in Mumbaai"
  },
  {
    id: 7,
    name: "Bol Kaffara",
    image: song15,
    file: s15,
    duration:"3:00",
    desc: "A modern take on a classic by Sehar Gul Khan and Rahat Fateh Ali Khan"
  },
  {
    id: 8,
    name: "Agar Tum Saath Ho",
    image: song16,
    file:s16,
    duration:"3:00",
    desc: "A moving duet by Alka Yagnik and Arijit Singh from Tamasha"
  }

]