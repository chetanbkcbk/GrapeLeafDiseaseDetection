import os
import shutil

# Define the base paths
project_root = r"C:\Major Project"
ml_module_path = os.path.join(project_root, "Machine Learning Module")
temp_dir = os.path.join(ml_module_path, "Temp")
test_data_path = os.path.join(ml_module_path, "test")

# Define class names and their numerical mapping
classes = [
    "Black Rot",
    "Common Rust",
    "ESCA",
    "Gray Leaf Spot",
    "Healthy",
    "Leaf Blight"
]

# Short names for filenames
disease_short_names = {
    "Black Rot": "blackrot",
    "Common Rust": "rust",
    "ESCA": "esca",
    "Gray Leaf Spot": "grayleaf",
    "Healthy": "healthy",
    "Leaf Blight": "blight"
}

# Create Temp directory if it doesn't exist
os.makedirs(temp_dir, exist_ok=True)

print(f"Preparing images in {temp_dir}...")

for i, class_name in enumerate(classes):
    class_number = i + 1
    short_name = disease_short_names[class_name]
    source_class_dir = os.path.join(test_data_path, class_name)

    if not os.path.exists(source_class_dir):
        print(f"Warning: Source directory not found for {class_name}: {source_class_dir}")
        continue

    # Get list of files in the source directory
    files = [f for f in os.listdir(source_class_dir) if os.path.isfile(os.path.join(source_class_dir, f))]
    
    # Take the first 20 files
    files_to_copy = files[:20]

    print(f"Copying and renaming {len(files_to_copy)} images for {class_name}...")

    for j, filename in enumerate(files_to_copy):
        source_path = os.path.join(source_class_dir, filename)
        
        # Get file extension
        _, ext = os.path.splitext(filename)
        
        # Construct new filename
        new_filename = f"{class_number}_{short_name}_{j+1:02d}{ext}"
        destination_path = os.path.join(temp_dir, new_filename)
        
        try:
            shutil.copy2(source_path, destination_path)
            #print(f"Copied {filename} to {new_filename}")
        except Exception as e:
            print(f"Error copying {filename}: {e}")

print("Image preparation complete.")
