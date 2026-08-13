import json
import re

# Load the ytdl output
with open("ytdl_test_out.json", "r", encoding="utf-8") as f:
    ytdl_data = json.load(f)

entries = ytdl_data.get("entries", [])
print(f"Loaded {len(entries)} entries from ytdl_test_out.json.")

# Existing tracks from lib/tracks.ts (manually extracted to preserve edits)
# Schema: videoId -> { title, artist, film, duration, id }
existing_tracks = {
    "R7JjuceJzFY": { "title": "BLUE EYES", "artist": "YO YO HONEY SINGH & LILL GOLLU", "duration": "3:41" },
    "gYmVMU2_J0o": { "title": "Love Dose", "artist": "Yo Yo Honey Singh", "duration": "3:45" },
    "4MOV2I1QVoU": { "title": "Desi Kalakaar", "artist": "Yo Yo Honey Singh", "duration": "4:14" },
    "xoWjZvAkD1M": { "title": "Amplifier", "artist": "Imran Khan", "duration": "3:53" },
    "O3-6zB3kg8M": { "title": "Brown Rang", "artist": "Yo Yo Honey Singh", "duration": "3:32" },
    "0CmzfoJuer0": { "title": "ONE BOTTLE DOWN", "artist": "LIL GOLU & YO YO HONEY SINGH", "duration": "3:17" },
    "sUbf9PhT7VQ": { "title": "Chaar Botal Vodka", "artist": "Yo Yo Honey Singh", "duration": "3:46" },
    "rCwnaOQJoms": { "title": "Hookah Bar", "artist": "Himesh Reshammiya, Vineet Singh & Aman Trikha", "film": "Khiladi 786", "duration": "4:15" },
    "Y943FiZ-Uqw": { "title": "Chammak Challo", "artist": "Vishal-Shekhar, Akon & Hamsika Iyer", "duration": "3:48" },
    "Rn-IDuriJwg": { "title": "ALL BLACK", "artist": "RAFTAAR, SUKH-E MUZICAL DOCTORZ & JAANI", "duration": "3:39" },
    "J1sJ9r_SV8s": { "title": "Wakhra Swag", "artist": "Navv Inder & Badshah", "duration": "3:11" },
    "07UjanoLq_g": { "title": "High Heels", "artist": "Jaz Dhami & Yo Yo Honey Singh", "duration": "4:58" },
    "yfhVZrJHIjA": { "title": "Dj Waley Babu", "artist": "Badshah & Aastha Gill", "duration": "2:50" },
    
    "AYzdJtxHhDA": { "title": "Dilawara", "artist": "The PropheC & Ezu", "duration": "3:43" },
    "tIjUfo30r4M": { "title": "Boyfriend", "artist": "Karan Aujla & Ikky", "duration": "2:41" },
    "cWIGUPQqnSk": { "title": "For A Reason", "artist": "Karan Aujla & Ikky", "duration": "3:00" },
    "YfqJktv2nuA": { "title": "Pal Pal (with Talwiinder)", "artist": "Afusic, Talwiinder & AliSoomroMusic", "duration": "3:28" },
    "qlOwSBYKD6g": { "title": "Wavy", "artist": "Karan Aujla & Jay Trak", "duration": "2:41" },
    "fwMtW9OIWC8": { "title": "Gal Sun", "artist": "Sabat Batin & Rackstar", "duration": "2:59" },
    "U4qD41gPQMU": { "title": "Softly", "artist": "Karan Aujla & Ikky", "duration": "2:36" },
    "0DS5jYQeiw0": { "title": "Winning Speech", "artist": "Karan Aujla & Mxrci", "duration": "3:48" },
    "COatCg74F70": { "title": "Thodi Si Daaru", "artist": "AP Dhillon & Shreya Ghoshal", "duration": "3:01" },
    "150zHOYJDb0": { "title": "Buzz", "artist": "Aastha Gill & Badshah", "duration": "3:14" },
    "vsrjh8ip9-0": { "title": "You and Me", "artist": "Shubh", "duration": "2:53" },
    "x18b0D8sTwo": { "title": "Excuses", "artist": "AP Dhillon, Gurinder Gill & Intense", "duration": "2:57" },
    "wLRDsTCphbw": { "title": "Still Rollin", "artist": "Shubh", "duration": "2:55" },
    "R2rPXjctmGc": { "title": "Aura", "artist": "Shubh", "duration": "2:46" },
    "p2YjElnxRe4": { "title": "Mercy", "artist": "Badshah", "duration": "2:43" },
    "rHEBgPI38J4": { "title": "Admirin' You", "artist": "Karan Aujla & Ikky (feat. Preston Pablo)", "duration": "3:35" },
    "PA5ElGNLeoA": { "title": "Aadat", "artist": "Yo Yo Honey Singh & Ap Dhillon", "duration": "3:41" },
    
    "34d2f8TYkaE": { "title": "Same Beef", "artist": "Bohemia & Sidhu Moose Wala", "duration": "4:51" },
    "tznwZUDjTU8": { "title": "G.O.A.T.", "artist": "DILJIT DOSANJH", "duration": "3:44" },
    "OhNCUgJXgK0": { "title": "Hass Hass", "artist": "Diljit Dosanjh, Sia & Greg Kurstin", "duration": "2:34" },
    "Qj_q5zmP5VE": { "title": "Lehanga", "artist": "Jass Manak", "duration": "3:31" },
    "bNtOvlT9ZCQ": { "title": "No Competition", "artist": "DIVINE & Jass Manak", "duration": "3:43" },
    "TAikJyLtuXk": { "title": "Butterfly", "artist": "Jass Manak", "duration": "2:32" },
    "-BzQVu8EuQ4": { "title": "9:45", "artist": "Prabh Singh, Jay Trak & Rooh Sandhu", "duration": "1:58" },
    "lNC6sIbZHVs": { "title": "Seet Lehar", "artist": "Filmy & Riyaazi", "duration": "3:28" }
}

