import os
import glob
import pickle
from tensorflow.keras.models import load_model
import cv2
from tensorflow.keras.utils import img_to_array
import numpy as np
img_size = tuple((224,224))

def delete_all_files_in_directory(directory_path):
    file_list = os.listdir(directory_path)
    
    for file_name in file_list:
        file_path = os.path.join(directory_path, file_name)
        try:
            if os.path.isfile(file_path):
                os.remove(file_path)
                print(f"Deleted: {file_path}")
        except Exception as e:
            print(f"Error deleting {file_path}: {e}")

def convert_image_to_array(path):
    try:
        image = cv2.imread(path)
        if image is not None :
            image = cv2.resize(image, img_size)   
            return np.expand_dims(img_to_array(image), axis=0)
        else :
            return np.array([])
    except Exception as e:
        print(f"Error : {e}")
        return None

def get_images_from_folder(folder_path):
    pattern = os.path.join(folder_path, '*.png')
    #print(pattern)
    image_files = glob.glob(pattern)
    #print(image_files)
    return image_files


folder_path = '.\\AugData'
image_files = get_images_from_folder(folder_path)
count = [0,0,0,0,0,0]
#print(image_files)
#print(type(image_files))
classes = ["Black Rot","Common Rust","ESCA","Gray Leaf Spot","Healthy","Leaf Blight"]
total_images = len(image_files)
for image_file in image_files:
    input = convert_image_to_array(image_file)
    model = load_model('./model_good.h5')
    model.compile(loss="binary_crossentropy",optimizer='adam', metrics=["accuracy"])
    output = model.predict(input)
    pclassind = np.argmax(output)
    print(output)
    print("Predicted Class:", classes[pclassind])
    count[pclassind] += 1
    #print(image_file)
    # parts = image_file.split('_')
    # original_class = parts[3]
    # print("Predicted Class:", classes[pclassind],".......  Original Class:", original_class.upper())
    # pclass = classes[pclassind].replace(" ", "").lower()
    # if(original_class==pclass):
    #     count = count + 1

#Accuracy = (count/total_images)*100
# print("Custom testing accuracy:",Accuracy,"%")
for i in range(0,len(classes)):
    if(total_images==0):
        total_images = 5
    class_accuracy = (count[i]/total_images)*100
    print(classes[i],":",class_accuracy,"%")


    
    
