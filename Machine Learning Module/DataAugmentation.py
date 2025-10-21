
from tensorflow.keras.preprocessing import image
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import tensorflow.keras.utils as imag
import os


def delete_all_files_in_directory(directory_path):
    file_list = os.listdir(directory_path)
    
    for file_name in file_list:
        file_path = os.path.join(directory_path, file_name)
        try:
            if os.path.isfile(file_path):
                os.remove(file_path)
                #print(f"Deleted: {file_path}")
        except Exception as e:
            print(f"Error deleting {file_path}: {e}")

##folder_path = '.\\AugData'
# Get the absolute path of the directory where the script is located
script_dir = os.path.dirname(os.path.abspath(__file__))
# Construct the absolute path to the AugData folder
folder_path = os.path.join(script_dir, 'AugData')
delete_all_files_in_directory(folder_path)


# img = imag.load_img('ip.jpg',target_size=(300,400))
image_path = os.path.join(script_dir, 'ip.JPG')
img = imag.load_img(image_path,target_size=(300,400))
datagen = ImageDataGenerator(
rotation_range=0.5,
shear_range=0.2,
zoom_range=0.2,
horizontal_flip=True,
vertical_flip=True,
width_shift_range=0.2,
height_shift_range=0.2,
fill_mode='nearest',
brightness_range=(0.1,0.2)
 )


img = imag.img_to_array(img)

type(img)

img.shape

input_batch = img.reshape(1,300,400,3)

i = 0

for output in datagen.flow(input_batch,batch_size=1,save_to_dir = folder_path):
    i = i+1
    if i==25:
        break;
    


input_batch.shape