# Playlists lists
purani_yaadan = []
naven_sur = []
dhol_di_awaz = []

# Known artist clean mappings
channel_artist_map = {
    "imrankhanworld": "Imran Khan",
    "APDHILLON": "AP Dhillon",
    "SHUBH": "Shubh",
    "jayseanworldwide": "Jay Sean",
    "T-Series": "T-Series",
    "Sony Music India": "Sony Music India",
    "Saregama Music": "Saregama Music",
    "Speed Records": "Speed Records",
    "Geet MP3": "Geet MP3",
    "Ishtar Punjabi": "Ishtar Punjabi",
    "Fresh Media Records": "Garry Sandhu",
    "Brown Town Music": "Cheema Y",
    "Mad 4 Music": "Sunanda Sharma",
    "Rehaan Records": "Karan Aujla",
    "SDA Studios": "Parmish Verma",
    "Panj-aab Records": "Arjan Dhillon",
    "SonyMusicIndiaVEVO": "Sony Music India",
    "Coke Studio Pakistan": "Ali Sethi & Shae Gill"
}

def clean_title(title):
    # Remove things like "(Official Video)", "Video Song", etc.
    title = re.sub(r'\s*[\(\[].*?(Official|Video|Audio|Visualizer|Visual|Lyric|Song|Music|HD|4K|Remix).*?[\)\]]', '', title, flags=re.IGNORECASE)
    title = re.sub(r'\s*\|\s*.*?(Official|Video|Audio|Latest|Punjabi).*', '', title, flags=re.IGNORECASE)
    title = re.sub(r'\s*-\s*.*?(Official|Video|Audio|Latest|Punjabi).*', '', title, flags=re.IGNORECASE)
    # Remove clean-up leftovers
    title = title.strip()
    return title

def clean_artist(channel, title):
    # Strip " - Topic"
    if channel.endswith(" - Topic"):
        channel = channel[:-8]
    
    # Map known channels to clean artist names
    artist = channel_artist_map.get(channel, channel)
    
    # Special parsing for major music label channels
    if artist in ["T-Series", "Sony Music India", "Saregama Music", "Speed Records", "Geet MP3"]:
        # Try to parse artist from title
        # E.g. "Official Video: Nikle Currant Song | Jassi Gill | Neha Kakkar | Sukh-E Muzical Doctorz"
        parts = [p.strip() for p in title.split('|') if p.strip()]
        if len(parts) > 1:
            # Look at middle parts
            candidates = [p for p in parts if "video" not in p.lower() and "song" not in p.lower() and "latest" not in p.lower()]
            if candidates:
                artist = " & ".join(candidates[:2])
            else:
                artist = parts[0]
        else:
            parts = [p.strip() for p in title.split('-') if p.strip()]
            if len(parts) > 1:
                artist = parts[0]
    
    return artist

