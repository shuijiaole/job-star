import sys
from PIL import Image, ImageDraw

def remove_bg_floodfill(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    
    # We will floodfill from the 4 corners to be safe
    img_rgb = img.convert("RGB")
    corners = [(0, 0), (img.width - 1, 0), (0, img.height - 1), (img.width - 1, img.height - 1)]
    for corner in corners:
        ImageDraw.floodfill(img_rgb, corner, (255, 0, 255), thresh=40)
        
    newData = []
    datas_rgba = img.getdata()
    datas_rgb = img_rgb.getdata()
    
    for rgba, rgb in zip(datas_rgba, datas_rgb):
        if rgb == (255, 0, 255):
            newData.append((255, 255, 255, 0))
        else:
            newData.append(rgba)
            
    img.putdata(newData)
    
    # Crop to bounding box
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        
    # Resize to have max dimension 128
    img.thumbnail((128, 128))
    img.save(output_path, "PNG")

if __name__ == "__main__":
    remove_bg_floodfill(sys.argv[1], sys.argv[2])
