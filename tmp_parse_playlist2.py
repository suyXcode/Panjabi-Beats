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
        
    lockups = find_key(data, "lockupViewModel")
    print(f"Found {len(lockups)} lockupViewModel items.")
    
    tracks = []
    seen_ids = set()
    
    for item in lockups:
        # Check if contentId is a YouTube video ID (usually 11 chars)
        content_id = item.get("contentId")
        if not content_id or len(content_id) != 11:
            continue
            
        if content_id in seen_ids:
            continue
        seen_ids.add(content_id)
        
        # Title of the video
        title = ""
        meta = item.get("metadata", {}).get("lockupMetadataViewModel", {})
        title_obj = meta.get("title", {})
        if "content" in title_obj:
            title = title_obj["content"]
        
        # Artist / Channel Name
        artist = ""
        # Let's inspect the metadataRows
        rows = meta.get("metadata", {}).get("contentMetadataViewModel", {}).get("metadataRows", [])
        for row in rows:
            parts = row.get("metadataParts", [])
            for part in parts:
                txt_obj = part.get("text", {})
                if "content" in txt_obj:
                    # Let's check if this is the artist (not view count like '91M views' or time like '3 years ago')
                    val = txt_obj["content"]
                    # Typically, views/time contains 'view' or 'ago' or 'Streamed'
                    if "view" not in val.lower() and "ago" not in val.lower() and "streamed" not in val.lower() and not val.endswith("s"):
                        artist = val
                        break
            if artist:
                break
        
        # If artist is still empty, let's grab the first part of metadataRows that doesn't say 'view' or 'ago'
        if not artist and rows:
            first_part_txt = rows[0].get("metadataParts", [{}])[0].get("text", {}).get("content", "")
            if first_part_txt:
                artist = first_part_txt
                
        # Cleaning up the text for artists (e.g. remove " - Topic" suffix that YouTube channel names have)
        if artist.lower().endswith(" - topic"):
            artist = artist[:-8]
            
        # Duration
        # Usually found in thumbnailBottomOverlayViewModel
        duration = ""
        overlays = item.get("contentImage", {}).get("thumbnailViewModel", {}).get("overlays", [])
        for overlay in overlays:
            badge = overlay.get("thumbnailBottomOverlayViewModel", {}).get("badges", [{}])[0]
            badge_vm = badge.get("thumbnailBadgeViewModel", {})
            if "text" in badge_vm:
                duration = badge_vm["text"]
                break
                
        tracks.append({
            "title": title,
            "artist": artist,
            "videoId": content_id,
            "duration": duration
        })
        
    print(f"Extracted {len(tracks)} unique tracks.")
    
    # Save the output
    with open("extracted_tracks.json", "w", encoding="utf-8") as f:
        json.dump(tracks, f, indent=2)
        
    print("First 5 tracks:")
    for t in tracks[:5]:
        print(t)
    print("Last 5 tracks:")
    for t in tracks[-5:]:
        print(t)
        
except Exception as e:
    print("Error:", e)
