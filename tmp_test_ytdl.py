import yt_dlp
import json

ydl_opts = {
    'extract_flat': True,
    'skip_download': True,
}
with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    try:
        info = ydl.extract_info("https://www.youtube.com/playlist?list=PLelDP4PHOWJg", download=False)
        print("Success! Number of entries found:", len(info.get('entries', [])))
        # Save a sample to see
        with open("ytdl_test_out.json", "w", encoding="utf-8") as f:
            json.dump(info, f, indent=2)
    except Exception as e:
        print("Error:", e)
