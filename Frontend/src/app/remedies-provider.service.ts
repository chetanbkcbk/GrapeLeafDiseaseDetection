import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RemediesProviderService {

  constructor() { }
  notfound = [
    {
      title : "Not Found",
      description : "Not Found",
      image : "../../assets/pruning.jpeg"
    }
  ]
  blackRot  =  [

    {
      title : "Prune Affected Parts",
      description : "Start by pruning and removing all visibly infected plant parts. This helps prevent the spread of the disease. Make sure to sanitize your pruning tools 					between cuts to avoid further contamination. Pruning affected parts involves removing visibly infected plant tissue affected by black rot, such as dark 				lesions on leaves, stems, and fruit. This action is crucial for halting the spread of the disease within the plant and preventing further infection. By 				promptly eliminating infected areas, you disrupt the disease's progression, promote the plant's health by redirecting resources to unaffected areas, and 				reduce the risk of secondary infections.",
      image : "../../assets/pruning.jpeg"	
    },
    {
      title : "Improve Air Circulation",
      description : "Black rot thrives in warm, humid conditions. Improving air circulation around the plants can help reduce humidity levels and inhibit fungal growth. Trim 				nearby vegetation to allow better airflow and avoid overcrowding of plants. It flourishes in warm and humid environments, making proper air circulation 				vital for disease management. Enhancing airflow around plants is crucial as it helps to reduce humidity levels and creates an environment less favorable for 				fungal growth. Trimming nearby vegetation plays a significant role in improving air circulation by eliminating barriers that obstruct airflow and create 				pockets of stagnant, humid air. Additionally, overcrowding of plants can exacerbate the problem by promoting moisture retention and limiting air movement.",
      image : "../../assets/improve air circulation.jpeg"	
    },
    {
      title : "Apply Fungicides",
      description : "Use fungicides to manage black rot, especially in severe cases or when other measures are ineffective. When dealing with black rot in plants, especially in 				severe cases where other methods have proven ineffective, the application of fungicides can be a crucial step in managing the problem. Fungicides are 					chemical compounds specifically designed to control fungal infections, and using them correctly can help mitigate the spread and impact of black rot. Choose 				a fungicide labeled for black rot control and follow the instructions carefully regarding application frequency and dosage. Organic options like copper-				based fungicides or sulfur can be effective.",
      image : "../../assets/Spraying-Fungicide-on-Leaves.jpg"	
    },
    {
      title : "Remove Plant Debris",
      description : "Removing plant debris is an essential practice in managing fungal diseases such as black rot. Fallen leaves, fruits, and other debris can harbor fungal 					spores, facilitating the spread of the disease to healthy plants. By promptly removing this material, gardeners disrupt the disease cycle, slowing its 					progression. Additionally, maintaining a clean environment promotes overall plant health by reducing the conditions favorable for disease development. 					Regular inspection and immediate removal of debris, coupled with proper disposal methods, are key to effectively mitigating the risk of black rot. 					Incorporating preventive measures such as regular pruning further minimizes future debris accumulation and supports plant vigor. Through these efforts, 				gardeners can maintain a healthier garden or orchard and reduce the impact of fungal diseases on their plants.",
      image : "../../assets/remove plant derbis.jpg"	
    },
    {
      title : "Practice Good Garden Hygiene",
      description : "Practicing good garden hygiene is essential for maintaining a healthy growing environment and minimizing the risk of disease spread, including fungal 					diseases like black rot. Regular weeding helps remove competing plants that can harbor pests and diseases, reducing the likelihood of their spread to 					cultivated crops. Sanitizing tools such as pruners, shears, and shovels between uses prevents the transmission of pathogens from one plant to another. 					Proper sanitation measures, such as cleaning pots and containers before reuse and disinfecting gardening equipment, further reduce the risk of disease 					introduction and spread. By prioritizing cleanliness and implementing these practices consistently, gardeners create an environment that fosters plant 					health and resilience, ultimately minimizing the impact of diseases like black rot on their crops.",
      image : "../../assets/maintain hygiene.jpeg"	
    }
  
  ]

  esca = [

    {
      title : "Prune Infected Vines",
      description : "Pruning infected vines is a crucial step in managing fungal diseases such as ESCA effectively. By promptly removing all visibly infected parts of the vine, 				including diseased shoots, canes, and cordons, gardeners can prevent the disease from spreading further. It's essential to cut several inches below the 				visible symptoms to ensure that all affected tissue is removed thoroughly. Disinfecting pruning tools between cuts is imperative to prevent the inadvertent 				spread of the disease to healthy parts of the plant or neighboring vines. This meticulous approach not only helps contain the spread of the disease within 				the affected vine but also promotes the plant's overall health and vigor. By practicing proper pruning techniques and sanitation measures, gardeners can 				effectively manage black rot and minimize its impact on their vineyard or garden.",
      image : "../../assets/pruning.jpeg"
    },
    {
      title : "Protect Pruning Wounds",
      description : "Protecting pruning wounds is a critical aspect of vineyard or garden management, especially when dealing with fungal diseases like ESCA. Applying a 					protective wound sealant or fungicidal paste immediately after pruning creates a barrier that helps prevent the entry of fungal spores into the vulnerable 				wound sites. This proactive measure significantly reduces the risk of infection and subsequent disease development. By sealing the pruning wounds, gardeners 				effectively fortify the plant's defense mechanisms, promoting faster healing and minimizing the potential for secondary infections. Choosing a suitable 				protective product that contains fungicidal properties further enhances the protective barrier, ensuring added defense against fungal pathogens. Overall, 				protecting pruning wounds is a proactive and essential practice in disease management, contributing to the overall health and resilience of the plants in 				the vineyard or garden.",
      image : "../../assets/protect pruning wounds.jpeg"
    },
    {
      title : "Manage Vine Stress",
      description : "Managing vine stress is paramount in preventing diseases like esca and maintaining overall vineyard health. Stress factors such as overcropping, water 					stress, and excessive nitrogen fertilization can weaken vines, making them more susceptible to diseases. Overcropping, where vines are burdened with too 				many fruit clusters, strains the plant's resources and compromises its ability to fight off infections. Water stress, either through drought or over-					irrigation, disrupts the balance of moisture and nutrients, further weakening the vines' defenses against diseases like esca. Similarly, excessive nitrogen 				fertilization can stimulate excessive vegetative growth at the expense of fruit quality and vine resilience, making the vines more susceptible to diseases. 				By minimizing these stress factors through careful vineyard management practices such as proper pruning, irrigation management, and balanced fertilization, 				growers can help ensure vine health and reduce the risk of diseases like esca, ultimately contributing to the long-term sustainability of their vineyards.",
      image : "../../assets/manage wine stress.jpeg"
    },
    {
      title : "Implement Vineyard Sanitation",
      description : "Implementing vineyard sanitation is a fundamental strategy in managing diseases like esca effectively. By practicing good sanitation, growers remove and 				destroy diseased wood and plant debris, thereby reducing the inoculum of the esca fungus and preventing the disease from spreading. Removing and destroying 				diseased wood and plant debris removes potential sources of fungal spores, interrupting the disease cycle and reducing the overall disease pressure in the 				vineyard. Regular sanitation efforts, such as pruning out diseased wood during winter pruning and promptly removing fallen leaves and debris throughout the 				growing season, are essential for maintaining a clean and healthy vineyard environment. Additionally, proper disposal methods, such as burning or burying 				diseased material away from the vineyard, further reduce the risk of fungal spores spreading to healthy vines. By incorporating vineyard sanitation as a 				routine practice, growers can effectively manage esca and other diseases, ultimately promoting the long-term health and productivity of their vineyards.",
      image : "../../assets/Implement Vineyard Sanitation.jpg"
    },
    {
      title : "Apply Fungicides",
      description : "Applying fungicides is a crucial component of an integrated approach to managing esca disease in vineyards, particularly during periods of high disease 					pressure. Fungicides serve as a preventative measure, helping to protect healthy vines from infection by the esca fungus. Copper-based fungicides and 					systemic fungicides containing triazoles or strobilurins are commonly utilized for esca control due to their efficacy against fungal pathogens. Copper-based 				fungicides provide broad-spectrum protection against a range of fungal diseases and can be applied as protectants to prevent infection. Systemic fungicides 				containing triazoles or strobilurins are absorbed by the plant and offer longer-lasting protection, making them effective for managing esca over extended 				periods. When applying fungicides, growers must follow label instructions carefully regarding application timing, rates, and safety precautions to maximize 				effectiveness while minimizing environmental impact. By incorporating fungicide applications into their disease management program, vineyard managers can 				help mitigate the impact of esca and protect the health and productivity of their vines.",
      image : "../../assets/Spraying-Fungicide-on-Leaves.jpg"
    },
    {
      title : "Consider Biological Controls",
      description : "Considering biological controls is a promising strategy in the management of esca disease in vineyards, offering a natural and environmentally friendly 					approach to disease suppression. Biological control agents such as Trichoderma spp. and Bacillus spp. have shown efficacy in suppressing fungal pathogens, 				including those responsible for esca. These beneficial microorganisms work by competing with and antagonizing the growth of fungal pathogens, thereby 					reducing their incidence in the vineyard. Trichoderma spp., for example, can colonize the root zone and produce antifungal compounds that inhibit the growth 				of esca-causing fungi. Similarly, Bacillus spp. produce antimicrobial compounds that can help prevent fungal infections in vines. Incorporating biological 				control agents into vineyard management practices can enhance disease suppression while minimizing the need for synthetic chemical inputs. However, it's 				essential to consider factors such as application timing, compatibility with other management practices, and environmental conditions to maximize the 					effectiveness of biological controls in controlling esca and promoting vine health.",
      image : "../../assets/Consider Biological Controls.jpg"
    },
    {
      title : "Implement Vineyard Protection",
      description : "Implementing vineyard protection measures against insect vectors such as the wood-boring wasp (Phoracantha spp.) and the spittlebug (Philaenus spumarius) is 				crucial for reducing the transmission of esca-causing fungi and preventing disease spread. These insects serve as vectors for fungal pathogens, transmitting 				them from infected to healthy vines during feeding activities. To mitigate this risk, growers can employ various strategies such as insecticide treatments 				targeting the vectors' populations and the use of physical barriers to deter their access to grapevines. Insecticide treatments, when applied strategically 				and following integrated pest management principles, can help suppress vector populations and reduce their impact on vine health. Additionally, physical 				barriers such as netting or screens can prevent insect entry into vineyard areas or individual vines, further reducing the risk of fungal transmission. By 				implementing comprehensive vineyard protection measures that target insect vectors, growers can effectively manage esca and minimize its impact on grapevine 				health and productivity.",
      image : "../../assets/Implement Vineyard Protection.jpg"
    }
  
  ]
  common_rust = [

    {
      title : "Soil Amendments",
      description : "Assessing soil health and pH levels is fundamental to cultivating a thriving crop, as it directly impacts plant growth and susceptibility to diseases like 				common rust. Common rust thrives in acidic soil, so it's crucial to adjust the pH to a slightly acidic to neutral range, which is typically more favorable 				for most crops. This can be achieved through the application of lime or other appropriate soil amendments. By maintaining optimal pH levels, farmers create 				an environment less conducive to rust development, thereby safeguarding their crops and promoting healthier plant growth. Additionally, balanced pH levels 				support nutrient availability, root development, and microbial activity in the soil, further enhancing overall crop productivity and resilience against 				various stressors. Therefore, regular assessment and adjustment of soil pH remain integral components of successful agricultural practices aimed at disease 				prevention and optimal yields.",
      image : "../../assets/Soil Amendments.jpg"
    },
    {
      title : "Biological Control",
      description : "Biological control methods offer sustainable and environmentally friendly solutions to managing common rust and other fungal pathogens. Beneficial 					microorganisms like Trichoderma spp. and mycorrhizal fungi play pivotal roles in suppressing fungal diseases and enhancing plant resilience. Trichoderma 				spp., for instance, produce enzymes that can directly inhibit the growth of rust-causing fungi while also stimulating the plant's immune response. 					Similarly, mycorrhizal fungi form symbiotic relationships with plant roots, promoting nutrient uptake and enhancing the plant's ability to withstand disease 				pressure. These biological control agents can be applied to the soil or foliage following manufacturer's instructions, effectively integrating them into 				agricultural practices without disrupting existing ecosystems. By harnessing the power of nature's own defense mechanisms, farmers can reduce reliance on 				chemical fungicides, mitigate environmental impacts, and foster healthier, more resilient crops in the face of common rust and other fungal diseases.",
      image : "../../assets/Consider Biological Controls.jpg"
    },
    {
      title : "Foliar Applications",
      description : "Foliar applications of organic solutions containing plant extracts rich in antifungal properties, such as garlic, onion, or chili pepper extracts, represent 				an effective and eco-friendly approach to managing common rust infections. These natural compounds contain bioactive substances known to inhibit fungal 				growth, offering a safe alternative to synthetic fungicides. Diluting the extracts in water and applying them to the foliage regularly can serve as a 					proactive measure against common rust, helping to reduce the severity of infections and minimize crop damage. Furthermore, these organic foliar sprays not 				only combat fungal pathogens but also contribute to overall plant health by providing additional nutrients and promoting systemic resistance. By 					incorporating such sustainable practices into agricultural routines, farmers can mitigate the risk of common rust outbreaks while fostering environmentally 				responsible crop management strategies.",
      image : "../../assets/Foliar Applications.jpeg"
    },
    {
      title : "Nutrient Management",
      description : "Nutrient management plays a critical role in preventing diseases like common rust and maintaining robust plant defenses. Ensuring proper nutrient balance and 				micronutrient availability is essential, as deficiencies in key nutrients like nitrogen, potassium, and magnesium can weaken plants' natural defense 					mechanisms. Conducting regular soil tests to assess nutrient levels provides valuable insights into the specific needs of crops, enabling farmers to tailor 				fertilizer applications or soil amendments accordingly. By optimizing plant nutrition, farmers can bolster plant immunity and resilience, making them less 				susceptible to common rust and other diseases. Additionally, a well-nourished crop is better equipped to withstand environmental stresses and achieve 					optimal growth and yield potential. Therefore, prioritizing nutrient management practices is integral to promoting overall crop health and productivity 				while minimizing the risk of disease outbreaks like common rust.",
      image : "../../assets/Nutrient Management.jpg"
    },
    {
      title : "Phosphite Sprays",
      description : "Phosphite-based fungicides offer an effective preventative measure against common rust by stimulating plant defense mechanisms and bolstering resistance to 				fungal pathogens. These formulations have demonstrated efficacy in enhancing plant immunity, making them valuable tools for disease management in 					agriculture. By applying phosphite sprays as recommended by the manufacturer, particularly during periods of elevated disease pressure or before rust 					symptoms manifest, farmers can proactively protect their crops and minimize the risk of infection. Additionally, phosphite-based treatments provide a 					sustainable alternative to traditional fungicides, reducing reliance on chemical interventions while promoting healthier, more resilient crops. 					Incorporating phosphite sprays into disease management strategies can thus contribute to more sustainable agricultural practices and improved crop yields in 				the face of common rust and other fungal diseases.",
      image : "../../assets/Spraying-Fungicide-on-Leaves.jpg"
    },
    {
      title : "Heat Treatment",
      description : "Heat treatment methods, such as hot water treatment or seed drying, offer an effective strategy for controlling common rust in seeds or planting material. By 				subjecting seeds to high temperatures, these methods help eliminate fungal spores present on the seed surface, thereby reducing the risk of introducing rust 				infections into the crop. Hot water treatment involves immersing seeds in hot water for a specific duration, effectively killing pathogens without harming 				the seeds themselves. Similarly, seed drying utilizes controlled heat to reduce moisture levels in seeds, creating an unfavorable environment for fungal 				growth. By incorporating heat treatment into seed preparation protocols, farmers can proactively safeguard their crops against common rust and other seed-				borne diseases, ultimately promoting healthier plant establishment and crop productivity. Additionally, these methods offer a sustainable and 						environmentally friendly approach to disease management, aligning with principles of integrated pest management and reducing the need for chemical 					interventions.",
      image : "../../assets/Heat Treatment.jpg"
    }
  
  ]

  gray_leaf_spot = [

    {
      title : "Fungicide Applications",
      description : "Fungicide applications represent a crucial component of integrated disease management strategies for controlling gray leaf spot, particularly during periods 				of heightened disease pressure or when susceptible hybrids are planted. Selecting fungicides labeled specifically for gray leaf spot control and adhering 				closely to manufacturer instructions regarding application timing, rates, and safety precautions is paramount. Proactive application of fungicides, even 				before symptoms appear, can be beneficial as a preventative measure to protect new foliage from infection. By incorporating fungicide treatments into 					agricultural practices, farmers can effectively mitigate the impact of gray leaf spot on crop yield and quality. However, it's essential to approach 					fungicide use judiciously, considering factors such as resistance management, environmental impact, and overall sustainability goals. Integrating fungicide 				applications with other disease management techniques, such as crop rotation and genetic resistance, can help optimize control strategies while minimizing 				reliance on chemical interventions.",
      image : "../../assets/Spraying-Fungicide-on-Leaves.jpg"
    },
    {
      title : "Nutrient Management",
      description : "Nutrient management is pivotal in promoting plant health and resilience to diseases like gray leaf spot. Maintaining optimal soil fertility and balanced 				nutrition is key, with particular attention to adequate levels of nitrogen, potassium, phosphorus, and micronutrients as recommended by soil test results. 				However, it's crucial to exercise caution, especially with nitrogen fertilization, as excessive levels can inadvertently exacerbate gray leaf spot by 					fostering lush, susceptible foliage. Too much nitrogen can promote rapid vegetative growth, creating an environment conducive to disease development. 					Therefore, a nuanced approach to nutrient management is essential, aiming for a balance that supports plant growth and vigor without increasing 					susceptibility to diseases. By carefully managing nutrient inputs and adhering to soil test recommendations, farmers can optimize crop health and resilience 				while minimizing the risk of gray leaf spot outbreaks. Additionally, integrating nutrient management practices with other disease prevention strategies, 				such as crop rotation and fungicide applications, can further enhance overall disease management efforts.",
      image : "../../assets/Nutrient Management.jpg"
    },
    {
      title : "Irrigation Management",
      description : "Effective irrigation management is crucial for minimizing leaf wetness periods and creating unfavorable conditions for fungal growth, thereby mitigating the 				risk of diseases like gray leaf spot. Implementing practices such as drip irrigation or applying water early in the day facilitates rapid drying of foliage, 				reducing the duration of leaf wetness and limiting the opportunity for fungal pathogens to establish and proliferate. By avoiding overhead irrigation 					methods that wet the foliage, farmers can further prevent the spread of disease, as moist conditions on leaves provide an ideal environment for fungal 					spores to germinate and infect plants. Careful irrigation management not only helps preserve crop health and productivity but also contributes to 					sustainable water use practices by optimizing water efficiency and reducing the need for chemical interventions to control fungal diseases. Incorporating 				these strategies into agricultural routines enables farmers to proactively manage disease risk while promoting overall crop resilience and yield 					stability.",
      image : "../../assets/Irrigation Management.jpeg"
    },
    {
      title : "Pruning and Thinning",
      description : "Pruning and thinning practices are essential techniques for managing fungal diseases like gray leaf spot by improving air circulation and reducing humidity 				levels within the crop canopy. By removing lower leaves and thinning out dense canopy areas, farmers create a more open and ventilated environment, which 				inhibits the buildup of moisture and reduces the likelihood of fungal spore germination and disease progression. Improved air circulation facilitates faster 				drying of foliage after rain or irrigation, minimizing the duration of leaf wetness periods that are conducive to fungal growth. Additionally, pruning and 				thinning allow for better penetration of sunlight into the canopy, which can further inhibit fungal development due to the ultraviolet radiation's 					germicidal effects. Incorporating these cultural practices into crop management strategies enhances overall disease management efforts while promoting crop 				health and productivity in a sustainable manner.",
      image : "../../assets/pruning.jpeg"
    },
    {
      title : "Crop Monitoring",
      description : "Regular crop monitoring is essential for effectively managing gray leaf spot and minimizing its impact on crop yield and quality. Farmers should conduct 				frequent field inspections throughout the growing season, scouting for signs of gray leaf spot development such as new lesions and assessing disease 					severity levels. By closely monitoring disease progression, farmers can accurately gauge the need for additional management interventions, such as fungicide 				applications or cultural practices like pruning and thinning. Keeping detailed records of disease incidence, severity, and treatment efficacy allows farmers 				to track trends over time and make informed decisions for future management strategies. This proactive approach to crop monitoring not only helps in 					controlling gray leaf spot but also contributes to overall disease management and optimization of crop health and productivity. Additionally, by staying 				vigilant and responsive to changes in disease pressure, farmers can implement timely interventions to minimize economic losses and ensure sustainable crop 				production.",
      image : "../../assets/Crop Monitoring.jpg"
    }
  
  ]

  leaf_blight = [
    {
      title : "Prune Infected Leaves",
      description : "Pruning infected leaves and plant parts is a crucial step in managing diseases like gray leaf spot effectively. By promptly removing visibly infected 					foliage, farmers can prevent the further spread of the disease within the crop canopy. It's essential to use sterilized pruning tools to minimize the risk 				of inadvertently transmitting the pathogen to healthy plants. Once pruned, it's vital to dispose of the infected plant material away from the garden or 				field to prevent reinfection. This helps break the disease cycle and reduces the reservoir of fungal spores in the immediate vicinity, ultimately aiding in 				disease control efforts. Additionally, removing infected plant material can improve airflow and reduce humidity levels within the crop canopy, creating less 				favorable conditions for fungal growth and further disease development. Incorporating regular pruning and sanitation practices into crop management routines 				is key to limiting the impact of gray leaf spot and promoting overall crop health and productivity.",
      image : "../../assets/pruning.jpeg"
    },
    {
      title : "Practice Good Sanitation",
      description : "Pruning infected leaves and plant parts is a crucial step in managing diseases like gray leaf spot effectively. By promptly removing visibly infected 					foliage, farmers can prevent the further spread of the disease within the crop canopy. It's essential to use sterilized pruning tools to minimize the risk 				of inadvertently transmitting the pathogen to healthy plants. Once pruned, it's vital to dispose of the infected plant material away from the garden or 				field to prevent reinfection. This helps break the disease cycle and reduces the reservoir of fungal spores in the immediate vicinity, ultimately aiding in 				disease control efforts. Additionally, removing infected plant material can improve airflow and reduce humidity levels within the crop canopy, creating less 				favorable conditions for fungal growth and further disease development. Incorporating regular pruning and sanitation practices into crop management routines 				is key to limiting the impact of gray leaf spot and promoting overall crop health and productivity.",
      image : "../../assets/maintain hygiene.jpeg"
    },
    {
      title : "Promote Air Circulation",
      description : "Promoting air circulation around plants is essential for preventing the development and spread of fungal diseases like gray leaf spot. By spacing plants 				adequately and removing weeds or other vegetation that obstruct airflow, farmers can create an environment that is less conducive to fungal growth. Improved 				air circulation helps reduce humidity levels within the crop canopy, minimizing the conditions necessary for fungal spores to germinate and infect plants. 				Adequate spacing between plants also reduces competition for light and nutrients, promoting healthier plant growth and vigor. Additionally, by removing 				weeds or other vegetation that can harbor fungal pathogens, farmers further mitigate the risk of disease outbreaks. Incorporating practices that promote air 				circulation into crop management strategies is therefore crucial for maintaining crop health and productivity while reducing reliance on chemical 					fungicides.",
      image : "../../assets/improve air circulation.jpeg"
    },
    {
      title : "Avoid Overhead Irrigation",
      description : "Avoiding overhead irrigation methods that wet the foliage is crucial in preventing fungal infections, including gray leaf spot. By minimizing leaf wetness 				periods, farmers can create an environment less favorable for fungal growth and reduce the risk of disease development. Watering plants at the base early in 				the day allows leaves to dry quickly, effectively limiting the duration of moisture on the foliage, which is essential for fungal spore germination and 				infection. This practice not only helps prevent diseases but also conserves water by directing it more efficiently to the plant roots where it is needed 				most. By incorporating this irrigation strategy into crop management practices, farmers can promote healthier plants, reduce the need for chemical 					interventions, and ultimately enhance overall crop yield and quality.",
      image : "../../assets/Avoid Overhead Irrigation.jpg"
    },
    {
      title : "Apply Fungicides",
      description : "When cultural measures alone are insufficient to manage leaf blight effectively, the application of fungicides can be a valuable tool in disease control. 				Selecting fungicides labeled specifically for leaf blight control and tailored to the affected plant species is essential. Following the manufacturer's 				instructions regarding application timing, rates, and safety precautions ensures optimal efficacy while minimizing potential risks to human health and the 				environment. Fungicide application should be considered especially if the disease severity is high or if it persists despite implementing cultural 					practices. However, it's crucial to approach fungicide use judiciously, considering factors such as resistance management, potential environmental impacts, 				and overall sustainability goals. Integrating fungicide applications with other disease management techniques can help optimize control strategies while 				minimizing reliance on chemical interventions, ultimately promoting healthier plants and sustainable crop production practices.",
      image : "../../assets/Spraying-Fungicide-on-Leaves.jpg"
    },
    {
      title : "Utilize Organic Solutions",
      description : "Utilizing organic solutions for fungal disease management presents a sustainable and eco-friendly approach to controlling leaf blight and other plant 					diseases. Organic fungicides or homemade remedies containing ingredients with natural antifungal properties, such as neem oil, baking soda, garlic, or 					copper sulfate, offer effective alternatives to synthetic chemicals. These ingredients have been shown to inhibit fungal growth and reduce disease severity 				when applied preventatively. Diluting these solutions according to recommended ratios and applying them to the foliage provides an additional layer of 					defense against leaf blight while minimizing environmental impact. Furthermore, organic solutions often pose fewer risks to beneficial insects and non-					target organisms, making them suitable for use in integrated pest management strategies. By incorporating organic fungicides into disease management 					protocols, farmers can promote healthier plants, reduce reliance on synthetic chemicals, and foster more sustainable agricultural practices.",
      image : "../../assets/Utilize Organic Solutions.jpeg"
    },
    {
      title : "Enhance Plant Health",
      description : "Enhancing plant health through comprehensive management practices is integral to mitigating the impact of diseases like leaf blight. Proper watering, 					fertilization, and soil management techniques are essential components of maintaining overall plant vigor. Well-hydrated plants are more resilient to stress 				and better equipped to fend off diseases. Similarly, providing balanced nutrition through appropriate fertilization ensures that plants have the essential 				nutrients needed to support robust growth and strong immune responses. Additionally, cultivating crops in well-drained, nutrient-rich soil promotes root 				development and overall plant health, enhancing their ability to withstand disease pressure and recover from infections. By prioritizing plant health 					through holistic management practices, farmers can foster resilient crops that are better able to resist diseases like leaf blight, ultimately leading to 				improved yields and sustainable agricultural production.",
      image : "../../assets/Enhance Plant Health.jpeg"
    }
  ]

  healthy = [
    {
      title : "Provide Adequate Light",
      description : "Providing adequate light is essential for optimizing plant growth and health, whether indoors or outdoors. Understanding the specific light requirements of 				each plant species is crucial for ensuring their vitality and productivity. Most indoor plants thrive in bright, indirect light, which mimics the conditions 				found under the canopy of trees in their natural habitats. However, some plants may require direct sunlight or partial shade to flourish. By carefully 					observing the plant's response to its current location and adjusting its placement as needed to optimize light exposure, gardeners can ensure that their 				plants receive the right amount and intensity of light. Adequate light not only fuels photosynthesis and promotes healthy growth but also plays a role in 				regulating plant metabolism, flowering, and fruiting. Therefore, prioritizing light requirements and providing suitable illumination conditions contribute 				significantly to the overall well-being and success of plants in both indoor and outdoor settings.",
      image : "../../assets/Provide Adequate Light.jpg"
    },
    {
      title : "Water Properly",
      description : "Proper watering is essential for maintaining plant health and preventing issues such as root rot or dehydration. Consistency and attentiveness to individual 				plant needs are key principles to follow. Overwatering, where soil remains excessively wet for prolonged periods, can suffocate roots and promote fungal 				growth, leading to root rot and other problems. On the other hand, underwatering can result in wilting, stunted growth, and eventual dehydration. Regularly 				checking the soil moisture level by feeling the soil or using a moisture meter helps determine when watering is necessary. Adjusting the watering schedule 				based on factors like season, temperature, humidity, and plant growth stage ensures that plants receive the appropriate amount of moisture. By adhering to 				proper watering practices and responding to the specific needs of each plant, gardeners can maintain optimal soil moisture levels, promote healthy root 				development, and support overall plant vitality.",
      image : "../../assets/Irrigation Management.jpeg"
    },
    {
      title : "Maintain Proper Drainage",
      description : "Maintaining proper drainage is essential for fostering healthy root growth and preventing water-related issues in plants. By using well-draining soil and 				pots equipped with drainage holes, gardeners can create an environment that allows excess water to escape freely from the root zone. Waterlogged conditions 				can lead to root suffocation, oxygen deprivation, and the development of root rot diseases, ultimately compromising plant health and vigor. Proper drainage 				ensures that water moves through the soil quickly, preventing it from pooling around the roots and promoting oxygen uptake by the roots. Additionally, good 				drainage helps prevent the buildup of salts and other harmful substances in the soil, which can occur when water accumulates and evaporates repeatedly. By 				prioritizing proper drainage in plant containers or garden beds, gardeners can create optimal growing conditions, minimize the risk of water-related stress, 				and support robust plant growth and development.",
      image : "../../assets/Maintain Proper Drainage.jpg"
    },
    {
      title : "Provide Nutrients",
      description : "Providing adequate nutrients through regular fertilization is crucial for promoting healthy growth and development in plants. A balanced fertilizer contains 				essential nutrients such as nitrogen, phosphorus, and potassium, which are necessary for various physiological processes and overall plant vigor. Following 				the recommended dosage and application frequency specified on the fertilizer label ensures that plants receive the appropriate amount of nutrients without 				risking overfertilization, which can lead to nutrient imbalances and root burn. Overfertilizing can overwhelm the plant with excessive salts, causing root 				damage and inhibiting nutrient uptake. By adhering to proper fertilization practices, gardeners can maintain optimal nutrient levels in the soil, support 				robust plant growth, and minimize the risk of nutrient deficiencies or toxicities. Additionally, choosing a fertilizer formulation tailored to the specific 				needs of the plant species and growth stage can further enhance nutrient uptake and overall plant health.",
      image : "../../assets/Nutrient Management.jpg"
    },
    {
      title : "Prune and Trim",
      description : "Regular pruning and trimming are essential maintenance tasks for promoting the health and vitality of plants. Removing dead or yellowing leaves, as well as 				overgrown or damaged parts, not only enhances the plant's aesthetic appeal but also supports its overall well-being. Pruning stimulates the growth of new 				shoots and foliage, rejuvenating the plant and encouraging a more compact and vigorous form. Additionally, by eliminating diseased or damaged tissue, 					pruning reduces the risk of fungal and bacterial infections, improving plant resilience to pests and diseases. Moreover, trimming helps improve air 					circulation within the canopy, reducing the likelihood of moisture buildup and fungal growth. Overall, incorporating regular pruning and trimming into plant 				care routines not only enhances the plant's appearance but also fosters its health and longevity, contributing to a thriving and vibrant garden or indoor 				space.",
      image : "../../assets/pruning.jpeg"
    },
    {
      title : "Inspect for Pests and Diseases",
      description : "Regular inspection for pests and diseases is crucial for maintaining the health and vigor of plants. By routinely examining plants for signs of pests, such 				as visible insects or mites, and symptoms of diseases, such as wilting, discoloration, or abnormal growth, gardeners can detect issues early and take timely 				action. Prompt treatment of pest infestations or disease outbreaks is essential to prevent further damage and ensure plant survival. Depending on the 					specific pest or disease, appropriate methods such as insecticidal soap for insect pests or fungicides for fungal diseases can be employed. Additionally, 				implementing preventive measures such as crop rotation, companion planting, and maintaining proper plant hygiene can help reduce the risk of pest and 					disease problems. By staying vigilant and addressing issues promptly, gardeners can protect their plants from damage and maintain a healthy and thriving 				garden.",
      image : "../../assets/Inspect for Pests and Diseases.jpg"
    },
    {
      title : "Maintain Cleanliness",
      description : "Maintaining cleanliness around the plant and its immediate environment is essential for promoting optimal plant health and vitality. Dust accumulation on the 				leaves can obstruct the plant's ability to photosynthesize efficiently and may also attract pests or pathogens. Regularly removing dust from the leaves 				using a damp cloth or gentle shower helps ensure that the plant can absorb sunlight and exchange gases effectively. Additionally, cleaning the pot and 					saucer periodically prevents the buildup of debris, algae, or mineral deposits, which can harbor pests, pathogens, or impede proper drainage. By keeping the 				plant and its surroundings clean, gardeners create a healthier growing environment, reducing the risk of stressors that can compromise plant health and 				vigor. This simple yet important maintenance practice contributes to the overall well-being and longevity of indoor and outdoor plants.",
      image : "../../assets/maintain hygiene.jpeg"
    }
  ]


  returnDisease = (diseaseName:string)=>{
    console.log(diseaseName)
    if(diseaseName=="BLACK ROT"){
      return this.blackRot;
    }
    else if(diseaseName=="ESCA"){
      return this.esca;
    }
    else if(diseaseName=="COMMON RUST"){
      return this.common_rust;
    }
    else if(diseaseName=="GRAY LEAF SPOT"){
      return this.gray_leaf_spot;
    }
    else if(diseaseName=="LEAF BLIGHT"){
      return this.leaf_blight;
    }

    else if(diseaseName=="HEALTHY"){
      return this.healthy;
    }


    return this.notfound;

  }


}
