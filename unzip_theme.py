
import zipfile
import os

zip_path = r"C:\Users\Dion\Downloads\google-antigravity-with-modern-css.zip"
extract_path = r"C:\Users\Dion\Desktop\SEM 2\FSDJ\Portfolio\static\antigravity_theme"

if not os.path.exists(extract_path):
    os.makedirs(extract_path)

with zipfile.ZipFile(zip_path, 'r') as zip_ref:
    zip_ref.extractall(extract_path)
    print(f"Extracted to {extract_path}")
