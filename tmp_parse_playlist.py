import json

def find_key(obj, key):
    """Recursively find all occurrences of a key in a nested dictionary/list."""
    results = []
    if isinstance(obj, dict):
        if key in obj:
            results.append(obj[key])
        for k, v in obj.items():
            results.extend(find_key(v, key))
    elif isinstance(obj, list):
        for item in obj:
            results.extend(find_key(item, key))
    return results

try:
    with open("yt_data.json", "r", encoding="utf-8") as f:
        data = json.load(f)
        
    renderers = find_key(data, "playlistVideoRenderer")
    print(f"Found {len(renderers)} playlistVideoRenderer items.")
    
    tracks = []
    for r in renderers:
        video_id = r.get("videoId")
        
        # Title
        title_obj = r.get("title", {})
        title = ""
        if "runs" in title_obj and title_obj["runs"]:
            title = title_obj["runs"][0].get("text", "")
        elif "simpleText" in title_obj:
            title = title_obj.get("simpleText", "")
            
        # Arist/Channel
        short_byline_runs = r.get("shortBylineText", {}).get("runs", [])
        artist = ""
        if short_byline_runs:
            artist = short_byline_runs[0].get("text", "")
            
        # Duration
        length_seconds = r.get("lengthSeconds")
        duration = ""
        if length_seconds:
            seconds = int(length_seconds)
            mins = seconds // 60
            secs = seconds % 60
            duration = f"{mins}:{secs:02d}"
        else:
            length_text_obj = r.get("lengthText", {})
            if "runs" in length_text_obj and length_text_obj["runs"]:
                duration = length_text_obj["runs"][0].get("text", "")
            elif "simpleText" in length_text_obj:
                duration = length_text_obj.get("simpleText", "")
        
        tracks.append({
            "title": title,
            "artist": artist,
            "videoId": video_id,
            "duration": duration
        })
        
    print(f"Extracted {len(tracks)} tracks.")
    # Show first 5 and last 5 to verify
    print("First 5 tracks:")
    for t in tracks[:5]:
        print(t)
    print("Last 5 tracks:")
    for t in tracks[-5:]:
        print(t)
        
    with open("extracted_tracks.json", "w", encoding="utf-8") as f:
        json.dump(tracks, f, indent=2)
        
except Exception as e:
    print("Error:", e)