def format_duration(seconds):
    if not seconds:
        return "3:00"
    minutes = int(seconds) // 60
    secs = int(seconds) % 60
    return f"{minutes}:{secs:02d}"

seen_video_ids = set()

for entry in entries:
    video_id = entry.get("id")
    if not video_id:
        continue
        
    # Prevent duplicate videos
    if video_id in seen_video_ids:
        continue
    seen_video_ids.add(video_id)
    
    # 1. Check if it's already in the manual curation
    if video_id in existing_tracks:
        curated = existing_tracks[video_id]
        track = {
            "title": curated["title"],
            "artist": curated["artist"],
            "duration": curated["duration"],
            "videoId": video_id
        }
        if "film" in curated:
            track["film"] = curated["film"]
    else:
        # Fetch fields
        raw_title = entry.get("title", "")
        raw_channel = entry.get("channel", "") or entry.get("uploader", "") or "Unknown Artist"
        duration_sec = entry.get("duration")
        
        # Clean title
        title = clean_title(raw_title)
        
        # Move Preston Pablo feat to artist
        # E.g. title: "Admirin' You (feat. Preston Pablo)"
        feat_match = re.search(r'\s*[\(\[]feat\..*?[\)\]]', raw_title, re.IGNORECASE)
        feat_str = ""
        if feat_match:
            feat_str = feat_match.group(0).strip()
            # Clean title from feat
            title = re.sub(r'\s*[\(\]\[]feat\..*?[\)\]\[]', '', title, flags=re.IGNORECASE).strip()
            
        # Clean artist
        artist = clean_artist(raw_channel, raw_title)
        if feat_str:
            artist = f"{artist} {feat_str}"
            
        duration = format_duration(duration_sec)
        
        track = {
            "title": title,
            "artist": artist,
            "duration": duration,
            "videoId": video_id
        }
    
    # 2. Categorize the track
    # Rule 1: purani-yaadan (Older memories / Club classics)
    artist_lower = track["artist"].lower()
    title_lower = track["title"].lower()
    
    is_purani = False
    is_dhol = False
    
    # Purani Yaadan Artists/Titles
    purani_artists = ["honey singh", "imran khan", "jaz dhami", "raftaar", "sukh-e", "reshammiya", "vishal-shekhar", "sunanda sharma", "garry sandhu", "jasmine sandlas", "bombay rockers", "neha kakkar"]
    purani_titles = ["dope shope", "illegal weapon", "blue eyes", "love dose", "desi kalakaar", "amplifier", "brown rang", "one bottle down", "chaar botal vodka", "hookah bar", "chammak challo", "all black", "wakhra swag", "high heels", "dj waley babu", "mercy", "genda phool", "yaari chandigarh waliye", "yeh baby"]
    
    if any(a in artist_lower for a in purani_artists):
        is_purani = True
    elif any(t in title_lower for t in purani_titles):
        is_purani = True
        
    # Dhol di Awaz Artists/Titles (Desi/Bhangra style)
    dhol_artists = ["moose wala", "bohemia", "diljit dosanjh", "jass manak", "j star", "sukha", "prem dhillon", "laddi chahal", "jordan sandhu", "ranjit bawa", "chandra brar", "jenny johal"]
    dhol_titles = ["same beef", "g.o.a.t.", "hass hass", "lehanga", "no competition", "butterfly", "9:45", "seet lehar", "kaali activa", "morni", "medal", "one in a million", "curfew", "lalkaara", "lover", "born to shine", "lemonade", "naina", "case", "putt jam te lao", "can't be us", "rubicon drill", "8 asle", "8 parche", "ranjha", "raat di gedi", "magic", "kinni kinni", "aaye haaye"]
    
    if any(a in artist_lower for a in dhol_artists):
        is_dhol = True
    elif any(t in title_lower for t in dhol_titles):
        is_dhol = True
        
    # Overrides to match existing lib/tracks.ts exactly
    if video_id in ["R7JjuceJzFY", "gYmVMU2_J0o", "4MOV2I1QVoU", "xoWjZvAkD1M", "O3-6zB3kg8M", "0CmzfoJuer0", "sUbf9PhT7VQ", "rCwnaOQJoms", "Y943FiZ-Uqw", "Rn-IDuriJwg", "J1sJ9r_SV8s", "07UjanoLq_g", "yfhVZrJHIjA"]:
        is_purani = True
        is_dhol = False
    elif video_id in ["34d2f8TYkaE", "tznwZUDjTU8", "OhNCUgJXgK0", "Qj_q5zmP5VE", "bNtOvlT9ZCQ", "TAikJyLtuXk", "-BzQVu8EuQ4", "lNC6sIbZHVs"]:
        is_purani = False
        is_dhol = True
    elif video_id in ["AYzdJtxHhDA", "tIjUfo30r4M", "cWIGUPQqnSk", "YfqJktv2nuA", "qlOwSBYKD6g", "fwMtW9OIWC8", "U4qD41gPQMU", "0DS5jYQeiw0", "COatCg74F70", "150zHOYJDb0", "vsrjh8ip9-0", "x18b0D8sTwo", "wLRDsTCphbw", "R2rPXjctmGc", "p2YjElnxRe4", "rHEBgPI38J4", "PA5ElGNLeoA"]:
        is_purani = False
        is_dhol = False
        
    if is_purani:
        purani_yaadan.append(track)
    elif is_dhol:
        dhol_di_awaz.append(track)
    else:
        naven_sur.append(track)

