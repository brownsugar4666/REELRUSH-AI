import os
from moviepy.editor import ColorClip, TextClip, CompositeVideoClip, AudioFileClip
# Note: TextClip requires ImageMagick. For MVP we might just use ColorClip and return path.

class VideoEngine:
    def __init__(self, output_dir="static/reels"):
        self.output_dir = output_dir
        os.makedirs(self.output_dir, exist_ok=True)

    def create_reel(self, script_data: dict, filename: str) -> str:
        """
        Assembles a simple video based on the script.
        For MVP: Creates a 5-second black video with white text.
        """
        try:
            # 1. Background
            clip = ColorClip(size=(1080, 1920), color=(0,0,0), duration=5)
            
            # 2. Text Overlay (Hook)
            # TextClip can be tricky with ImageMagick installation. 
            # We'll try-except it and fallback to just color clip.
            try:
                txt_clip = TextClip(
                    script_data.get("hook_text", "Viral Hook"), 
                    fontsize=70, color='white', size=(800, None), method='caption'
                )
                txt_clip = txt_clip.set_pos('center').set_duration(5)
                final_video = CompositeVideoClip([clip, txt_clip])
            except Exception as e:
                print(f"TextClip failed (ImageMagick missing?): {e}")
                final_video = clip

            # 3. Write File
            output_path = os.path.join(self.output_dir, f"{filename}.mp4")
            final_video.write_videofile(output_path, fps=24, codec="libx264", audio=False)
            
            return output_path
        except Exception as e:
            print(f"Video Generation Error: {e}")
            return ""
