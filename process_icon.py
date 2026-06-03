from PIL import Image, ImageDraw, ImageChops

def main():
    img = Image.open("src/app/icon.png").convert("RGBA")
    
    # Find bounding box of non-white pixels
    bg = Image.new("RGB", img.size, (255, 255, 255))
    diff = ImageChops.difference(img.convert("RGB"), bg)
    diff = diff.convert("L")
    # threshold to avoid noise
    diff = diff.point(lambda p: p > 10 and 255)
    bbox = diff.getbbox()
    
    if bbox:
        # Crop to the red circle
        img = img.crop(bbox)
        
    # Now make it a perfect circle
    width, height = img.size
    # Force it to be square
    size = min(width, height)
    img = img.resize((size, size))
    
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    # Anti-aliased circle
    draw.ellipse((0, 0, size, size), fill=255)
    
    img.putalpha(mask)
    img.save("src/app/icon.png", "PNG")

main()