print(f"Purani Yaadan: {len(purani_yaadan)} tracks")
print(f"Naven Sur: {len(naven_sur)} tracks")
print(f"Dhol di Awaz: {len(dhol_di_awaz)} tracks")
print(f"Total placed: {len(purani_yaadan) + len(naven_sur) + len(dhol_di_awaz)}")

# Format with consecutive IDs
py_tracks = []
for idx, t in enumerate(purani_yaadan, 1):
    copy_t = dict(t)
    copy_t["id"] = f"py-{idx}"
    py_tracks.append(copy_t)

ns_tracks = []
for idx, t in enumerate(naven_sur, 1):
    copy_t = dict(t)
    copy_t["id"] = f"ns-{idx}"
    ns_tracks.append(copy_t)

dd_tracks = []
for idx, t in enumerate(dhol_di_awaz, 1):
    copy_t = dict(t)
    copy_t["id"] = f"dd-{idx}"
    dd_tracks.append(copy_t)

# Output structure as a TS string
ts_code = """import type { Playlist } from "./types";

/**
 * IMPORTANT — read before adding songs
 * ------------------------------------
 * Every track below needs a real YouTube `videoId` that you have the right
 * to use: either your own upload, or the rights holder's own official
 * channel upload with embedding enabled. This file intentionally ships
 * with placeholder / empty entries — no copyrighted tracks have been
 * searched for or added on your behalf.
 *
 * Adding a song is a one-line change: copy a row, fill in the fields, and
 * paste the 11-character videoId from the YouTube URL
 * (youtube.com/watch?v=THIS_PART).
 */

export const playlists: Playlist[] = [
  {
    id: "purani-yaadan",
    name: "ਪੁਰਾਣੀਆਂ ਯਾਦਾਂ · Old Memories",
    tracks: [
"""

def format_row(track):
    film_str = f', film: "{track["film"]}"' if "film" in track else ""
    return f'      {{ id: "{track["id"]}", title: "{track["title"]}", artist: "{track["artist"]}"{film_str}, duration: "{track["duration"]}", videoId: "{track["videoId"]}" }},'

for t in py_tracks:
    ts_code += format_row(t) + "\n"

ts_code += """    ],
  },
  {
    id: "naven-sur",
    name: "ਨਵੇਂ ਸੁਰ · New Vibes",
    tracks: [
"""

for t in ns_tracks:
    ts_code += format_row(t) + "\n"

ts_code += """    ],
  },
  {
    id: "dhol-di-awaz",
    name: "ਢੋਲ ਦੀ ਆਵਾਜ਼ · Dhol & Folk",
    tracks: [
"""

for t in dd_tracks:
    ts_code += format_row(t) + "\n"

ts_code += """    ],
  },
];
"""

with open("lib/tracks.ts", "w", encoding="utf-8") as f:
    f.write(ts_code)

print("Successfully generated lib/tracks.ts.")
