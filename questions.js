const QUESTIONS = [
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "A capnograph reading falls from 38 to 21 mmHg over four breaths during laparoscopy while ventilator settings are unchanged. What does this most directly indicate?",
    "options": {
      "A": "The carbon dioxide absorbent in the circle system has become completely exhausted",
      "B": "The patient has developed acute bronchospasm with obstruction to expiratory gas flow",
      "C": "Less carbon dioxide is being delivered to the lung by the pulmonary circulation",
      "D": "The endotracheal tube cuff has deflated and gas is leaking around it into the pharynx"
    },
    "answer": "C",
    "explanation": "Carbon dioxide reaches the alveolus in blood, so with ventilation unchanged a fall means delivery has fallen from reduced cardiac output or pulmonary obstruction. Exhausted absorbent raises the inspired baseline rather than lowering the end-tidal value. Bronchospasm slopes the plateau rather than lowering the whole trace. A cuff leak reduces measured volumes and produces a sloping downstroke, not an abrupt fall.",
    "id": 1
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "At sea level with a normal arterial carbon dioxide, what is the approximate alveolar oxygen partial pressure in a patient breathing 100 percent oxygen?",
    "options": {
      "A": "About 760 millimeters of mercury, since inspired gas fully replaces the alveolar contents",
      "B": "About 100 millimeters of mercury, because alveolar gas equilibrates fully with capillary blood",
      "C": "About 500 millimeters of mercury, once the shunt fraction has been subtracted from inspired gas",
      "D": "About 663 millimeters of mercury, from barometric pressure minus water vapor and carbon dioxide"
    },
    "answer": "D",
    "explanation": "The alveolar gas equation gives 760 minus 47 for water vapor, times 1.0, minus 40 divided by 0.8, which is 663. The barometric value ignores water vapor and carbon dioxide, both of which occupy alveolar space. The room air figure of 100 applies at an inspired fraction of 0.21. Shunt affects arterial rather than alveolar oxygen tension.",
    "id": 2
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Hemoglobin is 15 grams per deciliter and saturation is 100 percent at an oxygen tension of 100. What is the approximate ratio of bound to dissolved oxygen?",
    "options": {
      "A": "About seventy to one, because bound oxygen is 20 and dissolved oxygen is 0.3 per deciliter",
      "B": "About seven to one, since dissolved oxygen contributes meaningfully at normal arterial tensions",
      "C": "About twenty to one, with dissolved oxygen carrying a small but useful fraction of the total",
      "D": "About two hundred to one, as dissolved oxygen is negligible at any clinically relevant tension"
    },
    "answer": "A",
    "explanation": "Bound oxygen is 1.34 times 15 times 1.0, giving about 20 milliliters per deciliter, and dissolved is 0.003 times 100, giving 0.3, a ratio near seventy. The lower ratios overstate the dissolved contribution substantially. Two hundred to one would require either a much higher hemoglobin or a far lower oxygen tension than stated.",
    "id": 3
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "One percent isoflurane is delivered at an altitude where barometric pressure is 500 millimeters of mercury. What is its partial pressure there?",
    "options": {
      "A": "About 7.6 millimeters of mercury, unchanged from sea level because percentage is what determines effect",
      "B": "About 5 millimeters of mercury, since partial pressure is the percentage of a lower total pressure",
      "C": "About 11.6 millimeters of mercury, because reduced ambient pressure concentrates the delivered vapor",
      "D": "About 1 millimeter of mercury, as the percentage figure itself expresses the partial pressure directly"
    },
    "answer": "B",
    "explanation": "Partial pressure is the fractional concentration multiplied by total pressure, so 0.01 times 500 gives 5 millimeters of mercury. The sea level figure of 7.6 assumes a barometric pressure of 760. Reduced pressure lowers rather than raises the partial pressure of a fixed percentage. A percentage is a ratio and is not itself a pressure.",
    "id": 4
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "A pulse oximeter reads a fixed 85 percent while an arterial gas shows an oxygen tension of 210 with a calculated saturation of 99 percent. What explains this?",
    "options": {
      "A": "Methemoglobin absorbs at both wavelengths and drives the absorbance ratio toward unity",
      "B": "Severe anemia has reduced the total hemoglobin available for the device to interrogate",
      "C": "The oximeter probe has failed and is producing a random value from electrical noise",
      "D": "Peripheral vasoconstriction has reduced the pulsatile signal below the detection threshold"
    },
    "answer": "A",
    "explanation": "A ratio of one maps to about 85 percent in the calibration table, which is the signature of methemoglobinemia. Anemia does not change saturation because saturation is a percentage of whatever hemoglobin is present. A failed probe gives no waveform rather than a stable plausible number. Vasoconstriction degrades the waveform and produces erratic values rather than a fixed reading.",
    "id": 5
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "An oxygen E cylinder gauge reads 950 pounds per square inch. At a delivered flow of 6 liters per minute, roughly how long will it last?",
    "options": {
      "A": "About 15 minutes, because gauge pressure falls faster than contents in a compressed gas cylinder",
      "B": "About 110 minutes, as the full cylinder capacity is available until the pressure reaches zero",
      "C": "About 25 minutes, once the reserve volume needed for machine dead space is subtracted",
      "D": "About 55 minutes, since half of a 660 liter cylinder leaves roughly 330 liters available"
    },
    "answer": "D",
    "explanation": "Oxygen is above its critical temperature so contents fall in proportion to pressure, and 950 of about 1900 is half of 660 liters, giving 330 divided by 6. Pressure and contents fall together for a true gas rather than at different rates. Only the remaining half is available, not the full capacity. Machine dead space does not consume a meaningful share of cylinder contents.",
    "id": 6
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Which single measurement change appears earliest in malignant hyperthermia and should trigger the diagnosis?",
    "options": {
      "A": "A core temperature rising by more than one degree Celsius every five minutes",
      "B": "A serum potassium above six millimoles per liter with peaked T waves on the monitor",
      "C": "An end-tidal carbon dioxide rising despite increases in delivered minute ventilation",
      "D": "A creatine kinase concentration exceeding twenty thousand units per liter on testing"
    },
    "answer": "C",
    "explanation": "Refractory hypercapnia is the earliest and most sensitive sign because carbon dioxide production rises immediately with the hypermetabolic state. Temperature is a late sign and waiting for it costs the interval in which dantrolene works best. Hyperkalemia and a raised creatine kinase both follow muscle breakdown and appear later still.",
    "id": 7
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Under the standards for basic anesthetic monitoring, how must arterial blood pressure and heart rate be determined during general anesthesia?",
    "options": {
      "A": "Continuously by an invasive arterial catheter in every patient receiving a general anesthetic",
      "B": "At least every five minutes, with one additional method of evaluating circulation in use",
      "C": "At least every fifteen minutes, provided the electrocardiogram is continuously displayed",
      "D": "Whenever the anesthesiologist judges that a clinically significant change may have occurred"
    },
    "answer": "B",
    "explanation": "The standards specify determination at least every five minutes together with one of palpated pulse, auscultation, an arterial trace, ultrasound, or plethysmography. Invasive monitoring is indicated by the patient and procedure rather than mandated universally. A fifteen minute interval is far longer than the standard permits. Discretionary measurement is precisely what a minimum standard exists to replace.",
    "id": 8
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Which pair of concepts is most often confused when candidates answer questions about inhalational agents?",
    "options": {
      "A": "Blood gas coefficient governing speed and oil gas coefficient governing potency of an agent",
      "B": "Minimum alveolar concentration and the concentration required to abolish movement entirely",
      "C": "Alveolar ventilation and the total minute volume delivered by the anesthesia ventilator",
      "D": "Functional residual capacity and the residual volume that cannot be exhaled from the lung"
    },
    "answer": "A",
    "explanation": "Blood solubility sets the rate of rise of alveolar concentration while lipid solubility sets potency, and blurring them produces inconsistent answers. The second pair differs by definition rather than by being confused. Alveolar ventilation and minute volume are related by dead space and are rarely mixed up. Functional residual capacity and residual volume are distinct volumes with a clear relationship.",
    "id": 9
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "A liter of five percent dextrose is infused into a euvolemic adult. Approximately how much remains in the plasma after equilibration?",
    "options": {
      "A": "About 250 milliliters, since it distributes through the extracellular fluid compartment only",
      "B": "About 80 milliliters, as free water distributes through total body water of roughly 42 liters",
      "C": "About 500 milliliters, because the glucose exerts an osmotic effect that retains half the volume",
      "D": "About 1000 milliliters, given that all infused crystalloid initially remains within the vasculature"
    },
    "answer": "B",
    "explanation": "Once glucose is metabolized the residue is free water distributing through total body water, of which plasma is roughly one thirteenth. The 250 milliliter figure applies to an isotonic crystalloid confined to extracellular fluid. Metabolized glucose exerts no lasting osmotic effect. No crystalloid remains entirely intravascular after equilibration.",
    "id": 10
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Which engineering control most directly prevents a nitrous oxide cylinder being mounted on an oxygen yoke of the anesthesia machine?",
    "options": {
      "A": "The diameter index safety system applied to the pipeline hose connections at the machine",
      "B": "The oxygen ratio controller linking nitrous oxide flow to the oxygen flow control valve",
      "C": "The oxygen failure warning device that sounds when supply pressure falls below threshold",
      "D": "The pin index safety system, with two pins in a gas specific configuration on the yoke"
    },
    "answer": "D",
    "explanation": "Pin indexing physically prevents a cylinder engaging a yoke intended for a different gas. The diameter index system performs the analogous function for pipeline connections rather than cylinders. The ratio controller prevents a hypoxic mixture from correctly connected supplies. The failure alarm reports pressure and says nothing about which gas is present.",
    "id": 11
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Below what saturation are pulse oximeter readings extrapolated rather than derived from measurements in human volunteers?",
    "options": {
      "A": "About 90 percent, below which motion artefact and low perfusion dominate the returned signal",
      "B": "About 80 percent, where the oxyhemoglobin dissociation curve begins its steep descending limb",
      "C": "About 70 percent, since ethics committees will not permit volunteers to be desaturated further",
      "D": "About 50 percent, corresponding to the P50 of hemoglobin at normal pH and temperature"
    },
    "answer": "C",
    "explanation": "Calibration tables are built by desaturating volunteers, and ethical limits stop that process around 70 to 75 percent. Above 90 percent the device is at its most accurate rather than extrapolating. The 80 percent value marks a steep part of the curve but not the limit of calibration. The P50 describes hemoglobin affinity rather than device calibration.",
    "id": 12
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "A central venous pressure is reported as 10 centimeters of water. What is the approximate equivalent in millimeters of mercury?",
    "options": {
      "A": "About 13.6 millimeters of mercury, since mercury is denser than water by that factor",
      "B": "About 7.4 millimeters of mercury, because one millimeter of mercury is 1.36 centimeters of water",
      "C": "About 10 millimeters of mercury, as the two units are interchangeable at clinical pressures",
      "D": "About 1.4 millimeters of mercury, dividing by the ratio of the two densities directly"
    },
    "answer": "B",
    "explanation": "Dividing 10 by 1.36 gives about 7.4 millimeters of mercury. Multiplying rather than dividing inverts the conversion and inflates the value. Treating the units as interchangeable is the specific error the question tests. The value near 1.4 comes from dividing by about seven, which corresponds to no physical relationship between the two units.",
    "id": 13
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Which factor contributed most to the fall in anesthetic mortality over the second half of the twentieth century?",
    "options": {
      "A": "The introduction of mandatory monitoring standards including pulse oximetry and capnography",
      "B": "The replacement of halothane by newer volatile agents with less myocardial depression",
      "C": "The widespread adoption of regional anesthesia in place of general anesthesia for most surgery",
      "D": "Improvements in surgical technique that shortened operating times across all specialties"
    },
    "answer": "A",
    "explanation": "Mandatory monitoring removed two entire classes of catastrophe, unrecognized hypoxemia and unrecognized esophageal intubation, and is the change most consistently credited. Newer agents improved the margin of safety without addressing undetected events. Regional techniques remain a minority of anesthetics. Shorter operations reduce exposure without preventing the specific events that caused deaths.",
    "id": 14
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "A patient is anesthetized for a case in which movement must be prevented but the anesthesiologist wishes to minimize volatile dose. Which principle applies?",
    "options": {
      "A": "Minimum alveolar concentration measures a cortical endpoint that cannot be modified by other drugs",
      "B": "Movement is prevented only by neuromuscular blockade and is unaffected by anesthetic concentration",
      "C": "Minimum alveolar concentration measures a spinal cord endpoint and can be reduced by adding an opioid",
      "D": "Minimum alveolar concentration is fixed for each agent and is unchanged by any coadministered drug"
    },
    "answer": "C",
    "explanation": "Movement in response to incision is mediated at spinal level, and opioids, nitrous oxide, and alpha-2 agonists all reduce the volatile requirement. Awareness rather than movement is the cortical endpoint, measured by MAC-awake. Neuromuscular blockade prevents movement but does not reduce the anesthetic requirement. Many drugs and physiological states alter minimum alveolar concentration substantially.",
    "id": 15
  },
  {
    "chapter": 1,
    "domain": "foundations",
    "question": "Which statement about the words continually and continuously in monitoring standards is correct?",
    "options": {
      "A": "Both terms are used interchangeably and describe measurement without any interruption at all",
      "B": "Continually means without interruption, while continually applies only to invasive monitors",
      "C": "Continuously describes intermittent sampling, while continually describes a real time display",
      "D": "Continually means repeated regularly and frequently, while continuously means without interruption"
    },
    "answer": "D",
    "explanation": "The standards define continually as repeated regularly and frequently in steady rapid succession and continuously as prolonged without interruption. The electrocardiogram is continuous while cuff blood pressure is continual. The choice that defines continually twice contradicts itself and misassigns the terms. Calling continuous sampling intermittent reverses both definitions.",
    "id": 16
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which laryngeal cartilage is the only complete ring in the entire airway, and what practical consequence follows?",
    "options": {
      "A": "The thyroid cartilage, which can be compressed to occlude the esophagus behind it during induction",
      "B": "The cricoid cartilage, which can be pressed backward and which narrows circumferentially with edema",
      "C": "The epiglottis, which can be lifted directly to expose the glottis during straight blade laryngoscopy",
      "D": "The arytenoid cartilage, which rotates to abduct the cords when the posterior muscle contracts"
    },
    "answer": "B",
    "explanation": "The cricoid is a complete ring, which allows posterior compression and means edema reduces the lumen in every direction. The thyroid cartilage is open posteriorly and cannot transmit pressure to the esophagus. The epiglottis is a leaf of elastic cartilage, not a ring. The arytenoids are paired pyramidal cartilages sitting on the cricoid lamina.",
    "id": 17
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "A patient develops stridor and airway obstruction after thyroid surgery. Which nerve injury pattern best explains this?",
    "options": {
      "A": "Unilateral recurrent laryngeal nerve injury leaving one cord in the paramedian position",
      "B": "Bilateral external branch of superior laryngeal nerve injury weakening the cricothyroid muscles",
      "C": "Unilateral internal branch of superior laryngeal nerve injury abolishing supraglottic sensation",
      "D": "Bilateral recurrent laryngeal nerve injury leaving both cords unopposed by the only abductor"
    },
    "answer": "D",
    "explanation": "The posterior cricoarytenoid is the only abductor, so bilateral injury leaves both cords adducted and obstructing. Unilateral recurrent injury produces hoarseness rather than obstruction. External branch injury weakens cord tensing and alters voice range without obstructing. Internal branch injury produces loss of sensation and aspiration risk rather than stridor.",
    "id": 18
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which nerve supplies sensation to the larynx above the vocal cords, and how is it usually blocked?",
    "options": {
      "A": "The internal branch of the superior laryngeal nerve, blocked below the greater cornu of the hyoid",
      "B": "The recurrent laryngeal nerve, blocked by transtracheal injection through the cricothyroid membrane",
      "C": "The glossopharyngeal nerve, blocked at the base of the palatoglossal arch on each side",
      "D": "The lingual branch of the mandibular nerve, blocked at the anterior tonsillar pillar bilaterally"
    },
    "answer": "A",
    "explanation": "The internal branch pierces the thyrohyoid membrane and supplies the larynx down to the cords, and is blocked just inferior to the greater cornu of the hyoid. The recurrent laryngeal nerve supplies sensation below the cords and is covered by transtracheal injection. The glossopharyngeal nerve supplies the oropharynx and posterior tongue. The lingual nerve supplies the anterior tongue.",
    "id": 19
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which set of dimensions best describes the cricothyroid membrane in an adult, and what tube size does it accept?",
    "options": {
      "A": "About 20 to 25 millimeters high and 30 to 40 wide, accepting a tube of about 8.0 millimeters",
      "B": "About 3 to 5 millimeters high and 10 to 15 wide, accepting only a narrow bore cannula device",
      "C": "About 8 to 12 millimeters high and 22 to 30 wide, accepting a tube of about 6.0 millimeters",
      "D": "About 15 millimeters high and 15 wide, accepting a standard adult tube of 7.5 millimeters"
    },
    "answer": "C",
    "explanation": "The membrane measures roughly 8 to 12 millimeters vertically and 22 to 30 horizontally, which caps the tube at about 6.0. The larger dimensions overstate the vertical height considerably. The smallest set would not accept even a bougie and does not match cadaveric measurement. A 7.5 tube exceeds the vertical dimension of a typical membrane.",
    "id": 20
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "An endotracheal tube is correctly sited at 23 centimeters at the incisors. What happens when the neck is flexed?",
    "options": {
      "A": "The tip withdraws toward the glottis by up to two centimeters and may cause an accidental extubation",
      "B": "The tip remains fixed because the tube is secured at the teeth and cannot move within the trachea",
      "C": "The tip rotates laterally without changing depth, which alters cuff seal but not tube position",
      "D": "The tip advances toward the carina by up to two centimeters, risking endobronchial intubation"
    },
    "answer": "D",
    "explanation": "The tube follows the nose, so flexion drives the tip toward the carina by as much as two centimeters. Extension rather than flexion withdraws the tip. Securing at the teeth fixes the proximal end while the distal tip still moves with the airway. Lateral rotation of the head withdraws the tip slightly rather than leaving depth unchanged.",
    "id": 21
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Why does an over-advanced tracheal tube almost always enter the right main bronchus?",
    "options": {
      "A": "The right lung has three lobes and therefore a larger total cross sectional airway area",
      "B": "The right main bronchus is longer than the left, giving a larger target for the tube tip",
      "C": "The right main bronchus leaves at about 25 degrees against about 45 degrees on the left",
      "D": "The carina is displaced to the left of the midline by the aortic arch in most adults"
    },
    "answer": "C",
    "explanation": "The shallower right sided angle continues the line of the trachea, so a tube advanced blindly follows it. Lobar anatomy does not determine which bronchus a tube enters. The right main bronchus is shorter than the left, not longer, which is why right sided double lumen tubes are harder to seat. The carina lies close to the midline and its position does not explain the asymmetry.",
    "id": 22
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "In the sniffing position, what movements are used and what do they achieve?",
    "options": {
      "A": "Flexion of the lower cervical spine with extension at the atlanto-occipital joint to align axes",
      "B": "Extension of the whole cervical spine, which lifts the larynx anteriorly out of the visual field",
      "C": "Rotation of the head to the right with slight flexion, which displaces the tongue laterally",
      "D": "Full flexion of the head onto the chest, which shortens the distance to the laryngeal inlet"
    },
    "answer": "A",
    "explanation": "Lower cervical flexion of about 35 degrees with atlanto-occipital extension of about 15 degrees brings the oral, pharyngeal, and laryngeal axes into approximate alignment. Simple extension of the whole spine gives a worse view than the sniffing position in most patients. Head rotation is not part of the maneuver. Full flexion closes the airway rather than opening a line of sight.",
    "id": 23
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which statement about airway obstruction under anesthesia reflects current imaging evidence?",
    "options": {
      "A": "Obstruction is caused solely by the tongue falling back against the posterior pharyngeal wall",
      "B": "The soft palate and the epiglottis contribute at least as much as the tongue to obstruction",
      "C": "Obstruction occurs at the level of the vocal cords in the majority of anesthetized patients",
      "D": "Obstruction is caused chiefly by loss of tone in the muscles of the anterior neck strap group"
    },
    "answer": "B",
    "explanation": "Imaging under anesthesia shows collapse of the soft palate against the posterior wall and of the epiglottis, alongside the tongue. Attributing obstruction to the tongue alone is the traditional teaching that imaging has revised. The cords are not the usual site in an anesthetized patient without laryngospasm. Strap muscle tone is not the principal determinant of pharyngeal patency.",
    "id": 24
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "What is the recommended maximum intracuff pressure for a supraglottic airway device, and why does it matter?",
    "options": {
      "A": "About 20 centimeters of water, above which the device will not seal against positive pressure",
      "B": "About 100 centimeters of water, above which the cuff is at risk of rupture during the case",
      "C": "About 60 centimeters of water, above which mucosal perfusion and pharyngeal nerves are compressed",
      "D": "About 120 centimeters of water, which is the pressure at which the pilot balloon becomes tense"
    },
    "answer": "C",
    "explanation": "Pressures above about 60 centimeters of water compress pharyngeal mucosa and the nerves running in the wall, producing sore throat, tongue numbness, and hoarseness. Twenty centimeters is a typical seal pressure rather than a ceiling. Cuff rupture is not the limiting concern. Pilot balloon tension is a crude and unreliable guide to actual pressure.",
    "id": 25
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which feature of the infant airway most directly requires a shoulder roll rather than a head pillow?",
    "options": {
      "A": "The narrow cricoid ring, which limits the size of tube that can be safely passed",
      "B": "The long omega shaped epiglottis, which obscures the glottis during laryngoscopy",
      "C": "The short trachea, which allows a correctly placed tube to migrate endobronchially",
      "D": "The relatively large occiput, which already flexes the neck when the infant lies supine"
    },
    "answer": "D",
    "explanation": "The large occiput flexes the neck on a flat surface, and a shoulder roll restores neutral alignment. The cricoid ring determines tube size rather than positioning. The epiglottis shape influences blade choice. The short trachea influences depth of insertion and the consequences of head movement.",
    "id": 26
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Why is a nasotracheal tube advanced perpendicular to the face rather than angled toward the bridge of the nose?",
    "options": {
      "A": "To follow the inferior meatus along the floor of the nose and avoid the middle turbinate",
      "B": "To avoid the sphenopalatine ganglion, which lies immediately behind the middle turbinate",
      "C": "To reduce the distance to the glottis and shorten the time taken to complete the intubation",
      "D": "To keep the tube away from the eustachian tube orifice on the lateral nasopharyngeal wall"
    },
    "answer": "A",
    "explanation": "The inferior meatus runs along the floor of the nose parallel to the hard palate, and angling upward drives the tube into the middle turbinate, which bleeds. The sphenopalatine ganglion is a target for topical block rather than a structure avoided by angle. The path length is not meaningfully altered. The eustachian orifice is not a significant hazard in nasal intubation.",
    "id": 27
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which artery lies in the anterior nasal septum and accounts for most epistaxis during nasal instrumentation?",
    "options": {
      "A": "The sphenopalatine artery alone, entering through the sphenopalatine foramen posteriorly",
      "B": "The anastomotic plexus of Kiesselbach on the anteroinferior septum, also called Little's area",
      "C": "The internal carotid artery through the cavernous sinus branches to the nasal cavity",
      "D": "The facial artery running along the lateral wall beneath the inferior turbinate mucosa"
    },
    "answer": "B",
    "explanation": "Kiesselbach plexus is an anastomosis of several vessels in the anteroinferior septum and is the site of most epistaxis. The sphenopalatine artery contributes to that plexus but is not the whole of it and lies posteriorly. The internal carotid does not supply nasal mucosa directly in this way. The facial artery contributes via the superior labial branch rather than running as described.",
    "id": 28
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which structure is the target for the tip of a curved Macintosh blade during direct laryngoscopy?",
    "options": {
      "A": "The posterior surface of the epiglottis, which is lifted directly to expose the laryngeal inlet",
      "B": "The piriform fossa on the right side, which displaces the larynx medially into the visual field",
      "C": "The vallecula, from which traction on the hyoepiglottic ligament tips the epiglottis forward",
      "D": "The interarytenoid notch, which allows the posterior commissure to be seen and a bougie passed"
    },
    "answer": "C",
    "explanation": "The Macintosh tip enters the vallecula and lifts the hyoepiglottic ligament, tipping the epiglottis indirectly. Lifting the epiglottis directly is the technique of a straight Miller blade. The piriform fossa is a recess where tubes and foreign bodies lodge. The interarytenoid notch is a landmark rather than a target for the blade tip.",
    "id": 29
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Which single risk factor for difficult mask ventilation is the strongest in several published series?",
    "options": {
      "A": "A body mass index above thirty kilograms per square meter in an otherwise healthy adult",
      "B": "A history of previous radiotherapy to the neck producing fibrosis of the soft tissues",
      "C": "The absence of teeth in an elderly patient whose dentures have been removed before induction",
      "D": "A Mallampati class of three or four assessed with the patient sitting and tongue protruded"
    },
    "answer": "B",
    "explanation": "Neck irradiation produces fibrosed tissue that neither seals at the skin nor lifts with a jaw thrust, and it consistently emerges as the strongest predictor. Obesity is a well recognized factor but a weaker one. Edentulousness is easily mitigated by leaving dentures in until induction. Mallampati class predicts laryngoscopic difficulty better than mask ventilation.",
    "id": 30
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Where is the narrowest part of the adult airway, and how does this differ in the infant?",
    "options": {
      "A": "The rima glottidis in adults, with the cricoid remaining the narrowest non-distensible level in infants",
      "B": "The cricoid ring in adults, and the rima glottidis in infants where the cords are relatively wide",
      "C": "The trachea at the level of the carina in adults, and the subglottis in infants under one year",
      "D": "The oropharyngeal inlet in adults, and the nasal choanae in obligate nasal breathing neonates"
    },
    "answer": "A",
    "explanation": "The adult airway is narrowest at the cords, while in infants imaging shows the glottis and subglottis comparably narrow with the cricoid remaining the narrowest non-distensible level. Placing the cricoid ring in the adult and the rima glottidis in the infant reverses the two. The carina is not a narrow point in adults. The oropharynx and choanae are potential sites of obstruction rather than the anatomical narrowest points.",
    "id": 31
  },
  {
    "chapter": 2,
    "domain": "anatomy",
    "question": "Why is ultrasound identification of the cricothyroid membrane recommended before induction in a predicted difficult airway?",
    "options": {
      "A": "Because ultrasound measures the thickness of the membrane and determines the tube size required",
      "B": "Because the membrane migrates cephalad during neck extension and must be relocated repeatedly",
      "C": "Because ultrasound distinguishes the cricothyroid membrane from the thyrohyoid membrane above",
      "D": "Because palpation identifies the membrane correctly in only a minority of attempts in many patients"
    },
    "answer": "D",
    "explanation": "Studies of palpation, particularly in women and in patients with a high body mass index, show correct identification in a minority of attempts, and error rates rise steeply with obesity. Ultrasound locates the structure rather than measuring it to size a tube. The membrane does not migrate in the way described. Distinguishing membranes is a byproduct rather than the rationale.",
    "id": 32
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Where does the spinal cord end in most adults, and what does this determine about needle placement?",
    "options": {
      "A": "At the lower border of the first lumbar vertebra, so needles are placed at or below L3 to L4",
      "B": "At the third lumbar vertebra, so needles must be placed at or below the L5 to S1 interspace",
      "C": "At the second sacral segment, which is also where the dural sac terminates in the adult",
      "D": "At the twelfth thoracic vertebra in all adults, allowing safe puncture at any lumbar interspace"
    },
    "answer": "A",
    "explanation": "The conus ends at the lower border of L1 in most adults with a range from mid T12 to upper L3, so an interspace at or below L3 to L4 is used. The L3 level is where the cord ends in a neonate rather than an adult. S2 is the termination of the dural sac, not the cord. A uniform T12 termination overstates the consistency of the anatomy.",
    "id": 33
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "What is the principal problem with using Tuffier's intercristal line to identify a lumbar interspace?",
    "options": {
      "A": "It is impossible to palpate in more than a small minority of adults of normal body habitus",
      "B": "Clinicians identify a space one or two levels higher than intended in many attempts",
      "C": "It corresponds to the L1 to L2 interspace and is therefore unsuitable for spinal anesthesia",
      "D": "It varies with the degree of hip flexion and must be redrawn after every change in position"
    },
    "answer": "B",
    "explanation": "Comparisons with imaging show a systematic tendency to select a space one or two levels higher than intended, worst in obese patients and in women. The line is palpable in most patients even if inaccurate. It crosses L4 or the L4 to L5 interspace rather than L1 to L2. Position affects it modestly rather than requiring constant redrawing.",
    "id": 34
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which layers does a paramedian approach to the epidural space avoid that a midline approach must cross?",
    "options": {
      "A": "The ligamentum flavum and the dura mater, which are pierced only by a midline approach",
      "B": "The posterior longitudinal ligament and the intervertebral disc, which lie anterior to the canal",
      "C": "The supraspinous and interspinous ligaments, which are frequently calcified in the elderly",
      "D": "The epidural fat and the venous plexus, which are displaced laterally by the paramedian needle"
    },
    "answer": "C",
    "explanation": "A paramedian needle enters lateral to the midline through paraspinal muscle and bypasses the two spinous ligaments, which is why it succeeds where the midline is calcified. The ligamentum flavum is crossed by both approaches. The posterior longitudinal ligament lies anterior to the epidural space and is not crossed. Epidural fat and veins are within the target space.",
    "id": 35
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which artery supplies the anterior two thirds of the spinal cord and from which level does its largest feeder usually arise?",
    "options": {
      "A": "The posterior spinal arteries, paired and arising from the vertebral arteries at the foramen magnum",
      "B": "The anterior spinal artery, fed exclusively by branches of the internal iliac artery in the pelvis",
      "C": "The radicular arteries arising uniformly at every segmental level throughout the entire cord",
      "D": "The anterior spinal artery, fed by the artery of Adamkiewicz arising between T9 and T12"
    },
    "answer": "D",
    "explanation": "A single anterior spinal artery supplies the anterior two thirds and receives its largest feeder, the artery of Adamkiewicz, between T9 and T12 in about three quarters of people. The posterior spinal arteries supply the posterior third. Internal iliac contributions exist but do not supply the artery exclusively. Radicular contributions are sparse and irregular rather than uniform.",
    "id": 36
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which physiological finding characterizes anterior spinal artery syndrome and distinguishes it from a complete cord lesion?",
    "options": {
      "A": "Loss of motor function and pain and temperature with preserved proprioception and vibration",
      "B": "Loss of proprioception and vibration with preserved motor power below the level of the lesion",
      "C": "Loss of all modalities below the lesion with sparing of sacral segments and bladder function",
      "D": "Loss of sympathetic outflow alone with preserved motor and all sensory modalities intact"
    },
    "answer": "A",
    "explanation": "The anterior two thirds carries corticospinal and spinothalamic tracts, so motor and pain and temperature are lost while the dorsal columns retain their own supply. Losing proprioception and vibration while motor power is preserved reverses the pattern. Complete loss of all modalities describes a transverse lesion rather than a vascular one. Isolated sympathetic loss is not a recognized cord syndrome of this kind.",
    "id": 37
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which single variable is the strongest predictor of the spread of a given dose of spinal anesthetic?",
    "options": {
      "A": "The patient's height, since a taller spine requires proportionally more drug for the same level",
      "B": "The lumbosacral cerebrospinal fluid volume, which is reduced in pregnancy and in obesity",
      "C": "The speed of injection, since rapid injection distributes the solution further along the canal",
      "D": "The direction of the needle bevel, which determines the initial direction of the injectate stream"
    },
    "answer": "B",
    "explanation": "Lumbosacral cerebrospinal fluid volume correlates most strongly with spread and is reduced by pregnancy, obesity, and raised intra-abdominal pressure. Height has a weak and inconsistent effect within the adult range. Injection speed has a small and inconsistent effect. Bevel direction has been studied and does not meaningfully alter the final level.",
    "id": 38
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "A patient requires a block to which dermatome for a cesarean delivery, and why is that level chosen?",
    "options": {
      "A": "T10, because the uterine afferents enter the cord at the same level as the bladder afferents",
      "B": "T12, because the surgical incision lies just above the pubic symphysis in most patients",
      "C": "L1, because the inguinal region marks the upper limit of the surgical field for the procedure",
      "D": "T4, because peritoneal traction and uterine exteriorization refer to the upper thoracic segments"
    },
    "answer": "D",
    "explanation": "A block to T4 at the nipple line is required because visceral discomfort from peritoneal handling refers to upper thoracic segments. A T10 block covers bladder distension and lower limb surgery but leaves peritoneal traction unblocked. T12 and L1 cover only the skin of the lower abdomen and inguinal region.",
    "id": 39
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which levels give rise to the cardiac accelerator fibers, and what happens when a neuraxial block reaches them?",
    "options": {
      "A": "T5 to T9, and the loss of drive produces a fall in contractility without any change in heart rate",
      "B": "C3 to C5, and the block causes diaphragmatic weakness before any cardiovascular effect appears",
      "C": "T1 to T4, and the loss of sympathetic drive leaves vagal tone unopposed and produces bradycardia",
      "D": "T6 to L1, and the block removes adrenal catecholamine release before affecting the heart rate"
    },
    "answer": "C",
    "explanation": "The cardiac accelerators arise from T1 to T4, so a block reaching that height removes sympathetic drive and produces bradycardia. T5 to T9 supplies other thoracic viscera. C3 to C5 are the phrenic roots and are somatic rather than sympathetic. T6 to L1 supplies the adrenal medulla, which is a separate and lower effect.",
    "id": 40
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "How are the trunks of the brachial plexus formed from the roots?",
    "options": {
      "A": "C5 alone forms the superior trunk, C6 and C7 the middle, and C8 with T1 and T2 the inferior trunk",
      "B": "C5, C6, and C7 form the superior trunk, while C8 and T1 divide into the middle and inferior trunks",
      "C": "Each root continues as its own trunk, and the five trunks combine directly into the three cords",
      "D": "C5 and C6 form the superior trunk, C7 continues alone as the middle, and C8 with T1 form the inferior"
    },
    "answer": "D",
    "explanation": "The classical arrangement joins C5 and C6 into the superior trunk, leaves C7 as the middle trunk, and joins C8 and T1 into the inferior trunk. The other options misassign roots to trunks. There are three trunks rather than five, and they divide into anterior and posterior divisions before forming cords.",
    "id": 41
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which nerve must be blocked separately during an axillary brachial plexus block, and why?",
    "options": {
      "A": "The ulnar nerve, because it lies deepest in the axilla and is missed by a single injection",
      "B": "The musculocutaneous nerve, because it has left the sheath and lies within coracobrachialis",
      "C": "The radial nerve, because it has already passed into the spiral groove of the humerus proximally",
      "D": "The median nerve, because it receives contributions from two cords and cannot be blocked once"
    },
    "answer": "B",
    "explanation": "The musculocutaneous nerve leaves the sheath proximally and runs in the coracobrachialis, so it requires a separate injection for lateral forearm anesthesia. The ulnar nerve remains within the perivascular sheath at this level. The radial nerve is still adjacent to the artery in the axilla. The median nerve is a single structure at the axilla despite its dual origin.",
    "id": 42
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which complication is characteristic of the interscalene approach and follows directly from local anatomy?",
    "options": {
      "A": "Pneumothorax, because the pleural dome lies immediately deep to the injection point at this level",
      "B": "Ulnar nerve sparing is absent, since C8 and T1 are the most superficial structures at this level",
      "C": "Hemidiaphragmatic paresis, because the phrenic nerve lies on the anterior scalene millimeters away",
      "D": "Vertebral artery injection is impossible, because the artery lies well anterior to the target plane"
    },
    "answer": "C",
    "explanation": "The phrenic nerve runs on the anterior surface of the anterior scalene a few millimeters from the target, and classical technique produces hemidiaphragmatic paresis in essentially every patient. The pleural dome is the principal hazard of the supraclavicular rather than the interscalene approach. Ulnar sparing is characteristic of interscalene blocks. Vertebral artery injection is a recognized hazard of this approach.",
    "id": 43
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which nerve provides sensation to the medial leg below the knee and explains why a sciatic block alone is inadequate?",
    "options": {
      "A": "The saphenous nerve, a terminal cutaneous branch of the femoral nerve reaching the medial malleolus",
      "B": "The obturator nerve, which supplies the medial thigh and continues below the knee medially",
      "C": "The posterior femoral cutaneous nerve, which continues to the medial aspect of the calf and ankle",
      "D": "The common peroneal division of the sciatic nerve, which crosses to the medial side at the knee"
    },
    "answer": "A",
    "explanation": "The saphenous nerve is the terminal cutaneous branch of the femoral nerve and supplies the medial leg to the medial malleolus, which a sciatic block cannot cover. The obturator nerve supplies the medial thigh and does not extend below the knee. The posterior femoral cutaneous nerve supplies the posterior thigh. The common peroneal division supplies the lateral leg and dorsum of the foot.",
    "id": 44
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Why is the common peroneal division of the sciatic nerve more vulnerable to injury than the tibial division?",
    "options": {
      "A": "It runs more deeply within the popliteal fossa and is therefore harder to visualize on ultrasound",
      "B": "It receives its blood supply from a single vessel with no collateral circulation at any level",
      "C": "It carries a higher proportion of connective tissue and contains fewer, larger fascicles",
      "D": "It divides from the tibial nerve only in the gluteal region and is therefore stretched during flexion"
    },
    "answer": "C",
    "explanation": "The common peroneal division has fewer and larger fascicles with less protective connective tissue, and it is also superficial at the fibular neck. It lies more superficially in the popliteal fossa rather than more deeply. Its blood supply is not uniquely single vessel. The division point is variable and is usually a few centimeters above the popliteal crease.",
    "id": 45
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Which relationship describes the sympathetic, sensory, and motor levels achieved by a neuraxial block?",
    "options": {
      "A": "Motor level exceeds sensory level by two segments, which exceeds sympathetic level by four",
      "B": "Sympathetic level exceeds sensory level by two to six segments, which exceeds motor by about two",
      "C": "All three levels coincide precisely, since the same concentration of drug bathes all fiber types",
      "D": "Sensory level exceeds sympathetic level by six segments, with motor block matching the sensory level"
    },
    "answer": "B",
    "explanation": "Small thinly myelinated preganglionic sympathetic fibers are blocked at lower concentrations, so the sympathetic level lies several segments above the sensory level, which itself lies about two above the motor level. Putting the motor level highest and the sympathetic level lowest inverts the entire hierarchy. Coincident levels would require identical fiber sensitivity. Placing the sensory level above the sympathetic level and matching motor to sensory misassigns both differences.",
    "id": 46
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "The conus medullaris in the average adult ends at which vertebral level, and why does this determine the safe interspace for lumbar puncture?",
    "options": {
      "A": "L1 to L2, so puncture below L3 avoids direct contact with the spinal cord",
      "B": "T12 to L1, so puncture below T12 is considered safe in every adult patient",
      "C": "L4 to L5, so puncture must always be performed above the iliac crest line",
      "D": "S1 to S2, so any lumbar interspace carries an identical risk of cord injury"
    },
    "answer": "A",
    "explanation": "The adult cord tapers to the conus medullaris at roughly L1 to L2, so a needle placed at L3 to L4 or lower meets only the cauda equina, whose free nerve roots are pushed aside by an advancing needle rather than transfixed. Ending at T12 to L1 describes a minority of adults and would make L1 punctures unsafe rather than safe. The conus does not reach L4 to L5 in a normal adult, and it never extends to the sacrum after infancy, so the claim that all interspaces carry equal risk is wrong.",
    "id": 47
  },
  {
    "chapter": 3,
    "domain": "anatomy",
    "question": "Tuffier's line, the intercristal line joining the highest points of the iliac crests, is commonly taught to cross which vertebral landmark?",
    "options": {
      "A": "The T12 spinous process, marking the lowest safe level for a thoracic block",
      "B": "The sacral hiatus, which is why it guides placement of a caudal block",
      "C": "The L1 spinous process, which is why it predicts the conus medullaris level",
      "D": "The L4 vertebral body or the L4 to L5 interspace in most adult patients"
    },
    "answer": "D",
    "explanation": "The intercristal line is classically taught to cross L4 or the L4 to L5 interspace, which is why it is used to choose a lumbar puncture site. Ultrasound studies show the line often sits one level higher than the operator estimates, so counting up from it is safer than trusting it alone. It lies well below T12 and far above the sacral hiatus, which is palpated separately between the sacral cornua. It does not mark L1, and it is a poor surrogate for the conus.",
    "id": 48
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "During central venous cannulation at the right internal jugular vein, which structure lies immediately deep and medial to the vein at the level of the cricoid cartilage?",
    "options": {
      "A": "The vertebral artery, which is why a posterior approach is always preferred",
      "B": "The thoracic duct, which is why the right side carries a chyle leak risk",
      "C": "The phrenic nerve, which lies directly on the anterior wall of the vein",
      "D": "The carotid artery, which is why the vein is entered lateral to the pulse"
    },
    "answer": "D",
    "explanation": "At the cricoid level the internal jugular vein sits anterolateral to the common carotid artery inside the carotid sheath, so a needle aimed lateral to the palpated pulse enters the vein rather than the artery. The vertebral artery lies much deeper, behind the transverse process, and is not the immediate medial relation. The thoracic duct drains into the venous angle on the left, so chyle leak is a left sided complication. The phrenic nerve runs on the anterior surface of the scalenus anterior muscle, not on the vein.",
    "id": 49
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "A patient develops a pneumothorax after an infraclavicular subclavian line attempt. Which anatomical relation of the subclavian vein best explains this complication?",
    "options": {
      "A": "The cupola of the pleura lies immediately posterior and inferior to the vein",
      "B": "The vein crosses directly over the second rib in the midclavicular line",
      "C": "The vein lies posterior to the scalenus anterior muscle and the phrenic nerve",
      "D": "The vein sits within the carotid sheath alongside the vagus and the artery"
    },
    "answer": "A",
    "explanation": "The dome of the parietal pleura rises above the first rib and lies just behind and below the subclavian vein, so a needle angled too steeply passes through the vein and into lung. The vein crosses the first rib, not the second, and it runs anterior to the scalenus anterior, which separates it from the artery and the phrenic nerve behind. The carotid sheath contains the internal jugular vein, the carotid artery and the vagus, and does not enclose the subclavian vein.",
    "id": 50
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Which coronary artery most commonly supplies the sinoatrial node, and what dysrhythmia should be anticipated when that vessel is occluded?",
    "options": {
      "A": "The left anterior descending artery, so occlusion usually causes complete heart block",
      "B": "The right coronary artery, so occlusion often produces sinus bradycardia or arrest",
      "C": "The left circumflex artery, so occlusion typically produces rapid atrial fibrillation",
      "D": "The posterior descending artery, so occlusion causes a ventricular escape rhythm"
    },
    "answer": "B",
    "explanation": "In about sixty percent of hearts the sinoatrial nodal branch arises from the right coronary artery, so a proximal right sided occlusion presents with sinus bradycardia, sinus arrest or junctional escape. The left anterior descending supplies the septum and the bundle branches, so its occlusion causes bundle branch block rather than sinus failure. The circumflex feeds the node in the remaining hearts but is the less common source. The posterior descending supplies the inferior wall and arises from whichever vessel is dominant.",
    "id": 51
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Coronary perfusion of the left ventricle occurs mainly during diastole. Which pairing of pressures best defines left coronary perfusion pressure?",
    "options": {
      "A": "Mean arterial pressure minus central venous pressure across the whole cycle",
      "B": "Aortic systolic pressure minus left ventricular end systolic wall tension",
      "C": "Aortic diastolic pressure minus left ventricular end diastolic pressure",
      "D": "Pulmonary artery diastolic pressure minus right atrial pressure in diastole"
    },
    "answer": "C",
    "explanation": "The left ventricular subendocardium is compressed during systole, so its driving pressure is aortic diastolic pressure minus the ventricular cavity pressure that opposes it in diastole, which is the end diastolic pressure. Using mean arterial pressure and central venous pressure describes systemic perfusion generally and ignores the systolic compression that makes the left coronary bed unique. Systolic pressure and wall tension do not describe a flow gradient. The pulmonary values describe right heart filling, not coronary supply.",
    "id": 52
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "The right ventricle differs from the left in coronary supply. Which statement about right ventricular perfusion is correct?",
    "options": {
      "A": "It receives flow in both systole and diastole because its wall pressure stays low",
      "B": "It receives flow only in diastole because its wall tension exceeds aortic pressure",
      "C": "It is supplied entirely by the left anterior descending artery in all patients",
      "D": "It depends on retrograde flow through the thebesian veins rather than arteries"
    },
    "answer": "A",
    "explanation": "Right ventricular systolic pressure is roughly a quarter of aortic pressure, so the coronary driving gradient is preserved throughout the cardiac cycle and the right ventricle is perfused in systole as well as diastole. This protection is lost when pulmonary hypertension or systemic hypotension narrows the gradient. Flow limited to diastole describes the left ventricle. The right ventricle is usually supplied by the right coronary artery, and thebesian veins drain a trivial fraction rather than supplying the wall.",
    "id": 53
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "A thoracic epidural is planned for an open cholecystectomy. Which segmental level range best covers the somatic and visceral afferents from the gallbladder incision?",
    "options": {
      "A": "T10 to T12, matching the umbilical dermatome and the lower abdominal wall",
      "B": "T6 to T8, matching the upper abdominal dermatomes and the splanchnic afferents",
      "C": "L1 to L2, matching the inguinal region and the upper thigh dermatomes",
      "D": "C7 to T2, matching the shoulder tip pain caused by diaphragmatic irritation"
    },
    "answer": "B",
    "explanation": "Upper abdominal incisions and the visceral afferents that travel with the greater splanchnic nerve enter the cord around the sixth to eighth thoracic segments, so a catheter sited there covers both components. The tenth to twelfth thoracic segments cover the umbilicus and below and would leave the subcostal incision unblocked. The first and second lumbar segments serve the groin. Cervical and upper thoracic segments explain referred shoulder pain but cannot be blocked with an epidural intended for the abdomen.",
    "id": 54
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "The carina in a normal adult lies at which surface and vertebral landmark, and why does this matter during tracheal intubation?",
    "options": {
      "A": "The suprasternal notch at T1, marking where the cuff should be sited after intubation",
      "B": "The xiphisternum at T9, explaining why a long tube is needed in tall adults",
      "C": "The cricoid ring at C6, which is why cricoid pressure occludes the main bronchi",
      "D": "The sternal angle at T4 to T5, setting the depth at which a tube risks endobronchial placement"
    },
    "answer": "D",
    "explanation": "The tracheal bifurcation sits behind the sternal angle at the level of the fourth to fifth thoracic vertebrae, roughly twenty six centimeters from the incisors in an adult male, which is why tubes secured beyond about twenty four centimeters risk entering the right main bronchus. The suprasternal notch overlies the upper trachea rather than the carina. The xiphisternum is far too caudal. The cricoid ring is a cervical structure and cricoid pressure compresses the esophagus, not the bronchi.",
    "id": 55
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Why does an inadvertently deep endotracheal tube enter the right main bronchus far more often than the left?",
    "options": {
      "A": "The right bronchus is longer and narrower, which channels the tube tip toward it",
      "B": "The aortic arch pushes the trachea rightward, aiming the tube at the right side",
      "C": "The right bronchus leaves the carina at a shallower angle and is wider and shorter",
      "D": "The right lung has three lobes, so it generates a greater inspiratory suction force"
    },
    "answer": "C",
    "explanation": "The right main bronchus diverges about twenty five degrees from the tracheal axis while the left diverges around forty five degrees, and the right is also the wider and shorter of the two, so an advancing tube follows the straighter path. Describing the right bronchus as longer and narrower reverses the true anatomy. The aortic arch arches over the left bronchus and does not deflect the trachea in a way that explains this. Lobe count and suction force play no part in where a rigid tube travels.",
    "id": 56
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Which statement about the diaphragm is most useful when planning anesthesia for a patient with borderline respiratory reserve?",
    "options": {
      "A": "It is supplied by the intercostal nerves from T1 to T6 and acts only during exercise",
      "B": "It is supplied by the vagus nerve and therefore keeps working under deep blockade",
      "C": "It contributes under ten percent of tidal volume in a healthy supine adult",
      "D": "It is supplied by the phrenic nerve from C3 to C5 and does most quiet breathing work"
    },
    "answer": "D",
    "explanation": "Motor supply comes from the phrenic nerve carrying fibers from the third to fifth cervical roots, and the diaphragm generates most of the tidal volume during quiet breathing, so anything that impairs it matters greatly in a patient with little reserve. The intercostal nerves supply the intercostal muscles, which are accessory in quiet breathing. The vagus carries sensory and parasympathetic fibers, not diaphragmatic motor supply. A contribution under ten percent understates the diaphragm by a wide margin.",
    "id": 57
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "An interscalene block is complicated by hoarseness and a hoarse cough. Which nerve has most likely been affected by spread of local anesthetic?",
    "options": {
      "A": "The phrenic nerve, producing hemidiaphragmatic paresis and hoarseness",
      "B": "The superior laryngeal nerve, producing complete loss of laryngeal sensation",
      "C": "The recurrent laryngeal nerve, producing unilateral vocal cord paresis",
      "D": "The glossopharyngeal nerve, producing loss of the gag reflex and dysphonia"
    },
    "answer": "C",
    "explanation": "Anterior and medial spread from the interscalene groove reaches the recurrent laryngeal nerve in the tracheoesophageal groove, and unilateral paresis of the cord gives a hoarse voice and a weak cough. Phrenic involvement is even more common after this block but causes breathlessness rather than hoarseness. The superior laryngeal nerve carries sensation above the cords and motor supply to cricothyroid, so its blockade dulls sensation rather than the voice. The glossopharyngeal nerve is too far cephalad.",
    "id": 58
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Which structure forms the posterior boundary of the transversus abdominis plane and therefore contains the nerves targeted by a TAP block?",
    "options": {
      "A": "The external oblique aponeurosis, which is why the block is placed most superficially",
      "B": "The transversus abdominis muscle, with the plane lying above its investing fascia",
      "C": "The parietal peritoneum, which is why the needle tip must pierce it deliberately",
      "D": "The rectus sheath, which is why the block is best performed at the linea alba"
    },
    "answer": "B",
    "explanation": "The thoracolumbar segmental nerves run in the fascial plane between the internal oblique and the transversus abdominis, so the transversus muscle and its fascia form the deep boundary the needle stops above. Depositing local anesthetic superficial to the external oblique leaves the nerves unblocked. Piercing peritoneum is a complication, not a target, and risks bowel injury. The rectus sheath is a separate block for midline incisions and is not the plane described here.",
    "id": 59
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "In a patient with a large anterior mediastinal mass, which physiological consequence most justifies maintaining spontaneous ventilation at induction?",
    "options": {
      "A": "Negative intrathoracic pressure helps hold the compressed airway and vessels open",
      "B": "Positive pressure ventilation increases venous return and reduces the risk of collapse",
      "C": "Neuromuscular blockade increases chest wall tone and splints the compressed trachea",
      "D": "Spontaneous breathing raises pulmonary vascular resistance and offloads the mass"
    },
    "answer": "A",
    "explanation": "During spontaneous inspiration the pleural pressure falls, and this negative pressure distends the intrathoracic airway and great veins, so a mass that already narrows them causes less obstruction. Positive pressure ventilation does the opposite by raising intrathoracic pressure and reducing venous return. Neuromuscular blockade abolishes chest wall tone and diaphragmatic descent, which is exactly what removes the splinting effect. Raising pulmonary vascular resistance would worsen right heart strain rather than help.",
    "id": 60
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Which vertebral level marks the point at which the abdominal aorta bifurcates into the common iliac arteries?",
    "options": {
      "A": "The twelfth thoracic vertebra, at the level of the aortic hiatus in the diaphragm",
      "B": "The first sacral vertebra, level with the sacral promontory and the pelvic brim",
      "C": "The fourth lumbar vertebra, roughly at the level of the umbilicus in an adult",
      "D": "The second lumbar vertebra, level with the origin of the renal arteries"
    },
    "answer": "C",
    "explanation": "The aorta divides at the fourth lumbar vertebra, a level that lies close to the umbilicus in a normal adult and is the reason aortic cross clamping and vascular access are planned around that landmark. The twelfth thoracic vertebra is where the aorta passes through the diaphragm. The sacral promontory lies below the bifurcation and is where the common iliac vessels are already dividing. The renal arteries arise at the first to second lumbar level, well above the bifurcation.",
    "id": 61
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "A patient in the beach chair position becomes hypotensive. Which anatomical consideration most directly explains the risk of cerebral hypoperfusion?",
    "options": {
      "A": "Arterial pressure falls by about two millimeters of mercury for every inch above the cuff",
      "B": "Cerebral autoregulation abolishes any pressure gradient between the arm and the brain",
      "C": "Venous drainage from the head is impaired, which raises cerebral perfusion pressure",
      "D": "The vertebral arteries are compressed by neck extension in every seated patient"
    },
    "answer": "A",
    "explanation": "Blood pressure measured at the arm overestimates pressure at the circle of Willis in the seated patient, since the hydrostatic column costs roughly two millimeters of mercury per inch of vertical height, about seven and a half millimeters per ten centimeters. Autoregulation buffers moderate change but does not remove the hydrostatic gradient. Impaired venous drainage would raise intracranial pressure and reduce, not raise, perfusion pressure. Vertebral compression is a positioning hazard but is not universal.",
    "id": 62
  },
  {
    "chapter": 4,
    "domain": "anatomy",
    "question": "Which feature of the pericardium best explains the hemodynamic pattern seen in acute cardiac tamponade?",
    "options": {
      "A": "The pericardium is highly elastic, so tamponade requires more than two liters of fluid",
      "B": "The pericardium encloses only the ventricles, so atrial filling is entirely unaffected",
      "C": "The pericardial sac drains into the thoracic duct, so effusions resolve spontaneously",
      "D": "The fibrous pericardium is stiff, so a small rapid effusion sharply raises filling pressures"
    },
    "answer": "D",
    "explanation": "The fibrous layer is inelastic over short time frames, so as little as one hundred to two hundred milliliters accumulating quickly can equalize diastolic pressures across all four chambers and collapse filling. Slowly accumulating effusions allow stretch and can exceed a liter before symptoms appear, but that is the chronic case rather than the acute one. The sac surrounds the atria as well as the ventricles, which is why right atrial collapse is an early sign. It does not drain into the thoracic duct.",
    "id": 63
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Functional residual capacity falls by roughly twenty percent after induction of general anesthesia. Which mechanism contributes most to this change?",
    "options": {
      "A": "Bronchial smooth muscle constriction traps gas and reduces the resting lung volume",
      "B": "Loss of diaphragmatic tone allows cephalad displacement and chest wall recoil inward",
      "C": "Surfactant production stops within minutes of induction with a volatile agent",
      "D": "Pulmonary capillary blood volume falls sharply, shrinking total thoracic gas volume"
    },
    "answer": "B",
    "explanation": "Anesthesia abolishes the tonic diaphragmatic activity that holds the resting lung volume above the elastic equilibrium point, so the diaphragm moves cephalad and the outward pull of the chest wall is reduced, dropping the resting volume toward or below closing capacity. Bronchoconstriction traps gas and would tend to raise rather than reduce resting volume. Surfactant turnover is slow and is not switched off by an anesthetic. Changes in capillary blood volume are far too small to account for a twenty percent fall.",
    "id": 64
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Closing capacity exceeds functional residual capacity in the supine position at approximately what age in a healthy adult?",
    "options": {
      "A": "About sixty six years supine, and about forty four years in the upright position",
      "B": "About forty years supine, and about twenty years in the upright position",
      "C": "About eighty years supine, and closing capacity never exceeds it when upright",
      "D": "About thirty years in both positions, since posture has no effect on either value"
    },
    "answer": "A",
    "explanation": "Closing capacity rises steadily with age while functional residual capacity is posture dependent, so the two values cross at about forty four years when upright and about sixty six years when supine. This is why elderly supine patients desaturate readily. The forty and twenty year pairing understates the crossover ages substantially. Closing capacity does eventually exceed the resting volume when upright, so claiming it never does is wrong. Posture changes resting lung volume markedly, so a single age for both positions cannot be right.",
    "id": 65
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "A ventilated patient has a plateau pressure of 25 and a positive end expiratory pressure of 5 with a tidal volume of 500 milliliters. What is the static compliance?",
    "options": {
      "A": "Twenty milliliters per centimeter of water, which is within the normal adult range",
      "B": "One hundred milliliters per centimeter of water, which is a normal healthy value",
      "C": "Five hundred milliliters per centimeter of water, which indicates air trapping",
      "D": "Twenty five milliliters per centimeter of water, which is below the normal range"
    },
    "answer": "D",
    "explanation": "Static compliance is tidal volume divided by the driving pressure, which is plateau minus end expiratory pressure, so five hundred divided by twenty gives twenty five milliliters per centimeter of water against a normal of roughly fifty to eighty in a ventilated adult. Dividing by the plateau pressure alone gives twenty and ignores the applied end expiratory pressure. One hundred would require a driving pressure of five. Five hundred would require a driving pressure of one, which is not physiologically plausible.",
    "id": 66
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Which change in the pressure volume loop of a ventilated patient most suggests overdistension at the set tidal volume?",
    "options": {
      "A": "A lower inflection point appearing early on the inspiratory limb of the loop",
      "B": "A widened hysteresis area between the inspiratory and expiratory limbs",
      "C": "Flattening of the upper part of the inspiratory limb, described as beaking",
      "D": "A leftward shift of the whole loop toward the pressure axis at zero flow"
    },
    "answer": "C",
    "explanation": "When alveoli reach the limit of their distensibility, further volume requires disproportionate pressure, so the top of the inspiratory limb flattens into the beak shape that signals overdistension and prompts a reduction in tidal volume. A lower inflection point marks the pressure at which collapsed units begin to recruit and guides the setting of end expiratory pressure instead. Hysteresis reflects surfactant behavior and recruitment across the whole breath. A leftward shift indicates improved rather than excessive inflation.",
    "id": 67
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Alveolar dead space differs from anatomical dead space in which specific way?",
    "options": {
      "A": "It is the conducting airway volume, which is fixed at about two milliliters per kilogram",
      "B": "It is alveoli that are ventilated but not perfused, so it appears only with disease",
      "C": "It is alveoli that are perfused but not ventilated, which is the definition of shunt",
      "D": "It is measured directly by the Fowler nitrogen washout technique in the awake patient"
    },
    "answer": "B",
    "explanation": "Alveolar dead space consists of alveoli that receive gas but no blood flow, so they take no part in exchange and it is normally negligible until pulmonary embolism, hypotension or high airway pressure appears. The conducting airway volume of about two milliliters per kilogram is the anatomical component. Alveoli that are perfused but unventilated create shunt, which is the opposite defect. Fowler's method measures the anatomical component, while the Bohr equation captures the physiological total.",
    "id": 68
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Hypoxic pulmonary vasoconstriction is a protective reflex. Which anesthetic circumstance most reliably blunts it during one lung ventilation?",
    "options": {
      "A": "Total intravenous anesthesia with propofol, which abolishes the response completely",
      "B": "Permissive hypercapnia, which is the strongest known inhibitor of the reflex",
      "C": "High inspired concentrations of volatile agent, which inhibit the response dose dependently",
      "D": "A low mixed venous oxygen tension, which directly relaxes pulmonary smooth muscle"
    },
    "answer": "C",
    "explanation": "Volatile agents inhibit hypoxic pulmonary vasoconstriction in a concentration dependent way, so keeping the delivered concentration near or below one minimum alveolar concentration preserves more of the reflex during one lung ventilation. Propofol has little effect on the reflex, which is one argument for intravenous technique in thoracic work. Hypercapnia and acidosis enhance rather than inhibit pulmonary vasoconstriction. A low mixed venous oxygen tension stimulates the response rather than relaxing the vessels.",
    "id": 69
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "In West zone one of the upright lung, which pressure relationship holds and what is the consequence for gas exchange?",
    "options": {
      "A": "Arterial pressure exceeds alveolar pressure, so flow is continuous and generous",
      "B": "Venous pressure exceeds alveolar pressure, so flow depends on the arteriovenous gradient",
      "C": "Alveolar pressure equals venous pressure, so flow is governed by the waterfall effect",
      "D": "Alveolar pressure exceeds arterial pressure, so the region behaves as dead space"
    },
    "answer": "D",
    "explanation": "Zone one exists where alveolar pressure is greater than pulmonary arterial pressure, which collapses the capillaries and leaves ventilated but unperfused units, the definition of alveolar dead space. It is normally absent but appears with hypovolemia or high airway pressure. Arterial pressure exceeding alveolar pressure with venous pressure lowest describes zone two, where the waterfall effect governs flow. Venous pressure above alveolar pressure describes zone three, where flow is continuous and greatest.",
    "id": 70
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Laminar flow through an airway is described by the Hagen Poiseuille relationship. Halving the radius of an endotracheal tube changes resistance in which way?",
    "options": {
      "A": "Resistance rises fourfold, since it varies inversely with the square of the radius",
      "B": "Resistance rises sixteen fold, since it varies inversely with the fourth power of radius",
      "C": "Resistance rises thirty two fold, since it varies inversely with the fifth power",
      "D": "Resistance doubles, since it varies inversely and directly with radius and length"
    },
    "answer": "B",
    "explanation": "Under laminar conditions resistance is proportional to length and viscosity and inversely proportional to the fourth power of the radius, so halving the radius multiplies resistance by two to the fourth power, which is sixteen. The inverse square relationship does not describe laminar flow in a tube. The inverse fifth power applies to turbulent flow, where density rather than viscosity dominates, and is a different regime. A simple doubling badly understates the effect of narrowing.",
    "id": 71
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "The alveolar gas equation is used to calculate an alveolar oxygen tension. Which term accounts for the effect of carbon dioxide on that value?",
    "options": {
      "A": "Arterial carbon dioxide tension divided by the respiratory quotient of about zero point eight",
      "B": "Arterial carbon dioxide tension multiplied by the respiratory quotient of about zero point eight",
      "C": "Mixed venous carbon dioxide tension divided by the barometric pressure at sea level",
      "D": "End tidal carbon dioxide multiplied by the fraction of inspired oxygen delivered"
    },
    "answer": "A",
    "explanation": "The equation subtracts arterial carbon dioxide tension divided by the respiratory quotient from the inspired oxygen partial pressure, because for every molecule of carbon dioxide added roughly one and a quarter molecules of oxygen have been removed. Multiplying rather than dividing would understate the correction. Mixed venous carbon dioxide is not used, and dividing it by barometric pressure has no physiological meaning. End tidal values approximate the arterial figure but are not multiplied by the inspired fraction.",
    "id": 72
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "A patient breathing room air at sea level has an arterial oxygen tension of 70 and a carbon dioxide tension of 40. What is the approximate alveolar to arterial gradient?",
    "options": {
      "A": "About ten millimeters of mercury, which is entirely normal at any adult age",
      "B": "About thirty millimeters of mercury, which is raised for a young healthy adult",
      "C": "About seventy millimeters of mercury, indicating a severe intrapulmonary shunt",
      "D": "About one hundred millimeters of mercury, which is the alveolar value itself"
    },
    "answer": "B",
    "explanation": "Inspired oxygen partial pressure on room air is about one hundred and fifty millimeters of mercury, and subtracting forty divided by zero point eight gives an alveolar value near one hundred, so the gradient against an arterial value of seventy is about thirty. A normal young adult sits below fifteen, so thirty points to a gas exchange defect. Ten would require an arterial value near ninety. Seventy and one hundred confuse the arterial and alveolar values with the difference between them.",
    "id": 73
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Which finding best distinguishes true shunt from ventilation and perfusion mismatch in a hypoxemic patient?",
    "options": {
      "A": "Hypoxemia that corrects promptly once supplemental oxygen is applied by mask",
      "B": "A raised arterial carbon dioxide tension with a normal alveolar oxygen tension",
      "C": "A widened gradient that narrows when the patient is turned to the lateral position",
      "D": "Hypoxemia that fails to correct despite an inspired oxygen fraction of one"
    },
    "answer": "D",
    "explanation": "Blood passing through unventilated lung never contacts alveolar gas, so raising the inspired fraction cannot enrich it and hypoxemia persists even on pure oxygen, which is the defining behavior of shunt. Mismatch responds readily to added oxygen because the poorly ventilated units still receive some gas. Carbon dioxide retention reflects alveolar hypoventilation rather than shunt, since carbon dioxide diffuses readily. Positional change alters the distribution of both defects and does not separate them.",
    "id": 74
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Time constant in the lung is the product of compliance and resistance. What proportion of a passive expiration is complete after three time constants?",
    "options": {
      "A": "About sixty three percent, which is the proportion complete after one time constant",
      "B": "About ninety nine point nine percent, which is reached only after one constant",
      "C": "About ninety five percent, which is why short expiratory times cause gas trapping",
      "D": "About fifty percent, since the time constant is the same as the half time"
    },
    "answer": "C",
    "explanation": "An exponential process is sixty three percent complete after one time constant, eighty six after two and about ninety five after three, which is why a patient with a long time constant needs a generous expiratory time to avoid trapping. Sixty three percent is the one constant figure rather than the three constant figure. Reaching almost complete emptying takes about five constants, not one. The half time is roughly zero point six nine of a time constant, so they are not equal.",
    "id": 75
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "The Laplace relationship applied to an alveolus explains which role of pulmonary surfactant?",
    "options": {
      "A": "It lowers surface tension more in small alveoli, so they do not empty into larger ones",
      "B": "It raises surface tension uniformly, which keeps all alveoli at an identical volume",
      "C": "It increases alveolar radius directly, which lowers the pressure needed to inflate",
      "D": "It prevents fluid leaving the capillary by raising the plasma oncotic pressure"
    },
    "answer": "A",
    "explanation": "Pressure in a bubble is twice the surface tension divided by the radius, so without surfactant a small alveolus would generate a higher pressure and empty into a larger one. Surfactant molecules crowd together as an alveolus shrinks, lowering tension disproportionately in the smallest units and stabilizing them. Raising tension uniformly would worsen the instability. Surfactant does not change radius directly. It reduces the tendency to transudation by lowering tension, not by altering oncotic pressure.",
    "id": 76
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "A flow volume loop shows flattening of both the inspiratory and expiratory limbs. Which lesion does this pattern most strongly suggest?",
    "options": {
      "A": "A fixed upper airway obstruction such as a tracheal stenosis or a goiter",
      "B": "A variable extrathoracic obstruction such as unilateral vocal cord paralysis",
      "C": "A variable intrathoracic obstruction such as a tracheomalacic segment",
      "D": "Small airway disease such as emphysema with loss of elastic recoil"
    },
    "answer": "A",
    "explanation": "A fixed narrowing does not change caliber with the pressure swings of breathing, so it limits flow equally in both directions and flattens both limbs of the loop. A variable extrathoracic lesion collapses on inspiration, flattening only the inspiratory limb. A variable intrathoracic lesion is compressed during forced expiration, flattening only the expiratory limb. Emphysema produces a scooped expiratory limb with preserved inspiratory flow rather than symmetrical plateaus.",
    "id": 77
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "Which strategy is best supported for reducing atelectasis after induction in an obese patient undergoing general anesthesia?",
    "options": {
      "A": "Preoxygenation with an inspired fraction of one and no applied airway pressure",
      "B": "A prolonged apneic period before intubation to allow denitrogenation to complete",
      "C": "Head up positioning with end expiratory pressure applied during preoxygenation",
      "D": "Routine use of the largest available tidal volumes without recruitment maneuvers"
    },
    "answer": "C",
    "explanation": "Sitting the patient up unloads the abdomen from the diaphragm and applied end expiratory pressure keeps dependent units open, so this combination both delays desaturation and reduces the atelectasis that forms within minutes of induction. Pure oxygen without applied pressure promotes absorption atelectasis because nitrogen no longer splints the alveoli. A longer apneic period simply consumes the oxygen store. Large tidal volumes without recruitment risk overdistension while leaving collapsed units closed.",
    "id": 78
  },
  {
    "chapter": 5,
    "domain": "physiology",
    "question": "The work of breathing is minimized at a particular respiratory rate. Which patient would be expected to breathe rapidly and shallowly to reduce that work?",
    "options": {
      "A": "A patient with severe airflow obstruction, where resistive work dominates the total",
      "B": "A patient with stiff low compliance lungs, where elastic work dominates the total",
      "C": "A patient with a normal chest wall and a normal airway under light sedation",
      "D": "A patient with a high anatomical dead space and no change in lung mechanics"
    },
    "answer": "B",
    "explanation": "Elastic work rises with the size of each breath, so a patient with stiff lungs minimises effort by taking small breaths more often, which is the rapid shallow pattern of restrictive disease. Where resistive work dominates, as in obstruction, fast flow is expensive and the patient instead breathes slowly and deeply. A normal patient sits near the middle of the curve at about twelve to fifteen breaths a minute. Raised dead space forces a larger, not smaller, tidal volume to keep alveolar ventilation.",
    "id": 79
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "The P50 of adult hemoglobin under standard conditions is approximately which value, and what does it describe?",
    "options": {
      "A": "Forty millimeters of mercury, the tension at which unloading begins in tissues",
      "B": "Sixty millimeters of mercury, the tension at which saturation reaches ninety percent",
      "C": "Ninety seven millimeters of mercury, the normal arterial tension in a young adult",
      "D": "Twenty six point six millimeters of mercury, the tension at half saturation"
    },
    "answer": "D",
    "explanation": "P50 is defined as the oxygen tension at which hemoglobin is half saturated, and for normal adult hemoglobin at a pH of seven point four and a temperature of thirty seven degrees this is close to twenty six point six millimeters of mercury. Forty is the normal mixed venous tension, which corresponds to about seventy five percent saturation. Sixty corresponds to roughly ninety percent saturation and is a useful clinical landmark but is not the half saturation point. Ninety seven is a normal arterial value.",
    "id": 80
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which combination of changes shifts the oxyhemoglobin dissociation curve to the right?",
    "options": {
      "A": "Alkalosis, hypothermia, hypocapnia and a rise in two three diphosphoglycerate",
      "B": "Acidosis, pyrexia, hypercapnia and a rise in two three diphosphoglycerate",
      "C": "Acidosis, hypothermia, hypocapnia and a fall in two three diphosphoglycerate",
      "D": "Alkalosis, pyrexia, hypercapnia and a fall in two three diphosphoglycerate"
    },
    "answer": "B",
    "explanation": "A rightward shift means reduced affinity and easier unloading, and it is produced by the conditions found in metabolically active tissue: a fall in pH, a rise in temperature, a rise in carbon dioxide and an increase in the red cell phosphate that stabilizes the deoxygenated form. Alkalosis with hypothermia and hypocapnia pairs leftward shifting conditions with a rightward shifting phosphate change. The two remaining combinations each mix opposing influences, so neither describes a consistent rightward shift.",
    "id": 81
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "A patient has a hemoglobin of 150 grams per liter, a saturation of 98 percent and an arterial oxygen tension of 100. What is the approximate arterial oxygen content?",
    "options": {
      "A": "About twenty milliliters per liter of blood, of which most is dissolved in plasma",
      "B": "About three milliliters per liter of blood, since dissolved oxygen dominates content",
      "C": "About two hundred and three milliliters per liter of blood, mostly carried on hemoglobin",
      "D": "About one thousand milliliters per liter of blood, matching whole body consumption"
    },
    "answer": "C",
    "explanation": "Content is hemoglobin multiplied by one point three four and by fractional saturation, giving about one hundred and ninety seven milliliters per liter, plus dissolved oxygen of zero point zero zero three multiplied by the tension per one hundred milliliters, which adds about three, for a total near two hundred. Twenty milliliters per liter would be a tenth of the true value. Three milliliters is the dissolved fraction alone. A thousand milliliters per liter exceeds what blood can carry by fivefold.",
    "id": 82
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which statement about carbon dioxide carriage in venous blood is correct?",
    "options": {
      "A": "Most is carried as bicarbonate, with carbamino compounds and dissolved gas making up the rest",
      "B": "Most is carried as carbamino compounds bound to the amino groups of plasma proteins",
      "C": "Most is carried dissolved in plasma because carbon dioxide is poorly soluble in water",
      "D": "Most is carried bound to the heme iron in direct competition with oxygen molecules"
    },
    "answer": "A",
    "explanation": "Roughly seventy percent of the carbon dioxide load travels as bicarbonate generated by carbonic anhydrase inside the red cell, about twenty three percent as carbamino compounds bound to hemoglobin amino groups and about seven percent dissolved. Carbamino carriage is real but is the second largest fraction. Carbon dioxide is about twenty times more soluble than oxygen, yet the dissolved fraction is still small. Carbon dioxide binds amino groups on the globin chains and not the heme iron.",
    "id": 83
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "The Haldane effect describes which relationship between oxygenation and carbon dioxide carriage?",
    "options": {
      "A": "A rise in carbon dioxide reduces the oxygen affinity of hemoglobin in the tissues",
      "B": "A fall in pH increases the amount of carbon dioxide dissolved in the plasma phase",
      "C": "Oxygenated hemoglobin buffers hydrogen ions more effectively than the deoxygenated form",
      "D": "Deoxygenated hemoglobin carries more carbon dioxide than oxygenated hemoglobin does"
    },
    "answer": "D",
    "explanation": "Giving up oxygen makes hemoglobin a better proton buffer and a better carbamino carrier, so venous blood transports more carbon dioxide at the same tension than arterial blood does, which is why oxygenating a patient can raise arterial carbon dioxide in severe chronic lung disease. The effect of carbon dioxide on oxygen affinity is the Bohr effect and is the mirror image. A fall in pH does not change physical solubility. Deoxygenated hemoglobin is the better buffer, not the oxygenated form.",
    "id": 84
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "A pulse oximeter reads 85 percent and does not change with supplemental oxygen in a patient exposed to a topical local anesthetic spray. Which diagnosis fits best?",
    "options": {
      "A": "Carbon monoxide poisoning, which the oximeter reads as a falsely low saturation",
      "B": "A large intracardiac shunt, which is fully corrected by an inspired fraction of one",
      "C": "Methemoglobinemia, which drives the reading toward eighty five percent regardless of oxygenation",
      "D": "Severe anemia, which reduces the measured saturation in direct proportion to hemoglobin"
    },
    "answer": "C",
    "explanation": "Methemoglobin absorbs both oximeter wavelengths roughly equally, so the calculated ratio approaches unity and the displayed value is pulled toward eighty five percent regardless of the true oxygen tension, and benzocaine or prilocaine exposure is the classic trigger. Carboxyhemoglobin absorbs like oxyhemoglobin at six hundred and sixty nanometers and gives a falsely high reading. An intracardiac shunt does not respond fully to oxygen but is not linked to the spray. Anemia lowers content, not saturation.",
    "id": 85
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which arterial blood gas pattern is most consistent with a compensated chronic respiratory acidosis?",
    "options": {
      "A": "A pH of seven point three five with a carbon dioxide of sixty and bicarbonate of thirty two",
      "B": "A pH of seven point two zero with a carbon dioxide of sixty and bicarbonate of twenty four",
      "C": "A pH of seven point five two with a carbon dioxide of twenty eight and bicarbonate of twenty two",
      "D": "A pH of seven point three zero with a carbon dioxide of twenty eight and bicarbonate of fourteen"
    },
    "answer": "A",
    "explanation": "Chronic carbon dioxide retention allows the kidney to retain bicarbonate over days, so the pH returns to the low end of normal while both the carbon dioxide and the bicarbonate remain high, which is exactly a pH of seven point three five with a carbon dioxide of sixty and a bicarbonate of thirty two. A carbon dioxide of sixty with a normal bicarbonate and a pH of seven point two zero is acute and uncompensated instead. A pH of seven point five two with a carbon dioxide of twenty eight is a respiratory alkalosis. A carbon dioxide of twenty eight with a bicarbonate of fourteen is a compensated metabolic acidosis.",
    "id": 86
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "A patient has a sodium of 140, a chloride of 100 and a bicarbonate of 14. What is the anion gap and what does it suggest?",
    "options": {
      "A": "Twelve, suggesting a normal gap acidosis from gastrointestinal bicarbonate loss",
      "B": "Fourteen, suggesting a pure respiratory acidosis with renal compensation",
      "C": "Forty, suggesting laboratory error since this value is not physiologically possible",
      "D": "Twenty six, suggesting a raised gap acidosis such as ketoacidosis or lactic acidosis"
    },
    "answer": "D",
    "explanation": "The gap is sodium minus the sum of chloride and bicarbonate, so one hundred and forty minus one hundred and fourteen gives twenty six against a normal of about eight to twelve, which points to unmeasured anions such as lactate, ketoacids, or toxic alcohols. Twelve would require a chloride and bicarbonate sum of one hundred and twenty eight. Fourteen mistakes the bicarbonate value for the gap. Forty would need a much lower chloride and is not what these numbers give.",
    "id": 87
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Base excess is reported as minus ten millimoles per liter. What does this figure actually describe?",
    "options": {
      "A": "The measured serum bicarbonate concentration corrected for the patient's temperature",
      "B": "The acid or base needed to restore a normal pH at a fixed carbon dioxide of forty",
      "C": "The difference between measured and expected chloride in a hyperchloremic acidosis",
      "D": "The total buffering capacity of plasma proteins independent of any metabolic change"
    },
    "answer": "B",
    "explanation": "Base excess is the amount of strong acid or base that would be required to titrate a liter of fully oxygenated blood back to a pH of seven point four with the carbon dioxide held at forty millimeters of mercury and the temperature at thirty seven degrees, so a value of minus ten quantifies the metabolic component alone. It is derived from bicarbonate but is not the same number. It says nothing directly about chloride. Protein buffering is one input to the calculation rather than what the value reports.",
    "id": 88
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which formula gives the expected respiratory compensation for a metabolic acidosis in an adult?",
    "options": {
      "A": "Winter's formula, where expected carbon dioxide equals one point five times bicarbonate plus eight",
      "B": "The Henderson Hasselbalch equation, where pH equals six point one plus a logarithm term",
      "C": "The Fick equation, where consumption equals output times the arteriovenous content difference",
      "D": "The Bohr equation, where dead space fraction is derived from expired carbon dioxide"
    },
    "answer": "A",
    "explanation": "Winter's formula predicts the carbon dioxide tension a patient should reach through hyperventilation, and a measured value above the predicted range indicates an additional respiratory acidosis while a value below it indicates an added respiratory alkalosis. The Henderson Hasselbalch equation relates pH to the bicarbonate and carbon dioxide ratio but does not predict compensation. The Fick equation describes oxygen consumption and cardiac output. The Bohr equation quantifies dead space.",
    "id": 89
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Rapid infusion of large volumes of normal saline commonly produces which acid base disturbance and by which mechanism?",
    "options": {
      "A": "A metabolic alkalosis, because the excess chloride is buffered by plasma bicarbonate",
      "B": "A respiratory acidosis, because chloride loading directly depresses the respiratory center",
      "C": "A hyperchloremic metabolic acidosis, because the strong ion difference of plasma falls",
      "D": "A raised anion gap acidosis, because saline contains lactate that is metabolized to acid"
    },
    "answer": "C",
    "explanation": "Sodium chloride solution contains one hundred and fifty four millimoles per liter of each ion, so infusing it narrows the difference between strong cations and strong anions in plasma and water dissociates more, producing a normal gap hyperchloremic acidosis. The disturbance is an acidosis rather than an alkalosis. Chloride does not act on the respiratory center. The gap stays normal because chloride is a measured anion, and normal saline contains no lactate at all.",
    "id": 90
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "During deep hypothermic cardiopulmonary bypass, alpha stat management differs from pH stat management in which way?",
    "options": {
      "A": "Alpha stat corrects the sample to the patient temperature and adds carbon dioxide to the circuit",
      "B": "Alpha stat interprets the gas at thirty seven degrees and adds no carbon dioxide to the circuit",
      "C": "Alpha stat aims for a lower pH than pH stat and therefore reduces cerebral blood flow further",
      "D": "Alpha stat is used only in neonates while pH stat is reserved for adult cardiac surgery"
    },
    "answer": "B",
    "explanation": "Alpha stat management reads the blood gas uncorrected at thirty seven degrees and accepts the relative alkalosis and hypocapnia that cooling produces, which preserves enzyme function and cerebral autoregulation without adding carbon dioxide. Correcting to patient temperature and adding carbon dioxide describes pH stat, which raises cerebral flow and is often preferred in pediatric deep hypothermic arrest. Alpha stat gives a higher, not lower, measured pH at temperature. Neither strategy is restricted to one age group.",
    "id": 91
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Oxygen delivery to the tissues is the product of cardiac output and arterial oxygen content. What is the normal value in a resting adult?",
    "options": {
      "A": "About two hundred and fifty milliliters per minute, which equals resting oxygen consumption",
      "B": "About five thousand milliliters per minute, which equals the resting cardiac output value",
      "C": "About one hundred milliliters per minute, which is why any anemia causes immediate ischemia",
      "D": "About one thousand milliliters per minute, against a consumption of about two hundred and fifty"
    },
    "answer": "D",
    "explanation": "Multiplying a cardiac output of five liters by an arterial content of about two hundred milliliters per liter gives roughly one thousand milliliters per minute, and resting consumption of about two hundred and fifty gives an extraction ratio near twenty five percent and a large reserve. Two hundred and fifty is the consumption figure rather than delivery. Five thousand is the cardiac output in milliliters, not an oxygen quantity. One hundred would leave no reserve at all.",
    "id": 92
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which mechanism explains why fetal hemoglobin has a higher oxygen affinity than adult hemoglobin?",
    "options": {
      "A": "Gamma chains bind two three diphosphoglycerate poorly, so the curve sits to the left",
      "B": "Gamma chains contain additional heme groups, so each molecule binds six oxygen molecules",
      "C": "Fetal hemoglobin has a higher P50 than adult hemoglobin, which favors placental uptake",
      "D": "Fetal red cells lack carbonic anhydrase, so the Bohr effect cannot operate within them"
    },
    "answer": "A",
    "explanation": "Fetal hemoglobin substitutes gamma chains for beta chains, and the gamma chain binds the red cell phosphate weakly, so less hemoglobin is held in the low affinity form and the dissociation curve shifts left with a P50 near nineteen millimeters of mercury, which favors oxygen uptake across the placenta. Every hemoglobin tetramer carries four heme groups regardless of chain type. A higher P50 would mean lower affinity. Fetal cells do contain carbonic anhydrase.",
    "id": 93
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Diffusion hypoxia may occur at the end of a nitrous oxide anesthetic. Which statement describes it correctly?",
    "options": {
      "A": "Nitrous oxide is retained in blood for hours, causing a slow fall in oxygen delivery",
      "B": "Nitrous oxide reduces cardiac output sharply, so tissue oxygen extraction rises",
      "C": "Nitrous oxide binds hemoglobin at the heme site and displaces oxygen from it",
      "D": "Nitrous oxide floods the alveoli and dilutes alveolar oxygen and carbon dioxide"
    },
    "answer": "D",
    "explanation": "Nitrous oxide is far more soluble than nitrogen, so at the end of a case a large volume leaves the blood into the alveoli quickly and dilutes the alveolar gas, lowering both alveolar oxygen and carbon dioxide, which is why one hundred percent oxygen is given for several minutes after discontinuing it. The gas washes out within minutes rather than being retained for hours. It does not selectively reduce cardiac output in this way, and it does not bind heme iron.",
    "id": 94
  },
  {
    "chapter": 6,
    "domain": "physiology",
    "question": "Which value best describes the normal mixed venous oxygen saturation and what does a fall to fifty percent suggest?",
    "options": {
      "A": "Around ninety five percent, so fifty suggests a sampling error from the wrong catheter port",
      "B": "Around seventy five percent, so fifty suggests reduced delivery or increased consumption",
      "C": "Around sixty percent, so fifty is within the normal range and needs no further action",
      "D": "Around forty percent, so fifty indicates excessive oxygen delivery and hyperoxia"
    },
    "answer": "B",
    "explanation": "Mixed venous blood drawn from the pulmonary artery is normally about seventy five percent saturated, reflecting an extraction of roughly a quarter of delivered oxygen, so a fall to fifty means the tissues are extracting more because delivery has fallen or demand has risen. Ninety five percent is an arterial value. Sixty percent is already abnormally low rather than normal. Forty percent would represent severe extraction and would not be a baseline against which fifty looks generous.",
    "id": 95
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "The Frank Starling relationship describes which property of cardiac muscle?",
    "options": {
      "A": "Stroke volume rises directly with heart rate at any given filling pressure",
      "B": "Contractility rises whenever afterload increases, which protects stroke volume",
      "C": "Stroke volume rises with end diastolic fiber length until an optimum is passed",
      "D": "Cardiac output is fixed by metabolic demand and is independent of venous return"
    },
    "answer": "C",
    "explanation": "Stretching the ventricle before contraction improves actin and myosin overlap and calcium sensitivity, so stroke volume increases with preload up to an optimum sarcomere length beyond which further filling gives no benefit. The relationship of stroke volume to rate is a separate phenomenon and stroke volume actually falls at very high rates as filling time shortens. Rising afterload reduces stroke volume rather than raising contractility. Output follows venous return closely rather than ignoring it.",
    "id": 96
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "During the cardiac cycle, isovolumetric contraction begins and ends with which pair of events?",
    "options": {
      "A": "Mitral valve closure at the start and aortic valve opening at the end",
      "B": "Aortic valve closure at the start and mitral valve opening at the end",
      "C": "Mitral valve opening at the start and aortic valve closure at the end",
      "D": "Aortic valve opening at the start and mitral valve closure at the end"
    },
    "answer": "A",
    "explanation": "Once ventricular pressure exceeds atrial pressure the mitral valve shuts, and pressure then rises with no change in volume until it exceeds aortic pressure and the aortic valve opens, which bounds the isovolumetric contraction phase. Aortic closure followed by mitral opening bounds isovolumetric relaxation instead. Mitral opening starts filling rather than contraction. Aortic opening starts ejection, so a phase running from there to mitral closure spans several phases at once.",
    "id": 97
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "On a central venous pressure trace, a large cannon a wave is most characteristic of which condition?",
    "options": {
      "A": "Tricuspid regurgitation, which produces a giant systolic wave replacing the descent",
      "B": "Atrial fibrillation, where the a wave is absent because atrial contraction is lost",
      "C": "Constrictive pericarditis, which produces a steep y descent and equal pressures",
      "D": "Complete heart block, where the atrium contracts against a closed tricuspid valve"
    },
    "answer": "D",
    "explanation": "When atrial and ventricular contractions dissociate, the atrium sometimes contracts while the tricuspid valve is already shut, forcing blood backward and producing an intermittent tall wave. Tricuspid regurgitation gives a giant systolic wave that obliterates the x descent, which is a different wave in the cycle. Atrial fibrillation removes the atrial wave altogether. Constrictive pericarditis produces a rapid early diastolic descent and equalized diastolic pressures rather than a cannon wave.",
    "id": 98
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which formula correctly relates cardiac output, mean arterial pressure and systemic vascular resistance?",
    "options": {
      "A": "Resistance equals mean arterial pressure multiplied by cardiac output and by eighty",
      "B": "Resistance equals mean arterial pressure minus central venous pressure divided by output",
      "C": "Cardiac output equals resistance multiplied by the difference between the pressures",
      "D": "Mean arterial pressure equals cardiac output divided by systemic vascular resistance"
    },
    "answer": "B",
    "explanation": "Flow through any circuit equals the pressure difference divided by resistance, so rearranging gives resistance as the gradient from aorta to right atrium divided by cardiac output, multiplied by eighty when the answer is wanted in dyne second per centimeter to the fifth. Multiplying pressure by output gives a power term rather than a resistance. Output equals the gradient divided by resistance, not multiplied by it. Pressure is the product of output and resistance, not the quotient.",
    "id": 99
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "A patient has a heart rate of 60 and a stroke volume of 70 milliliters. What is the cardiac index if the body surface area is two square meters?",
    "options": {
      "A": "Two point one liters per minute per square meter, which is below the normal range",
      "B": "Four point two liters per minute per square meter, which is a normal resting value",
      "C": "Eight point four liters per minute per square meter, which indicates a hyperdynamic state",
      "D": "One point zero liters per minute per square meter, which is incompatible with survival"
    },
    "answer": "A",
    "explanation": "Cardiac output is sixty multiplied by seventy milliliters, which is four point two liters per minute, and dividing by a surface area of two square meters gives two point one against a normal index of about two point five to four. Four point two is the output rather than the index and forgets the division. Eight point four would come from multiplying by the surface area instead of dividing. One point zero does not follow from these figures.",
    "id": 100
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which change would be expected on a left ventricular pressure volume loop when afterload increases at constant contractility and preload?",
    "options": {
      "A": "A lower end systolic volume with a larger stroke volume and a wider loop",
      "B": "A shift of the entire loop rightward with no change in the end systolic pressure",
      "C": "A higher end systolic volume with a smaller stroke volume and a taller loop",
      "D": "A steeper end systolic pressure volume relationship with unchanged stroke volume"
    },
    "answer": "C",
    "explanation": "Higher afterload means the ventricle ejects against greater pressure, so ejection stops earlier along the same end systolic pressure volume line, leaving more blood behind and reducing stroke volume while the top of the loop sits higher. A smaller end systolic volume with a larger stroke volume is what falling afterload or rising contractility produces. The end systolic pressure must rise, so an unchanged value is inconsistent. The slope of that line reflects contractility, which is held constant here.",
    "id": 101
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Baroreceptors in the carotid sinus respond to a fall in arterial pressure by which sequence of events?",
    "options": {
      "A": "Increased firing in the vagus nerve leads to increased parasympathetic outflow",
      "B": "Reduced firing in the glossopharyngeal nerve leads to increased sympathetic outflow",
      "C": "Reduced firing in the vagus nerve leads to reduced heart rate and contractility",
      "D": "Increased firing in the glossopharyngeal nerve leads to peripheral vasodilatation"
    },
    "answer": "B",
    "explanation": "Carotid sinus stretch receptors send afferent traffic along the glossopharyngeal nerve, and this traffic inhibits the vasomotor center, so a fall in pressure reduces the firing rate, releases that inhibition and increases sympathetic outflow with a rise in rate and vascular tone. The aortic arch receptors use the vagus, but their firing also falls with hypotension. Reduced traffic does not reduce heart rate. Increased glossopharyngeal firing signals hypertension and produces the opposite response.",
    "id": 102
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which coronary autoregulatory mediator is considered the dominant local metabolic vasodilator during increased myocardial work?",
    "options": {
      "A": "Angiotensin two generated locally by the endothelial converting enzyme",
      "B": "Endothelin one released from the coronary endothelium during systole",
      "C": "Thromboxane A2 released from platelets adherent to the coronary intima",
      "D": "Adenosine released from myocytes when adenosine triphosphate is broken down"
    },
    "answer": "D",
    "explanation": "When myocardial oxygen demand outstrips supply, adenosine accumulates from the degradation of high energy phosphates and relaxes coronary arteriolar smooth muscle, which is the principal metabolic link between work and flow. Angiotensin two is a vasoconstrictor. Endothelin one is among the most potent constrictors known and does not mediate demand driven dilatation. Thromboxane promotes constriction and platelet aggregation, which is the opposite of a protective autoregulatory response.",
    "id": 103
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Myocardial oxygen consumption is most strongly increased by which single determinant?",
    "options": {
      "A": "Preload, since ventricular filling itself consumes most of the energy budget",
      "B": "Blood viscosity, since the myocardium must generate more pressure to move it",
      "C": "Heart rate, since it multiplies the number of contractions and shortens diastole",
      "D": "Body temperature, since each degree changes consumption by about half"
    },
    "answer": "C",
    "explanation": "Rate is the most powerful determinant because it multiplies the number of pressure generating cycles per minute while simultaneously cutting the diastolic time available for coronary supply, which is why rate control is central to protecting an ischemic heart. Preload contributes through wall tension but far less than rate or contractility. Viscosity has a minor effect within the physiological range. Temperature changes consumption by about seven to ten percent per degree rather than by half.",
    "id": 104
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which hemodynamic goal is most appropriate for a patient with severe aortic stenosis undergoing noncardiac surgery?",
    "options": {
      "A": "Allow tachycardia and vasodilatation to reduce the pressure gradient across the valve",
      "B": "Keep the patient deliberately hypovolemic to reduce ventricular wall tension",
      "C": "Aim for a fast heart rate with a low afterload as used in mitral regurgitation",
      "D": "Maintain sinus rhythm, keep the rate controlled and preserve systemic vascular resistance"
    },
    "answer": "D",
    "explanation": "The stenotic valve fixes stroke volume, so output cannot rise to defend pressure, and the hypertrophied ventricle depends on atrial contraction for filling and on adequate diastolic pressure for coronary supply, which makes sinus rhythm, a controlled rate and preserved resistance the goals. Tachycardia shortens filling and vasodilatation collapses coronary perfusion. Hypovolemia is poorly tolerated by a stiff ventricle. The fast and dilated strategy belongs to regurgitant lesions.",
    "id": 105
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "The Fick principle is used to calculate cardiac output. Which measurements does it require?",
    "options": {
      "A": "Injectate temperature and the area under a thermodilution washout curve alone",
      "B": "Oxygen consumption and the arterial minus mixed venous oxygen content difference",
      "C": "Stroke volume and heart rate measured simultaneously by transthoracic echo",
      "D": "Mean arterial pressure and systemic vascular resistance measured at the same time"
    },
    "answer": "B",
    "explanation": "The Fick principle states that the uptake of a substance by an organ equals blood flow multiplied by the arteriovenous concentration difference, so dividing whole body oxygen consumption by the arterial minus mixed venous content difference gives cardiac output. Injectate temperature and a washout curve describe thermodilution, which is a different indicator method. Stroke volume multiplied by rate is the direct definition of output rather than the Fick approach. Pressure and resistance give output only by rearranging Ohm's law.",
    "id": 106
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which factor causes thermodilution cardiac output to be falsely elevated?",
    "options": {
      "A": "Significant tricuspid regurgitation, which recirculates the indicator across the valve",
      "B": "Injection of a larger volume of colder injectate than the monitor is calibrated for",
      "C": "A slow steady injection performed over more than ten seconds by the operator",
      "D": "An intracardiac left to right shunt at the level of the ventricular septum"
    },
    "answer": "A",
    "explanation": "Regurgitation across the tricuspid valve sends indicator backward and forward across the valve, which spreads and flattens the washout curve so the area under it is underestimated and the calculated output is reported too high. A larger or colder injectate produces a larger area and an artificially low reading. Slow injection also broadens the curve and lowers the calculated value. A left to right shunt adds warm blood downstream and reduces rather than raises the calculated result.",
    "id": 107
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which statement about the pulmonary circulation compared with the systemic circulation is correct?",
    "options": {
      "A": "It carries about half the systemic flow at a similar resistance and similar pressures",
      "B": "It carries the same flow at a much higher resistance because the vessels are shorter",
      "C": "It carries the same flow at about one sixth of the resistance and much lower pressures",
      "D": "It receives its entire blood supply from the bronchial arteries rather than the right heart"
    },
    "answer": "C",
    "explanation": "The right ventricle pumps the same output as the left through a bed whose resistance is roughly a sixth as great, which is why the mean pulmonary artery pressure is near fifteen millimeters of mercury against a systemic mean near ninety. The two circulations must carry equal flow in the steady state, so half is impossible. Resistance is lower rather than higher. The bronchial arteries supply airway tissue and represent a small fraction of pulmonary blood flow.",
    "id": 108
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "During spontaneous inspiration, venous return to the right heart changes in which way and why?",
    "options": {
      "A": "It increases, because falling intrathoracic pressure widens the gradient from the abdomen",
      "B": "It decreases, because falling intrathoracic pressure compresses the great veins",
      "C": "It is unchanged, because the pericardium isolates the heart from pleural pressure swings",
      "D": "It decreases, because the descending diaphragm raises right atrial transmural pressure"
    },
    "answer": "A",
    "explanation": "Pleural pressure falls during inspiration, which lowers right atrial pressure relative to the abdominal veins and steepens the gradient driving blood into the chest, so venous return rises with each breath. Falling pressure distends rather than compresses the thin walled great veins. The pericardium transmits pleural pressure changes rather than isolating the heart. Diaphragmatic descent raises abdominal pressure, which adds to the driving gradient rather than opposing it.",
    "id": 109
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Systolic pressure variation and pulse pressure variation predict fluid responsiveness only under which conditions?",
    "options": {
      "A": "Spontaneous breathing with any tidal volume and any underlying cardiac rhythm",
      "B": "Controlled ventilation with adequate tidal volumes, a regular rhythm and a closed chest",
      "C": "Atrial fibrillation with a controlled ventricular rate and an open thoracic cavity",
      "D": "Any ventilatory pattern provided the arterial line is zeroed at the phlebostatic axis"
    },
    "answer": "B",
    "explanation": "These dynamic indices depend on the regular cyclical change in preload created by positive pressure breaths, so they require controlled ventilation with tidal volumes of about eight milliliters per kilogram, a regular rhythm and an intact chest wall. Spontaneous efforts vary in size and timing, which destroys the signal. An irregular rhythm makes beat to beat variation meaningless and an open chest removes the pressure swing. Correct zeroing is necessary but nowhere near sufficient.",
    "id": 110
  },
  {
    "chapter": 7,
    "domain": "physiology",
    "question": "Which change best describes the effect of a positive inotrope on the ventricular function curve?",
    "options": {
      "A": "The curve shifts downward and rightward, needing higher filling pressures for the same work",
      "B": "The curve becomes flatter, so stroke volume no longer responds to changes in preload",
      "C": "The curve moves along its own path without changing position, since inotropy alters preload",
      "D": "The curve shifts upward and leftward, giving greater stroke work at any filling pressure"
    },
    "answer": "D",
    "explanation": "Increasing contractility means the ventricle generates more stroke work for a given end diastolic pressure, so the whole relationship is displaced upward and to the left. A downward and rightward shift describes myocardial depression, as seen with a negative inotrope or ischemia. Flattening describes a failing ventricle that has lost preload reserve. Moving along the existing curve is what a change in preload alone does, and inotropes change the curve itself.",
    "id": 111
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which neurotransmitter and receptor pair is found at all autonomic ganglia, both sympathetic and parasympathetic?",
    "options": {
      "A": "Noradrenaline acting on alpha one receptors on the postganglionic cell body",
      "B": "Acetylcholine acting on muscarinic receptors of the second subtype",
      "C": "Acetylcholine acting on nicotinic receptors of the ganglionic subtype",
      "D": "Adrenaline acting on beta two receptors released from the adrenal medulla"
    },
    "answer": "C",
    "explanation": "Preganglionic fibers of both divisions release acetylcholine onto nicotinic receptors on the postganglionic neurone, which is why ganglion blocking drugs affect both limbs of the autonomic system. Noradrenaline is the postganglionic sympathetic transmitter at most effector organs rather than at the ganglion. Muscarinic receptors are found at postganglionic parasympathetic effector sites. Adrenaline from the adrenal medulla acts as a circulating hormone and is not the ganglionic transmitter.",
    "id": 112
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Stimulation of beta one adrenergic receptors in the heart produces its effect through which second messenger pathway?",
    "options": {
      "A": "Inhibitory G protein suppression of adenylyl cyclase and a fall in cyclic adenosine monophosphate",
      "B": "Stimulatory G protein activation of adenylyl cyclase and a rise in cyclic adenosine monophosphate",
      "C": "Direct opening of a ligand gated sodium channel in the sarcolemmal membrane",
      "D": "Phospholipase C activation with inositol trisphosphate and diacylglycerol production"
    },
    "answer": "B",
    "explanation": "Beta receptors of both the first and second subtypes couple through the stimulatory G protein to adenylyl cyclase, raising cyclic adenosine monophosphate, which activates protein kinase A and increases calcium entry and reuptake. The inhibitory pathway is used by muscarinic receptors of the second subtype and by alpha two receptors. Direct ligand gated channels describe nicotinic transmission. The phospholipase pathway is used by alpha one receptors and by muscarinic receptors of the first and third subtypes.",
    "id": 113
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which drug effect is best explained by presynaptic alpha two receptor agonism?",
    "options": {
      "A": "Reduced noradrenaline release with sedation, analgesia and bradycardia from dexmedetomidine",
      "B": "Increased noradrenaline release with tachycardia and hypertension from ephedrine",
      "C": "Blockade of noradrenaline reuptake with prolonged sympathetic effect from cocaine",
      "D": "Depletion of vesicular noradrenaline stores over several days from reserpine"
    },
    "answer": "A",
    "explanation": "Alpha two receptors on the presynaptic terminal act as a negative feedback brake, so an agonist reduces noradrenaline release, and central actions in the locus coeruleus add sedation and analgesia while reduced sympathetic outflow gives bradycardia and hypotension. Ephedrine works indirectly by displacing stored noradrenaline. Cocaine blocks the reuptake transporter. Reserpine prevents vesicular storage, which is a different presynaptic mechanism with a much slower onset.",
    "id": 114
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "A patient with a spinal cord injury at T4 develops severe hypertension and bradycardia when the bladder is distended. Which diagnosis fits?",
    "options": {
      "A": "Neurogenic shock, driven by loss of sympathetic tone below the level of injury",
      "B": "Malignant hyperthermia, triggered by the noxious stimulus of bladder distension",
      "C": "Autonomic dysreflexia, driven by unopposed sympathetic outflow below the injury",
      "D": "Carcinoid crisis, driven by mediator release from a neuroendocrine tumor"
    },
    "answer": "C",
    "explanation": "A noxious stimulus below a lesion at or above the sixth thoracic segment triggers a massive sympathetic reflex that cannot be modulated by descending inhibition, producing severe hypertension, while intact baroreceptors above the lesion drive a reflex bradycardia. Neurogenic shock is the opposite picture of hypotension and bradycardia in the acute phase. Malignant hyperthermia requires a triggering anesthetic agent. Carcinoid crisis usually causes flushing, bronchospasm and hypotension.",
    "id": 115
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which pattern of hemodynamic measurements is most typical of early septic shock?",
    "options": {
      "A": "Low cardiac output, high systemic vascular resistance and a low mixed venous saturation",
      "B": "Low cardiac output, low systemic vascular resistance and a high central venous pressure",
      "C": "High cardiac output, high systemic vascular resistance and a low central venous pressure",
      "D": "High cardiac output, low systemic vascular resistance and a high mixed venous saturation"
    },
    "answer": "D",
    "explanation": "Distributive shock is characterized by profound vasodilatation, a compensatory rise in output and impaired tissue oxygen extraction, so the mixed venous saturation is often high despite tissue hypoxia. Low output with high resistance and low venous saturation describes cardiogenic or hypovolemic shock. Low output with low resistance and high filling pressure mixes two incompatible pictures. High output with high resistance is not a recognized shock pattern.",
    "id": 116
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which class of shock is characterized by a raised central venous pressure with a low cardiac output and clear lung fields?",
    "options": {
      "A": "Hypovolemic shock, such as hemorrhage from a ruptured aortic aneurysm",
      "B": "Obstructive shock, such as tension pneumothorax, tamponade or massive pulmonary embolism",
      "C": "Distributive shock, such as anaphylaxis after an antibiotic given at induction",
      "D": "Cardiogenic shock from an anterior myocardial infarction with pulmonary edema"
    },
    "answer": "B",
    "explanation": "Obstruction to filling or to ejection raises right sided pressures while output falls, and because the left heart is underfilled the lungs stay clear, which is the combination that should prompt an urgent search for tamponade, tension pneumothorax or embolism. Hypovolemia lowers filling pressure. Distributive shock also lowers filling pressure through venodilatation. Cardiogenic shock from left ventricular failure raises the wedge pressure and produces pulmonary edema rather than clear fields.",
    "id": 117
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "During anaphylaxis under anesthesia, what is the correct first line adult dose and route of adrenaline?",
    "options": {
      "A": "Fifty micrograms intravenously, repeated and titrated according to the clinical response",
      "B": "One milligram intravenously as a bolus, as used in cardiac arrest algorithms",
      "C": "Ten micrograms subcutaneously, repeated every twenty minutes until improvement",
      "D": "Five milligrams nebulized, since the intravenous route is unreliable during shock"
    },
    "answer": "A",
    "explanation": "With intravenous access and full monitoring already in place, small titrated boluses of about fifty micrograms are given and repeated, escalating rapidly if the response is inadequate, and an infusion is started for refractory cases. A full milligram is the arrest dose and risks severe hypertension and arrhythmia in a patient with a circulation. Ten micrograms subcutaneously is far too small and absorption is unreliable when the patient is shut down. Nebulized adrenaline treats upper airway edema only.",
    "id": 118
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which vessels contain the largest proportion of the total blood volume at rest and therefore act as the capacitance reservoir?",
    "options": {
      "A": "The systemic arteries and arterioles, which hold about half of the circulating volume",
      "B": "The pulmonary circulation, which holds about forty percent of the circulating volume",
      "C": "The systemic veins and venules, which hold about two thirds of the circulating volume",
      "D": "The capillary beds, which hold about a third of the circulating volume at any moment"
    },
    "answer": "C",
    "explanation": "The venous side is thin walled and highly compliant, so it holds roughly sixty five to seventy percent of the blood volume and acts as the reservoir that venoconstriction can mobilize. The arterial side holds only about fifteen percent because it is stiff and operates at high pressure. The pulmonary circulation holds around ten percent. Capillaries hold about five percent despite their enormous surface area, since each vessel contains a tiny volume.",
    "id": 119
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "The Starling equation describes fluid movement across a capillary. Which force normally opposes filtration out of the vessel?",
    "options": {
      "A": "Capillary hydrostatic pressure, which pushes fluid back toward the vessel lumen",
      "B": "Interstitial oncotic pressure, which draws fluid from the interstitium into the vessel",
      "C": "Plasma oncotic pressure generated mainly by albumin within the capillary lumen",
      "D": "Lymphatic drainage pressure, which is included directly as a term in the equation"
    },
    "answer": "C",
    "explanation": "Albumin cannot cross the healthy endothelium freely, so the oncotic pressure it generates inside the capillary is the main force holding fluid in the vessel and opposing hydrostatic filtration. Capillary hydrostatic pressure drives fluid out rather than back in. Interstitial oncotic pressure pulls fluid out of the vessel and adds to filtration. Lymphatic drainage removes filtered fluid from the interstitium but is not a term within the equation itself.",
    "id": 120
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Damage to the endothelial glycocalyx during sepsis or major surgery has which consequence for fluid therapy?",
    "options": {
      "A": "Colloid retention within the vessel rises, so smaller volumes achieve the same effect",
      "B": "Crystalloid distribution is confined to plasma, so a liter expands plasma by a liter",
      "C": "Capillary permeability falls sharply, so edema formation becomes almost impossible",
      "D": "Colloid retention within the vessel falls, so the volume advantage over crystalloid shrinks"
    },
    "answer": "D",
    "explanation": "The glycocalyx forms the effective barrier that keeps large molecules in the lumen, so when it is shed the reflection coefficient falls, colloid leaks into the interstitium and the classic three to one volume advantage over crystalloid largely disappears. Retention falls rather than rises. Crystalloid distributes more widely rather than being confined. Permeability increases with glycocalyx damage, which is precisely why interstitial edema becomes easier to produce.",
    "id": 121
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which physiological response is lost in a patient taking a long term beta blocker who becomes acutely hypovolemic?",
    "options": {
      "A": "The compensatory vasoconstriction, so skin perfusion remains normal despite blood loss",
      "B": "The compensatory tachycardia, so a normal heart rate may mask significant blood loss",
      "C": "The renin angiotensin response, so urine output rises rather than falls with hypovolemia",
      "D": "The capillary refill response, so the refill time becomes falsely prolonged at all times"
    },
    "answer": "B",
    "explanation": "Beta blockade blunts the sympathetic rate response, so a patient can lose a substantial volume while the pulse stays deceptively normal and the diagnosis rests on other signs such as narrowed pulse pressure and poor peripheral perfusion. Alpha mediated vasoconstriction is preserved and often exaggerated. Beta blockers reduce renin release, which would tend to reduce urine output rather than raise it. Capillary refill remains a usable sign and is not falsely prolonged.",
    "id": 122
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which statement about the adrenal medulla is correct?",
    "options": {
      "A": "It is a modified parasympathetic ganglion releasing acetylcholine directly into blood",
      "B": "It releases mainly noradrenaline, with adrenaline forming under ten percent of output",
      "C": "It is innervated by postganglionic sympathetic fibers using noradrenaline as transmitter",
      "D": "It is a modified sympathetic ganglion releasing about eighty percent adrenaline into blood"
    },
    "answer": "D",
    "explanation": "The chromaffin cells are embryologically postganglionic sympathetic neurones that have lost their axons, so preganglionic cholinergic fibers stimulate them directly and they secrete roughly eighty percent adrenaline and twenty percent noradrenaline into the circulation as hormones. It is sympathetic rather than parasympathetic and its output is catecholamine rather than acetylcholine. Describing the output as mainly noradrenaline with under ten percent adrenaline reverses the true proportions. Its innervation is preganglionic and cholinergic.",
    "id": 123
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which feature distinguishes the oculocardiac reflex from other intraoperative bradycardias?",
    "options": {
      "A": "Traction on the extraocular muscles triggers it through trigeminal and vagal pathways",
      "B": "It is mediated by the facial nerve and is abolished by a retrobulbar block alone",
      "C": "It occurs only in adults and never appears during pediatric strabismus surgery",
      "D": "It is unresponsive to stopping surgical stimulation and requires immediate pacing"
    },
    "answer": "A",
    "explanation": "The afferent limb runs in the ophthalmic division of the trigeminal nerve and the efferent limb in the vagus, so pulling on the extraocular muscles or pressing on the globe produces bradycardia, junctional rhythm or even asystole. The facial nerve is not the pathway, and a retrobulbar block reduces but does not reliably abolish it. It is commonest in children during squint surgery. The first and most effective action is to ask the surgeon to stop pulling.",
    "id": 124
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which effect would you expect from an alpha one agonist such as phenylephrine given to a healthy anesthetized adult?",
    "options": {
      "A": "A rise in blood pressure with a direct increase in heart rate through cardiac stimulation",
      "B": "A rise in blood pressure with a reflex fall in heart rate through baroreceptor activation",
      "C": "A fall in blood pressure through venodilatation with a compensatory tachycardia",
      "D": "No change in blood pressure because alpha one receptors are absent from arterioles"
    },
    "answer": "B",
    "explanation": "Selective alpha one stimulation constricts arterioles and veins, raising systemic vascular resistance and pressure, and the baroreflex then slows the heart, which is why phenylephrine is useful when hypotension is accompanied by tachycardia. Alpha one receptors have little direct chronotropic effect on the sinoatrial node. Venodilatation and a fall in pressure describe an alpha blocker instead. Alpha one receptors are abundant on vascular smooth muscle throughout the body.",
    "id": 125
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "A patient with a pheochromocytoma is prepared for surgery. Why must alpha blockade precede beta blockade?",
    "options": {
      "A": "Beta blockade first prevents the alpha blocker from reaching its receptor sites",
      "B": "Alpha blockers take effect within minutes whereas beta blockers take several weeks",
      "C": "Beta blockade first causes profound hypotension by abolishing all vascular tone",
      "D": "Unopposed alpha stimulation after beta blockade can cause a severe hypertensive crisis"
    },
    "answer": "D",
    "explanation": "Beta two receptors mediate a degree of vasodilatation, so blocking them while circulating catecholamines still act on unblocked alpha receptors leaves vasoconstriction unopposed and can precipitate a dangerous rise in pressure and acute heart failure. The two drug classes act at different receptors and do not compete for access. The onset difference described is not the reason for the sequence. Beta blockade alone does not abolish vascular tone or cause profound hypotension.",
    "id": 126
  },
  {
    "chapter": 8,
    "domain": "physiology",
    "question": "Which mechanism explains the vasoplegia that can follow prolonged cardiopulmonary bypass and respond to methylene blue?",
    "options": {
      "A": "Excess nitric oxide activating guanylate cyclase and raising cyclic guanosine monophosphate",
      "B": "Excess catecholamine release saturating alpha one receptors and causing tachyphylaxis",
      "C": "Loss of circulating vasopressin caused by an overactive posterior pituitary gland",
      "D": "Complement mediated destruction of vascular smooth muscle within the arteriolar wall"
    },
    "answer": "A",
    "explanation": "Inflammatory induction of nitric oxide synthase floods vascular smooth muscle with nitric oxide, which activates soluble guanylate cyclase and relaxes the vessel, and methylene blue works by inhibiting that enzyme. Catecholamine excess would raise rather than lower vascular tone. Vasopressin deficiency does contribute to vasoplegia, but it arises from depletion of pituitary stores rather than an overactive gland, and it is not the target of methylene blue. Smooth muscle is not destroyed.",
    "id": 127
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Normal global cerebral blood flow in an adult is approximately which value, and what fraction of cardiac output does it represent?",
    "options": {
      "A": "Twenty milliliters per hundred grams per minute, about five percent of cardiac output",
      "B": "One hundred milliliters per hundred grams per minute, about thirty percent of output",
      "C": "Fifty milliliters per hundred grams per minute, about fifteen percent of cardiac output",
      "D": "Five milliliters per hundred grams per minute, about one percent of cardiac output"
    },
    "answer": "C",
    "explanation": "The brain receives about fifty milliliters per hundred grams per minute, which for a fourteen hundred gram brain is roughly seven hundred milliliters a minute or about fifteen percent of a resting cardiac output of five liters. Twenty milliliters per hundred grams per minute is the threshold at which the electroencephalogram slows and ischemia begins. One hundred would be double the true value. Five milliliters per hundred grams per minute is below the level at which cell death occurs.",
    "id": 128
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Over which range of mean arterial pressure is cerebral autoregulation classically described as effective in a normotensive adult?",
    "options": {
      "A": "About twenty to eighty millimeters of mercury, above which flow becomes pressure passive",
      "B": "About one hundred to two hundred millimeters of mercury in every healthy person",
      "C": "There is no autoregulatory range because cerebral flow always follows arterial pressure",
      "D": "About sixty to one hundred and sixty millimeters of mercury, with individual variation"
    },
    "answer": "D",
    "explanation": "The classic teaching gives a plateau from about sixty to one hundred and sixty millimeters of mercury of mean pressure, though modern work shows the lower limit varies widely between individuals and shifts upward in chronic hypertension, which is why a pressure that is safe for one patient may not be for another. A range of twenty to eighty sits far too low. A lower limit of one hundred would make normal pressures ischemic. Flow is defended rather than pressure passive within the plateau.",
    "id": 129
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "How does cerebral blood flow change with arterial carbon dioxide tension within the physiological range?",
    "options": {
      "A": "Flow changes by roughly one to two milliliters per hundred grams per minute per millimeter of mercury",
      "B": "Flow is completely independent of carbon dioxide because autoregulation overrides it",
      "C": "Flow falls as carbon dioxide rises, which is why hypercapnia protects the injured brain",
      "D": "Flow doubles for every one millimeter of mercury rise in carbon dioxide tension"
    },
    "answer": "A",
    "explanation": "Cerebral vessels are exquisitely sensitive to carbon dioxide, and flow changes by about one to two milliliters per hundred grams per minute for each millimeter of mercury between roughly twenty and eighty, which is the basis for using hyperventilation to reduce intracranial volume acutely. Flow is not independent of carbon dioxide at all. Flow rises rather than falls as carbon dioxide increases. A doubling per millimeter would be a physiologically impossible sensitivity.",
    "id": 130
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Cerebral perfusion pressure is calculated in which way, and what is the usual minimum target after traumatic brain injury?",
    "options": {
      "A": "Systolic pressure minus central venous pressure, with a target around ninety",
      "B": "Mean arterial pressure minus intracranial pressure, with a target around sixty",
      "C": "Mean arterial pressure minus jugular venous saturation, with a target around fifty",
      "D": "Diastolic pressure minus intracranial pressure, with a target around thirty"
    },
    "answer": "B",
    "explanation": "Perfusion pressure is the mean arterial pressure minus the greater of intracranial or central venous pressure, and guidelines generally recommend keeping it around sixty to seventy millimeters of mercury after traumatic brain injury, avoiding both ischemia and the lung injury that aggressive pressure augmentation can cause. Systolic pressure is not used in the calculation. Jugular venous saturation is a percentage and cannot be subtracted from a pressure. Diastolic pressure alone is not the driving pressure.",
    "id": 131
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "The Monro Kellie doctrine states which principle about the intracranial contents?",
    "options": {
      "A": "Intracranial pressure rises linearly with volume from the very first milliliter added",
      "B": "Cerebrospinal fluid volume is fixed and cannot be displaced under any circumstances",
      "C": "Brain, blood and cerebrospinal fluid sit in a fixed vault, so one must fall for another to rise",
      "D": "Arterial and venous blood volumes are equal at all times within the cranial cavity"
    },
    "answer": "C",
    "explanation": "The adult skull is a rigid box of fixed volume containing brain tissue, blood and cerebrospinal fluid, so any expanding lesion must be offset by displacement of one of the others, chiefly cerebrospinal fluid into the spinal sac and then venous blood. The pressure volume curve is flat at first and only becomes steep once compensation is exhausted, so it is not linear from the outset. Cerebrospinal fluid displacement is the main early buffer. Arterial and venous volumes are not equal.",
    "id": 132
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Which anesthetic technique best preserves the coupling between cerebral blood flow and metabolic rate while lowering intracranial pressure?",
    "options": {
      "A": "High dose volatile anesthesia at two minimum alveolar concentrations with hypercapnia",
      "B": "Ketamine as the sole agent with spontaneous ventilation and a head down tilt",
      "C": "Propofol based intravenous anesthesia with normocapnia and head up positioning",
      "D": "Nitrous oxide as the main agent, since it has no effect on cerebral metabolism"
    },
    "answer": "C",
    "explanation": "Propofol reduces cerebral metabolic rate and blood flow in parallel, preserving coupling and lowering intracranial volume, and combining it with controlled carbon dioxide and a fifteen to thirty degree head up tilt improves venous drainage. High concentrations of volatile agent uncouple flow from metabolism and cause cerebral vasodilatation, which hypercapnia worsens. Ketamine raises metabolic rate and a head down tilt impedes venous drainage. Nitrous oxide increases both flow and metabolic rate.",
    "id": 133
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Cerebrospinal fluid is produced at approximately which rate, and what is the total volume in an adult?",
    "options": {
      "A": "About one hundred milliliters per hour, with a total volume near five hundred milliliters",
      "B": "About twenty milliliters per hour, with a total volume near one hundred and fifty milliliters",
      "C": "About two milliliters per hour, with a total volume near thirty milliliters in an adult",
      "D": "About five hundred milliliters per hour, with a total volume near two liters"
    },
    "answer": "B",
    "explanation": "The choroid plexus produces roughly zero point three to zero point four milliliters per minute, about five hundred milliliters a day, against a standing volume of about one hundred and fifty milliliters, so the whole volume turns over three to four times daily. A hundred milliliters an hour would replace the volume every ninety minutes. Two milliliters an hour and a thirty milliliter volume are both about a fifth of the true figures. Five hundred milliliters an hour with a two liter volume overstates both by more than an order of magnitude.",
    "id": 134
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "At the neuromuscular junction, how many acetylcholine molecules must bind a nicotinic receptor to open its ion channel?",
    "options": {
      "A": "Two, one at each of the alpha subunit binding sites of the pentameric receptor",
      "B": "One, at a single binding site located on the delta subunit of the receptor",
      "C": "Four, one at each of the four transmembrane domains of the receptor complex",
      "D": "Five, one for each of the five subunits that make up the mature receptor"
    },
    "answer": "A",
    "explanation": "The mature junctional receptor is a pentamer with two alpha subunits, and both alpha sites must be occupied simultaneously before the central channel opens to allow sodium and calcium entry, which is why a competitive antagonist need occupy only one site to block transmission. A single occupied site is not sufficient. Transmembrane domains are structural segments of each subunit rather than binding sites. Only two of the five subunits carry an agonist binding site.",
    "id": 135
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "The margin of safety at the neuromuscular junction means that clinical weakness appears only when what proportion of receptors is blocked?",
    "options": {
      "A": "Roughly ten percent, which is why even small doses cause immediate visible weakness",
      "B": "One hundred percent, since transmission continues normally until the last receptor is blocked",
      "C": "Roughly fifty percent, at which point the train of four ratio falls below zero point nine",
      "D": "Roughly seventy five percent or more, which is why early blockade is clinically silent"
    },
    "answer": "D",
    "explanation": "The junction releases far more transmitter and carries far more receptors than are needed for a safe response, so around seventy five percent occupancy is required before the twitch height falls at all and about ninety percent before it disappears, which is why monitoring rather than observation is essential. Ten percent occupancy produces no detectable effect. Transmission fails well before every receptor is blocked. Fifty percent occupancy is still within the silent reserve.",
    "id": 136
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Fade during train of four stimulation after a nondepolarizing drug is best explained by which mechanism?",
    "options": {
      "A": "Progressive depolarization of the muscle membrane by accumulating potassium ions",
      "B": "Blockade of presynaptic receptors that normally mobilize transmitter for successive stimuli",
      "C": "Depletion of muscle adenosine triphosphate stores during the four second stimulus",
      "D": "Direct inhibition of acetylcholinesterase within the synaptic cleft by the drug"
    },
    "answer": "B",
    "explanation": "Nondepolarizing drugs also block presynaptic nicotinic receptors that provide positive feedback for transmitter mobilization, so each successive stimulus in a train releases less acetylcholine and the response declines, which is the fade that distinguishes this block from a phase one depolarizing block. Potassium accumulation is not the mechanism. Muscle energy stores are not depleted over four stimuli delivered in two seconds. These drugs do not inhibit the cleft enzyme.",
    "id": 137
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Post tetanic potentiation after a nondepolarizing block occurs because of which change at the nerve terminal?",
    "options": {
      "A": "Tetanus removes drug molecules from the postsynaptic receptor by mechanical action",
      "B": "Tetanus temporarily inactivates the acetylcholinesterase enzyme within the cleft",
      "C": "Residual calcium in the terminal transiently increases acetylcholine release after tetanus",
      "D": "Tetanus recruits additional motor units that were not previously innervated"
    },
    "answer": "C",
    "explanation": "Sustained high frequency stimulation loads the nerve terminal with calcium, which persists for a minute or so and increases transmitter release with the next stimulus, so a twitch that was previously absent may reappear and can be counted to gauge deep block. Tetanus does not physically strip an antagonist from its receptor. The cleft enzyme is not inactivated by stimulation. No new motor units exist to be recruited, since every fiber already has a junction.",
    "id": 138
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Upregulation of extrajunctional acetylcholine receptors occurs after burns or denervation. What is the main anesthetic consequence?",
    "options": {
      "A": "Suxamethonium can cause a dangerous hyperkalemic response and should be avoided",
      "B": "Nondepolarizing drugs become far more potent, so doses must be halved routinely",
      "C": "Neuromuscular monitoring becomes unnecessary because the block is entirely predictable",
      "D": "Reversal with neostigmine becomes hazardous because it precipitates a phase two block"
    },
    "answer": "A",
    "explanation": "Immature extrajunctional receptors spread across the muscle membrane have a longer open time, so a depolarizing agent releases a large potassium load that can cause cardiac arrest, and the risk is generally considered to run from about twenty four to forty eight hours after the injury for at least a year. Nondepolarizing drugs become less potent, so higher doses are needed. Monitoring becomes more rather than less important. Neostigmine reversal does not become uniquely hazardous.",
    "id": 139
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Which pattern of evoked potential change during spinal surgery should prompt immediate action?",
    "options": {
      "A": "Any measurable change in amplitude, however small, following a bolus of propofol",
      "B": "A rise in amplitude with a shortened latency after the surgeon distracts the spine",
      "C": "A symmetrical bilateral loss occurring immediately after a bolus of neuromuscular blocker",
      "D": "A fall in amplitude above fifty percent or a latency increase above ten percent"
    },
    "answer": "D",
    "explanation": "The conventional alarm criteria are a reduction in amplitude of more than half or a prolongation of latency of more than a tenth, which should trigger a check of pressure, temperature and anesthetic depth alongside a surgical pause. Small changes after a propofol bolus are expected and usually reversible. A rise in amplitude with shorter latency is not an ischemic pattern. Loss of motor evoked responses immediately after a relaxant reflects the drug rather than the cord.",
    "id": 140
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Which statement about the blood brain barrier is correct for anesthetic practice?",
    "options": {
      "A": "It excludes all drugs regardless of size, which is why anesthesia requires spinal delivery",
      "B": "Tight junctions restrict polar molecules, so lipid solubility largely predicts brain entry",
      "C": "It is absent at birth, which is why neonates cannot be given any centrally acting drug",
      "D": "It freely admits large protein bound molecules but blocks small lipid soluble ones"
    },
    "answer": "B",
    "explanation": "Continuous capillary endothelium joined by tight junctions and supported by astrocyte foot processes blocks polar and protein bound molecules, so the unbound lipid soluble fraction of a drug determines how quickly it reaches the brain. The barrier does not exclude all drugs, as every intravenous anesthetic demonstrates. It is present though somewhat more permeable in the neonate rather than absent. Admitting large protein bound molecules while blocking small lipid soluble ones reverses the true selectivity of the barrier.",
    "id": 141
  },
  {
    "chapter": 9,
    "domain": "physiology",
    "question": "Which region of the brain is responsible for the vomiting triggered by opioids, and why is it accessible to circulating drugs?",
    "options": {
      "A": "The chemoreceptor trigger zone in the area postrema, which lies outside the barrier",
      "B": "The nucleus tractus solitarius, which is protected by an unusually tight barrier",
      "C": "The hypothalamic thermoregulatory center, which samples cerebrospinal fluid directly",
      "D": "The cerebellar vermis, which receives direct arterial sampling of circulating drugs"
    },
    "answer": "A",
    "explanation": "The area postrema on the floor of the fourth ventricle is one of the circumventricular organs with fenestrated capillaries, so circulating emetogens including opioids reach its dopamine and serotonin receptors directly and then signal the vomiting center. The nucleus tractus solitarius integrates the response but is not the chemosensitive window. The hypothalamic center governs temperature. The cerebellar vermis has no role in detecting circulating emetogens.",
    "id": 142
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "The kidneys receive about what proportion of cardiac output, and which part of the nephron is most vulnerable to ischemia?",
    "options": {
      "A": "About five percent, with the glomerular capillary tuft most vulnerable to ischemia",
      "B": "About forty percent, with the cortical collecting duct most vulnerable to ischemia",
      "C": "About twenty percent, with the outer medullary thick ascending limb most at risk",
      "D": "About two percent, with the proximal convoluted tubule protected by its low workload"
    },
    "answer": "C",
    "explanation": "Renal blood flow is roughly a fifth of cardiac output, but most of it goes to the cortex, leaving the outer medulla with a high oxygen demand from active sodium transport in the thick ascending limb and a marginal supply, which makes that segment the classic site of ischemic injury. Five percent and two percent both understate renal flow badly. Forty percent overstates it. The proximal tubule has a very high workload rather than a low one.",
    "id": 143
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which mechanism explains why nonsteroidal anti inflammatory drugs threaten renal function in a hypovolemic patient?",
    "options": {
      "A": "They block angiotensin mediated efferent constriction, which raises filtration excessively",
      "B": "They are directly toxic to the glomerular basement membrane within a single dose",
      "C": "They cause massive diuresis by inhibiting sodium reabsorption in the loop of Henle",
      "D": "They block prostaglandin mediated afferent arteriolar dilatation that defends filtration"
    },
    "answer": "D",
    "explanation": "When renal perfusion falls, locally produced prostaglandins dilate the afferent arteriole to preserve glomerular filtration, so inhibiting cyclooxygenase removes that defense and filtration falls sharply in exactly the patients who need it most. Efferent constriction is angiotensin mediated and is blocked by converting enzyme inhibitors rather than by these drugs. Direct basement membrane toxicity is not the mechanism. They tend to cause sodium retention rather than diuresis.",
    "id": 144
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which formula estimates glomerular filtration rate from creatinine clearance, and what is the main limitation in the critically ill?",
    "options": {
      "A": "Cockcroft and Gault, which is unreliable when creatinine production and volume are unstable",
      "B": "The Bohr equation, which is unreliable when dead space fraction changes rapidly",
      "C": "The Parkland formula, which is unreliable when the burn area is estimated incorrectly",
      "D": "Winter's formula, which is unreliable when respiratory compensation is incomplete"
    },
    "answer": "A",
    "explanation": "The Cockcroft and Gault estimate uses age, weight and serum creatinine, and it assumes a steady state, so in acute illness with changing muscle mass, fluid shifts and a rapidly rising creatinine the estimate lags well behind the true filtration rate. The Bohr equation measures dead space. The Parkland formula calculates burn fluid resuscitation. Winter's formula predicts respiratory compensation for a metabolic acidosis, and none of those three concerns renal function.",
    "id": 145
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "A patient has a serum sodium of 118 millimoles per liter after transurethral resection of the prostate. Which management principle is most important?",
    "options": {
      "A": "Correct rapidly to one hundred and forty within four hours to prevent cerebral edema",
      "B": "Restrict all fluids completely and avoid any sodium containing solution for two days",
      "C": "Give a large volume of five percent dextrose to dilute the absorbed irrigation fluid",
      "D": "Correct at no more than eight to ten millimoles per liter in the first twenty four hours"
    },
    "answer": "D",
    "explanation": "Overly rapid correction of hyponatremia risks osmotic demyelination, so the accepted ceiling is about eight to ten millimoles per liter in twenty four hours even when symptoms demand an initial hypertonic bolus to stop seizures. Full correction within four hours is exactly the error that causes demyelination. Total fluid restriction alone is too slow for a symptomatic patient. Giving dextrose water would lower the sodium further and worsen the problem.",
    "id": 146
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which electrocardiographic sequence is characteristic of progressively rising serum potassium?",
    "options": {
      "A": "Prolonged QT interval, then U waves, then torsades de pointes and ventricular fibrillation",
      "B": "Peaked T waves, then a widened QRS with loss of P waves, then a sine wave pattern",
      "C": "Shortened QT interval, then J waves, then complete heart block and asystole",
      "D": "ST elevation in the inferior leads, then Q waves, then an accelerated idioventricular rhythm"
    },
    "answer": "B",
    "explanation": "Hyperkalemia first speeds repolarization to give tall peaked T waves, then slows conduction so the QRS widens and the P wave flattens, and finally the widened complex merges with the T wave into a sine wave that heralds arrest. Prolonged QT with U waves is the picture of hypokalemia. Short QT with J waves suggests hypercalcemia and hypothermia. Inferior ST elevation with Q waves describes infarction rather than an electrolyte disturbance.",
    "id": 147
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "In treating a potassium of 7.2 with electrocardiographic changes, what is the role of intravenous calcium?",
    "options": {
      "A": "It drives potassium into cells rapidly and lowers the serum level within minutes",
      "B": "It binds potassium in the gut and removes it from the body over several hours",
      "C": "It stabilizes the myocardial membrane without lowering the serum potassium at all",
      "D": "It increases renal potassium excretion by acting on the distal convoluted tubule"
    },
    "answer": "C",
    "explanation": "Calcium raises the threshold potential and restores the gap between it and the resting membrane potential, which protects the heart within minutes but does nothing to the potassium concentration, so it must be followed by insulin with glucose or a beta agonist to shift potassium and by dialysis or a binder to remove it. Shifting potassium is the action of insulin and salbutamol. Gut binding describes an exchange resin. Calcium does not promote renal excretion.",
    "id": 148
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which anesthetic and metabolic feature best describes the liver's dual blood supply?",
    "options": {
      "A": "The hepatic artery supplies about seventy percent of flow and all of the oxygen delivered",
      "B": "The portal vein supplies about thirty percent of flow and none of the oxygen delivered",
      "C": "The portal vein supplies about seventy percent of flow and half of the oxygen delivered",
      "D": "The hepatic veins supply about half of the inflow directly from the inferior vena cava"
    },
    "answer": "C",
    "explanation": "Roughly three quarters of hepatic blood flow arrives through the portal vein, and because that blood is already partly desaturated it contributes only about half of the oxygen, with the hepatic artery supplying a quarter of the flow and the other half of the oxygen. Giving the hepatic artery seventy percent of the flow, or the portal vein thirty percent and no oxygen, reverses the true proportions. The hepatic veins are the outflow tract carrying blood to the vena cava and supply nothing to the liver.",
    "id": 149
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "The hepatic arterial buffer response describes which protective mechanism?",
    "options": {
      "A": "Portal flow rises when hepatic arterial flow falls, mediated by splanchnic vasodilatation",
      "B": "Both inflows rise together during hypotension, mediated by circulating catecholamines",
      "C": "Bile flow increases when portal flow falls, which preserves hepatocyte oxygenation",
      "D": "Hepatic arterial flow rises when portal flow falls, mediated by washout of adenosine"
    },
    "answer": "D",
    "explanation": "Adenosine is secreted at a constant rate into the space of Mall and washed away by portal flow, so when portal flow falls the adenosine concentration rises and dilates the hepatic artery, partly compensating for the lost supply. The portal vein has no autoregulatory capacity of its own, so it cannot compensate in the reverse direction. The response is reciprocal rather than parallel. Bile flow is an output and does not deliver oxygen to hepatocytes.",
    "id": 150
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which change in drug handling should be anticipated in a patient with advanced cirrhosis?",
    "options": {
      "A": "Reduced albumin raises the free fraction of highly bound drugs and increases their effect",
      "B": "Reduced albumin lowers the free fraction of highly bound drugs and reduces their effect",
      "C": "Volume of distribution falls sharply, so loading doses must always be reduced by half",
      "D": "Phase two conjugation reactions fail earlier than phase one oxidative reactions"
    },
    "answer": "A",
    "explanation": "Low albumin means less of a highly bound drug is sequestered, so the unbound active fraction rises and a standard dose produces a greater initial effect, which is one reason induction doses are reduced. A fall in albumin cannot lower the free fraction. Ascites and edema typically increase rather than reduce the volume of distribution of water soluble drugs. Conjugation is relatively preserved while oxidative capacity fails earlier.",
    "id": 151
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which perioperative endocrine response is expected as part of the normal stress response to surgery?",
    "options": {
      "A": "Falling cortisol and catecholamines with an increase in insulin sensitivity",
      "B": "Rising cortisol, catecholamines and antidiuretic hormone with insulin resistance",
      "C": "Rising insulin with falling glucose, producing intraoperative hypoglycemia",
      "D": "Falling antidiuretic hormone, producing a marked postoperative water diuresis"
    },
    "answer": "B",
    "explanation": "Tissue injury and afferent nociceptive traffic drive the hypothalamic pituitary adrenal axis and the sympathetic system, so cortisol, catecholamines, glucagon, growth hormone and antidiuretic hormone all rise while peripheral tissues become resistant to insulin, producing the familiar hyperglycemia and sodium and water retention. Cortisol and catecholamines rise rather than fall. Insulin resistance means glucose rises rather than falls. Antidiuretic hormone rises, causing water retention.",
    "id": 152
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "A patient on long term prednisolone twenty milligrams daily presents for major surgery. Which approach to steroid cover is most appropriate?",
    "options": {
      "A": "Stop all steroids on the morning of surgery to reduce the risk of wound infection",
      "B": "Give a single dose of dexamethasone and omit all further steroid for three days",
      "C": "Continue the usual dose and add supplementary hydrocortisone around the operation",
      "D": "Double the oral dose for a month before surgery to build up an adrenal reserve"
    },
    "answer": "C",
    "explanation": "A dose of this size taken long term suppresses the hypothalamic pituitary adrenal axis, so the usual medication is continued and additional hydrocortisone is given to cover the stress response, with the amount and duration scaled to the size of the operation. Stopping abruptly risks an addisonian crisis. A single dose of dexamethasone with nothing further leaves the patient uncovered during the most demanding period. Loading for a month adds side effects without restoring adrenal reserve.",
    "id": 153
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which statement about total body water and its compartments in a seventy kilogram adult is correct?",
    "options": {
      "A": "About twenty liters in total, with half intracellular and half within the plasma volume",
      "B": "About sixty liters in total, with three quarters of it held within the plasma compartment",
      "C": "About thirty liters in total, of which the interstitial compartment holds only two liters",
      "D": "About forty two liters in total, with two thirds intracellular and one third extracellular"
    },
    "answer": "D",
    "explanation": "Water makes up roughly sixty percent of body weight, so a seventy kilogram adult holds about forty two liters, of which about twenty eight are intracellular and fourteen extracellular, with the extracellular volume split into roughly eleven liters of interstitial fluid and three liters of plasma. Twenty liters would be less than half the true total. Sixty liters overstates it, and plasma is never the largest compartment. Thirty liters with two liters of interstitium misstates both figures.",
    "id": 154
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Why does one liter of five percent dextrose expand the plasma volume far less than one liter of balanced salt solution?",
    "options": {
      "A": "The glucose is metabolized, leaving free water that distributes across total body water",
      "B": "The glucose holds water within the plasma compartment for several hours after infusion",
      "C": "Dextrose is excreted unchanged by the kidney within minutes of the infusion finishing",
      "D": "Balanced salt solution stays entirely within the plasma because it contains no free water"
    },
    "answer": "A",
    "explanation": "Once the glucose is taken up and metabolized the infusion behaves as free water, so it spreads across all forty two liters of body water and only about one in fourteen of the volume remains in the plasma. The glucose does not hold water in the vessel. Dextrose is metabolized rather than excreted unchanged in a patient with normal glucose handling. Balanced salt solution stays in the extracellular space, which is still three or four times the plasma volume.",
    "id": 155
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which finding suggests that hyponatremia is due to the syndrome of inappropriate antidiuretic hormone rather than hypovolemia?",
    "options": {
      "A": "Concentrated urine with a urinary sodium above thirty in a clinically euvolemic patient",
      "B": "Dilute urine with a urinary sodium below ten in a clinically euvolemic patient",
      "C": "Concentrated urine with a urinary sodium below ten and postural hypotension",
      "D": "Dilute urine with a high urinary sodium and a raised serum urea and creatinine"
    },
    "answer": "A",
    "explanation": "Inappropriate secretion of antidiuretic hormone produces inappropriately concentrated urine while sodium handling remains normal, so urinary sodium stays above about thirty millimoles per liter in a patient who looks neither dry nor overloaded. Maximally dilute urine argues against excess hormone. Concentrated urine with a very low urinary sodium and postural change is the picture of true hypovolemia. Dilute urine with a raised urea does not fit either pattern.",
    "id": 156
  },
  {
    "chapter": 10,
    "domain": "physiology",
    "question": "Which perioperative glucose target is generally recommended for a diabetic patient undergoing major surgery?",
    "options": {
      "A": "Between three and five millimoles per liter, matching the tight control used in intensive care trials",
      "B": "Between six and ten millimoles per liter, avoiding both hypoglycemia and marked hyperglycemia",
      "C": "Between fifteen and twenty millimoles per liter, to guarantee that hypoglycemia never occurs",
      "D": "Any value is acceptable provided the patient remains anesthetized and cannot report symptoms"
    },
    "answer": "B",
    "explanation": "Most guidelines accept a range of about six to ten millimoles per liter, with up to twelve tolerated, because this avoids the wound infection and osmotic problems of hyperglycemia without the hypoglycemia risk that very tight control produced in intensive care trials. A target of three to five invites unrecognized hypoglycemia under anesthesia. Fifteen to twenty impairs healing and immune function. Ignoring glucose entirely is not defensible, since the anesthetized patient cannot report symptoms.",
    "id": 157
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Context sensitive half time differs from elimination half life in which important way?",
    "options": {
      "A": "It describes the time for a single bolus to be cleared entirely from the plasma compartment",
      "B": "It describes the time for plasma concentration to halve after an infusion of stated duration",
      "C": "It is a fixed property of a drug that does not change with the length of administration",
      "D": "It applies only to inhaled agents and cannot be calculated for intravenous drugs"
    },
    "answer": "B",
    "explanation": "Context sensitive half time is the time taken for the central compartment concentration to fall by half once an infusion that has run for a defined period is stopped, and it lengthens with infusion duration as peripheral compartments fill and then return drug to the plasma. Complete clearance of a bolus is not what the term measures. Its whole point is that it varies with context rather than being fixed. It was developed for intravenous infusions in particular.",
    "id": 158
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "A drug has a volume of distribution of five hundred liters in a seventy kilogram adult. What does this indicate?",
    "options": {
      "A": "Confinement to the plasma, since the value approximates the circulating plasma volume",
      "B": "Distribution limited to extracellular fluid, since that compartment holds about fourteen liters",
      "C": "Extensive tissue uptake, since the value far exceeds any real body fluid compartment",
      "D": "A measurement error, because a volume of distribution cannot exceed total body water"
    },
    "answer": "C",
    "explanation": "Volume of distribution is an apparent volume calculated from dose and plasma concentration, so a figure far larger than the roughly forty two liters of body water means the drug has left the plasma and concentrated in tissue, as fentanyl and amiodarone do. A plasma volume figure would be about three liters. Extracellular confinement would give about fourteen liters. Values above total body water are common and are not errors.",
    "id": 159
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which relationship correctly links clearance, volume of distribution and elimination half life?",
    "options": {
      "A": "Half life is proportional to clearance and inversely proportional to volume of distribution",
      "B": "Clearance is the product of half life and volume of distribution divided by the dose",
      "C": "Volume of distribution is the product of clearance and half life divided by bioavailability",
      "D": "Half life is proportional to volume of distribution and inversely proportional to clearance"
    },
    "answer": "D",
    "explanation": "Half life equals zero point six nine three multiplied by the volume of distribution and divided by clearance, so a drug that spreads widely takes longer to eliminate while a drug that is cleared rapidly disappears sooner. Reversing the two terms would predict that a faster clearance lengthens the half life, which is wrong. Clearance is not derived from dose in that way. Deriving the volume of distribution from clearance and half life divided by bioavailability inserts a term that relates dose to systemic exposure rather than defining distribution.",
    "id": 160
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Zero order kinetics differs from first order kinetics in which way?",
    "options": {
      "A": "A constant fraction is eliminated per unit time regardless of the plasma concentration",
      "B": "A constant amount is eliminated per unit time because the clearing system is saturated",
      "C": "Elimination stops entirely once the plasma concentration falls below a threshold value",
      "D": "It applies only to drugs given by infusion and never to drugs given as a bolus"
    },
    "answer": "B",
    "explanation": "When the enzyme or transporter responsible is working at maximum capacity, a fixed quantity of drug is removed per unit time and the concentration falls in a straight line, which is why alcohol, phenytoin and high dose aspirin become dangerous as doses rise. Removing a constant fraction per unit time is first order behavior. Elimination does not stop at a threshold, and saturation kinetics can occur with any route of administration.",
    "id": 161
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "How many elimination half lives are required to reach approximately ninety seven percent of steady state during a constant infusion?",
    "options": {
      "A": "Two, since the process is essentially complete after a single doubling of time",
      "B": "Ten, since ninety seven percent requires far more than five half lives to reach",
      "C": "Five, since each half life closes half of the remaining gap to the plateau",
      "D": "One, since steady state is defined as the concentration after the first half life"
    },
    "answer": "C",
    "explanation": "Approach to steady state follows an exponential, so after one half life the concentration is fifty percent of the plateau, seventy five after two, eighty seven point five after three, ninety three point seven five after four and about ninety seven percent after five, which is why five is the usual clinical rule. Two half lives leave a quarter of the gap unclosed. Ten half lives is unnecessarily long. One half life reaches only half of the target.",
    "id": 162
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "A loading dose is calculated from which pharmacokinetic parameter?",
    "options": {
      "A": "Clearance multiplied by the target plasma concentration, adjusted for the dosing interval",
      "B": "Elimination half life multiplied by the target concentration and by the patient's weight",
      "C": "Protein binding fraction multiplied by the total body water of the patient in liters",
      "D": "Volume of distribution multiplied by the target plasma concentration, adjusted for bioavailability"
    },
    "answer": "D",
    "explanation": "A loading dose fills the apparent volume to the concentration you want, so it is that volume multiplied by the target concentration and divided by bioavailability when the route is not intravenous. Clearance multiplied by the target concentration gives the maintenance rate that replaces what is being eliminated. Half life is derived from the other two parameters rather than driving the loading dose. Protein binding influences the free fraction but does not set the loading dose.",
    "id": 163
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which statement about the effect site and the equilibration constant known as keo is correct?",
    "options": {
      "A": "A large keo means rapid equilibration and a short delay between plasma peak and effect",
      "B": "A large keo means slow equilibration and a long delay between plasma peak and effect",
      "C": "The effect site is a real anatomical compartment that can be sampled and assayed directly",
      "D": "Effect site concentration always equals plasma concentration during an intravenous bolus"
    },
    "answer": "A",
    "explanation": "The rate constant describes how quickly drug moves between plasma and the biophase, so a large value means fast equilibration and a short time to peak effect, which is why alfentanil acts faster than fentanyl despite lower lipid solubility. A large constant cannot mean slow equilibration. The effect site is a mathematical construct inferred from the time course of effect. During a bolus the plasma concentration far exceeds the effect site concentration.",
    "id": 164
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which term describes a drug that binds a receptor and produces no effect while preventing an agonist from acting?",
    "options": {
      "A": "A competitive antagonist, whose effect can be overcome by increasing the agonist concentration",
      "B": "A partial agonist, which produces a submaximal response even at full receptor occupancy",
      "C": "An inverse agonist, which produces the opposite effect to the endogenous agonist",
      "D": "An allosteric modulator, which changes the affinity of the receptor without occupying the site"
    },
    "answer": "A",
    "explanation": "A competitive antagonist occupies the agonist binding site with affinity but no intrinsic activity, shifting the dose response curve rightward in a way that more agonist can overcome. A partial agonist has intrinsic activity, just less than a full agonist. An inverse agonist reduces constitutive activity below baseline, which is an active effect rather than none. An allosteric modulator binds elsewhere on the receptor and does not block the agonist site directly.",
    "id": 165
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "The therapeutic index of a drug is defined by which ratio?",
    "options": {
      "A": "The dose effective in half the population divided by the dose lethal in half the population",
      "B": "The plasma concentration at peak effect divided by the concentration at the effect site",
      "C": "The dose lethal in half the population divided by the dose effective in half the population",
      "D": "The total daily dose divided by the number of divided doses given in twenty four hours"
    },
    "answer": "C",
    "explanation": "Therapeutic index is the lethal dose in fifty percent divided by the effective dose in fifty percent, so a larger number means a wider safety margin, and drugs such as digoxin and local anesthetics sit uncomfortably low on this scale. Inverting the ratio would make a dangerous drug look safe. The ratio of plasma to effect site concentration describes equilibration rather than safety. Dividing a daily dose by the number of doses simply gives the individual dose.",
    "id": 166
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which patient factor most increases the free fraction of a highly protein bound acidic drug such as thiopentone?",
    "options": {
      "A": "A raised alpha one acid glycoprotein, since it binds acidic drugs with high affinity",
      "B": "Hypoalbuminemia, since albumin is the principal binding protein for acidic drugs",
      "C": "Polycythemia, since a raised hematocrit reduces the available plasma binding sites",
      "D": "Hypercalcemia, since calcium ions displace acidic drugs from tissue binding sites"
    },
    "answer": "B",
    "explanation": "Acidic drugs bind mainly to albumin, so a low albumin leaves more unbound active drug and a standard induction dose produces an exaggerated effect, which is why the dose is reduced in the malnourished, the elderly and the critically ill. Alpha one acid glycoprotein binds basic drugs such as local anesthetics and opioids. A raised hematocrit does not reduce plasma binding sites in a clinically relevant way. Calcium does not displace acidic drugs in this manner.",
    "id": 167
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Enzyme induction by a drug such as rifampicin or carbamazepine has which practical consequence?",
    "options": {
      "A": "Slower metabolism of co administered drugs, so lower doses are needed within hours",
      "B": "Immediate competitive inhibition at the enzyme active site within a single dose",
      "C": "Complete loss of hepatic metabolic capacity requiring renal excretion of all drugs",
      "D": "Faster metabolism of co administered drugs, so higher doses may be needed over days"
    },
    "answer": "D",
    "explanation": "Induction increases the synthesis of cytochrome enzymes, which takes days to develop and days to wear off, and it accelerates the clearance of drugs handled by the same pathway so that higher doses are required. Slower metabolism describes inhibition rather than induction. Rapid competitive inhibition at the active site is the mechanism of inhibitors such as erythromycin, which act far faster. Induction increases rather than abolishes metabolic capacity.",
    "id": 168
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which statement about the Henderson Hasselbalch relationship and drug ionization is correct?",
    "options": {
      "A": "A weak base is less ionized and more able to cross membranes in an acidic environment",
      "B": "A weak base is more ionized and less able to cross membranes in an acidic environment",
      "C": "The proportion ionized is fixed for each drug and does not change with local pH",
      "D": "Only the ionized fraction of a drug can diffuse passively across a lipid membrane"
    },
    "answer": "B",
    "explanation": "A weak base accepts protons, so in an acidic medium more molecules carry a charge, become water soluble and cannot cross lipid membranes, which is why local anesthetics work poorly in infected tissue and why ion trapping occurs in the acidotic fetus. Claiming that a weak base is less ionized in an acidic environment reverses the chemistry. Ionization depends on the difference between local pH and the drug's dissociation constant rather than being fixed. It is the unionized fraction that crosses membranes.",
    "id": 169
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "A target controlled infusion of propofol uses a pharmacokinetic model. What does the model actually control?",
    "options": {
      "A": "The measured plasma concentration sampled continuously from an arterial catheter",
      "B": "The depth of anesthesia measured directly by processed electroencephalography",
      "C": "The total dose given, which is fixed at the start of the case and cannot be changed",
      "D": "The infusion rate calculated to achieve a chosen plasma or effect site concentration"
    },
    "answer": "D",
    "explanation": "The pump solves a three compartment model in real time and varies the delivery rate to reach and hold a concentration the anesthetist selects, so it predicts rather than measures. No routine system samples propofol concentration continuously, and blood assays are a research tool. Depth monitors provide separate feedback that the anesthetist uses to adjust the target rather than the pump using it directly. The dose is continuously recalculated rather than fixed.",
    "id": 170
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which pharmacogenetic variation explains prolonged apnea after suxamethonium?",
    "options": {
      "A": "Ryanodine receptor mutation, which prolongs the action of depolarizing blockers",
      "B": "Cytochrome P450 two D six poor metaboliser status, which prevents drug breakdown",
      "C": "Atypical plasma cholinesterase, with homozygotes lasting hours rather than minutes",
      "D": "Glucose six phosphate dehydrogenase deficiency, which prevents red cell drug clearance"
    },
    "answer": "C",
    "explanation": "Suxamethonium is hydrolyzed by plasma cholinesterase, and inherited variants of the enzyme reduce that hydrolysis so that a homozygote may remain paralyzed for several hours and requires continued ventilation and sedation until the block resolves. Ryanodine receptor mutations cause malignant hyperthermia, which is a different reaction to the same drug. Cytochrome two D six affects codeine and many other drugs but not suxamethonium. The red cell enzyme deficiency causes hemolysis rather than delayed block.",
    "id": 171
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which description of drug synergy on an isobologram is correct?",
    "options": {
      "A": "The combined isobole bows toward the origin, showing less of each drug is needed",
      "B": "The combined isobole bows away from the origin, showing more of each drug is needed",
      "C": "The combined isobole is a straight line, showing the drugs simply add together",
      "D": "The isobologram plots plasma concentration against time for each drug separately"
    },
    "answer": "A",
    "explanation": "An isobologram plots the dose pairs that produce a defined effect, and when the resulting curve is concave toward the origin the combination achieves that effect with less of each drug than additivity predicts, which is the relationship between propofol and remifentanil. Bowing away from the origin indicates antagonism. A straight line indicates simple additivity. Plotting concentration against time describes a pharmacokinetic curve rather than an isobologram.",
    "id": 172
  },
  {
    "chapter": 11,
    "domain": "pharmacology",
    "question": "Which change in pharmacokinetics is most characteristic of the elderly patient?",
    "options": {
      "A": "Increased clearance and reduced brain sensitivity, so induction doses should be raised",
      "B": "Reduced clearance and increased brain sensitivity, so induction doses should be lowered",
      "C": "Unchanged clearance with an unchanged volume of distribution across all drug classes",
      "D": "A larger total body water fraction, so water soluble drugs need markedly larger doses"
    },
    "answer": "B",
    "explanation": "Ageing brings reduced hepatic and renal clearance, a smaller lean body mass, a slower circulation time and greater pharmacodynamic sensitivity of the brain, so induction agents should be given in smaller amounts and more slowly with time allowed for the effect to appear. Clearance falls rather than rises. Both clearance and distribution volumes change substantially. Total body water falls with age rather than increasing.",
    "id": 173
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Minimum alveolar concentration is defined by which endpoint?",
    "options": {
      "A": "The concentration preventing movement to a skin incision in half of subjects",
      "B": "The concentration preventing awareness and recall in ninety five percent of subjects",
      "C": "The concentration at which the electroencephalogram becomes isoelectric in all subjects",
      "D": "The concentration at which spontaneous ventilation ceases in half of all subjects"
    },
    "answer": "A",
    "explanation": "The measure is defined at steady state as the alveolar concentration at which fifty percent of subjects do not move in response to a standard surgical skin incision, which makes it a spinally mediated endpoint rather than a cortical one. The concentration blocking awareness in almost everyone is closer to zero point three to zero point four of that value and has its own name. An isoelectric trace requires far higher concentrations. Apnea is a separate endpoint.",
    "id": 174
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which factor increases the minimum alveolar concentration required in an adult patient?",
    "options": {
      "A": "Advanced age, pregnancy and the concurrent administration of an opioid",
      "B": "Hypothermia, hyponatremia and severe anemia with a hemoglobin below fifty",
      "C": "Chronic alcohol use, hyperthermia and acute amfetamine intoxication",
      "D": "Acute alcohol intoxication, lithium therapy and the use of an alpha two agonist"
    },
    "answer": "C",
    "explanation": "Requirement rises with anything that increases central catecholamine activity or metabolic rate, so chronic alcohol use, fever and stimulant intoxication all push the value up. Age, pregnancy and opioids all lower the requirement, as do hypothermia, hyponatremia and profound anemia. Acute alcohol intoxication is sedating and lowers the requirement, in contrast to chronic use, and lithium and alpha two agonists also reduce it.",
    "id": 175
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "The blood gas partition coefficient of desflurane is about zero point four two. What does this low value predict?",
    "options": {
      "A": "Slow rise of alveolar concentration toward inspired, giving a prolonged induction",
      "B": "High potency, since the coefficient is the main determinant of anesthetic strength",
      "C": "High solubility in fat, which explains the slow recovery seen after long cases",
      "D": "Rapid rise of alveolar concentration toward inspired, giving fast onset and offset"
    },
    "answer": "D",
    "explanation": "A low blood gas coefficient means blood takes up little agent, so the alveolar partial pressure rises quickly toward the inspired value and the brain equilibrates fast, which is why desflurane has the quickest onset and offset of the volatile agents in use. A slow rise toward the inspired concentration with a prolonged induction is what high solubility, as with halothane, produces instead. Potency is predicted by the oil gas coefficient, not the blood gas coefficient. Desflurane has low fat solubility.",
    "id": 176
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "The Meyer Overton correlation relates anesthetic potency to which physical property?",
    "options": {
      "A": "Blood gas partition coefficient, since potency rises as blood solubility falls",
      "B": "Molecular weight, since heavier molecules produce a deeper level of anesthesia",
      "C": "Oil gas partition coefficient, since potency rises with lipid solubility",
      "D": "Saturated vapor pressure, since more volatile agents are inherently more potent"
    },
    "answer": "C",
    "explanation": "Potency across the volatile agents correlates closely with solubility in oil, so the product of the oil gas coefficient and the minimum alveolar concentration is roughly constant, which historically supported a lipid theory of anesthetic action. The blood gas coefficient predicts speed of onset rather than potency. Molecular weight shows no such relationship. Vapor pressure determines how a vaporizer must be built and is unrelated to potency.",
    "id": 177
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "The second gas effect describes which phenomenon during inhalational induction?",
    "options": {
      "A": "A second volatile agent added late in a case slows the elimination of the first agent",
      "B": "Rapid nitrous oxide uptake concentrates a co administered volatile agent in the alveolus",
      "C": "Two agents given together each require twice the usual concentration to be effective",
      "D": "Nitrous oxide diffuses into closed gas spaces and expands them during a long case"
    },
    "answer": "B",
    "explanation": "Because nitrous oxide is taken up in large volumes, the remaining alveolar gas shrinks and the concentration of any accompanying volatile agent rises, while extra gas is drawn in to replace the lost volume, both of which speed the rise of the second agent. Slowing elimination is not what the term means. The concept does not require doubling the concentrations. Expansion of closed gas spaces is a separate consequence of nitrous oxide solubility.",
    "id": 178
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which volatile agent effect on the cardiovascular system is most characteristic of the modern agents in current use?",
    "options": {
      "A": "Dose dependent reduction in systemic vascular resistance with preserved cardiac output",
      "B": "Dose dependent rise in systemic vascular resistance with a marked fall in heart rate",
      "C": "Sensitization of the myocardium to catecholamines equal to that seen with halothane",
      "D": "Complete abolition of the baroreceptor reflex at concentrations below half of one unit"
    },
    "answer": "A",
    "explanation": "Isoflurane, sevoflurane and desflurane all lower blood pressure mainly by vasodilatation, with cardiac output relatively better maintained than it was with the older agents that depressed contractility directly. They lower rather than raise vascular resistance. Halothane sensitized the myocardium to catecholamines far more than the current agents do. The baroreflex is blunted rather than abolished, and not at such low concentrations.",
    "id": 179
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which agent and circumstance combination raises the greatest concern about compound A production?",
    "options": {
      "A": "Desflurane with high fresh gas flows through a fresh soda lime canister",
      "B": "Isoflurane with low fresh gas flows through a fully hydrated absorbent",
      "C": "Nitrous oxide with any flow rate through a calcium hydroxide lime absorbent",
      "D": "Sevoflurane with low fresh gas flows through a dry carbon dioxide absorbent"
    },
    "answer": "D",
    "explanation": "Sevoflurane degrades in strong base to produce compound A, and the reaction is greatest when flows are low, the absorbent is desiccated and the canister is hot, which is why a minimum flow was traditionally recommended and why modern calcium hydroxide absorbents were developed. Desflurane does not produce compound A, and high flows would wash it out in any case. Isoflurane produces carbon monoxide with dry absorbent rather than compound A. Nitrous oxide is not degraded in this way.",
    "id": 180
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Carbon monoxide production in the breathing system is most associated with which combination?",
    "options": {
      "A": "Desflurane passing through a desiccated absorbent after a weekend of unused fresh gas flow",
      "B": "Sevoflurane passing through a fully hydrated absorbent during a low flow anesthetic",
      "C": "Nitrous oxide passing through a fresh absorbent at flows above six liters per minute",
      "D": "Isoflurane passing through a hydrated absorbent during a case at minimal fresh gas flow"
    },
    "answer": "A",
    "explanation": "Agents containing a difluoromethyl group, chiefly desflurane and to a lesser extent enflurane and isoflurane, react with strongly alkaline dry absorbent to liberate carbon monoxide, and the classic scenario is the first case on a Monday after gas has flowed through the canister all weekend. Adequate water content prevents the reaction. Sevoflurane produces compound A rather than carbon monoxide. Nitrous oxide is not involved in the reaction.",
    "id": 181
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Nitrous oxide is avoided in a patient with a pneumothorax for which reason?",
    "options": {
      "A": "It is less soluble than nitrogen, so it draws gas out of any closed space over time",
      "B": "It causes direct chemical irritation of the pleural surface and worsens the air leak",
      "C": "It is thirty four times more soluble than nitrogen and expands closed gas spaces",
      "D": "It reduces hypoxic pulmonary vasoconstriction more than any volatile agent does"
    },
    "answer": "C",
    "explanation": "Nitrous oxide is far more soluble in blood than nitrogen, so it enters a closed air filled space much faster than nitrogen leaves, and the volume expands, which can double the size of a pneumothorax within ten to thirty minutes. Its solubility is greater rather than less. It does not act as a chemical irritant to pleura. Although it has modest effects on pulmonary vasculature, that is not the reason it is avoided here.",
    "id": 182
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which metabolic concern is specifically associated with prolonged or repeated nitrous oxide exposure?",
    "options": {
      "A": "Inhibition of plasma cholinesterase, prolonging the action of ester local anesthetics",
      "B": "Irreversible oxidation of vitamin B twelve, inhibiting methionine synthase activity",
      "C": "Production of inorganic fluoride sufficient to cause high output renal failure",
      "D": "Formation of trifluoroacetylated proteins causing an immune mediated hepatitis"
    },
    "answer": "B",
    "explanation": "Nitrous oxide oxidizes the cobalt atom of vitamin B twelve and inactivates methionine synthase, which impairs deoxyribonucleic acid synthesis and, after prolonged or repeated exposure, can cause megaloblastic change and subacute combined degeneration of the cord. Plasma cholinesterase inhibition is not a nitrous oxide effect. Fluoride nephrotoxicity was the concern with methoxyflurane and enflurane. Immune mediated hepatitis followed halothane metabolism.",
    "id": 183
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which volatile agent characteristic makes sevoflurane the usual choice for gas induction in a child?",
    "options": {
      "A": "It has the lowest blood gas coefficient of all agents, giving the fastest possible onset",
      "B": "It has the highest potency of all agents, so a single breath produces anesthesia",
      "C": "It is the only agent that does not depress ventilation at any inspired concentration",
      "D": "It is nonpungent and does not irritate the airway, so it is tolerated by mask"
    },
    "answer": "D",
    "explanation": "Sevoflurane has a sweet nonpungent smell and does not provoke coughing, breath holding or laryngospasm, which is what makes a mask induction feasible in a child. Desflurane has the lower blood gas coefficient but is far too pungent for induction. Sevoflurane is not the most potent agent, since its minimum alveolar concentration is about two percent against isoflurane at one point two. All volatile agents depress ventilation in a dose dependent way.",
    "id": 184
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Desflurane requires a heated pressurized vaporizer for which physical reason?",
    "options": {
      "A": "Its very low saturated vapor pressure means too little vapor is produced at room temperature",
      "B": "Its high potency means the delivered concentration must be measured to within one part per million",
      "C": "Its boiling point of about twenty three degrees means it boils at room temperature",
      "D": "Its high blood solubility means the vapor must be superheated to speed induction"
    },
    "answer": "C",
    "explanation": "Desflurane boils at about twenty three degrees Celsius with a saturated vapor pressure close to one atmosphere, so a conventional variable bypass vaporizer cannot control it and the agent is instead heated to thirty nine degrees and injected as a pressurized gas into the fresh gas flow. Its vapor pressure is very high rather than low. It is the least potent of the agents in use. Its blood solubility is the lowest rather than the highest.",
    "id": 185
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which respiratory effect is common to all the modern volatile agents at increasing concentration?",
    "options": {
      "A": "Reduced tidal volume with a compensatory rise in rate and a blunted response to carbon dioxide",
      "B": "Increased tidal volume with a fall in rate and an enhanced response to carbon dioxide",
      "C": "No change in ventilation until two minimum alveolar concentrations are exceeded",
      "D": "Complete preservation of the hypoxic ventilatory drive at all clinical concentrations"
    },
    "answer": "A",
    "explanation": "Volatile agents produce a rapid shallow pattern with reduced tidal volume, a higher rate that does not fully compensate, a rising carbon dioxide and a flattened carbon dioxide response curve. Tidal volume falls rather than rises and the response to carbon dioxide is blunted rather than enhanced. Depression is dose dependent from low concentrations rather than appearing only above two units. The hypoxic drive is markedly depressed even at subanesthetic concentrations.",
    "id": 186
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "A patient develops rising end tidal carbon dioxide, tachycardia, muscle rigidity and hyperthermia after sevoflurane and suxamethonium. What is the first drug treatment?",
    "options": {
      "A": "Sugammadex sixteen milligrams per kilogram intravenously as a single bolus dose",
      "B": "Intralipid twenty percent given as a bolus followed by an infusion over thirty minutes",
      "C": "Adrenaline fifty micrograms intravenously repeated until the temperature falls",
      "D": "Dantrolene two point five milligrams per kilogram intravenously, repeated as required"
    },
    "answer": "D",
    "explanation": "This is malignant hyperthermia, and dantrolene at two point five milligrams per kilogram is given immediately and repeated to a total that may exceed ten milligrams per kilogram, alongside stopping the trigger, hyperventilating with high flow oxygen and active cooling. Sugammadex reverses aminosteroid neuromuscular blockers and has no role here. Lipid emulsion treats local anesthetic toxicity. Adrenaline would worsen the hypermetabolic state.",
    "id": 187
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Which statement about the effect of volatile agents on cerebral physiology is correct?",
    "options": {
      "A": "They reduce both metabolic rate and blood flow in parallel, preserving normal coupling",
      "B": "They reduce metabolic rate while causing vasodilatation, uncoupling flow from demand",
      "C": "They raise metabolic rate and reduce blood flow, creating a supply and demand mismatch",
      "D": "They have no measurable effect on cerebral blood flow at concentrations below two units"
    },
    "answer": "B",
    "explanation": "Volatile agents depress cerebral metabolic rate but also relax cerebral vessels directly, so above about one unit the vasodilating effect dominates and blood flow rises despite falling demand, which raises intracranial volume in a patient with poor compliance. Parallel reduction of flow and metabolism describes propofol. Volatile agents lower rather than raise metabolic rate. Their vascular effects are measurable well below two units.",
    "id": 188
  },
  {
    "chapter": 12,
    "domain": "pharmacology",
    "question": "Why does the alveolar concentration of a volatile agent rise more quickly in a child than in an adult?",
    "options": {
      "A": "A lower cardiac output relative to body size removes less agent from the alveoli",
      "B": "A larger functional residual capacity relative to body size dilutes the agent less",
      "C": "A higher ratio of alveolar ventilation to functional residual capacity washes in the agent faster",
      "D": "A lower minimum alveolar concentration in children means less agent is needed"
    },
    "answer": "C",
    "explanation": "Children have alveolar ventilation roughly twice that of adults per unit of functional residual capacity, so the lung volume is replaced far faster and the alveolar concentration approaches the inspired concentration quickly. Cardiac output relative to size is higher rather than lower in children. The resting lung volume relative to body size is smaller, which contributes to the same effect but not in the way described. Anesthetic requirement peaks in infancy rather than being uniformly lower.",
    "id": 189
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Propofol produces anesthesia mainly through which molecular action?",
    "options": {
      "A": "Antagonism of the N methyl D aspartate receptor calcium channel in the cortex",
      "B": "Agonism at the mu opioid receptor within the periaqueductal gray matter",
      "C": "Blockade of voltage gated sodium channels in the peripheral nervous system",
      "D": "Positive modulation of the gamma aminobutyric acid type A receptor chloride channel"
    },
    "answer": "D",
    "explanation": "Propofol binds a site on the inhibitory receptor complex and increases the duration of chloride channel opening, hyperpolarizing the neurone and depressing cortical activity. Blockade of the excitatory glutamate receptor is the mechanism of ketamine and nitrous oxide. Opioid receptor agonism describes the analgesics rather than the hypnotics. Sodium channel blockade is the action of local anesthetics and explains conduction block rather than unconsciousness.",
    "id": 190
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which feature of propofol explains rapid awakening after a single induction dose?",
    "options": {
      "A": "Immediate hepatic metabolism to inactive metabolites within a single circulation time",
      "B": "Redistribution from brain to less well perfused tissues rather than rapid metabolism",
      "C": "Rapid renal excretion of the unchanged drug through glomerular filtration",
      "D": "Spontaneous degradation in plasma by nonspecific esterases in under one minute"
    },
    "answer": "B",
    "explanation": "The brain concentration falls as drug moves down its concentration gradient into muscle and then fat, and this redistribution rather than clearance ends the effect of a single dose, which is why repeated boluses accumulate. Hepatic clearance is high but cannot act within one circulation time. Very little drug is excreted unchanged by the kidney. Plasma esterase hydrolysis describes remifentanil and the ester local anesthetics rather than propofol.",
    "id": 191
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which combination of features should raise suspicion of propofol infusion syndrome?",
    "options": {
      "A": "Metabolic acidosis, rhabdomyolysis and bradyarrhythmia after prolonged high dose infusion",
      "B": "Respiratory alkalosis, hypokalemia and tachyarrhythmia after a single induction dose",
      "C": "Hypernatremia, polyuria and hypotension appearing within minutes of starting infusion",
      "D": "Isolated transient hypotension resolving with a small fluid bolus during induction"
    },
    "answer": "A",
    "explanation": "The syndrome is a rare but frequently fatal complication of infusions above about four milligrams per kilogram per hour for more than forty eight hours, and it presents with unexplained lactic acidosis, muscle breakdown, lipemic serum, cardiac failure and conduction disturbance. A respiratory alkalosis with hypokalemia after a single induction dose describes neither the metabolic nor the cardiac features. Hypernatremia and polyuria suggest diabetes insipidus. Transient hypotension at induction is an expected pharmacological effect.",
    "id": 192
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which induction agent best preserves cardiovascular stability in a shocked patient and by which mechanism?",
    "options": {
      "A": "Propofol, which raises systemic vascular resistance and supports blood pressure",
      "B": "Thiopentone, which increases venous return by constricting capacitance vessels",
      "C": "Etomidate, which has minimal effect on vascular tone and myocardial contractility",
      "D": "Midazolam, which reliably produces anesthesia within thirty seconds without hypotension"
    },
    "answer": "C",
    "explanation": "Etomidate produces little change in heart rate, contractility or vascular tone, which is why it retains a place in the shocked or cardiac patient despite its suppression of adrenal steroid synthesis for up to a day after a single dose. Propofol lowers vascular resistance markedly. Thiopentone venodilates and depresses the myocardium. Midazolam has a slow and unpredictable onset as a sole induction agent and still causes hypotension in the compromised patient.",
    "id": 193
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "What is the main drawback of etomidate that limits its repeated use?",
    "options": {
      "A": "Dose dependent inhibition of eleven beta hydroxylase, suppressing cortisol synthesis",
      "B": "Accumulation in fat leading to a prolonged recovery after a single induction dose",
      "C": "A high incidence of anaphylaxis, occurring in around one in every hundred patients",
      "D": "Direct nephrotoxicity from the propylene glycol carrier used in the formulation"
    },
    "answer": "A",
    "explanation": "Etomidate reversibly inhibits the adrenal enzyme that converts eleven deoxycortisol to cortisol, and even a single induction dose measurably suppresses the stress response for up to twenty four hours, which is why infusions were abandoned after excess mortality was reported. Recovery from a single dose is rapid rather than prolonged. Anaphylaxis is rare with etomidate. Propylene glycol causes pain on injection and hemolysis, not nephrotoxicity at induction doses.",
    "id": 194
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Ketamine produces dissociative anesthesia. Which physiological profile should be expected?",
    "options": {
      "A": "Falling heart rate and blood pressure with loss of airway reflexes and bronchoconstriction",
      "B": "Rising heart rate and blood pressure with preserved airway reflexes and bronchodilatation",
      "C": "Profound respiratory depression with apnea after every standard induction dose",
      "D": "Reduced cerebral metabolic rate and blood flow, making it ideal for head injury"
    },
    "answer": "B",
    "explanation": "Ketamine causes indirect sympathetic stimulation, so pressure and rate rise, while ventilation and pharyngeal reflexes are relatively preserved and bronchial smooth muscle relaxes, which makes it valuable in the shocked or asthmatic patient. Its cardiovascular effects are stimulant rather than depressant. Apnea is uncommon except after rapid large boluses. It increases rather than reduces cerebral metabolic rate, though the concern in head injury is now considered less absolute.",
    "id": 195
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which drug reduces the incidence of emergence phenomena after ketamine?",
    "options": {
      "A": "An anticholinergic such as glycopyrrolate given at the time of induction",
      "B": "A butyrophenone such as droperidol given only after emergence has begun",
      "C": "A nondepolarizing neuromuscular blocker given at the same time as the ketamine",
      "D": "A benzodiazepine such as midazolam given before or during the anesthetic"
    },
    "answer": "D",
    "explanation": "Benzodiazepines reduce the vivid dreams, hallucinations and unpleasant emergence reactions that follow ketamine, and dim quiet surroundings during recovery help further. Anticholinergics reduce salivation, which is a separate problem with this drug. Droperidol given after emergence is too late to prevent the phenomena. Neuromuscular blockade does not alter the psychological effects and would leave a distressed patient unable to communicate.",
    "id": 196
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Accidental intra arterial injection of thiopentone causes which problem and what is the immediate management?",
    "options": {
      "A": "Immediate hemolysis with renal failure, treated by urgent hemodialysis within the hour",
      "B": "A harmless transient discomfort requiring only reassurance and removal of the cannula",
      "C": "Crystal precipitation with arterial spasm, treated by leaving the cannula and giving a vasodilator",
      "D": "Delayed nerve injury appearing after two weeks, treated with high dose corticosteroids"
    },
    "answer": "C",
    "explanation": "Thiopentone is strongly alkaline, so it precipitates as crystals in arterial blood and causes intense vasospasm, thrombosis and potentially limb loss, and management is to keep the cannula in place for drug delivery, give a vasodilator such as papaverine, provide analgesia and consider regional sympathetic blockade and anticoagulation. Hemolysis and dialysis do not describe this injury. It is far from harmless, and the injury is immediate rather than delayed.",
    "id": 197
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Why is thiopentone contraindicated in acute intermittent porphyria?",
    "options": {
      "A": "It induces delta aminolevulinic acid synthase and can precipitate an acute attack",
      "B": "It inhibits porphobilinogen deaminase and causes accumulation of toxic precursors",
      "C": "It binds heme directly and prevents the negative feedback that limits the pathway",
      "D": "It causes irreversible bone marrow suppression in patients with this enzyme defect"
    },
    "answer": "A",
    "explanation": "Barbiturates induce the rate limiting enzyme of heme synthesis, which drives production of the porphyrin precursors that accumulate in this disorder and can trigger a life threatening attack with abdominal pain, neuropathy and psychiatric disturbance. The enzyme deficiency in the disease is at the deaminase step but the drug does not inhibit it. Barbiturates do not bind heme directly. Marrow suppression is not the mechanism of porphyric crisis.",
    "id": 198
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which benzodiazepine property explains the use of midazolam rather than diazepam for procedural sedation?",
    "options": {
      "A": "Lipid solubility in an organic solvent producing a longer duration and less variability",
      "B": "The presence of an active metabolite that prolongs the sedative effect predictably",
      "C": "A complete absence of respiratory depression when combined with an opioid",
      "D": "Water solubility at low pH with a short context sensitive half time and no injection pain"
    },
    "answer": "D",
    "explanation": "Midazolam is formulated in an acidic aqueous solution where its ring is open and it is water soluble, but at body pH the ring closes and it becomes lipid soluble, giving rapid brain entry, a short duration and painless injection. Diazepam requires an organic solvent that causes thrombophlebitis. Midazolam's hydroxymetabolite is active but this is a disadvantage in renal failure. Combining any benzodiazepine with an opioid greatly increases respiratory depression.",
    "id": 199
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Flumazenil is given to reverse benzodiazepine sedation. Which caution is most important?",
    "options": {
      "A": "It is contraindicated in every patient because it reverses opioid effects as well",
      "B": "Its short half life allows resedation, and it may provoke seizures in chronic users",
      "C": "It must be given as a single large dose because repeated dosing is ineffective",
      "D": "It has a longer duration than every benzodiazepine, so resedation cannot occur"
    },
    "answer": "B",
    "explanation": "Flumazenil has an elimination half life of about an hour, shorter than that of most benzodiazepines, so sedation can return and the patient needs continued observation, and in a patient dependent on benzodiazepines or with a mixed overdose it can precipitate seizures. It is a competitive antagonist at the benzodiazepine site only and does not touch opioid receptors. It is titrated in small repeated doses rather than given as one large dose.",
    "id": 200
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Dexmedetomidine offers which advantage over other sedative agents?",
    "options": {
      "A": "Sedation with preserved respiratory drive and an arousable cooperative patient",
      "B": "Profound analgesia equivalent to morphine with no effect on heart rate or pressure",
      "C": "A rapid onset within thirty seconds, making it suitable for induction of anesthesia",
      "D": "Complete absence of any hemodynamic effect at every rate of infusion used"
    },
    "answer": "A",
    "explanation": "Alpha two agonism in the locus coeruleus produces a sedation resembling natural sleep, from which the patient can be roused, with minimal depression of ventilation, which makes it useful for awake fiberoptic intubation and for intensive care sedation. Its analgesic effect is modest rather than equivalent to morphine. Onset takes several minutes even with a loading dose. Bradycardia and hypotension are common, and a rapid load can cause transient hypertension.",
    "id": 201
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which statement about co induction with a small dose of midazolam before propofol is correct?",
    "options": {
      "A": "The combination is antagonistic, so a larger propofol dose is needed for induction",
      "B": "The combination is simply additive, so the total dose equals the sum of the parts",
      "C": "The combination abolishes hypotension entirely, so no monitoring is required",
      "D": "The combination is synergistic, so the propofol dose needed falls by around a third"
    },
    "answer": "D",
    "explanation": "Midazolam and propofol both act at the inhibitory chloride channel but at different sites, and their interaction is markedly synergistic, so a small dose of midazolam allows a substantially smaller induction dose of propofol and blunts the fall in pressure. Antagonism is the opposite of what is observed. The interaction exceeds simple additivity, which is the point of the technique. Hypotension is reduced rather than abolished and monitoring remains essential.",
    "id": 202
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Pain on injection of propofol is best reduced by which measure?",
    "options": {
      "A": "Warming the propofol to forty degrees immediately before drawing it up",
      "B": "Injecting as rapidly as possible into the smallest available hand vein",
      "C": "Mixing or pretreating with lidocaine and injecting into a large fast flowing vein",
      "D": "Diluting the propofol with an equal volume of sterile water before injection"
    },
    "answer": "C",
    "explanation": "Lidocaine given first with a venous tourniquet or mixed into the emulsion, combined with a large proximal vein and a running carrier fluid, is the most effective and best supported approach. Warming the emulsion does not reliably reduce pain and risks destabilizing it. Small distal veins are the most painful site, and speed does not remove the pain. Dilution with water destabilises the lipid emulsion and is not an accepted practice.",
    "id": 203
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which induction agent choice is most appropriate for a patient with severe aortic stenosis and a fixed cardiac output?",
    "options": {
      "A": "A rapid large bolus of propofol to secure the airway before any pressure change occurs",
      "B": "A slow titrated dose with an opioid to blunt the stimulus and preserve vascular tone",
      "C": "Ketamine at a full induction dose to maximize sympathetic drive and cardiac output",
      "D": "Inhalational induction with high concentration desflurane for the fastest possible onset"
    },
    "answer": "B",
    "explanation": "A ventricle that cannot increase stroke volume depends on preserved afterload for coronary perfusion, so the safest approach is a small slowly titrated hypnotic dose combined with an opioid to blunt the laryngoscopy response, with a vasoconstrictor drawn up ready. A large rapid bolus produces exactly the vasodilatation this patient cannot tolerate. Ketamine's tachycardia shortens filling time. Desflurane at high concentration is pungent and causes sympathetic surges.",
    "id": 204
  },
  {
    "chapter": 13,
    "domain": "pharmacology",
    "question": "Which statement about the propofol formulation is correct and clinically important?",
    "options": {
      "A": "It is an aqueous solution with no growth medium properties, so syringes last a full day",
      "B": "It is a lipid emulsion supporting bacterial growth, so drawn up syringes must be discarded promptly",
      "C": "It contains a preservative that makes contamination impossible under any circumstances",
      "D": "It is a crystalline suspension that must be shaken vigorously and warmed before use"
    },
    "answer": "B",
    "explanation": "The soybean oil, glycerol and egg phosphatide emulsion is an excellent culture medium, and outbreaks of postoperative sepsis have been traced to contaminated syringes, so strict asepsis is required and unused drug is discarded within six hours or sooner according to local policy. It is not an aqueous solution. Some formulations contain an antimicrobial retardant but none makes contamination impossible. It is an emulsion rather than a crystalline suspension.",
    "id": 205
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Mu opioid receptor activation produces analgesia through which cellular mechanism?",
    "options": {
      "A": "Inhibitory G protein coupling that opens potassium channels and closes calcium channels",
      "B": "Stimulatory G protein coupling that raises cyclic adenosine monophosphate in the neurone",
      "C": "Direct opening of a chloride channel identical to that used by inhibitory transmitters",
      "D": "Irreversible covalent binding to the sodium channel of the primary afferent fiber"
    },
    "answer": "A",
    "explanation": "The receptor couples through an inhibitory G protein that reduces cyclic adenosine monophosphate, opens potassium channels to hyperpolarize the neurone and closes voltage gated calcium channels to reduce transmitter release, acting both presynaptically and postsynaptically. Raising cyclic adenosine monophosphate would increase excitability. Direct chloride channel opening describes the inhibitory amino acid receptors. Opioids do not bind sodium channels covalently.",
    "id": 206
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which property makes remifentanil unique among the opioids used in anesthesia?",
    "options": {
      "A": "Hepatic metabolism to an active metabolite that accumulates during long infusions",
      "B": "Renal excretion of the unchanged drug, requiring dose reduction in kidney failure",
      "C": "Hydrolysis by nonspecific plasma and tissue esterases, giving a constant short half time",
      "D": "A long context sensitive half time that lengthens markedly with infusion duration"
    },
    "answer": "C",
    "explanation": "Remifentanil contains an ester linkage cleaved by nonspecific esterases throughout the body, so its context sensitive half time stays at three to four minutes no matter how long the infusion has run, and it is unaffected by hepatic or renal failure. It has no clinically active metabolite. It does not depend on renal excretion. Its half time is famously independent of duration rather than lengthening with it.",
    "id": 207
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "A patient in renal failure becomes progressively more sedated after repeated morphine doses. Which explanation fits best?",
    "options": {
      "A": "Accumulation of morphine three glucuronide, which is a potent respiratory depressant",
      "B": "Reduced hepatic conjugation of morphine, which is the rate limiting step in failure",
      "C": "Increased protein binding of morphine, which raises the active free concentration",
      "D": "Accumulation of morphine six glucuronide, an active metabolite cleared by the kidney"
    },
    "answer": "D",
    "explanation": "Morphine is conjugated in the liver to two main glucuronides, and the six glucuronide is a more potent analgesic and respiratory depressant than the parent drug and depends on renal clearance, so it accumulates when the kidneys fail. The three glucuronide is associated with excitatory effects and hyperalgesia rather than sedation. Hepatic conjugation is preserved in renal failure. Morphine is only about a third protein bound, and increased binding would lower free drug.",
    "id": 208
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Why is pethidine avoided in a patient taking a monoamine oxidase inhibitor?",
    "options": {
      "A": "It inhibits serotonin reuptake and can precipitate a severe serotonin syndrome",
      "B": "It is metabolized to morphine, which the enzyme inhibitor prevents from being cleared",
      "C": "It has no analgesic effect at all in the presence of monoamine oxidase inhibition",
      "D": "It causes profound bradycardia through a direct action on the sinoatrial node"
    },
    "answer": "A",
    "explanation": "Pethidine blocks serotonin reuptake, so combining it with an inhibitor of serotonin breakdown can produce hyperthermia, rigidity, agitation and cardiovascular collapse, and an excitatory reaction of this kind is the reason the combination is avoided. Pethidine is metabolized to norpethidine rather than morphine. It retains analgesic activity. Its antimuscarinic action tends to cause tachycardia rather than the bradycardia described.",
    "id": 209
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Norpethidine accumulation causes which specific clinical problem?",
    "options": {
      "A": "Profound respiratory depression greater than that caused by the parent compound",
      "B": "Central nervous system excitation with tremor, myoclonus and generalized seizures",
      "C": "Severe hypotension caused by direct arteriolar smooth muscle relaxation",
      "D": "Acute renal tubular necrosis appearing within hours of the first dose given"
    },
    "answer": "B",
    "explanation": "The demethylated metabolite has a long half life, accumulates with repeated dosing and especially in renal impairment, and produces excitation ranging from tremor and twitching to convulsions, which is not reversed by naloxone. It has less rather than more respiratory depressant activity than pethidine itself. Hypotension after pethidine is usually due to histamine release from the parent drug. It does not cause acute tubular necrosis.",
    "id": 210
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Codeine gives unpredictable analgesia because of which pharmacogenetic factor?",
    "options": {
      "A": "Variable plasma cholinesterase activity, which hydrolyses it before it reaches the brain",
      "B": "Variable glucuronidation, which is the only route by which it becomes active",
      "C": "Variable cytochrome P450 two D six activity, which converts it to morphine",
      "D": "Variable renal tubular secretion, which determines how much reaches the receptor"
    },
    "answer": "C",
    "explanation": "Codeine is a prodrug requiring demethylation by cytochrome P450 two D six to morphine, and around one in ten people of European descent lack functional enzyme and get little analgesia while ultrarapid metabolisers generate dangerous amounts, which is why it is no longer given to children after tonsillectomy. Plasma cholinesterase does not act on codeine. Glucuronidation is an inactivating pathway. Renal secretion does not determine activation.",
    "id": 211
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which statement about naloxone is most important when treating opioid induced respiratory depression after surgery?",
    "options": {
      "A": "Its long duration exceeds that of all opioids, so a single dose is always sufficient",
      "B": "It reverses respiratory depression without ever reversing analgesia at any dose",
      "C": "It should be given as a single milligram bolus to guarantee complete reversal",
      "D": "Its short duration means depression can return, so observation and repeat dosing are needed"
    },
    "answer": "D",
    "explanation": "Naloxone has an elimination half life of about an hour, shorter than morphine and far shorter than a sustained release preparation, so the patient must be watched and further doses or an infusion may be required. Its duration is shorter rather than longer than that of the opioids it reverses. Analgesia is reversed alongside depression, which is why careful titration matters. A full milligram bolus can cause severe pain, hypertension and pulmonary edema.",
    "id": 212
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which mechanism explains opioid induced hyperalgesia after a high dose remifentanil infusion?",
    "options": {
      "A": "Activation of N methyl D aspartate mediated central sensitization during the infusion",
      "B": "Depletion of endogenous endorphins that cannot be replaced for several weeks",
      "C": "Irreversible destruction of mu receptors within the dorsal horn of the spinal cord",
      "D": "Accumulation of an active metabolite that acts as a partial agonist at the receptor"
    },
    "answer": "A",
    "explanation": "High dose opioid exposure activates excitatory glutamate pathways and pronociceptive systems, so the patient becomes more rather than less sensitive to pain, and the effect is reduced by ketamine, by magnesium and by avoiding very high infusion rates. Endorphin depletion is not the accepted mechanism. Receptors are downregulated and desensitized rather than destroyed. Remifentanil has no clinically active metabolite to accumulate.",
    "id": 213
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which analgesic combination best describes a multimodal strategy after major abdominal surgery?",
    "options": {
      "A": "A single long acting opioid at high dose with no adjuvant drugs of any kind",
      "B": "Two opioids from different chemical classes given simultaneously at full dose",
      "C": "Paracetamol alone titrated to the maximum tolerated dose without other agents",
      "D": "Regional blockade with paracetamol and an anti inflammatory drug, sparing opioid dose"
    },
    "answer": "D",
    "explanation": "Multimodal analgesia combines drugs and techniques acting at different points in the pain pathway so that each can be used at a lower dose, and combining a regional technique with paracetamol and an anti inflammatory reduces opioid requirement and its side effects. A single high dose opioid is the technique multimodal analgesia was designed to replace. Two opioids act at the same receptor and add side effects. Paracetamol alone is inadequate for major surgery.",
    "id": 214
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Paracetamol overdose causes hepatic necrosis through which mechanism?",
    "options": {
      "A": "Direct inhibition of mitochondrial respiration by the unchanged parent compound",
      "B": "Immune mediated destruction of hepatocytes by antibodies raised against the drug",
      "C": "Depletion of glutathione allows a reactive quinone imine metabolite to bind hepatocytes",
      "D": "Obstruction of the biliary tree by crystalline precipitation of the drug in bile"
    },
    "answer": "C",
    "explanation": "A minor oxidative pathway produces a highly reactive intermediate that is normally detoxified by conjugation with glutathione, but in overdose those stores are exhausted and the metabolite binds cellular proteins and causes centrilobular necrosis, which is why acetylcysteine is given to replenish the substrate. The parent drug does not poison mitochondria directly. The injury is toxic rather than immune mediated. Paracetamol does not precipitate in bile.",
    "id": 215
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which patient group is at greatest risk of harm from a nonsteroidal anti inflammatory drug given perioperatively?",
    "options": {
      "A": "The young healthy patient with a normal creatinine undergoing minor day case surgery",
      "B": "The hypovolemic patient with impaired renal function taking a converting enzyme inhibitor",
      "C": "The patient with well controlled hypertension and no other medical history",
      "D": "The patient receiving a single dose of paracetamol as their only other analgesic"
    },
    "answer": "B",
    "explanation": "The combination of hypovolemia, existing renal impairment, a converting enzyme inhibitor and a cyclooxygenase inhibitor removes both the afferent and the efferent defenses of glomerular filtration at once, and this triple combination is a well recognized cause of perioperative acute kidney injury. A healthy young day case patient is at low risk. Controlled hypertension alone is not a contraindication. Paracetamol does not interact adversely in this way.",
    "id": 216
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which adjuvant is best supported for reducing acute postoperative pain and opioid requirement in a patient with chronic opioid use?",
    "options": {
      "A": "A high dose benzodiazepine infusion titrated to a deep level of sedation",
      "B": "A low dose ketamine infusion acting at the excitatory glutamate receptor",
      "C": "An additional long acting opioid at twice the patient's usual daily dose",
      "D": "A single dose of naloxone at induction to resensitize the opioid receptors"
    },
    "answer": "B",
    "explanation": "Blocking the excitatory glutamate receptor reduces central sensitization and opioid tolerance, and low dose ketamine given as a bolus and infusion reliably reduces pain scores and opioid consumption in opioid tolerant patients. Benzodiazepines sedate without providing analgesia and add respiratory risk. Simply doubling the opioid dose reinforces tolerance and hyperalgesia. Naloxone at induction would precipitate withdrawal and severe pain.",
    "id": 217
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which statement about tramadol is correct?",
    "options": {
      "A": "It has weak opioid activity plus serotonin and noradrenaline reuptake inhibition",
      "B": "It is a pure mu agonist with potency equal to morphine on a milligram basis",
      "C": "It has no opioid activity at all and works only through anti inflammatory action",
      "D": "It is safe to combine with any antidepressant because it has no serotonergic action"
    },
    "answer": "A",
    "explanation": "Tramadol acts partly through a weak opioid effect that is enhanced by its metabolite and partly by inhibiting monoamine reuptake in descending inhibitory pathways, which is why naloxone reverses only part of its effect. It is far less potent than morphine. It does have opioid activity and no anti inflammatory action. Its serotonergic effect means it must be used cautiously with antidepressants because of serotonin syndrome and seizure risk.",
    "id": 218
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which side effect of neuraxial morphine has the latest onset and therefore requires prolonged monitoring?",
    "options": {
      "A": "Pruritus, which typically appears within the first thirty minutes after injection",
      "B": "Urinary retention, which appears immediately as the block becomes established",
      "C": "Nausea and vomiting, which are seen only during the first hour after injection",
      "D": "Delayed respiratory depression, which can appear six to twelve hours after the dose"
    },
    "answer": "D",
    "explanation": "Morphine is poorly lipid soluble, so it lingers in cerebrospinal fluid and travels rostrally to the respiratory center over several hours, producing a late depression that can occur long after the patient leaves recovery and mandates extended observation. Pruritus is common but early. Urinary retention is early and easily managed. Nausea occurs within hours but is not the reason for prolonged respiratory monitoring.",
    "id": 219
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "Which feature distinguishes buprenorphine from a full mu agonist and complicates acute pain management?",
    "options": {
      "A": "Low receptor affinity with full agonist activity, so it is easily displaced by morphine",
      "B": "Complete absence of respiratory depression at any dose because of its ceiling effect",
      "C": "High receptor affinity with partial agonist activity, so added opioid may work poorly",
      "D": "Exclusive renal clearance, so accumulation is the main problem in acute pain"
    },
    "answer": "C",
    "explanation": "Buprenorphine binds the mu receptor tightly and dissociates slowly while producing only a partial response, so it can blunt the effect of a full agonist given for acute pain and planning must involve the acute pain team. Its affinity is high rather than low. It has a ceiling for respiratory depression but this is not the same as complete absence, especially in combination with other depressants. It is cleared mainly by the liver.",
    "id": 220
  },
  {
    "chapter": 14,
    "domain": "pharmacology",
    "question": "What is the most appropriate initial approach to patient controlled analgesia programming for an opioid naive adult?",
    "options": {
      "A": "A ten milligram morphine bolus with a one minute lockout and a background infusion",
      "B": "A one milligram morphine bolus with a five minute lockout and no background infusion",
      "C": "A background infusion alone with no patient activated bolus dose available",
      "D": "A bolus dose determined by the nurse rather than the patient at each request"
    },
    "answer": "B",
    "explanation": "A standard adult regimen uses a one milligram bolus with a lockout of about five minutes and no background infusion, because the negative feedback of a sedated patient failing to press the button is the principal safety feature of the technique. A ten milligram bolus with a one minute lockout would allow a dangerous cumulative dose. A background infusion alone removes that feedback. Anyone other than the patient pressing the button destroys the safety mechanism entirely.",
    "id": 221
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Suxamethonium produces neuromuscular block by which mechanism?",
    "options": {
      "A": "Sustained depolarization of the endplate that inactivates perijunctional sodium channels",
      "B": "Competitive occupation of the alpha subunit sites without any endplate depolarization",
      "C": "Inhibition of acetylcholine release from the presynaptic nerve terminal vesicles",
      "D": "Irreversible inhibition of acetylcholinesterase within the synaptic cleft itself"
    },
    "answer": "A",
    "explanation": "Suxamethonium behaves as an agonist that is not broken down by the junctional enzyme, so it holds the endplate depolarized, the surrounding sodium channels enter their inactivated state and the muscle cannot generate a further action potential, which is why fasciculation precedes paralysis. Competitive occupation without depolarization describes the nondepolarizing drugs. It does not act presynaptically. It is hydrolyzed by plasma cholinesterase rather than inhibiting the junctional enzyme.",
    "id": 222
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "In which patient is suxamethonium most clearly contraindicated because of hyperkalemia risk?",
    "options": {
      "A": "A patient with a spinal cord injury sustained six hours before the operation",
      "B": "A patient with well controlled essential hypertension and a normal potassium",
      "C": "A patient with mild iron deficiency anemia awaiting an elective hysteroscopy",
      "D": "A patient with a spinal cord injury sustained three weeks before the operation"
    },
    "answer": "D",
    "explanation": "Extrajunctional receptor upregulation after denervation takes at least twenty four to forty eight hours to develop and then persists for months, so a patient injured three weeks earlier is squarely within the danger period. Within the first few hours after injury the receptor population has not yet changed, so the drug is still considered acceptable. Controlled hypertension and mild anemia do not alter receptor distribution and are not contraindications.",
    "id": 223
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Phase two block after suxamethonium should be suspected when which pattern appears?",
    "options": {
      "A": "Equal reduction of all four twitches with no fade after a single intubating dose",
      "B": "Immediate complete recovery of all twitches within two minutes of the dose",
      "C": "Fade appearing within thirty seconds of the first dose in every normal patient",
      "D": "Fade on train of four with post tetanic facilitation after a large or repeated dose"
    },
    "answer": "D",
    "explanation": "With large cumulative doses the block changes character and begins to resemble a nondepolarizing block, showing train of four fade, post tetanic facilitation and a fade ratio below zero point four, and it may respond to an anticholinesterase once fully established. Equal reduction of all twitches without fade is the normal phase one pattern. Rapid full recovery is the expected course of a single dose. Fade does not appear immediately in a normal patient.",
    "id": 224
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Which neuromuscular blocking drug is best suited to a patient with combined hepatic and renal failure, and why?",
    "options": {
      "A": "Vecuronium, because it is excreted entirely unchanged by the biliary system",
      "B": "Pancuronium, because its long duration is unaffected by renal clearance",
      "C": "Atracurium, because Hofmann elimination is independent of organ function",
      "D": "Rocuronium, because it is metabolized completely by plasma cholinesterase"
    },
    "answer": "C",
    "explanation": "Atracurium and cisatracurium break down by Hofmann elimination, a spontaneous temperature and pH dependent process that occurs in plasma and tissue and does not require the liver or kidney, so their duration is predictable in organ failure. Vecuronium depends on hepatic uptake and has a renally cleared active metabolite. Pancuronium is substantially renally excreted and accumulates. Rocuronium is cleared mainly by the liver and is not an ester substrate.",
    "id": 225
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Laudanosine is a metabolite of atracurium. Why is it of limited concern in normal practice?",
    "options": {
      "A": "It is not produced at all when cisatracurium is used instead of atracurium",
      "B": "It is a potent neuromuscular blocker in its own right and prolongs useful paralysis",
      "C": "Concentrations reached clinically are far below those causing seizures in animal studies",
      "D": "It is cleared entirely by Hofmann elimination and never reaches the circulation"
    },
    "answer": "C",
    "explanation": "Laudanosine crosses the blood brain barrier and caused convulsions in animals at high concentrations, but the levels produced during clinical use, even during prolonged infusion in intensive care, remain well below that threshold. Cisatracurium produces less laudanosine because it is more potent and given in smaller doses, but it is not free of it. Laudanosine has no neuromuscular blocking activity. It depends on hepatic clearance rather than further Hofmann breakdown.",
    "id": 226
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Which dose of rocuronium provides intubating conditions comparable to suxamethonium for a rapid sequence induction?",
    "options": {
      "A": "Zero point one milligrams per kilogram, giving conditions within about thirty seconds",
      "B": "One point two milligrams per kilogram, giving conditions within about sixty seconds",
      "C": "Three milligrams per kilogram, which is the only dose that works within a minute",
      "D": "Zero point three milligrams per kilogram, which reliably matches suxamethonium onset"
    },
    "answer": "B",
    "explanation": "At one point two milligrams per kilogram, roughly four times the dose producing ninety five percent twitch depression, rocuronium gives intubating conditions in about sixty seconds, at the cost of a block lasting an hour or more unless sugammadex is available. A tenth of a milligram per kilogram is a defasciculating rather than an intubating dose. Three milligrams per kilogram is far above any recommended dose. Zero point three is well below the rapid sequence dose.",
    "id": 227
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Sugammadex reverses neuromuscular blockade by which mechanism, and which drugs does it work on?",
    "options": {
      "A": "Encapsulation of aminosteroid molecules in plasma, working on rocuronium and vecuronium",
      "B": "Inhibition of acetylcholinesterase in the cleft, working on every nondepolarizing drug",
      "C": "Direct antagonism at the postsynaptic nicotinic receptor, working on suxamethonium",
      "D": "Acceleration of Hofmann elimination, working on atracurium and cisatracurium"
    },
    "answer": "A",
    "explanation": "Sugammadex is a modified gamma cyclodextrin whose cavity encloses the steroid nucleus of rocuronium and, less avidly, vecuronium, creating a concentration gradient that draws drug away from the junction, so it does not depend on the cleft enzyme and can reverse even profound block. Enzyme inhibition describes neostigmine. It is not a receptor antagonist and has no effect on suxamethonium. It does not act on the benzylisoquinolinium drugs.",
    "id": 228
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Which sugammadex dose is appropriate for immediate reversal of a one point two milligram per kilogram rocuronium dose given three minutes earlier?",
    "options": {
      "A": "Two milligrams per kilogram, the dose used when two twitches are present on train of four",
      "B": "Four milligrams per kilogram, the dose used when only post tetanic count is available",
      "C": "Sixteen milligrams per kilogram, the dose licensed for immediate rescue reversal",
      "D": "One milligram per kilogram, since a smaller dose is sufficient at any depth of block"
    },
    "answer": "C",
    "explanation": "For rescue reversal within minutes of a full rapid sequence dose, when the block is at its most profound, sixteen milligrams per kilogram is required and restores the train of four ratio within about three minutes. Two milligrams per kilogram is the routine dose for moderate block with two visible twitches. Four milligrams per kilogram covers deep block identified by post tetanic count. One milligram per kilogram is below any licensed dose and would fail.",
    "id": 229
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Why is glycopyrrolate or atropine given alongside neostigmine for reversal?",
    "options": {
      "A": "To block the muscarinic effects of the acetylcholine that neostigmine allows to accumulate",
      "B": "To block the nicotinic effects at the neuromuscular junction and speed the reversal",
      "C": "To prevent neostigmine from being hydrolyzed before it reaches the synaptic cleft",
      "D": "To reduce the risk of a phase two block developing during the reversal process"
    },
    "answer": "A",
    "explanation": "Neostigmine raises acetylcholine everywhere, so without an antimuscarinic the patient develops bradycardia, bronchospasm, salivation and gut hypermotility, and glycopyrrolate is often preferred because its onset better matches neostigmine and it does not cross into the brain. Blocking nicotinic receptors would oppose the reversal rather than speed it. The antimuscarinic does not protect neostigmine from hydrolysis. Phase two block is unrelated to this pairing.",
    "id": 230
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "What train of four ratio is considered the minimum acceptable evidence of adequate recovery before extubation?",
    "options": {
      "A": "Zero point seven or greater, since this was the historical standard and remains safe",
      "B": "Zero point nine or greater, since pharyngeal function is impaired below this value",
      "C": "Zero point five or greater, since clinical signs are reliable above this level",
      "D": "Any ratio is acceptable provided the patient can lift the head for five seconds"
    },
    "answer": "B",
    "explanation": "Studies of pharyngeal coordination and airway protection show impaired swallowing and an increased risk of aspiration until the ratio reaches zero point nine, which is why quantitative monitoring rather than clinical assessment is recommended. The older threshold of zero point seven is now known to leave measurable weakness. Zero point five represents substantial residual block. Head lift and other clinical tests cannot detect a ratio between zero point five and zero point nine.",
    "id": 231
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Which factor prolongs a nondepolarizing neuromuscular block?",
    "options": {
      "A": "Hyperthermia, respiratory alkalosis, hyperkalemia and phenytoin pretreatment",
      "B": "Chronic anticonvulsant therapy, which reliably shortens the duration of every relaxant",
      "C": "Myasthenia gravis, which makes patients markedly resistant to nondepolarizing drugs",
      "D": "Hypothermia, respiratory acidosis, hypokalemia and aminoglycoside antibiotics"
    },
    "answer": "D",
    "explanation": "Cooling slows Hofmann elimination and hepatic clearance, acidosis and low potassium impair transmission, and aminoglycosides reduce presynaptic calcium entry, so all of these prolong the block. Hyperthermia and alkalosis tend to shorten it, and chronic phenytoin causes resistance. Chronic anticonvulsant use shortens duration but the option overstates it as universal. Myasthenic patients are exquisitely sensitive to nondepolarizing drugs rather than resistant.",
    "id": 232
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Post tetanic count is used to assess which depth of neuromuscular block?",
    "options": {
      "A": "Deep block, where no train of four response is present but reversal timing is needed",
      "B": "Shallow block, where all four twitches are present and the ratio must be measured",
      "C": "Complete recovery, where the ratio has already exceeded zero point nine",
      "D": "Depolarizing block only, since it cannot be applied after a nondepolarizing drug"
    },
    "answer": "A",
    "explanation": "When the train of four gives no response, a five second tetanus followed by single twitches reveals responses whose number estimates how deep the block is and how long until the first twitch returns, which is essential during procedures requiring absolute immobility. Once twitches are visible the train of four itself provides the information. It has no role at full recovery. It is used chiefly with nondepolarizing drugs.",
    "id": 233
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Different muscle groups recover from neuromuscular blockade at different rates. Which statement is correct?",
    "options": {
      "A": "The diaphragm is sensitive and recovers last, while the adductor pollicis recovers first",
      "B": "All muscle groups are blocked and recover at an identical rate in every patient",
      "C": "The diaphragm is resistant and recovers early, while the adductor pollicis recovers late",
      "D": "The orbicularis oculi recovers last of all and is the most sensitive muscle group"
    },
    "answer": "C",
    "explanation": "Central muscles including the diaphragm and larynx need higher drug concentrations to be blocked and recover sooner, so monitoring the thumb gives a conservative estimate, and a patient breathing adequately may still have significant peripheral weakness. Making the diaphragm the sensitive muscle that recovers last exactly reverses the true pattern. Sensitivity varies systematically between muscle groups. The orbicularis oculi behaves more like the diaphragm and recovers early rather than last.",
    "id": 234
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Suxamethonium apnea is confirmed by which laboratory investigation?",
    "options": {
      "A": "Serum creatine kinase measured immediately after the prolonged block resolves",
      "B": "Plasma cholinesterase activity with a dibucaine number to identify the variant",
      "C": "Genetic testing for the ryanodine receptor mutation on chromosome nineteen",
      "D": "Arterial blood gas analysis showing a respiratory acidosis during the apnea"
    },
    "answer": "B",
    "explanation": "Measuring enzyme activity together with the dibucaine number, which reports the proportion of enzyme inhibited by dibucaine rather than the quantity present, identifies the atypical variants and allows the family to be screened and given a warning card. Creatine kinase reflects muscle damage. The ryanodine receptor is the malignant hyperthermia gene. A blood gas confirms hypoventilation but says nothing about the cause.",
    "id": 235
  },
  {
    "chapter": 15,
    "domain": "pharmacology",
    "question": "Which side effect of suxamethonium is most likely to be troublesome in a young muscular day case patient?",
    "options": {
      "A": "Prolonged paralysis lasting several hours requiring admission for ventilation",
      "B": "Profound bradycardia occurring only after a single first dose in a healthy adult",
      "C": "A rise in serum potassium above seven millimoles per liter in a healthy patient",
      "D": "Severe generalized myalgia lasting several days after an otherwise uneventful anesthetic"
    },
    "answer": "D",
    "explanation": "Muscle pain from the fasciculations is commonest in young muscular ambulatory patients and can be worse than the surgical pain, which is why a small defasciculating dose or an alternative agent is often chosen. Prolonged paralysis requires an enzyme abnormality and is rare. Bradycardia is more typical after a second dose or in children. The potassium rise in a healthy patient is about zero point five millimoles per liter rather than to a dangerous level.",
    "id": 236
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Local anesthetics block nerve conduction by which action?",
    "options": {
      "A": "Binding the inner pore of the voltage gated sodium channel in its open or inactivated state",
      "B": "Binding the outer surface of the potassium channel and preventing repolarization",
      "C": "Blocking calcium entry at the presynaptic terminal and preventing transmitter release",
      "D": "Competing with acetylcholine at the postsynaptic nicotinic receptor of the muscle"
    },
    "answer": "A",
    "explanation": "The uncharged form crosses the axolemma and the charged form then binds a receptor within the pore of the sodium channel from the inside, with greater affinity for open and inactivated states, so rapidly firing fibers are blocked preferentially. Potassium channels are affected only at high concentrations and repolarization is not the target. Calcium channel blockade is not the mechanism. These drugs do not act at the neuromuscular junction receptor.",
    "id": 237
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which property of a local anesthetic determines its speed of onset?",
    "options": {
      "A": "The degree of protein binding, since bound drug crosses the membrane most quickly",
      "B": "The dissociation constant, since it sets the proportion in the unionized diffusible form",
      "C": "The lipid solubility, since this determines the total duration of the resulting block",
      "D": "The concentration of vasoconstrictor added, since this drives diffusion into the nerve"
    },
    "answer": "B",
    "explanation": "A drug whose dissociation constant is close to tissue pH has a larger unionized fraction available to cross the nerve sheath, which is why lidocaine acts faster than bupivacaine, and chloroprocaine is faster still partly because it is used in high concentration. Protein binding correlates with duration rather than onset, and bound drug does not cross membranes. Lipid solubility correlates with potency. A vasoconstrictor prolongs the block rather than speeding onset.",
    "id": 238
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "What is the maximum recommended dose of lidocaine with adrenaline in an adult, and what is the reason for the difference from plain solution?",
    "options": {
      "A": "Three milligrams per kilogram, because adrenaline increases systemic toxicity",
      "B": "Twenty milligrams per kilogram, because adrenaline eliminates all systemic risk",
      "C": "The same as plain lidocaine, because adrenaline does not affect absorption at all",
      "D": "Seven milligrams per kilogram, because vasoconstriction slows systemic absorption"
    },
    "answer": "D",
    "explanation": "Adding adrenaline constricts local vessels, so peak plasma concentration is lower and later, and the accepted ceiling rises from about three milligrams per kilogram plain to about seven with adrenaline. Three milligrams per kilogram is the plain figure. Twenty milligrams per kilogram far exceeds any safe dose and adrenaline reduces rather than eliminates risk. Absorption is clearly affected, which is the entire rationale for adding the vasoconstrictor.",
    "id": 239
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which site of injection produces the highest peak plasma concentration for a given dose of local anesthetic?",
    "options": {
      "A": "Subcutaneous, followed by brachial plexus, epidural, caudal and then intercostal",
      "B": "Brachial plexus, followed by subcutaneous, then intercostal and finally epidural",
      "C": "Intercostal, followed by caudal, epidural, brachial plexus and then subcutaneous",
      "D": "All sites produce identical plasma concentrations because the dose is the same"
    },
    "answer": "C",
    "explanation": "Absorption follows the vascularity of the tissue, so the richly perfused intercostal space gives the highest and fastest peak, with caudal, epidural, brachial plexus and subcutaneous injection following in descending order, which is why intercostal blocks require particular care with dose. Starting the sequence with subcutaneous injection and ending with intercostal reverses the order. Putting the brachial plexus first and the epidural last misplaces both the plexus and the subcutaneous route. Site clearly influences systemic exposure.",
    "id": 240
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "What is the first management priority when systemic local anesthetic toxicity causes seizures during a block?",
    "options": {
      "A": "Give lipid emulsion immediately before attending to the airway or stopping injection",
      "B": "Stop injecting, call for help, secure the airway with oxygen and give a benzodiazepine",
      "C": "Give a large dose of propofol as the primary treatment for both seizure and toxicity",
      "D": "Continue the block quickly so the procedure can be finished before collapse occurs"
    },
    "answer": "B",
    "explanation": "The first steps are to stop the injection, summon help and manage airway and ventilation with oxygen while controlling the seizure with a benzodiazepine, since hypoxia and acidosis greatly worsen cardiac toxicity, with lipid emulsion given as the specific antidote alongside these measures. Lipid emulsion matters but does not precede airway management. Large doses of propofol worsen cardiovascular depression. Continuing to inject is indefensible.",
    "id": 241
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "What is the initial adult bolus dose of twenty percent lipid emulsion in local anesthetic systemic toxicity?",
    "options": {
      "A": "Ten milliliters per kilogram over one minute, followed by no further treatment",
      "B": "Zero point one milliliters per kilogram over ten minutes, repeated hourly as needed",
      "C": "Fifty milliliters regardless of body weight, given as a slow infusion over an hour",
      "D": "One point five milliliters per kilogram over one minute, followed by an infusion"
    },
    "answer": "D",
    "explanation": "Standard guidance is a bolus of one point five milliliters per kilogram of twenty percent emulsion over about a minute, followed by an infusion of fifteen milliliters per kilogram per hour, with repeat boluses and a doubled infusion rate if the circulation does not recover. Ten milliliters per kilogram as a bolus far exceeds the recommended dose. A tenth of a milliliter per kilogram is far too small. A fixed fifty milliliters given slowly ignores both weight and urgency.",
    "id": 242
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Why is bupivacaine more cardiotoxic than lidocaine at equipotent doses?",
    "options": {
      "A": "It is metabolized to a cardiotoxic metabolite that lidocaine does not produce",
      "B": "It has a much lower lipid solubility, so more free drug reaches the myocardium",
      "C": "It dissociates slowly from cardiac sodium channels, causing conduction block and re entry",
      "D": "It selectively blocks cardiac potassium channels while sparing sodium channels"
    },
    "answer": "C",
    "explanation": "Bupivacaine binds cardiac sodium channels avidly and leaves them slowly during diastole, so block accumulates with each beat and produces conduction delay, re entrant ventricular arrhythmia and resistant arrest, whereas lidocaine dissociates quickly enough to be antiarrhythmic. The toxicity is due to the parent drug rather than a metabolite. Bupivacaine is more rather than less lipid soluble. Its principal cardiac target is the sodium channel.",
    "id": 243
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which local anesthetic is a single enantiomer chosen specifically to reduce cardiotoxicity?",
    "options": {
      "A": "Levobupivacaine, the single left handed isomer of the racemic parent compound",
      "B": "Lidocaine, which exists only as a single isomer with no chiral center at all",
      "C": "Procaine, which was developed as a single enantiomer ester in the nineteen hundreds",
      "D": "Prilocaine, which is a single enantiomer selected for its lack of methemoglobinemia"
    },
    "answer": "A",
    "explanation": "Levobupivacaine is the isolated left handed enantiomer of bupivacaine and retains the clinical profile of the racemate while binding cardiac sodium channels less avidly, and ropivacaine is a similar single enantiomer development. Lidocaine has no chiral center, so the concept does not apply. Procaine is an ester and was not developed on this basis. Prilocaine is supplied as a racemate and is notable for causing methemoglobinemia rather than avoiding it.",
    "id": 244
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which local anesthetic metabolite causes methemoglobinemia and what is the treatment?",
    "options": {
      "A": "Para aminobenzoic acid from procaine, treated with intravenous acetylcysteine",
      "B": "Monoethylglycinexylidide from lidocaine, treated with sodium bicarbonate infusion",
      "C": "Ortho toluidine from prilocaine, treated with methylene blue one milligram per kilogram",
      "D": "Pipecoloxylidide from bupivacaine, treated with lipid emulsion and dialysis"
    },
    "answer": "C",
    "explanation": "Prilocaine is metabolized to ortho toluidine, which oxidizes ferrous iron in hemoglobin to the ferric state, and the resulting methemoglobinemia is reversed with methylene blue at one to two milligrams per kilogram. Para aminobenzoic acid from ester breakdown causes allergic reactions rather than methemoglobinemia. The lidocaine metabolite named is active but does not oxidize hemoglobin. The bupivacaine metabolite is not associated with this problem.",
    "id": 245
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Why does an ester local anesthetic carry a higher risk of allergic reaction than an amide?",
    "options": {
      "A": "Esters are metabolized in the liver to reactive intermediates that bind cell proteins",
      "B": "Esters contain a preservative that amides never contain in any commercial preparation",
      "C": "Esters have a longer duration, so the immune system has more time to respond",
      "D": "Hydrolysis yields para aminobenzoic acid, a recognized allergen in susceptible patients"
    },
    "answer": "D",
    "explanation": "Plasma cholinesterase hydrolyses ester local anesthetics to para aminobenzoic acid, which is a well recognized allergen, whereas true allergy to an amide is rare and is often traced to the methylparaben preservative rather than the drug. Esters are hydrolyzed in plasma rather than producing hepatic reactive intermediates. Preservatives are found in multidose preparations of both classes. Duration has no bearing on allergenicity.",
    "id": 246
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Differential blockade means which fibers are blocked first during a developing regional block?",
    "options": {
      "A": "Small myelinated B and C fibers carrying autonomic and pain traffic before large motor fibers",
      "B": "Large myelinated A alpha motor fibers before any sensory or autonomic fibers are affected",
      "C": "All fiber types simultaneously, since diffusion into the nerve is completely uniform",
      "D": "Unmyelinated fibers last, because the absence of myelin protects them from the drug"
    },
    "answer": "A",
    "explanation": "Small diameter and preganglionic autonomic fibers require the fewest consecutive nodes to be blocked and lie superficially in a nerve bundle, so sympathetic block appears first, then temperature and pain, then touch and finally motor power, which is why a spinal block extends two or more segments higher for sympathetic than for motor function. Motor fibers are the most resistant. Blockade is clearly sequential rather than uniform.",
    "id": 247
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Why does local anesthetic work poorly in infected or inflamed tissue?",
    "options": {
      "A": "The alkaline environment increases the unionized fraction, so drug is washed away too fast",
      "B": "The acidic environment increases the ionized fraction, so less drug crosses the nerve membrane",
      "C": "Infection destroys the sodium channels, so there is nothing left for the drug to block",
      "D": "Inflammation reduces blood flow, so the drug cannot reach the nerve at all"
    },
    "answer": "B",
    "explanation": "Inflamed tissue is acidic, and because these drugs are weak bases the low pH shifts the equilibrium toward the charged form that cannot cross the lipid membrane, so less drug reaches the intracellular binding site. Infected tissue is acidic rather than alkaline. Sodium channels are not destroyed by infection. Inflamed tissue is typically hyperemic, which increases rather than reduces delivery and also speeds washout.",
    "id": 248
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which additive prolongs a peripheral nerve block and by which mechanism?",
    "options": {
      "A": "Sodium bicarbonate, which prolongs block by increasing the ionized drug fraction",
      "B": "Hyaluronidase, which prolongs block by preventing local tissue spread of drug",
      "C": "Naloxone, which prolongs block by antagonizing endogenous opioid inhibition",
      "D": "Dexamethasone, which prolongs block probably through local vasoconstriction and nerve effects"
    },
    "answer": "D",
    "explanation": "Perineural or intravenous dexamethasone reliably extends the duration of a peripheral nerve block by several hours, with the mechanism thought to involve local vasoconstriction and effects on nerve fiber firing. Bicarbonate speeds onset by increasing the unionized fraction rather than the ionized one, and it shortens rather than extends the block. Hyaluronidase promotes spread. Naloxone has no role as a block adjuvant.",
    "id": 249
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which measure most reduces the risk of intravascular injection during a peripheral nerve block?",
    "options": {
      "A": "Incremental injection with intermittent aspiration under continuous ultrasound visualization",
      "B": "A single rapid injection of the full volume to minimize the time the needle is in place",
      "C": "Using the highest concentration available so that a smaller volume is required overall",
      "D": "Deliberately omitting the test dose so that the block is not diluted by extra fluid"
    },
    "answer": "A",
    "explanation": "Injecting in small aliquots with aspiration between them, while watching the spread of solution in real time, allows the operator to detect the absence of expected spread and stop long before a toxic dose has been delivered. A single rapid injection delivers the whole dose before any warning appears. Concentration does not change the total milligrams if the dose is the same. Omitting a test dose removes a safety step.",
    "id": 250
  },
  {
    "chapter": 16,
    "domain": "pharmacology",
    "question": "Which early symptom sequence is typical of rising plasma local anesthetic concentration in an awake patient?",
    "options": {
      "A": "Chest pain and dyspnea, then a rash, then hypotension and bronchospasm",
      "B": "Perioral tingling and tinnitus, then agitation and twitching, then seizures and collapse",
      "C": "Immediate cardiac arrest with no warning symptoms at any plasma concentration",
      "D": "Painless progressive weakness of the legs followed by urinary retention only"
    },
    "answer": "B",
    "explanation": "Toxicity typically progresses from circumoral numbness, a metallic taste, tinnitus and light headedness through agitation and muscle twitching to convulsions and finally cardiovascular collapse, and recognizing the early symptoms is what allows injection to be stopped in time. A rash with hypotension and bronchospasm describes anaphylaxis instead. Arrest without warning can happen with a large intravascular bolus but is not the typical pattern. Progressive leg weakness suggests a neuraxial complication.",
    "id": 251
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Ephedrine raises blood pressure mainly through which mechanism?",
    "options": {
      "A": "Pure direct alpha one agonism with no indirect component whatsoever",
      "B": "Inhibition of monoamine oxidase within the sympathetic nerve terminal",
      "C": "Indirect release of stored noradrenaline with some direct receptor agonism",
      "D": "Blockade of the noradrenaline reuptake transporter at the synaptic cleft"
    },
    "answer": "C",
    "explanation": "Ephedrine acts predominantly by displacing noradrenaline from vesicles in the nerve terminal, with a smaller direct effect at adrenergic receptors, which is why repeated doses show tachyphylaxis as stores deplete and why the response is unreliable in a patient chronically depleted by reserpine or long term illness. It is not a pure direct agonist. It does not inhibit monoamine oxidase. Reuptake blockade describes cocaine rather than ephedrine.",
    "id": 252
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which vasopressor is preferred for hypotension after spinal anesthesia for cesarean section, and why?",
    "options": {
      "A": "Phenylephrine, because it restores pressure with less fetal acidosis than ephedrine",
      "B": "Ephedrine, because phenylephrine reduces uterine blood flow to a dangerous degree",
      "C": "Adrenaline, because it is the only agent that reliably restores placental perfusion",
      "D": "Dobutamine, because increased maternal cardiac output is the primary requirement"
    },
    "answer": "A",
    "explanation": "Comparative trials show that phenylephrine maintains maternal pressure at least as well as ephedrine while producing higher umbilical artery pH, because ephedrine crosses the placenta and stimulates fetal metabolism. Concern that alpha agonism would compromise uterine flow has not been borne out when maternal pressure is maintained. Adrenaline is reserved for arrest and anaphylaxis. Dobutamine is an inotrope and does not address the vasodilatation that causes the problem.",
    "id": 253
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Noradrenaline differs from adrenaline in which receptor activity?",
    "options": {
      "A": "It has greater beta two activity, so it causes marked peripheral vasodilatation",
      "B": "It has no alpha one activity, so its main effect is an increase in heart rate",
      "C": "It has minimal beta two activity, so vasoconstriction is not offset by vasodilatation",
      "D": "It acts only on dopamine receptors, so its use is confined to renal protection"
    },
    "answer": "C",
    "explanation": "Noradrenaline is a potent alpha one and beta one agonist with little beta two effect, so it raises systemic vascular resistance strongly without the skeletal muscle vasodilatation that adrenaline produces, which makes it the first line vasopressor in distributive shock. Its beta two activity is minimal rather than greater. Alpha one activity is its dominant clinical effect. It has no significant dopaminergic action, and renal dose dopamine has been abandoned.",
    "id": 254
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which drug increases contractility by inhibiting phosphodiesterase three, and what is the hemodynamic consequence?",
    "options": {
      "A": "Dobutamine, which increases contractility by directly stimulating the beta one receptor",
      "B": "Milrinone, which increases contractility while reducing systemic and pulmonary resistance",
      "C": "Digoxin, which increases contractility by inhibiting the sodium potassium pump",
      "D": "Metaraminol, which increases contractility through indirect noradrenaline release"
    },
    "answer": "B",
    "explanation": "Milrinone prevents breakdown of cyclic adenosine monophosphate, so it improves contractility and lusitropy while dilating both circulations, earning it the description of an inodilator and a role in right ventricular failure and pulmonary hypertension. Dobutamine is a beta agonist rather than an enzyme inhibitor. Digoxin acts on the sodium potassium pump. Metaraminol is a vasoconstrictor acting indirectly and directly at alpha receptors.",
    "id": 255
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which effect of dobutamine limits its usefulness in a hypotensive septic patient?",
    "options": {
      "A": "Alpha one mediated vasoconstriction raises afterload and worsens myocardial ischemia",
      "B": "It has no effect on cardiac output, so it cannot improve oxygen delivery at all",
      "C": "It causes profound bradycardia, which reduces cardiac output in every patient",
      "D": "Beta two mediated vasodilatation can lower blood pressure further despite higher output"
    },
    "answer": "D",
    "explanation": "Dobutamine stimulates beta two receptors as well as beta one, so peripheral resistance falls and a patient who is already vasodilated may become more hypotensive even though stroke volume improves, which is why it is usually combined with a vasopressor. It has little alpha mediated vasoconstriction. It clearly increases cardiac output. It tends to increase rather than reduce heart rate.",
    "id": 256
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Vasopressin is used in vasodilatory shock. Through which receptor does its vasoconstrictor effect occur?",
    "options": {
      "A": "The V1 receptor on vascular smooth muscle, acting through phospholipase C",
      "B": "The V2 receptor in the renal collecting duct, acting through aquaporin insertion",
      "C": "The alpha one adrenergic receptor, which it shares with noradrenaline",
      "D": "The angiotensin type one receptor on the efferent glomerular arteriole"
    },
    "answer": "A",
    "explanation": "Vascular constriction is mediated by the V1 receptor, which raises intracellular calcium through the phospholipase pathway, and because it works independently of adrenergic receptors it remains effective when catecholamine responsiveness is impaired by acidosis. The V2 receptor governs water reabsorption and mediates the antidiuretic effect rather than vasoconstriction. It does not act at adrenergic receptors. It is not an angiotensin receptor agonist.",
    "id": 257
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which antihypertensive should generally be continued on the morning of surgery, and which is often withheld?",
    "options": {
      "A": "Continue converting enzyme inhibitors, and always withhold beta blockers",
      "B": "Withhold both classes, since all antihypertensives cause intraoperative hypotension",
      "C": "Continue beta blockers, and consider withholding converting enzyme inhibitors",
      "D": "Continue both classes always, since neither interacts with anesthetic agents"
    },
    "answer": "C",
    "explanation": "Abrupt withdrawal of a beta blocker risks rebound tachycardia and ischemia, so it is continued, whereas converting enzyme inhibitors are associated with refractory hypotension at induction and are commonly omitted on the morning of major surgery, particularly when taken for hypertension rather than heart failure. Stopping the beta blocker is the more dangerous choice. Withholding everything ignores the rebound risk. Both classes clearly interact with anesthesia.",
    "id": 258
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which drug is the first line treatment for refractory hypotension in a patient who has taken a converting enzyme inhibitor that morning?",
    "options": {
      "A": "A further large fluid bolus, since the cause is always relative hypovolemia alone",
      "B": "A beta blocker, because reducing heart rate improves diastolic filling and pressure",
      "C": "An additional dose of the patient's usual antihypertensive to restore autoregulation",
      "D": "Vasopressin or its analogue, because the renin angiotensin pathway is pharmacologically blocked"
    },
    "answer": "D",
    "explanation": "When the angiotensin pathway is blocked, the patient relies on the sympathetic and vasopressin systems, and hypotension refractory to catecholamines often responds promptly to vasopressin or terlipressin. Repeated fluid boluses risk overload once the cause is vasoplegia rather than hypovolemia. A beta blocker would worsen hypotension. Giving more of the offending antihypertensive would deepen the problem rather than correct it.",
    "id": 259
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which drug is used for controlled hypotension and acts as a direct nitric oxide donor with a risk of cyanide toxicity?",
    "options": {
      "A": "Glyceryl trinitrate, which produces cyanide when given at doses above two micrograms",
      "B": "Sodium nitroprusside, which releases cyanide ions as it breaks down in the circulation",
      "C": "Hydralazine, which is metabolized to cyanide by hepatic acetylation in slow acetylators",
      "D": "Labetalol, which produces cyanide through its combined alpha and beta blocking action"
    },
    "answer": "B",
    "explanation": "Each nitroprusside molecule contains five cyanide groups that are released as it decomposes, so prolonged or high dose use can exhaust the thiosulphate available for conversion to thiocyanate and cause a metabolic acidosis with a high mixed venous saturation. Glyceryl trinitrate is metabolized without releasing cyanide. Hydralazine acts on smooth muscle and its acetylation is linked to a lupus like syndrome. Labetalol has no cyanide chemistry.",
    "id": 260
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which antiarrhythmic is first line for a hemodynamically stable broad complex tachycardia in an adult?",
    "options": {
      "A": "Adenosine six milligrams as a rapid bolus followed by two further increasing doses",
      "B": "Amiodarone three hundred milligrams intravenously over twenty to sixty minutes",
      "C": "Verapamil five milligrams intravenously, repeated if the rhythm does not terminate",
      "D": "Digoxin five hundred micrograms intravenously as a slow loading infusion"
    },
    "answer": "B",
    "explanation": "For a stable broad complex tachycardia presumed to be ventricular in origin, amiodarone loading is the recommended pharmacological approach, with synchronized cardioversion if the patient becomes unstable. Adenosine is used for regular narrow complex tachycardia and can be diagnostic but is not the treatment here. Verapamil in ventricular tachycardia can cause catastrophic hypotension. Digoxin has no role in acute broad complex tachycardia.",
    "id": 261
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Adenosine terminates supraventricular tachycardia through which action, and why must it be given rapidly?",
    "options": {
      "A": "Prolonged sodium channel blockade, and its half life in blood is about ten minutes",
      "B": "Beta receptor blockade at the sinoatrial node, and it is destroyed by gastric acid",
      "C": "Transient atrioventricular nodal block, and its half life in blood is under ten seconds",
      "D": "Calcium channel blockade in ventricular muscle, and it binds plasma proteins tightly"
    },
    "answer": "C",
    "explanation": "Adenosine opens potassium channels and inhibits calcium entry in nodal tissue, producing a few seconds of conduction block that interrupts a re entry circuit, and because it is taken up by red cells and endothelium within seconds it must be given as a rapid bolus into a large vein followed by a flush. Its action is brief rather than prolonged. It is not a beta blocker. It does not act primarily on ventricular muscle.",
    "id": 262
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which feature distinguishes glycopyrrolate from atropine in clinical use?",
    "options": {
      "A": "It is a tertiary amine with greater central effects and a faster onset of action",
      "B": "It causes more tachycardia than atropine and is preferred to treat severe bradycardia",
      "C": "It has no antisialagogue effect and is used solely for its cardiovascular actions",
      "D": "It is a quaternary compound that does not cross the blood brain barrier or the placenta"
    },
    "answer": "D",
    "explanation": "Glycopyrrolate carries a permanent positive charge, so it stays out of the brain and does not cross the placenta readily, avoiding central anticholinergic syndrome and making it preferable in the elderly and in obstetric practice. Atropine is the tertiary amine with central effects. Atropine produces the greater and faster increase in heart rate and remains first line for severe bradycardia. Glycopyrrolate is a more potent drying agent than atropine.",
    "id": 263
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which combination best describes the treatment of an intraoperative hypertensive crisis in a patient with a pheochromocytoma?",
    "options": {
      "A": "Phentolamine or a nitroprusside infusion, with magnesium and a beta blocker for tachycardia",
      "B": "A beta blocker alone as first line, followed by an alpha blocker only if pressure persists",
      "C": "A large fluid bolus alone, since the crisis is caused by relative hypovolemia",
      "D": "Deepening anesthesia with volatile agent alone, since surgical stimulus is the sole cause"
    },
    "answer": "A",
    "explanation": "Surges during tumor handling are managed with rapidly titratable vasodilators such as phentolamine, nitroprusside or magnesium, adding a beta blocker for tachyarrhythmia only once alpha blockade is established. Giving a beta blocker first leaves alpha stimulation unopposed. Fluid is needed after tumor removal when pressure collapses, not as treatment of the surge. Deepening anesthesia helps but cannot control catecholamine release from the tumor.",
    "id": 264
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which statement about calcium channel blockers in anesthesia is correct?",
    "options": {
      "A": "Verapamil acts mainly on peripheral vessels with no effect on cardiac conduction",
      "B": "Dihydropyridines act mainly on vessels while verapamil and diltiazem affect the heart",
      "C": "Nifedipine is the drug of choice for controlling ventricular rate in atrial fibrillation",
      "D": "All calcium channel blockers are equally negatively inotropic at every clinical dose"
    },
    "answer": "B",
    "explanation": "Dihydropyridines such as amlodipine and nifedipine are relatively selective for vascular smooth muscle and produce vasodilatation with reflex tachycardia, while the rate limiting agents slow nodal conduction and depress contractility, which is why the two groups have different perioperative implications. Verapamil has strong cardiac effects. Nifedipine does not control ventricular rate. The classes differ substantially in negative inotropy.",
    "id": 265
  },
  {
    "chapter": 17,
    "domain": "pharmacology",
    "question": "Which vasoactive infusion is most appropriate for a patient with severe right ventricular failure and pulmonary hypertension?",
    "options": {
      "A": "A pure vasodilator infusion alone, since reducing systemic pressure protects the right heart",
      "B": "A large fluid load alone, since right ventricular failure always responds to more preload",
      "C": "Noradrenaline for coronary perfusion with inhaled nitric oxide to unload the right ventricle",
      "D": "A beta blocker infusion to slow the heart and allow the right ventricle to fill better"
    },
    "answer": "C",
    "explanation": "The failing right ventricle needs systemic pressure maintained so its own coronary supply is preserved, together with a reduction in pulmonary vascular resistance, which is why a systemic vasopressor is combined with a selective pulmonary vasodilator such as inhaled nitric oxide or a prostacyclin. Systemic vasodilatation alone risks right coronary ischemia. Aggressive filling distends the ventricle and worsens function. Beta blockade removes needed inotropic support.",
    "id": 266
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which gas law explains why the pressure in an oxygen cylinder falls in proportion to the amount of gas remaining?",
    "options": {
      "A": "Charles's law, since the temperature of the cylinder is the determining variable",
      "B": "Dalton's law, since the partial pressures of a mixture of gases add together",
      "C": "Henry's law, since the amount dissolved is proportional to the partial pressure",
      "D": "Boyle's law, since oxygen remains a gas throughout and pressure varies with volume"
    },
    "answer": "D",
    "explanation": "Oxygen is stored above its critical temperature and so is entirely gaseous, which means the gauge pressure is proportional to the quantity remaining and the contents can be read directly. Charles's law relates volume to temperature at fixed pressure and explains cooling effects rather than contents gauging. Dalton's law concerns mixtures. Henry's law concerns dissolved gas in a liquid and underlies blood gas physiology rather than cylinder contents.",
    "id": 267
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Why does the pressure gauge of a nitrous oxide cylinder stay near forty four bar until the cylinder is nearly empty?",
    "options": {
      "A": "The regulator holds the gauge reading constant regardless of the contents remaining",
      "B": "Liquid and vapor coexist below the critical temperature, so vapor pressure stays constant",
      "C": "Nitrous oxide is stored as a gas, so the pressure falls linearly with the contents",
      "D": "The gauge measures temperature rather than pressure and so cannot fall until empty"
    },
    "answer": "B",
    "explanation": "The critical temperature of nitrous oxide is thirty six point five degrees Celsius, above room temperature, so the cylinder contains liquid in equilibrium with vapor and the gauge reads the saturated vapor pressure, which stays constant until the last liquid has evaporated. This is why contents must be estimated by weight. The regulator reduces downstream pressure rather than fixing the gauge. Nitrous oxide is liquid rather than gaseous in the cylinder.",
    "id": 268
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which law describes the solubility of a gas in blood and underpins the concept of partial pressure driving diffusion?",
    "options": {
      "A": "Henry's law, stating that dissolved concentration is proportional to partial pressure",
      "B": "Graham's law, stating that diffusion rate is inversely proportional to molecular size",
      "C": "Fick's law, stating that flux depends on area, thickness and the concentration gradient",
      "D": "Avogadro's law, stating that equal volumes contain equal numbers of molecules"
    },
    "answer": "A",
    "explanation": "Henry's law states that at a given temperature the amount of a gas dissolved in a liquid is proportional to the partial pressure of that gas above the liquid, which is why arterial oxygen content includes a dissolved term proportional to tension. Graham's law describes the effect of molecular weight on diffusion rate. Fick's law describes flux across a membrane. Avogadro's law relates volume to the number of molecules present.",
    "id": 269
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "The Reynolds number predicts whether flow is laminar or turbulent. Which value marks the usual transition?",
    "options": {
      "A": "About two thousand, above which flow becomes increasingly turbulent in a smooth tube",
      "B": "About twenty, above which flow becomes turbulent in any tube regardless of geometry",
      "C": "About two hundred thousand, below which all clinical gas flow remains laminar",
      "D": "There is no threshold, since flow in the airway is always fully turbulent"
    },
    "answer": "A",
    "explanation": "The dimensionless number combines velocity, density, diameter and viscosity, and turbulence generally appears above about two thousand in a smooth straight tube, which is why narrow tubes, high flows and branching airways promote turbulent flow. Twenty is far too low a threshold for a smooth tube. Two hundred thousand is far above the transition. Flow in the airway is a mixture, being laminar in small peripheral airways and turbulent in the trachea.",
    "id": 270
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Why is helium and oxygen mixture useful in upper airway obstruction?",
    "options": {
      "A": "Its low viscosity reduces resistance where flow is laminar in small peripheral airways",
      "B": "Its high density increases the driving pressure available across the obstruction",
      "C": "It dissolves the obstructing tissue by a direct chemical action on the mucosa",
      "D": "Its low density reduces resistance where flow is turbulent, easing work of breathing"
    },
    "answer": "D",
    "explanation": "Turbulent flow resistance depends on gas density rather than viscosity, so replacing nitrogen with the much lighter helium reduces the pressure needed to move gas past a large airway obstruction and lowers the work of breathing while the underlying cause is treated. Helium does not have a usefully low viscosity, and laminar flow in small airways is the wrong regime. Its density is low rather than high. It has no chemical action on tissue.",
    "id": 271
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "The Venturi principle is used in oxygen masks. Which effect entrains room air?",
    "options": {
      "A": "A rise in lateral pressure at the constriction that pushes air into the mask",
      "B": "Heating of the gas at the constriction, which expands it and draws in air",
      "C": "A fall in lateral pressure as gas accelerates through a constriction in the tube",
      "D": "Electrostatic attraction between the oxygen jet and the surrounding room air"
    },
    "answer": "C",
    "explanation": "As gas speeds up through a narrowing its kinetic energy rises and its lateral pressure falls, so ambient air is drawn in through side ports in a fixed ratio, which is what makes these masks deliver a predictable inspired concentration independent of the patient's peak inspiratory flow. Lateral pressure falls rather than rises. There is no significant heating at the constriction. Electrostatic attraction plays no part.",
    "id": 272
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "A rotameter is a variable orifice flowmeter. Which flow characteristic applies at low flows near the bottom of the tube?",
    "options": {
      "A": "Turbulent flow through a short wide annulus, so density is the relevant gas property",
      "B": "Flow is independent of gas properties because the bobbin is calibrated for all gases",
      "C": "Flow is entirely determined by the temperature of the gas rather than by its physical properties",
      "D": "Laminar flow through a long narrow annulus, so viscosity is the relevant gas property"
    },
    "answer": "D",
    "explanation": "Near the bottom of the tapered tube the gap between bobbin and wall behaves as a tube whose length exceeds its diameter, so flow is laminar and viscosity governs it, whereas near the top the gap behaves as an orifice and density governs turbulent flow. Turbulent behavior applies at high flows rather than low. Rotameters must be calibrated for a specific gas. Temperature and pressure affect calibration but do not determine the flow regime.",
    "id": 273
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which principle explains the pressure measurement made by a strain gauge transducer in an arterial line?",
    "options": {
      "A": "Capacitance between two plates changes as light passes between them",
      "B": "Resistance of a wire changes with length and cross section as it is stretched",
      "C": "The Seebeck effect generates a voltage at a junction of two dissimilar metals",
      "D": "The piezoelectric effect generates ultrasound when a crystal is deformed"
    },
    "answer": "B",
    "explanation": "A strain gauge relies on the fact that stretching a conductor makes it longer and thinner, which increases its resistance, and four such gauges arranged in a Wheatstone bridge convert diaphragm movement into a measurable voltage. Capacitance changes with plate separation rather than with light. The Seebeck effect describes thermocouples used for temperature measurement. The piezoelectric effect underlies ultrasound transducers rather than arterial pressure measurement.",
    "id": 274
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "An arterial line trace shows a rapidly damped square wave test with fewer than two oscillations. What does this indicate?",
    "options": {
      "A": "An underdamped system, which overestimates systolic and underestimates diastolic pressure",
      "B": "An optimally damped system requiring no correction before clinical readings are used",
      "C": "An overdamped system, which underestimates systolic and overestimates diastolic pressure",
      "D": "A transducer zeroing error, which is corrected by opening the system to air"
    },
    "answer": "C",
    "explanation": "A flush test that settles with fewer than two oscillations indicates excessive damping from air bubbles, clot, kinks or compliant tubing, and the resulting trace narrows the pulse pressure while the mean stays reasonably accurate. An underdamped system shows many oscillations and exaggerates the pulse pressure. Optimal damping shows about two oscillations. A zeroing error shifts all values equally rather than changing the waveform shape.",
    "id": 275
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Why must the arterial transducer be leveled at the phlebostatic axis?",
    "options": {
      "A": "A ten centimeter height error changes the reading by about seven millimeters of mercury",
      "B": "The transducer will not zero correctly unless it is placed at the level of the heart",
      "C": "The natural frequency of the system depends on the height above the patient",
      "D": "The damping coefficient changes with height and cannot be corrected otherwise"
    },
    "answer": "A",
    "explanation": "The fluid column between the artery and the transducer adds or subtracts hydrostatic pressure, and since one centimeter of water is about zero point seven four millimeters of mercury a ten centimeter error shifts the reading by roughly seven millimeters, which is clinically significant in a hypotensive patient. Zeroing works at any height but references the wrong level. Natural frequency and damping depend on tubing properties rather than on height.",
    "id": 276
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which physical principle underlies the measurement of temperature by a thermistor?",
    "options": {
      "A": "The resistance of a semiconductor falls in a nonlinear way as temperature rises",
      "B": "A voltage is generated at the junction of two dissimilar metals as temperature rises",
      "C": "The wavelength of emitted infrared radiation shifts as the surface temperature rises",
      "D": "A bimetallic strip bends as the two metals expand at different rates with heat"
    },
    "answer": "A",
    "explanation": "A thermistor is a semiconductor bead whose resistance falls steeply and nonlinearly as temperature increases, giving high sensitivity in a very small probe, which is why it is used in pulmonary artery catheters and nasopharyngeal probes. A voltage generated at a junction of dissimilar metals describes a thermocouple. Infrared emission is used by tympanic thermometers. A bimetallic strip is a mechanical thermometer of historical interest only.",
    "id": 277
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "The Doppler effect is used in ultrasound to measure which quantity?",
    "options": {
      "A": "Tissue depth, from the time taken for the pulse to return to the transducer",
      "B": "Tissue density, from the amplitude of the reflected sound at each interface",
      "C": "Blood flow velocity, from the frequency shift of sound reflected from moving cells",
      "D": "Needle position, from the electrical impedance measured along the needle shaft"
    },
    "answer": "C",
    "explanation": "Sound reflected from a moving target returns at a shifted frequency proportional to the velocity component along the beam, which is why the angle of insonation matters and why an angle near ninety degrees gives no signal. Depth is derived from the time of flight of a pulse in standard imaging. Density differences determine echo amplitude and produce the gray scale image. Needle position is judged visually rather than by impedance.",
    "id": 278
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which relationship describes the resolution and penetration trade off in ultrasound imaging?",
    "options": {
      "A": "Higher frequency gives worse resolution but greater depth of tissue penetration",
      "B": "Higher frequency gives better resolution but less depth of tissue penetration",
      "C": "Frequency has no effect on either resolution or penetration in soft tissue",
      "D": "Lower frequency gives both better resolution and greater penetration together"
    },
    "answer": "B",
    "explanation": "Shorter wavelengths resolve smaller structures but are attenuated more rapidly, so a high frequency linear probe is chosen for superficial nerve blocks and vascular access while a low frequency curved probe is needed for deep abdominal or cardiac imaging. Claiming that a higher frequency gives worse resolution and greater penetration reverses the relationship. Frequency is the central determinant of both properties. No frequency offers the best of both, which is precisely why probes are chosen for the task.",
    "id": 279
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which measurement principle is used by the infrared analyzer for carbon dioxide in the breathing system?",
    "options": {
      "A": "Paramagnetic attraction of the sample into a strong alternating magnetic field",
      "B": "Change in the resonant frequency of a quartz crystal coated with silicone oil",
      "C": "Measurement of thermal conductivity between two heated platinum wire filaments",
      "D": "Absorption of infrared light at about four point three micrometers by the gas sample"
    },
    "answer": "D",
    "explanation": "Molecules with two or more dissimilar atoms absorb infrared radiation at characteristic wavelengths, and carbon dioxide absorbs strongly near four point three micrometers, which is the basis of both mainstream and sidestream capnography. Paramagnetic analysis measures oxygen, which is unusual in being paramagnetic. A coated quartz crystal was used to measure volatile agents. Thermal conductivity is a laboratory technique rather than a breathing system monitor.",
    "id": 280
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Why can nitrous oxide interfere with infrared carbon dioxide measurement, and how is this corrected?",
    "options": {
      "A": "Collision broadening widens the absorption band, corrected by measuring and compensating",
      "B": "Nitrous oxide absorbs at exactly the same wavelength, corrected by removing it from the sample",
      "C": "Nitrous oxide is paramagnetic, corrected by shielding the analyzer from magnetic fields",
      "D": "Nitrous oxide condenses in the sampling line, corrected by heating the line to body temperature"
    },
    "answer": "A",
    "explanation": "Collisions between nitrous oxide and carbon dioxide molecules broaden the absorption peak and cause an overestimate, so modern analyzers measure nitrous oxide separately and apply a correction. The two gases absorb at different peak wavelengths rather than the same one, and nitrous oxide is not removed from the sample. Oxygen rather than nitrous oxide is paramagnetic. Water vapor rather than nitrous oxide is the condensation problem in sampling lines.",
    "id": 281
  },
  {
    "chapter": 18,
    "domain": "physics_equipment",
    "question": "Which statement about the SI unit of pressure and its clinical conversions is correct?",
    "options": {
      "A": "One kilopascal is about one millimeter of mercury and about one centimeter of water",
      "B": "One kilopascal is about seven point five millimeters of mercury and about ten centimeters of water",
      "C": "One millimeter of mercury is about thirteen centimeters of water in a manometer",
      "D": "One atmosphere is about ten kilopascals and about seven hundred sixty centimeters of water"
    },
    "answer": "B",
    "explanation": "The pascal is the SI unit and one kilopascal equals about seven point five millimeters of mercury or a little over ten centimeters of water, which is why an airway pressure of two kilopascals is roughly twenty centimeters of water. Equating one kilopascal with one millimeter of mercury understates the conversions by nearly an order of magnitude. One millimeter of mercury is about one point three six centimeters of water. One atmosphere is about one hundred and one kilopascals.",
    "id": 282
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "A full size E oxygen cylinder reads about one hundred and thirty seven bar. Roughly what volume of gas does it contain?",
    "options": {
      "A": "About one hundred and thirty seven liters, matching the gauge reading in bar directly",
      "B": "About four thousand liters, which is the capacity of a size J cylinder instead",
      "C": "About six hundred and eighty liters, which is a little over five hours at two liters per minute",
      "D": "About sixty liters, which is why cylinders are only ever used for short transfers"
    },
    "answer": "C",
    "explanation": "A size E oxygen cylinder holds about six hundred and eighty liters when full at one hundred and thirty seven bar, so at two liters a minute it lasts a little over five hours and the contents fall in proportion to the gauge reading. The gauge in bar is not the volume in liters. Four thousand liters describes a much larger cylinder. Sixty liters would give only half an hour and understates the capacity by more than tenfold.",
    "id": 283
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "What is the purpose of the pin index safety system on a cylinder yoke?",
    "options": {
      "A": "It reduces the cylinder pressure to the machine working pressure of four bar",
      "B": "It prevents backflow of gas from the machine into an empty cylinder yoke",
      "C": "It indicates the remaining cylinder contents by the position of the index pins",
      "D": "It prevents a cylinder of the wrong gas being mounted on the machine yoke"
    },
    "answer": "D",
    "explanation": "Each medical gas has a unique arrangement of holes in the cylinder valve block matched by pins in the yoke, so a nitrous oxide cylinder cannot be fitted to an oxygen yoke, and this is a pure connection safety device. Pressure reduction is performed by a regulator. Backflow is prevented by a nonreturn valve in the yoke. Contents are shown by the pressure gauge or by weight rather than by the pin arrangement.",
    "id": 284
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "The pipeline supply to an anesthetic machine is delivered at approximately which pressure?",
    "options": {
      "A": "One hundred and thirty seven bar, the same as the pressure inside a full cylinder",
      "B": "Zero point four bar, which is why a booster pump is fitted inside the machine",
      "C": "Twenty bar, which is the international standard for all medical gas pipelines",
      "D": "Four bar, which is above the pressure supplied by a cylinder through its regulator"
    },
    "answer": "D",
    "explanation": "Pipelines deliver at about four hundred kilopascals or four bar, and cylinder regulators are set slightly lower at about three point four bar so the pipeline is used preferentially when both are connected, which is why a cylinder left open can empty unnoticed only if the pipeline fails. The full cylinder pressure would destroy the machine. Zero point four bar is far too low. Twenty bar is not a pipeline standard.",
    "id": 285
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "What does the noninterchangeable screw thread connection prevent?",
    "options": {
      "A": "Reversal of the direction of gas flow within the low pressure part of the machine",
      "B": "Delivery of a hypoxic mixture when the oxygen flowmeter is turned fully down",
      "C": "Connection of a pipeline hose to the wrong gas inlet on the anesthetic machine",
      "D": "Overfilling of a vaporizer with the wrong volatile agent during a busy list"
    },
    "answer": "C",
    "explanation": "Each pipeline hose ends in a gas specific threaded connection so that an oxygen hose cannot be screwed into a nitrous oxide inlet, complementing the color coding and the probe at the wall end. Direction of flow is controlled by nonreturn valves. Hypoxic mixtures are prevented by the oxygen and nitrous oxide linkage. Filling errors are prevented by agent specific filling devices and keyed bottle collars.",
    "id": 286
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which feature of the anesthetic machine prevents the delivery of a hypoxic gas mixture?",
    "options": {
      "A": "A mechanical or pneumatic link limiting nitrous oxide relative to the oxygen flow",
      "B": "The oxygen failure alarm, which sounds when the pipeline pressure falls below normal",
      "C": "The oxygen flush, which delivers thirty five liters a minute directly to the common outlet",
      "D": "The pressure relief valve, which opens at about forty centimeters of water pressure"
    },
    "answer": "A",
    "explanation": "A chain, gear or pneumatic linkage between the oxygen and nitrous oxide controls ensures that the oxygen concentration cannot fall below about twenty five percent, which is the specific antihypoxic protection. The oxygen failure alarm warns of supply loss and cuts nitrous oxide but does not govern the set proportions. The flush bypasses the vaporizer and can cause awareness. The relief valve protects against barotrauma.",
    "id": 287
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which sequence describes the correct arrangement of flowmeters in a modern machine, and why?",
    "options": {
      "A": "Oxygen is upstream and furthest from the outlet, so it mixes most thoroughly with other gases",
      "B": "Oxygen is downstream and nearest the outlet, so a leak upstream cannot cause hypoxia",
      "C": "The order is arbitrary because modern machines mix all gases electronically",
      "D": "Nitrous oxide is placed downstream so that it is always delivered in a known proportion"
    },
    "answer": "B",
    "explanation": "Placing the oxygen flowmeter last in the manifold means that a leak in an upstream flowmeter tube allows the other gases rather than oxygen to escape, so the mixture reaching the patient is enriched rather than made hypoxic. Placing oxygen first would allow it to be lost through a downstream leak. The order is a deliberate safety feature rather than arbitrary. Placing nitrous oxide downstream would create exactly the hazard the design avoids.",
    "id": 288
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "What is the function of a second stage regulator in the anesthetic machine?",
    "options": {
      "A": "It reduces cylinder pressure from one hundred and thirty seven bar to four bar",
      "B": "It prevents backflow of anesthetic vapor into the fresh gas pipeline supply",
      "C": "It scavenges waste gas from the expiratory limb of the breathing system",
      "D": "It holds flowmeter inlet pressure constant so flow does not vary with supply fluctuation"
    },
    "answer": "D",
    "explanation": "A second stage regulator downstream of the pipeline and cylinder supplies keeps the pressure at the flow control valves constant at about two bar, so the set flow does not drift when the supply pressure fluctuates. Reduction from cylinder pressure to pipeline pressure is the job of the first stage regulator. Backflow is prevented by nonreturn valves. Scavenging is a separate system entirely.",
    "id": 289
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "During the machine check the oxygen supply is disconnected. What should happen?",
    "options": {
      "A": "An audible alarm sounds and nitrous oxide delivery is cut off automatically",
      "B": "The nitrous oxide flow increases to maintain the total fresh gas flow rate",
      "C": "Nothing changes, since the alarm tests only the electrical supply to the machine",
      "D": "The ventilator continues at the set rate using the reserve nitrous oxide supply"
    },
    "answer": "A",
    "explanation": "The oxygen failure warning device gives an audible alarm powered by the failing oxygen supply itself and simultaneously shuts off the nitrous oxide, so the patient cannot receive a hypoxic mixture when oxygen is lost. Increasing nitrous oxide would be precisely the hazard the device prevents. The alarm is specifically a gas supply alarm rather than an electrical one. Running the ventilator on nitrous oxide would be dangerous.",
    "id": 290
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "An oxygen concentrator supplies gas to a remote hospital. Which impurity is characteristically present?",
    "options": {
      "A": "Carbon monoxide, which is produced by the compressor and requires filtration",
      "B": "Nitrous oxide, which is drawn in from the operating operating room atmosphere",
      "C": "Argon, which accumulates to a few percent because the zeolite sieve does not remove it",
      "D": "Water vapor at full saturation, which condenses in the delivery pipework"
    },
    "answer": "C",
    "explanation": "A zeolite molecular sieve adsorbs nitrogen preferentially but treats argon much like oxygen, so concentrator output is about ninety five percent oxygen with the balance mostly argon, which is clinically inert. Carbon monoxide is not a product of the process. Nitrous oxide is not drawn into the sieve in any meaningful quantity. The sieve dries the gas, so the output is dry rather than saturated.",
    "id": 291
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which color coding applies to a medical oxygen cylinder in the international standard?",
    "options": {
      "A": "A blue shoulder, which distinguishes it from the white shoulder of nitrous oxide",
      "B": "A white shoulder, which distinguishes it from the blue shoulder of nitrous oxide",
      "C": "A black shoulder, matching the black body used for medical air cylinders",
      "D": "A green shoulder, which is used for oxygen worldwide without any variation"
    },
    "answer": "B",
    "explanation": "Under the international standard the oxygen cylinder shoulder is white while nitrous oxide is blue, medical air is black and white quartered and carbon dioxide is gray, and color must never be the sole check since national schemes differ. Giving oxygen a blue shoulder and nitrous oxide a white one reverses the pairing. Black is the body color of the older oxygen cylinder rather than the shoulder. Green is the North American oxygen color rather than an international one.",
    "id": 292
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "What does the filling ratio of a nitrous oxide cylinder describe, and why does it matter?",
    "options": {
      "A": "The proportion of gas to liquid by volume, which determines how long the cylinder lasts",
      "B": "The ratio of cylinder pressure to atmospheric pressure at the moment of filling",
      "C": "The weight of liquid relative to the water capacity, limited to prevent dangerous pressure rise",
      "D": "The proportion of the cylinder wall thickness to its diameter for pressure testing"
    },
    "answer": "C",
    "explanation": "The filling ratio is the weight of nitrous oxide divided by the weight of water the cylinder could hold, kept at about zero point seven five in temperate climates and lower in hot ones, because an overfilled cylinder warmed above the critical temperature would develop a dangerous hydraulic pressure. It is a weight ratio rather than a volume ratio. It is unrelated to atmospheric pressure or to wall geometry.",
    "id": 293
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which hazard is specifically associated with using a cylinder valve that has been left with oil or grease on the thread?",
    "options": {
      "A": "The oil dissolves the valve seat and causes a slow leak over several weeks",
      "B": "The oil is aerosolized and inhaled by the patient, causing a lipoid pneumonia",
      "C": "The oil reacts chemically with nitrous oxide to produce carbon monoxide",
      "D": "Adiabatic compression on opening can ignite the contaminant in high pressure oxygen"
    },
    "answer": "D",
    "explanation": "Rapid opening of a high pressure oxygen valve compresses gas downstream adiabatically and can raise its temperature enough to ignite hydrocarbon contamination, causing a violent fire, which is why cylinders and valves must never be lubricated and are opened slowly. The failure is combustion rather than a slow chemical attack on the seat. Aerosolization into the patient is not the recognized hazard, and no carbon monoxide reaction occurs.",
    "id": 294
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "The Bodok seal is used at which point in the gas supply, and what is its purpose?",
    "options": {
      "A": "Between the vaporizer and its back bar, to prevent volatile agent leaking to atmosphere",
      "B": "Between cylinder valve and yoke, to give a gas tight seal without needing lubricant",
      "C": "Between the pipeline hose and the wall outlet, to allow a quick release connection",
      "D": "Between the breathing system and the tracheal tube, to prevent a circuit disconnection"
    },
    "answer": "B",
    "explanation": "The Bodok seal is a noncombustible washer with a metal periphery placed between the cylinder valve and the yoke, and a missing or perished seal is a common cause of an audible leak on the machine check. The vaporizer mounts by a keyed locking system rather than a Bodok seal. Wall outlets use gas specific probes. Breathing system connections use tapered fittings of standard diameter.",
    "id": 295
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which check confirms that a vaporizer is correctly seated on the back bar?",
    "options": {
      "A": "Occluding the common gas outlet with the vaporizer on should produce a pressure rise",
      "B": "Turning the vaporizer dial should change the reading on the oxygen analyzer directly",
      "C": "The vaporizer should rock freely on its mount to show the interlock is disengaged",
      "D": "Two vaporizers should be able to be switched on simultaneously without resistance"
    },
    "answer": "A",
    "explanation": "A leak test performed with each vaporizer turned on in turn detects a poorly seated unit or a perished seal, since a correctly mounted vaporizer holds pressure when the outlet is occluded. The oxygen analyzer measures oxygen rather than volatile agent. A vaporizer that rocks on its mount is not seated properly. The interlock exists precisely to stop two vaporizers being open at once.",
    "id": 296
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which arrangement is used to store liquid oxygen for a large hospital, and at what temperature?",
    "options": {
      "A": "A pressurized cylinder manifold holding gaseous oxygen at ambient room temperature",
      "B": "A zeolite sieve bed regenerating continuously at about four degrees Celsius",
      "C": "An underground reservoir of oxygen dissolved in water under high pressure",
      "D": "A vacuum insulated evaporator holding liquid oxygen at about minus one hundred and sixty degrees"
    },
    "answer": "D",
    "explanation": "Large hospitals store oxygen as a liquid in a vacuum insulated evaporator at roughly minus one hundred and sixty to minus one hundred and eighty degrees Celsius and about seven bar, drawing off vapor as demand requires, with a cylinder manifold as backup. A cylinder manifold is the backup rather than the main store. A zeolite bed describes a concentrator. Storing oxygen dissolved in water is not a practical method.",
    "id": 297
  },
  {
    "chapter": 19,
    "domain": "physics_equipment",
    "question": "Which single action is the most important first response to a suspected pipeline oxygen supply failure during anesthesia?",
    "options": {
      "A": "Open the emergency oxygen cylinder and disconnect the pipeline hose from the machine",
      "B": "Increase the fresh gas flow on the flowmeters to compensate for the falling pressure",
      "C": "Switch to the ventilator standby mode and continue the case while help is called",
      "D": "Reduce the inspired oxygen concentration to conserve the remaining pipeline supply"
    },
    "answer": "A",
    "explanation": "The cylinder must be opened and the pipeline disconnected, because a crossed or contaminated pipeline will continue to deliver the wrong gas at four bar and will override the cylinder supply until the hose is removed. Increasing flow from a failed supply achieves nothing. Continuing on the ventilator without securing a gas supply is unsafe. Reducing the inspired concentration does not address a supply that may be delivering the wrong gas.",
    "id": 298
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "A variable bypass vaporizer splits the fresh gas flow. Which principle sets the delivered concentration?",
    "options": {
      "A": "The temperature of the liquid agent alone, with the dial acting only as an on and off switch",
      "B": "The total fresh gas flow, so the dial setting is meaningless below four liters a minute",
      "C": "The proportion diverted through the vaporizing chamber, set by the concentration dial",
      "D": "The saturated vapor pressure of the carrier gas rather than that of the volatile agent"
    },
    "answer": "C",
    "explanation": "Gas entering the vaporizer divides into a bypass stream and a stream that passes over the agent and leaves fully saturated, and the dial sets the ratio between them so the two recombine at the chosen concentration. Temperature affects saturated vapor pressure and is compensated for, but it does not set the dial value. Modern vaporizers are flow compensated across a wide range. It is the agent, not the carrier gas, whose vapor pressure matters.",
    "id": 299
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "How does a modern vaporizer compensate for the cooling that occurs as the agent evaporates?",
    "options": {
      "A": "An electrical heater holds the liquid at a constant thirty nine degrees Celsius",
      "B": "A bimetallic strip or bellows alters the bypass ratio as the temperature changes",
      "C": "A pressure relief valve vents excess vapor once the chamber becomes too cold",
      "D": "The operator is expected to raise the dial setting manually as the case proceeds"
    },
    "answer": "B",
    "explanation": "Evaporation removes latent heat and would reduce output, so a temperature sensitive valve made of a bimetallic strip or a gas filled bellows opens the vaporizing chamber further as the agent cools, alongside a copper or steel body with a high thermal capacity. Electrical heating to thirty nine degrees describes the desflurane vaporizer, which works on a different principle. There is no venting valve for this purpose, and manual correction is not required.",
    "id": 300
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "What is the pumping effect in a vaporizer, and when does it matter?",
    "options": {
      "A": "Back pressure from positive pressure ventilation pushes gas back and raises delivered output",
      "B": "Forward pressure from the flowmeters draws liquid agent into the bypass channel directly",
      "C": "Gravity draws liquid into the outlet whenever the machine is tilted more than ten degrees",
      "D": "The reservoir bag pumps room air into the vaporizing chamber during spontaneous breathing"
    },
    "answer": "A",
    "explanation": "Intermittent back pressure during positive pressure ventilation or use of the oxygen flush forces gas retrograde into the vaporizing chamber, and when the pressure falls that saturated gas rejoins the stream, raising output above the dial setting, which is why a long inlet tube or a one way valve is fitted. Liquid is not drawn into the bypass by forward pressure. Tipping causes a different fault, and the reservoir bag does not feed the chamber.",
    "id": 301
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Soda lime absorbs carbon dioxide by which sequence of chemical reactions?",
    "options": {
      "A": "Carbon dioxide binds directly to solid calcium metal to form calcium carbide and oxygen",
      "B": "Carbon dioxide plus water gives carbonic acid, which is neutralized by hydroxides to a carbonate",
      "C": "Carbon dioxide is adsorbed physically onto the granule surface with no chemical change",
      "D": "Carbon dioxide is reduced to carbon monoxide, which is then vented through the scavenging system"
    },
    "answer": "B",
    "explanation": "Carbon dioxide dissolves in the water on the granule surface to form carbonic acid, which reacts with sodium and potassium hydroxide and then with calcium hydroxide to give calcium carbonate, water and heat, which is why the canister becomes warm and moist in use. There is no calcium metal involved. The process is chemical rather than physical adsorption. Carbon monoxide is an unwanted side reaction with dry absorbent, not the intended path.",
    "id": 302
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which observation most reliably indicates that a carbon dioxide absorber is exhausted?",
    "options": {
      "A": "The color indicator turning purple, which is permanent once the granules are spent",
      "B": "The canister becoming warm to the touch during the first thirty minutes of use",
      "C": "The reservoir bag emptying more slowly than usual between mechanical breaths",
      "D": "Inspired carbon dioxide rising above zero on the capnograph trace during the case"
    },
    "answer": "D",
    "explanation": "A baseline that lifts off zero means the patient is rebreathing carbon dioxide, and this is the definitive sign because it measures the thing the absorber exists to prevent. The color change is useful but unreliable, since indicator regenerates after a rest period and a canister can look fresh while being spent. Warmth indicates the reaction is working rather than failing. Bag behavior reflects fresh gas flow and leaks rather than absorber capacity.",
    "id": 303
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Why have many centers replaced soda lime with a calcium hydroxide based absorbent?",
    "options": {
      "A": "It absorbs about three times more carbon dioxide per kilogram than soda lime does",
      "B": "It requires no water content, so it can be stored indefinitely without any degradation",
      "C": "It lacks strong alkali, so it produces little compound A and almost no carbon monoxide",
      "D": "It changes color more slowly, which allows a canister to be used for several weeks"
    },
    "answer": "C",
    "explanation": "Removing the sodium and potassium hydroxide removes the chemistry that degrades sevoflurane to compound A and desflurane to carbon monoxide, at the cost of a somewhat lower absorptive capacity. Its capacity is lower rather than three times greater. It still depends on water content for the reaction to proceed. A slower color change would be a disadvantage, since the indicator is a safety signal rather than a nuisance.",
    "id": 304
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "In the Mapleson classification, which system is most efficient for spontaneous ventilation and why?",
    "options": {
      "A": "The Mapleson A, because the expiratory valve vents alveolar gas and preserves fresh gas",
      "B": "The Mapleson D, because the fresh gas enters at the patient end and washes out dead space",
      "C": "The Mapleson C, because its short length minimises the compressible volume in the circuit",
      "D": "The Mapleson E, because the absence of any valve removes all resistance to expiration"
    },
    "answer": "A",
    "explanation": "In the Mapleson A the fresh gas enters at the bag end and the valve sits near the patient, so during a spontaneous breath the dead space gas is returned to the tubing and the alveolar gas is vented, allowing a fresh gas flow of about one alveolar minute volume. The Mapleson D and its Bain modification are the efficient choice for controlled ventilation instead. The Mapleson C is a rescue and transfer system. The Mapleson E has no bag for controlled ventilation.",
    "id": 305
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which fresh gas flow is required to prevent rebreathing in a Mapleson D system during controlled ventilation?",
    "options": {
      "A": "About two to three times the patient's minute volume, the same requirement as in a Mapleson A",
      "B": "A fixed three hundred milliliters per minute regardless of the patient's size or minute volume",
      "C": "About seventy milliliters per kilogram per minute, roughly one to one and a half times minute volume",
      "D": "Ten liters per minute in every adult, since the system cannot be run at any lower flow"
    },
    "answer": "C",
    "explanation": "During controlled ventilation the Mapleson D is the efficient configuration and needs roughly seventy milliliters per kilogram per minute, which is about one to one and a half times minute volume, whereas it needs two to three times that during spontaneous breathing. The higher requirement belongs to spontaneous use, and the Mapleson A has the opposite pattern. A fixed flow ignoring patient size cannot work. Ten liters is wasteful rather than necessary.",
    "id": 306
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "What is the main advantage of the coaxial Bain circuit over a standard Mapleson D?",
    "options": {
      "A": "It requires no fresh gas at all because expired gas is fully recycled within the tubing",
      "B": "The inner fresh gas tube is warmed by surrounding expired gas, and scavenging is simpler",
      "C": "It eliminates the need for an adjustable pressure limiting valve during controlled ventilation",
      "D": "It converts automatically into a Mapleson A configuration when the patient breathes spontaneously"
    },
    "answer": "B",
    "explanation": "The Bain places the fresh gas tube inside the expiratory limb, so incoming gas is warmed by the surrounding expired gas, the assembly is lighter and tidier and waste gas leaves at the machine end where scavenging is easy. It still requires a full fresh gas flow. It retains an adjustable pressure limiting valve. It does not change its configuration, and its efficiency during spontaneous breathing remains poor.",
    "id": 307
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "A disconnected inner tube in a Bain circuit produces which clinical picture?",
    "options": {
      "A": "A sudden fall in airway pressure with no change in the measured carbon dioxide at all",
      "B": "Immediate delivery of a hypoxic mixture because the oxygen supply is interrupted",
      "C": "Complete circuit obstruction with a rapid rise in peak inspiratory pressure to the alarm limit",
      "D": "A large increase in dead space with rising end tidal carbon dioxide despite adequate ventilation"
    },
    "answer": "D",
    "explanation": "If the inner tube detaches at the machine end, fresh gas is delivered into the outer expiratory limb instead of at the patient, so the whole circuit becomes dead space and carbon dioxide climbs despite what looks like adequate minute ventilation, which is why the Pethick test is performed before use. Airway pressure is not the primary change. Oxygen delivery continues, so hypoxia is not immediate. Nothing obstructs, so pressure does not rise.",
    "id": 308
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which statement about heat and moisture exchange filters is correct?",
    "options": {
      "A": "They actively heat and humidify inspired gas using an electrical element in the housing",
      "B": "They remove all bacteria and viruses with complete reliability under every condition",
      "C": "They have no dead space, so they can be used unchanged in neonates and small infants",
      "D": "They conserve heat and humidity from expired gas and add resistance and dead space"
    },
    "answer": "D",
    "explanation": "A heat and moisture exchanger captures water vapor and warmth from the expired breath and returns them on the next inspiration, which is passive and effective, but it adds both resistance and apparatus dead space that matter in small patients and in those with limited reserve. It contains no heating element. Filtration reduces but does not eliminate microbial transfer. Dead space is precisely why a pediatric version exists.",
    "id": 309
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which problem arises when a circle system is run at very low fresh gas flows?",
    "options": {
      "A": "The delivered oxygen and agent concentrations drift away from the dial and flowmeter settings",
      "B": "Carbon dioxide absorption stops entirely because the granules no longer receive enough gas",
      "C": "Airway pressure rises steadily because the reservoir bag cannot empty at low flows",
      "D": "The unidirectional valves reverse, so the patient rebreathes from the inspiratory limb"
    },
    "answer": "A",
    "explanation": "At low flows most of the inspired gas is recirculated, so what the patient receives is determined by uptake as much as by the settings, and both an oxygen analyzer and an agent analyzer become essential rather than optional. Absorption continues and in fact becomes more important at low flows. Airway pressure depends on the pressure limiting valve and ventilator rather than on flow. The valves do not reverse.",
    "id": 310
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Why is nitrogen accumulation a concern during a closed circuit anesthetic?",
    "options": {
      "A": "Nitrogen reacts with the absorbent to produce nitric oxide and nitrogen dioxide",
      "B": "Nitrogen is metabolized to nitrous oxide, which deepens anesthesia unpredictably",
      "C": "Nitrogen washed out of the patient is not absorbed and dilutes oxygen and agent over time",
      "D": "Nitrogen condenses in the expiratory limb and obstructs the unidirectional valve"
    },
    "answer": "C",
    "explanation": "Nitrogen leaving the patient's tissues and any that leaks in is neither absorbed nor taken up, so in a truly closed system it accumulates and progressively dilutes the oxygen and volatile agent, which is why the circuit is flushed periodically and why an oxygen analyzer is mandatory. It does not react with the absorbent. Nitrogen is not metabolized to nitrous oxide. It does not condense at circuit temperatures.",
    "id": 311
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "What is the function of the adjustable pressure limiting valve in a breathing system?",
    "options": {
      "A": "It delivers a fixed tidal volume to the patient independent of the operator's hand",
      "B": "It vents excess gas to the scavenging system and sets the pressure during manual ventilation",
      "C": "It prevents backflow of expired gas into the fresh gas supply from the machine",
      "D": "It measures the concentration of volatile agent leaving the vaporizer back bar"
    },
    "answer": "B",
    "explanation": "The valve is a spring loaded relief that allows surplus gas to escape into the scavenging system, and partly closing it lets the operator build pressure in the bag for manual ventilation, which is why leaving it closed is a recognized cause of barotrauma. It does not set a tidal volume. Backflow is prevented by unidirectional valves. Agent concentration is measured by the gas analyzer.",
    "id": 312
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which feature of the circle system explains why a change in vaporizer setting acts slowly at low flow?",
    "options": {
      "A": "The large system volume must be washed in, so the time constant of the circuit is long",
      "B": "The absorbent chemically binds volatile agent until the granules become fully saturated",
      "C": "The unidirectional valves open only once the pressure gradient exceeds five centimeters of water",
      "D": "The reservoir bag stores liquid agent that must evaporate before the change takes effect"
    },
    "answer": "A",
    "explanation": "The circuit, the bag and the absorber hold several liters, and at a low fresh gas flow it takes many minutes for a new concentration to replace what is already circulating, so the delivered concentration lags the dial. The absorbent does adsorb a small amount of agent but this is not the main cause. The valves open with minimal pressure. No liquid agent is stored in the bag.",
    "id": 313
  },
  {
    "chapter": 20,
    "domain": "physics_equipment",
    "question": "Which check should be performed on the breathing system before every anesthetic?",
    "options": {
      "A": "A visual inspection alone, since a modern circuit cannot develop an internal fault",
      "B": "A check of the absorbent color only, since this is the sole failure mode of the system",
      "C": "A leak test with the system occluded and a two bag test of both unidirectional valves",
      "D": "A measurement of the oxygen concentration at the wall outlet rather than at the patient end"
    },
    "answer": "C",
    "explanation": "The recommended check pressurises the occluded system to confirm it holds, then uses a second bag at the patient end to prove that both unidirectional valves move correctly and that gas travels in one direction, which is the only way to detect an incompetent valve. Visual inspection cannot see an internal valve fault. Absorbent color is one item among many. Oxygen must be confirmed where the patient receives it.",
    "id": 314
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "In volume controlled ventilation, which pressure best reflects alveolar distending pressure?",
    "options": {
      "A": "Peak inspiratory pressure measured at the moment flow is greatest in the circuit",
      "B": "Mean airway pressure averaged across the whole respiratory cycle in the tubing",
      "C": "Positive end expiratory pressure measured at the very end of the expiratory phase",
      "D": "Plateau pressure measured during an inspiratory pause with no gas flowing"
    },
    "answer": "D",
    "explanation": "With flow stopped the resistive component disappears, so the pressure that remains reflects the elastic recoil of the lung and chest wall and is the value used to judge overdistension and to calculate driving pressure. Peak pressure includes airway resistance and rises with a kinked tube or bronchospasm without any change in alveolar pressure. Mean airway pressure relates to oxygenation and hemodynamics. End expiratory pressure is the baseline rather than the distending pressure.",
    "id": 315
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Peak pressure rises sharply while plateau pressure stays unchanged. What does this indicate?",
    "options": {
      "A": "A fall in compliance, such as pulmonary edema, pneumothorax or abdominal insufflation",
      "B": "An increase in airway resistance, such as bronchospasm, secretions or a kinked tube",
      "C": "A leak in the breathing circuit allowing tidal volume to escape before reaching the lung",
      "D": "An increase in the set positive end expiratory pressure applied by the ventilator"
    },
    "answer": "B",
    "explanation": "The difference between peak and plateau pressure is the resistive component, so a widening gap with an unchanged plateau localises the problem to the airway or the tube rather than to the lung tissue. A fall in compliance raises both values together. A leak lowers pressures rather than raising them. Raising end expiratory pressure would lift the plateau and the baseline as well as the peak.",
    "id": 316
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which ventilator setting change is most likely to cause dynamic hyperinflation in a patient with severe airflow obstruction?",
    "options": {
      "A": "Decreasing the respiratory rate, which lengthens expiratory time and empties the lung",
      "B": "Increasing the respiratory rate, which shortens expiratory time and traps gas",
      "C": "Reducing the tidal volume, which lowers the volume that must be exhaled each breath",
      "D": "Lengthening the inspiratory pause, which allows pressure to equilibrate across the lung"
    },
    "answer": "B",
    "explanation": "A patient with long time constants needs a generous expiratory time, and raising the rate shortens it so each breath begins before the previous one has finished, stacking volume and generating intrinsic end expiratory pressure with falling blood pressure. Slowing the rate is the corrective action. A smaller tidal volume also reduces trapping. A longer pause does encroach on expiration but is a far smaller effect than rate.",
    "id": 317
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "How is intrinsic positive end expiratory pressure measured in a ventilated patient?",
    "options": {
      "A": "By an expiratory hold maneuver, which lets alveolar and circuit pressure equilibrate",
      "B": "By an inspiratory hold maneuver, which reveals the plateau pressure at end inspiration",
      "C": "By subtracting the peak pressure from the plateau pressure at the same tidal volume",
      "D": "By reading the pressure displayed at end expiration during normal cycling of the ventilator"
    },
    "answer": "A",
    "explanation": "Occluding the expiratory limb at the end of expiration stops flow and allows the trapped alveolar pressure to appear on the manometer, which is the only way to see it. An inspiratory hold gives the plateau pressure and says nothing about trapping. The peak to plateau difference measures resistance. During normal cycling the display shows the set value, because ongoing expiratory flow keeps the trapped pressure hidden.",
    "id": 318
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which lung protective ventilation strategy is best supported for a patient with acute respiratory distress syndrome?",
    "options": {
      "A": "Tidal volume near twelve milliliters per kilogram of actual body weight with no pressure limit",
      "B": "Tidal volume set to whatever achieves a normal arterial carbon dioxide at any pressure",
      "C": "Pressure support ventilation alone regardless of the patient's respiratory effort or drive",
      "D": "Tidal volume near six milliliters per kilogram of predicted body weight with plateau below thirty"
    },
    "answer": "D",
    "explanation": "Trial evidence supports a tidal volume around six milliliters per kilogram of predicted body weight with plateau pressure held below thirty centimeters of water, accepting a raised carbon dioxide, because this reduces mortality by limiting overdistension. Twelve milliliters per kilogram of actual weight is the strategy that was shown to cause harm. Chasing a normal carbon dioxide at any pressure is precisely what permissive hypercapnia abandons. Pressure support alone does not suit every patient.",
    "id": 319
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Why is predicted rather than actual body weight used to set tidal volume?",
    "options": {
      "A": "Predicted body weight is easier to measure at the bedside than actual body weight",
      "B": "Actual body weight underestimates lung volume in every adult patient by about a third",
      "C": "Lung size tracks height and sex rather than weight, so obesity does not enlarge the lungs",
      "D": "Predicted body weight includes a correction for the compliance of the chest wall"
    },
    "answer": "C",
    "explanation": "The lungs of a heavy person are no larger than those of a lean person of the same height and sex, so setting volume from actual weight would deliver a dangerously large breath to an obese patient. Ease of measurement is not the reason, although height is indeed simple to obtain. Actual weight overestimates rather than underestimates the appropriate volume. The formula contains no chest wall compliance term.",
    "id": 320
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which statement about pressure controlled ventilation is correct?",
    "options": {
      "A": "Tidal volume varies with compliance and resistance, so it must be monitored continuously",
      "B": "Tidal volume is guaranteed regardless of any change in the patient's lung mechanics",
      "C": "Peak airway pressure varies from breath to breath as the delivered volume changes",
      "D": "It cannot be used with an uncuffed tube because a leak makes the mode unusable"
    },
    "answer": "A",
    "explanation": "The ventilator holds the set pressure and the resulting volume depends on the mechanics of that breath, so a fall in compliance or a rise in resistance quietly reduces ventilation and the alarm must be set on volume. A guaranteed volume is the property of volume controlled modes. Pressure is the controlled variable and therefore stays constant. A decelerating flow pattern actually makes this mode useful with a leaking or uncuffed tube.",
    "id": 321
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which finding suggests that a bellows ventilator has developed a leak in the breathing system?",
    "options": {
      "A": "A standing bellows that rises higher than usual and reaches the top too quickly",
      "B": "A standing bellows that fails to return fully to the top during expiration",
      "C": "A rise in peak inspiratory pressure with an unchanged expired tidal volume",
      "D": "An increase in the inspired oxygen concentration measured at the patient end"
    },
    "answer": "B",
    "explanation": "An ascending bellows fills during expiration by the returning gas, so if it does not reach the top the returning volume is less than the delivered volume and gas is escaping, which is why the ascending design is preferred over the older hanging bellows that falls under gravity and hides a disconnection. A bellows filling too quickly suggests excess fresh gas. Pressure rises with obstruction, and inspired oxygen is unrelated.",
    "id": 322
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which alarm is the most reliable detector of an esophageal intubation or a circuit disconnection?",
    "options": {
      "A": "The low airway pressure alarm, which sounds within one breath of any disconnection",
      "B": "The pulse oximeter, which falls immediately when ventilation of the lungs is lost",
      "C": "Capnography showing a sustained absence of the expired carbon dioxide waveform",
      "D": "The oxygen analyzer, which detects the fall in inspired oxygen concentration at once"
    },
    "answer": "C",
    "explanation": "A persistent flat capnograph trace after several breaths is the single most specific indicator that gas is not reaching the lungs, whether because the tube is in the esophagus or because the circuit has come apart. The low pressure alarm can be defeated by a partial disconnection that still generates pressure. The oximeter falls late, especially after preoxygenation. The oxygen analyzer measures the supply rather than delivery to the patient.",
    "id": 323
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "What is the purpose of the negative pressure relief valve in an active scavenging system?",
    "options": {
      "A": "It vents to atmosphere if the disposal line becomes blocked and pressure builds up",
      "B": "It measures the concentration of waste anesthetic gas leaving the operating operating room",
      "C": "It prevents room air being drawn into the breathing system during spontaneous ventilation",
      "D": "It admits room air if the vacuum exceeds the gas being scavenged, protecting the patient"
    },
    "answer": "D",
    "explanation": "An active system applies suction, and if that suction exceeds the volume of waste gas available it would otherwise empty the breathing system and the patient's lungs, so a valve opens to admit room air into the receiving system instead. Venting against a blockage is the job of the positive pressure relief valve, which is the paired safeguard. The valve measures nothing. The breathing system is protected from the scavenging system rather than from room air.",
    "id": 324
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which criterion is most useful in deciding that a ventilated patient is ready for a trial of extubation?",
    "options": {
      "A": "An arterial oxygen tension above two hundred while breathing an inspired fraction of one",
      "B": "A negative inspiratory force of minus five centimeters of water, showing preserved muscle strength",
      "C": "A rapid shallow breathing index below one hundred and five during a spontaneous breathing trial",
      "D": "A respiratory rate above forty with a tidal volume below two hundred milliliters"
    },
    "answer": "C",
    "explanation": "The ratio of respiratory rate to tidal volume in liters captures the rapid shallow pattern that predicts failure, and a value below about one hundred and five during a spontaneous breathing trial is the best validated single predictor of successful extubation. Oxygenation on pure oxygen says little about the work of breathing. Minus five centimeters of water is profound weakness rather than strength. A rate above forty with tiny breaths describes failure.",
    "id": 325
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which pre use machine check finding requires the machine to be taken out of service?",
    "options": {
      "A": "An absorber color change confined to the lower third of a freshly filled canister",
      "B": "A cylinder gauge reading one hundred bar rather than the full one hundred and thirty seven",
      "C": "Condensation visible inside the expiratory limb of the breathing system tubing",
      "D": "A leak that persists in the low pressure system after the vaporizers and connections are checked"
    },
    "answer": "D",
    "explanation": "An unresolved low pressure leak means the delivered mixture cannot be trusted, oxygen may be lost and operating room pollution follows, so the machine must not be used until it is repaired. Color change in part of a canister is normal use. A cylinder at one hundred bar is not full but still holds a useful reserve and can be replaced. Condensation in the expiratory limb is expected from warm humidified expired gas.",
    "id": 326
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which action should follow immediately if a ventilator fails during an anesthetic?",
    "options": {
      "A": "Switch to manual ventilation with the reservoir bag and confirm chest movement and capnography",
      "B": "Increase the fresh gas flow and wait for the ventilator to reset itself automatically",
      "C": "Disconnect the patient from the circuit entirely while the fault is investigated by a technician",
      "D": "Extubate immediately and allow the patient to breathe room air until help arrives"
    },
    "answer": "A",
    "explanation": "Taking over by hand restores ventilation at once and gives direct feedback about compliance and resistance through the bag, and a self inflating bag with oxygen is the fallback if the machine itself is at fault. Waiting for a reset leaves the patient apneic. Disconnecting the patient stops all ventilation. Extubating an anesthetized paralyzed patient removes the airway and makes the situation far more dangerous.",
    "id": 327
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "What is the recommended occupational exposure limit approach to waste anesthetic gas in the operating room?",
    "options": {
      "A": "No control is needed, since modern volatile agents have no documented occupational effects",
      "B": "Active scavenging with adequate room air changes, since chronic exposure limits are set nationally",
      "C": "Passive scavenging only, since active systems remove too much gas from the breathing system",
      "D": "Complete recirculation of operating room air, which eliminates the need for any scavenging system"
    },
    "answer": "B",
    "explanation": "Control rests on capturing waste gas at source with an active scavenging system and on ventilating the operating room with a sufficient number of air changes an hour, with national limits set for nitrous oxide and the halogenated agents. Some control is clearly required. Active systems are safe because of the relief valves that protect the breathing system. Recirculating operating room air would concentrate rather than remove the contamination.",
    "id": 328
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which mode allows a patient to trigger every breath while the ventilator supplies a set pressure above the baseline?",
    "options": {
      "A": "Pressure support ventilation, in which the patient sets the rate and the timing",
      "B": "Controlled mandatory ventilation, in which the ventilator sets the rate and the timing",
      "C": "Synchronized intermittent mandatory ventilation with no pressure support added",
      "D": "High frequency oscillatory ventilation, in which tidal volume is smaller than dead space"
    },
    "answer": "A",
    "explanation": "In pressure support the patient initiates each breath and the ventilator augments it to a preset pressure, cycling to expiration when inspiratory flow falls to a set fraction of its peak, so rate and inspiratory time belong to the patient. Controlled ventilation delivers breaths regardless of effort. Synchronized intermittent mandatory ventilation gives mandatory breaths between unsupported spontaneous ones. Oscillatory ventilation is an entirely different principle.",
    "id": 329
  },
  {
    "chapter": 21,
    "domain": "physics_equipment",
    "question": "Which physiological consequence of positive pressure ventilation most often causes hypotension at induction?",
    "options": {
      "A": "Raised intrathoracic pressure increases venous return and overloads the right ventricle",
      "B": "Raised intrathoracic pressure reduces venous return and therefore right ventricular filling",
      "C": "Positive pressure directly depresses myocardial contractility through a vagal reflex",
      "D": "Positive pressure raises systemic vascular resistance and increases left ventricular work"
    },
    "answer": "B",
    "explanation": "Inflating the chest with positive pressure raises the pressure surrounding the great veins and right atrium, which narrows the gradient driving blood back to the heart, and in a patient who is already vasodilated by induction agents the fall in output can be marked. Venous return falls rather than rises. There is no direct vagal depression of contractility. Systemic vascular resistance is not raised by ventilation.",
    "id": 330
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "What distinguishes microshock from macroshock, and what current can cause it?",
    "options": {
      "A": "Current across intact skin, where about one hundred microamps causes a painful sensation",
      "B": "Current through the skin exceeding one ampere, which produces severe thermal burns",
      "C": "Current delivered straight to the myocardium, where about one hundred microamps can fibrillate",
      "D": "Current delivered to the myocardium, where at least one hundred milliamps is required"
    },
    "answer": "C",
    "explanation": "Skin resistance normally limits current, but a pacing wire, a saline filled catheter or a central line bypasses it and delivers current straight to the heart, where as little as one hundred microamps can cause ventricular fibrillation, far below anything the patient could feel. Current across intact skin at that level is imperceptible. Currents above an ampere cause burns but describe gross macroshock. A hundred milliamps at the heart is a thousandfold overstatement of the threshold.",
    "id": 331
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "What does a line isolation monitor actually indicate when it alarms?",
    "options": {
      "A": "That a lethal current is already flowing through the patient and must be stopped",
      "B": "That the power supply has failed entirely and the operating room must be evacuated",
      "C": "That the earth leakage circuit breaker has tripped and cut power to the room",
      "D": "That a first fault has occurred and the supply is no longer isolated from earth"
    },
    "answer": "D",
    "explanation": "An isolated supply tolerates a single fault without interrupting power, and the monitor warns that this first fault has happened so the offending equipment can be found and removed before a second fault creates a complete circuit. It does not mean current is flowing through anyone. Power is still available, which is the whole point of isolation. It is a warning device rather than a breaker, so nothing has been disconnected.",
    "id": 332
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which classification describes equipment safe for direct cardiac connection?",
    "options": {
      "A": "Type B, which is suitable for external use only and permits the highest leakage current",
      "B": "Type BF, which is floating but not approved for any intracardiac application",
      "C": "Class two, which relies on double insulation rather than an earth connection",
      "D": "Type CF, which has the lowest permitted leakage current and is defibrillator protected"
    },
    "answer": "D",
    "explanation": "The cardiac float designation permits the smallest leakage current, has a fully floating isolated applied part, and is the only category approved for direct connection to the heart. Type B has an earthed applied part and the highest permitted leakage. Type BF is floating and safer than B but is intended for skin contact rather than intracardiac use. Class two describes the method of protection against mains contact rather than the applied part.",
    "id": 333
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which combination completes the fire triad in the operating operating room, and who typically controls each part?",
    "options": {
      "A": "Oxidiser from anesthesia, ignition from surgery and fuel from drapes and preparation solution",
      "B": "Oxidiser from surgery, ignition from anesthesia and fuel from the electrical supply",
      "C": "Oxidiser from the drapes, ignition from the patient and fuel from the anesthetic machine",
      "D": "All three are controlled by the surgeon, so the anesthetist has no role in fire prevention"
    },
    "answer": "A",
    "explanation": "The anesthetist supplies the oxidizing atmosphere of oxygen and nitrous oxide, the surgeon supplies the ignition source through diathermy or laser, and the fuel comes from drapes, alcohol based skin preparation, hair and tubing, so preventing fire requires all three to communicate. Making surgery the oxidiser and anesthesia the ignition source swaps the two roles. Drapes are fuel rather than oxidiser. Fire prevention is explicitly a shared responsibility.",
    "id": 334
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which precaution most reduces the risk of an airway fire during tracheostomy or laser airway surgery?",
    "options": {
      "A": "Increase inspired oxygen to one so the patient tolerates a longer period of apnea",
      "B": "Use a standard polyvinyl chloride tube, which is not flammable in an oxygen atmosphere",
      "C": "Reduce inspired oxygen to the lowest tolerated and avoid nitrous oxide before diathermy",
      "D": "Fill the tracheal tube cuff with air so that a puncture is immediately obvious"
    },
    "answer": "C",
    "explanation": "Both oxygen and nitrous oxide support combustion, so the concentration must be cut to the lowest that keeps the patient safe and a pause allowed before the surgeon activates any energy device, alongside a laser resistant tube and saline soaked swabs. Raising the oxygen concentration creates the very atmosphere that turns a spark into a fire. Standard tubes burn readily in oxygen. The cuff is filled with saline, often dyed, so a puncture extinguishes rather than feeds the fire.",
    "id": 335
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "An airway fire occurs during surgery. What is the correct first action?",
    "options": {
      "A": "Increase oxygen flow to keep the patient oxygenated while the fire is extinguished",
      "B": "Stop the gases, remove the tracheal tube and flood the field with saline",
      "C": "Leave the tube in place and continue ventilation until the surgeon controls the flames",
      "D": "Extubate and immediately reintubate before any inspection of the airway is performed"
    },
    "answer": "B",
    "explanation": "The immediate steps are to stop the flow of gases feeding the fire, remove the burning tube, pour saline into the field and only then reestablish ventilation, inspect the airway with a bronchoscope and plan for the burn injury. Increasing oxygen accelerates the fire. Continuing to ventilate through a burning tube drives flame and hot gas into the lungs. Reintubating without inspecting the airway misses the injury that determines management.",
    "id": 336
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which diathermy arrangement carries the greater risk of an alternative site burn, and why?",
    "options": {
      "A": "Bipolar, because current passes between the two tips of the surgical forceps only",
      "B": "Bipolar, because the return plate must carry the whole current back to the generator",
      "C": "Monopolar, because current must travel through the patient to a return electrode",
      "D": "Monopolar, because the current is confined to the tissue held between two electrodes"
    },
    "answer": "C",
    "explanation": "In monopolar diathermy the current spreads through the body to a large return plate, so a poorly applied plate, a small contact area or an alternative earth path can concentrate current and burn the skin somewhere unexpected. Bipolar diathermy confines the current between the two tips, which is why it is preferred near a pacemaker or on an extremity. The remaining two descriptions swap the mechanisms of the two systems.",
    "id": 337
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "A patient with an implanted cardioverter defibrillator is listed for abdominal surgery with monopolar diathermy. What should be arranged?",
    "options": {
      "A": "Leave the device fully active, since diathermy cannot be interpreted as a shockable rhythm",
      "B": "Deactivate the antitachycardia therapy with external pads applied and monitoring in place",
      "C": "Remove the device before surgery and reimplant it once the abdomen has healed",
      "D": "Apply a magnet over the device permanently, which reprogrammes it back to factory settings"
    },
    "answer": "B",
    "explanation": "Diathermy interference can be misread as ventricular fibrillation and provoke an inappropriate shock, so the shock function is suspended after discussion with the cardiac physiologist, external defibrillation pads are placed and the rhythm is monitored throughout, with the device reactivated before the patient leaves monitored care. Leaving it active risks an unnecessary shock. Explantation is disproportionate. A magnet suspends therapy temporarily rather than reprogramming the device.",
    "id": 338
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which laser hazard requires specific eye protection for both patient and staff?",
    "options": {
      "A": "Reflected beam injury, since wavelength determines whether the cornea or the retina is damaged",
      "B": "Ultraviolet radiation, which is the principal emission of every surgical laser in use",
      "C": "Ionizing radiation, which requires lead glasses identical to those used in radiology",
      "D": "Magnetic field exposure, which distorts vision temporarily during device activation"
    },
    "answer": "A",
    "explanation": "A beam reflected from an instrument can injure an eye across the room, and because absorption depends on wavelength the carbon dioxide laser damages the cornea while the neodymium laser reaches the retina, so goggles must match the specific laser in use and the patient's eyes are taped and covered. Surgical lasers are not principally ultraviolet emitters. They produce no ionizing radiation and no magnetic field.",
    "id": 339
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "What is the principal occupational hazard of surgical smoke plume?",
    "options": {
      "A": "Thermal burn to the upper airway of operating room staff standing close to the field",
      "B": "Ionizing radiation released as tissue protein is vaporized by the energy device",
      "C": "Explosion risk from methane generated when bowel tissue is cauterized in air",
      "D": "Inhalation of fine particulate with viable viral fragments and chemical irritants"
    },
    "answer": "D",
    "explanation": "Plume contains respirable particles, chemical products of combustion and, in some circumstances, viable viral material, which is why smoke evacuation at source and appropriate masks are recommended. The plume cools within centimeters and does not burn staff at a distance. No ionizing radiation is produced. Bowel gas explosion is a documented but rare intraluminal event rather than the occupational hazard of the plume.",
    "id": 340
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which patient in the magnetic resonance environment presents the greatest immediate risk?",
    "options": {
      "A": "One with a titanium hip replacement, which heats to a dangerous temperature within minutes",
      "B": "One brought in on a standard ferromagnetic trolley, which becomes a projectile in the field",
      "C": "One receiving a volatile anesthetic, which is degraded by the radiofrequency pulses",
      "D": "One wearing a cotton gown, which generates static electricity in the strong field"
    },
    "answer": "B",
    "explanation": "The static field is always on, and any ferromagnetic object brought through the door accelerates toward the bore and can kill, which is why equipment must be certified and the zones strictly controlled. Titanium is not ferromagnetic and modern joint replacements are generally safe. Volatile agents are not degraded by radiofrequency pulses. Cotton generates no meaningful hazard in the field.",
    "id": 341
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which additional hazard applies to monitoring cables in the magnetic resonance scanner?",
    "options": {
      "A": "A cable carries the static magnetic field to the patient and causes muscle contraction",
      "B": "A cable blocks the radiofrequency pulse and produces a false reading of asystole",
      "C": "A looped conductive cable can heat and burn the skin through induced currents",
      "D": "A cable becomes permanently magnetized and cannot be used outside the scanner again"
    },
    "answer": "C",
    "explanation": "Radiofrequency energy induces current in a conducting loop, so a coiled electrocardiogram lead or pulse oximeter cable in contact with skin can reach burning temperatures, which is why cables are laid straight, insulated from the patient and kept as short as possible. A cable does not conduct a magnetic field. Signal artefact is common but does not mimic asystole in this way. Cables do not become permanently magnetized.",
    "id": 342
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which infection control measure most reduces the risk of transmission through the anesthetic breathing system?",
    "options": {
      "A": "A high efficiency filter at the patient end with single use circuits changed per local policy",
      "B": "Wiping the outside of the tubing with alcohol between cases while reusing the same circuit",
      "C": "Raising the fresh gas flow to ten liters a minute between cases to flush the circuit clean",
      "D": "Replacing the carbon dioxide absorbent between every case, which sterilises the whole system"
    },
    "answer": "A",
    "explanation": "A filter placed between the patient and the circuit is the barrier that protects the system, and it is combined with single use components and a circuit change interval set by local policy. Wiping the outside does nothing to the contaminated inside. Flushing with fresh gas does not remove organisms adherent to tubing surfaces. Changing absorbent addresses carbon dioxide capacity and does not sterilize anything.",
    "id": 343
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "A patient reports a latex allergy. Which scheduling and preparation approach is appropriate?",
    "options": {
      "A": "Last case on the list, so that other patients are not exposed to the allergen first",
      "B": "Any position on the list, since airborne latex protein is not a recognized exposure route",
      "C": "Routine premedication with corticosteroid and antihistamine instead of avoiding latex",
      "D": "First case on the list in an operating room cleared of latex, with latex free equipment prepared"
    },
    "answer": "D",
    "explanation": "Latex protein bound to glove powder becomes airborne and settles, so the patient is placed first on a list in an operating room that has been cleaned and left undisturbed, with every item on the trolley confirmed latex free. Placing the patient last exposes them to a whole day of accumulated airborne allergen. The airborne route is precisely why scheduling matters. Pretreatment with drugs does not reliably prevent anaphylaxis and is not a substitute for avoidance.",
    "id": 344
  },
  {
    "chapter": 22,
    "domain": "physics_equipment",
    "question": "Which operating room design feature most reduces airborne contamination during joint replacement surgery?",
    "options": {
      "A": "Negative pressure ventilation drawing air into the operating room from the surrounding corridor",
      "B": "Recirculating air conditioning without filtration to maintain a constant temperature",
      "C": "Laminar flow ventilation delivering filtered air downward over the operative field",
      "D": "Opening the operating room doors regularly to increase the total number of air changes"
    },
    "answer": "C",
    "explanation": "Unidirectional filtered airflow moving down over the wound sweeps particles away from the field and is used for prosthetic joint surgery where an implant infection is catastrophic. Negative pressure is used for infectious isolation and would draw contamination in. Recirculating unfiltered air redistributes particles. Opening doors disrupts the pressure gradient and the airflow pattern and increases rather than reduces contamination.",
    "id": 345
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "A pulse oximeter distinguishes oxygenated from deoxygenated hemoglobin using which wavelengths?",
    "options": {
      "A": "Four hundred and thirty nanometers in the violet and five hundred and forty in the green",
      "B": "Six hundred and sixty nanometers in the red and nine hundred and forty in the infrared",
      "C": "Four point three micrometers in the infrared and two point five in the near infrared",
      "D": "Eight hundred nanometers alone, which is the isosbestic point of the two forms"
    },
    "answer": "B",
    "explanation": "Deoxygenated hemoglobin absorbs more red light while oxygenated hemoglobin absorbs more infrared, so the ratio of absorbances at six hundred and sixty and nine hundred and forty nanometers is calibrated against measured saturation. Violet and green wavelengths are not used. Four point three micrometers is the carbon dioxide absorption band. The isosbestic point near eight hundred nanometers is where the two forms absorb equally and therefore carries no saturation information.",
    "id": 346
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which factor causes a pulse oximeter to read falsely high?",
    "options": {
      "A": "Carboxyhemoglobin, which absorbs red light much like oxygenated hemoglobin does",
      "B": "Methylene blue, which transiently lowers the displayed reading after intravenous injection",
      "C": "Severe anemia, which lowers the reading in proportion to the fall in hemoglobin",
      "D": "Nail varnish in blue or black, which characteristically produces a falsely high value"
    },
    "answer": "A",
    "explanation": "Carbon monoxide bound to hemoglobin absorbs at six hundred and sixty nanometers in a way that closely resembles oxyhemoglobin, so the device counts it as saturated and a poisoned patient can display a normal value while being profoundly hypoxic, which is why co oximetry is needed. Methylene blue lowers the reading rather than raising it. Anemia reduces oxygen content but not measured saturation. Dark nail varnish causes falsely low readings.",
    "id": 347
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Why does the pulse oximeter become unreliable during profound hypotension or peripheral vasoconstriction?",
    "options": {
      "A": "The constant component of absorbance disappears entirely, leaving no reference measurement",
      "B": "The infrared emitter fails at low temperature and stops producing usable light output",
      "C": "Venous blood becomes more saturated than arterial blood and dominates the reading",
      "D": "The pulsatile component of absorbance becomes too small to separate from the constant signal"
    },
    "answer": "D",
    "explanation": "The device isolates arterial blood by looking only at the part of the signal that varies with each pulse, so when that pulsatile component shrinks the signal to noise ratio collapses and the reading becomes erratic or absent. The constant component from tissue and venous blood persists. The emitter does not fail at clinical temperatures. Venous saturation never exceeds arterial saturation in this situation.",
    "id": 348
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "A capnograph shows a normal waveform whose baseline has lifted above zero. What does this indicate?",
    "options": {
      "A": "Hyperventilation with an increased alveolar minute ventilation and normal circuit function",
      "B": "Esophageal intubation with gastric carbon dioxide producing a small persistent signal",
      "C": "A leak around the tracheal tube cuff allowing dilution of the expired sample",
      "D": "Rebreathing of carbon dioxide from an exhausted absorber or an incompetent valve"
    },
    "answer": "D",
    "explanation": "A baseline that does not return to zero means the patient is inhaling carbon dioxide, which points to spent absorbent, a stuck unidirectional valve or an inadequate fresh gas flow in a system that depends on it. Hyperventilation lowers the whole trace but the baseline still reaches zero. Esophageal placement gives a small irregular trace that disappears within a few breaths. A cuff leak lowers the plateau rather than lifting the baseline.",
    "id": 349
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "A capnograph shows a steeply sloping upstroke with no true plateau. Which cause fits best?",
    "options": {
      "A": "Airflow obstruction such as bronchospasm, kinking or a partly blocked tracheal tube",
      "B": "A sudden fall in cardiac output such as pulmonary embolism or cardiac arrest",
      "C": "Malignant hyperthermia, which produces a raised but otherwise normally shaped trace",
      "D": "Spontaneous respiratory effort, which produces a notch in the middle of the plateau"
    },
    "answer": "A",
    "explanation": "Uneven emptying of lung units with different time constants stretches the expiratory upstroke into a shark fin shape with no flat plateau, which is the classic obstructive pattern. A fall in cardiac output drops the height of the whole trace while its shape remains normal. Malignant hyperthermia raises the value steadily with a preserved shape. A spontaneous effort produces a curare cleft, a notch in an otherwise normal plateau.",
    "id": 350
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Why is end tidal carbon dioxide normally lower than arterial carbon dioxide, and what widens the gap?",
    "options": {
      "A": "Shunt dilutes expired gas, and the gap widens when the inspired oxygen fraction is raised",
      "B": "The analyzer is calibrated low, and the gap widens as the sampling line becomes longer",
      "C": "Alveolar dead space dilutes expired gas, and the gap widens with embolism or hypotension",
      "D": "Carbon dioxide is absorbed by the tracheal tube, and the gap widens with a larger tube"
    },
    "answer": "C",
    "explanation": "Gas from ventilated but unperfused alveoli contains no carbon dioxide and dilutes the sample, so the end tidal value sits a few millimeters of mercury below arterial, and anything that increases dead space such as pulmonary embolism, hypovolemia or high airway pressure widens the difference. Shunt affects oxygenation rather than this gradient. The analyzer is calibrated accurately. Tracheal tubes do not absorb carbon dioxide.",
    "id": 351
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which finding on capnography is the most specific single sign of return of spontaneous circulation during resuscitation?",
    "options": {
      "A": "A gradual fall in end tidal carbon dioxide toward zero over several minutes",
      "B": "An abrupt sustained rise in end tidal carbon dioxide during ongoing chest compressions",
      "C": "A flat trace at zero that persists despite continued high quality compressions",
      "D": "An irregular trace with a variable peak height during effective compressions"
    },
    "answer": "B",
    "explanation": "End tidal carbon dioxide reflects pulmonary blood flow during cardiac arrest, so a sudden sustained rise signals that the circulation has returned and allows this to be detected without stopping compressions. A falling value suggests deteriorating perfusion or fatigue of the rescuer. A persistently flat trace suggests the tube is misplaced or there is no circulation at all. Irregular peaks reflect variable compression quality rather than a returned pulse.",
    "id": 352
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which principle allows an anesthetic gas analyzer to measure oxygen, which infrared absorption cannot?",
    "options": {
      "A": "Infrared absorption at four point three micrometers, the same band used for carbon dioxide",
      "B": "Ultraviolet absorption, which is unique to the oxygen molecule at clinical concentrations",
      "C": "Mass spectrometry, which is the only method available in modern anesthetic machines",
      "D": "Paramagnetism, since oxygen is attracted into a magnetic field unlike most other gases"
    },
    "answer": "D",
    "explanation": "Oxygen has two unpaired electrons and is strongly paramagnetic, so it is drawn into a magnetic field, and the differential pressure this produces between a sample and a reference gas is measured directly. Infrared absorption requires a molecule with dissimilar atoms, which is why the symmetrical oxygen molecule is invisible to it. Ultraviolet absorption is not used for oxygen in this setting. Mass spectrometry was used historically but is not standard in modern machines.",
    "id": 353
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "What is the main limitation of a fuel cell oxygen analyzer in the breathing system?",
    "options": {
      "A": "It requires an external power supply and fails immediately during a mains failure",
      "B": "It reads falsely high in the presence of nitrous oxide because of collision broadening",
      "C": "It is consumed by the reaction, so it has a finite life and a slow response time",
      "D": "It cannot be used in the inspiratory limb because water vapor destroys the electrode instantly"
    },
    "answer": "C",
    "explanation": "A galvanic fuel cell generates its own current by chemically consuming oxygen at the electrode, so the cell is gradually used up, needs periodic replacement and responds over about twenty to thirty seconds, which is why it monitors the inspired mixture rather than tracking breath by breath change. It needs no external power, which is one of its advantages. Collision broadening affects infrared measurement of carbon dioxide. Humidity is tolerated in normal use.",
    "id": 354
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which lead configuration is recommended for detecting intraoperative myocardial ischemia?",
    "options": {
      "A": "Lead one alone, which is sufficient because it views the anterior wall directly",
      "B": "Leads two and V5 together, which detect a large proportion of ischemic events",
      "C": "Lead aVR alone, which is the most sensitive single lead for anterior ischemia",
      "D": "Any single limb lead, since intraoperative ischemia produces changes in every lead"
    },
    "answer": "B",
    "explanation": "Combining an inferior lead with a lateral chest lead detects the great majority of ischemic episodes, since lead two shows inferior territory and rhythm well while V5 covers the anterior and lateral wall supplied by the left anterior descending artery. Lead one does not view the anterior wall. Lead aVR looks at the cavity of the ventricle and is a poor ischemia lead. Ischemia is regional, so it does not appear in every lead.",
    "id": 355
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which electrocardiographic filter setting problem causes artefactual ST segment changes?",
    "options": {
      "A": "Monitor mode filtering, which narrows the bandwidth and distorts low frequency components",
      "B": "Diagnostic mode filtering, which widens the bandwidth and removes all baseline wander",
      "C": "A high gain setting, which changes the shape of the ST segment relative to the baseline",
      "D": "A paper speed of twenty five millimeters per second, which compresses the ST segment"
    },
    "answer": "A",
    "explanation": "Monitor mode restricts the low frequency response to reduce baseline drift from movement and respiration, and because ST segment information sits in exactly that low frequency range the display can show a shift that is not real or hide one that is, which is why diagnostic mode is selected when ischemia is the question. Diagnostic mode widens the bandwidth and preserves the segment. Gain changes amplitude uniformly. Paper speed does not alter the relationship to baseline.",
    "id": 356
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Why does an automated oscillometric blood pressure cuff that is too small give a misleading value?",
    "options": {
      "A": "Pressure is spread over too little arm, so a higher cuff pressure is needed and the reading is high",
      "B": "Pressure is spread over too much arm, so a lower cuff pressure is needed and the reading is low",
      "C": "The oscillation amplitude is unaffected by cuff size, so the reading remains accurate",
      "D": "The device switches automatically to a pediatric algorithm and reports a mean value only"
    },
    "answer": "A",
    "explanation": "A cuff whose bladder covers too little of the arm circumference must be inflated further before it occludes the artery, so the systolic and diastolic values are overestimated, which is why the bladder should span about eighty percent of the circumference and forty percent of the width. Too large a cuff produces the opposite underestimate. Cuff size clearly affects the oscillation amplitude. No automatic algorithm change occurs.",
    "id": 357
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which value does an oscillometric device actually measure directly, with the others derived?",
    "options": {
      "A": "Systolic pressure, identified at the first appearance of any detectable oscillation",
      "B": "Diastolic pressure, identified at the disappearance of oscillation as the cuff deflates",
      "C": "Mean arterial pressure, identified at the point of maximum oscillation amplitude",
      "D": "Pulse pressure, identified as the difference between the two extremes of oscillation"
    },
    "answer": "C",
    "explanation": "The cuff pressure at which the oscillations reach their greatest amplitude corresponds to mean arterial pressure, and the systolic and diastolic values are then calculated by a proprietary algorithm from the shape of the envelope, which is why the mean is the most trustworthy number these devices report. Systolic and diastolic are derived rather than measured. Pulse pressure follows from the derived values and is not measured directly.",
    "id": 358
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "According to standard monitoring recommendations, which monitors must be present before induction of any general anesthetic?",
    "options": {
      "A": "Pulse oximetry and blood pressure alone, with capnography added only for a tracheal tube",
      "B": "Electrocardiography and temperature alone, with the remainder added at the anesthetist's discretion",
      "C": "Processed electroencephalography and neuromuscular monitoring, with the rest optional",
      "D": "Pulse oximetry, capnography, electrocardiography, blood pressure and inspired oxygen concentration"
    },
    "answer": "D",
    "explanation": "Minimum monitoring for every general anesthetic includes continuous oxygenation, ventilation and circulation monitoring together with an inspired oxygen analyzer and an agent analyzer, with temperature and neuromuscular monitoring added according to the case. Capnography is required whenever the airway is instrumented and for any general anesthetic, not only for a tracheal tube. Temperature alone is not a substitute. Depth monitoring is not a universal minimum.",
    "id": 359
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "Which alarm setting practice is most consistent with safe monitoring?",
    "options": {
      "A": "Silence all alarms at the start of the case to avoid distraction during critical moments",
      "B": "Set limits appropriate to the individual patient rather than accepting the default range",
      "C": "Widen every limit to its extreme so that only catastrophic changes trigger an alarm",
      "D": "Rely on the visual display alone, since audible alarms disturb the surgical team"
    },
    "answer": "B",
    "explanation": "Default limits are set for an average patient and are frequently wrong for the individual, so tailoring them keeps the alarm meaningful and reduces the fatigue that leads to alarms being ignored. Silencing alarms removes the safety net at the moment it is most needed. Widening limits to extremes guarantees that warning comes too late. Visual display alone depends on the anesthetist looking at exactly the right moment.",
    "id": 360
  },
  {
    "chapter": 23,
    "domain": "monitoring",
    "question": "A sidestream gas analyzer reports values that lag behind events. Which factor most influences that delay?",
    "options": {
      "A": "The wavelength selected by the infrared analyzer for the gas being measured",
      "B": "The patient's cardiac output, which determines how fast gas leaves the alveolus",
      "C": "Sampling line length and the aspiration flow rate drawn from the breathing system",
      "D": "The concentration of the gas, since higher concentrations are analyzed more quickly"
    },
    "answer": "C",
    "explanation": "Gas must travel from the patient connector to the analyzer, so a long sampling line or a low aspiration rate lengthens the transit time and blunts the waveform, which matters when a fast changing trace is being interpreted. The wavelength determines which gas is measured rather than how long the sample takes to arrive. Cardiac output affects the value obtained rather than the transit delay. Concentration does not change analysis speed.",
    "id": 361
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which component of an arterial pressure monitoring system most determines its natural frequency?",
    "options": {
      "A": "Short stiff wide bore tubing, since a shorter stiffer column resonates at a higher frequency",
      "B": "Long compliant narrow tubing, since a longer softer column resonates at a higher frequency",
      "C": "The transducer diaphragm alone, since the tubing has no influence on natural frequency",
      "D": "The height of the transducer above the patient, since this sets the resonant behavior"
    },
    "answer": "A",
    "explanation": "Natural frequency rises with tubing diameter and stiffness and falls with tubing length and fluid density, so the standard advice is short stiff wide tubing with no unnecessary taps or extensions, aiming to keep the natural frequency well above the harmonics of the pulse. Long compliant tubing lowers rather than raises it. The tubing dominates the behavior rather than the diaphragm. Transducer height sets the zero reference and not the frequency response.",
    "id": 362
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "An arterial trace shows a sharp overshooting systolic peak with several oscillations after the flush test. What should be done?",
    "options": {
      "A": "Treat it as overdamped and add a compliant extension to increase the natural frequency",
      "B": "Treat it as underdamped, use the mean pressure and remove air bubbles and extra tubing",
      "C": "Accept the systolic value, since underdamping does not affect the displayed numbers",
      "D": "Rezero the transducer at the level of the fingertip and repeat the measurement"
    },
    "answer": "B",
    "explanation": "More than about two oscillations after a flush indicates underdamping, which exaggerates systolic and understates diastolic pressure while leaving the mean reasonably accurate, so the mean is used clinically while air bubbles, long tubing and unnecessary connectors are removed. Adding compliant tubing lowers the natural frequency and makes the problem worse. The systolic value is specifically distorted. Zeroing at the fingertip references the wrong level.",
    "id": 363
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Before radial artery cannulation, what is the current view of the modified Allen test?",
    "options": {
      "A": "It reliably identifies every patient in whom cannulation will cause hand ischemia",
      "B": "It is the only accepted method and cannulation is negligent without performing it",
      "C": "It measures ulnar artery pressure directly and quantifies collateral flow in milliliters",
      "D": "It has poor predictive value and a normal result does not guarantee collateral supply"
    },
    "answer": "D",
    "explanation": "Studies have shown the test correlates poorly with ischemic complications, with both false reassurance and false alarm, so it is no longer considered a reliable screen although hand perfusion should still be observed after cannulation. It does not identify every patient at risk, which is precisely its failing. It is not a mandatory prerequisite. It is a crude bedside observation of color return rather than a quantitative measurement.",
    "id": 364
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "The arterial waveform becomes progressively more peaked and the systolic pressure higher at more distal sites. Why?",
    "options": {
      "A": "Blood flow accelerates distally, so kinetic energy is converted to a higher measured pressure",
      "B": "The mean arterial pressure rises steadily from the aorta to the dorsalis pedis artery",
      "C": "Pulse wave reflection and reduced arterial compliance amplify the systolic peak distally",
      "D": "Distal arteries are more compliant, which allows a larger volume change for each beat"
    },
    "answer": "C",
    "explanation": "As the pressure wave travels peripherally it meets stiffer vessels and reflected waves returning from branch points and the periphery, which summate to raise and sharpen the systolic peak while diastolic pressure falls slightly and the mean falls only a little. Flow does not accelerate distally in a way that produces this. Mean pressure falls gradually rather than rising. Distal arteries are less rather than more compliant.",
    "id": 365
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which complication is most specifically associated with the subclavian approach to central venous access?",
    "options": {
      "A": "Pneumothorax, and the site is also the least compressible if the artery is punctured",
      "B": "Thoracic duct injury, which is why the right side is avoided for this approach",
      "C": "Recurrent laryngeal nerve injury, which produces immediate postoperative stridor",
      "D": "Air embolism, which occurs only with this approach and not with the internal jugular route"
    },
    "answer": "A",
    "explanation": "The pleural dome sits immediately behind and below the subclavian vein, so pneumothorax is the characteristic complication, and the subclavian artery lies behind the clavicle where direct pressure cannot be applied. Thoracic duct injury is a left sided risk and relates to the venous angle rather than being specific to this approach. The recurrent laryngeal nerve is at risk from neck surgery rather than this puncture. Air embolism can occur with any central access.",
    "id": 366
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which measure most reduces the risk of catheter related bloodstream infection at insertion?",
    "options": {
      "A": "Routine antibiotic prophylaxis given intravenously thirty minutes before the procedure",
      "B": "Full barrier precautions with chlorhexidine skin preparation and a checklist driven technique",
      "C": "Choosing the femoral site in preference to the subclavian site in every adult patient",
      "D": "Changing the catheter over a guidewire every seventy two hours as a routine measure"
    },
    "answer": "B",
    "explanation": "The insertion bundle of hand hygiene, maximal sterile barriers, chlorhexidine in alcohol, avoidance of the femoral site and daily review of continued need is what has been shown to cut infection rates, supported by a checklist. Routine antibiotics do not prevent line infection and encourage resistance. The femoral site carries the highest infection risk. Routine scheduled catheter changes do not reduce infection and add mechanical complications.",
    "id": 367
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "How is correct central venous catheter tip position confirmed, and where should the tip lie?",
    "options": {
      "A": "At the junction of the superior vena cava and right atrium, confirmed on a chest radiograph",
      "B": "Within the right ventricle, confirmed by the appearance of a ventricular pressure waveform",
      "C": "In the subclavian vein proximal to the first rib, confirmed by ultrasound of the neck",
      "D": "In the right atrium against the tricuspid valve, confirmed by aspiration of dark blood"
    },
    "answer": "A",
    "explanation": "The tip should sit in the lower superior vena cava at or just above its junction with the right atrium, outside the pericardial reflection, which is confirmed radiologically and avoids both thrombosis from a high position and perforation with tamponade from a deep one. A ventricular position provokes arrhythmia and risks perforation. A subclavian position is too proximal for reliable readings. Dark blood confirms venous placement only.",
    "id": 368
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "What does the y descent of the central venous pressure waveform represent?",
    "options": {
      "A": "Atrial relaxation and downward movement of the tricuspid annulus during ventricular systole",
      "B": "Atrial contraction at the end of diastole immediately before the first heart sound",
      "C": "Bulging of the closed tricuspid valve into the atrium during isovolumetric contraction",
      "D": "Atrial emptying after the tricuspid valve opens at the start of ventricular filling"
    },
    "answer": "D",
    "explanation": "Once the tricuspid valve opens, blood leaves the atrium into the ventricle and atrial pressure falls, which produces the y descent, and it is steep in constrictive pericarditis and blunted or absent in tamponade. Atrial relaxation with annular descent produces the x descent. Atrial contraction produces the a wave. Bulging of the closed valve produces the c wave.",
    "id": 369
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which statement about using central venous pressure to guide fluid therapy is best supported?",
    "options": {
      "A": "A value below five reliably indicates that a fluid bolus will increase cardiac output",
      "B": "A value above twelve reliably excludes any benefit from further fluid administration",
      "C": "A single value predicts fluid responsiveness poorly, so dynamic measures are preferred",
      "D": "The absolute value is the most accurate single predictor of preload in the critically ill"
    },
    "answer": "C",
    "explanation": "Systematic review has repeatedly shown that a static filling pressure correlates poorly with whether cardiac output will rise after a bolus, because it reflects venous tone and ventricular compliance as much as volume, so stroke volume variation, passive leg raise or a fluid challenge with output measurement are preferred. Neither a low nor a high threshold performs reliably. The absolute value is a weak predictor rather than the most accurate.",
    "id": 370
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which principle underlies pulse contour cardiac output monitoring?",
    "options": {
      "A": "Stroke volume is derived from the transit time of an injected thermal indicator",
      "B": "Stroke volume is derived from the area under the systolic part of the arterial waveform",
      "C": "Stroke volume is derived from the difference between arterial and venous oxygen content",
      "D": "Stroke volume is derived from the impedance change measured across the chest wall"
    },
    "answer": "B",
    "explanation": "These devices analyze the shape of the arterial pressure waveform, relating the systolic area and the compliance of the arterial tree to stroke volume, with some systems calibrated by an indicator dilution measurement and others uncalibrated. Indicator transit time describes thermodilution. The arteriovenous content difference describes the Fick method. Impedance change describes bioimpedance cardiography, which is a separate technology.",
    "id": 371
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which circumstance makes uncalibrated pulse contour analysis unreliable?",
    "options": {
      "A": "A regular sinus rhythm with a well damped arterial trace and stable vascular tone",
      "B": "Controlled ventilation with a tidal volume of eight milliliters per kilogram",
      "C": "A radial arterial line rather than a femoral line in a normotensive adult",
      "D": "Rapidly changing vascular tone during high dose vasopressor therapy or an aortic balloon pump"
    },
    "answer": "D",
    "explanation": "The algorithm assumes a relationship between waveform shape and arterial compliance, so when tone is changing rapidly with vasopressor titration, or when an intra aortic balloon pump alters the waveform entirely, the derived output drifts from the truth. A regular rhythm with a good trace is the ideal condition rather than a limitation. Controlled ventilation at that tidal volume is what dynamic indices require. Either arterial site can be used.",
    "id": 372
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "In focused transthoracic echocardiography, which finding most suggests hypovolemia as the cause of hypotension?",
    "options": {
      "A": "A dilated poorly contracting left ventricle with a distended non collapsing vena cava",
      "B": "A small hyperdynamic left ventricle with end systolic cavity obliteration and a collapsing vena cava",
      "C": "A dilated right ventricle with septal flattening and a normal sized left ventricle",
      "D": "A circumferential pericardial effusion with right atrial collapse during diastole"
    },
    "answer": "B",
    "explanation": "An underfilled ventricle contracts vigorously and its walls meet at end systole while the inferior vena cava collapses with respiration, which together point to hypovolemia rather than pump failure. A dilated poorly contracting ventricle with a full vena cava indicates cardiogenic failure. A dilated right ventricle with septal flattening suggests pulmonary embolism or right heart strain. An effusion with chamber collapse indicates tamponade.",
    "id": 373
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which advantage does ultrasound guidance confer during central venous cannulation?",
    "options": {
      "A": "Complete elimination of the need to confirm tip position by chest radiograph",
      "B": "Guaranteed avoidance of pneumothorax regardless of the operator's experience",
      "C": "Fewer attempts and fewer arterial punctures compared with a landmark technique",
      "D": "Assurance that the guidewire cannot enter an artery once the vein has been seen"
    },
    "answer": "C",
    "explanation": "Real time ultrasound reduces the number of attempts, the failure rate and the incidence of arterial puncture, which is why it is recommended for internal jugular access. Tip position still needs confirmation because the wire and catheter can take an unintended course. Pneumothorax is reduced but not eliminated. Seeing the vein does not guarantee the wire stays in it, which is why the wire should be visualized in the vessel before dilation.",
    "id": 374
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which measurement is used with esophageal Doppler monitoring to guide fluid therapy?",
    "options": {
      "A": "Corrected flow time, which shortens with hypovolemia and lengthens after a fluid bolus",
      "B": "Peak velocity alone, which reflects circulating volume independently of contractility",
      "C": "The diameter of the descending aorta, which changes acutely with each fluid bolus",
      "D": "The heart rate derived from the Doppler trace, which is the primary guide to filling"
    },
    "answer": "A",
    "explanation": "Flow time corrected for heart rate reflects left ventricular ejection duration, which shortens when the ventricle is underfilled or afterload is high and lengthens when a bolus improves filling, so a rise after a challenge indicates responsiveness. Peak velocity mainly reflects contractility. Aortic diameter is assumed from a nomogram and does not change acutely. Heart rate alone is far too crude a guide.",
    "id": 375
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "A passive leg raise produces a fifteen percent rise in stroke volume. What does this indicate?",
    "options": {
      "A": "The patient is fluid overloaded, since a rise in stroke volume indicates a full circulation",
      "B": "The result is uninterpretable, since the maneuver changes afterload rather than preload",
      "C": "The patient has right ventricular failure, since only a failing ventricle responds this way",
      "D": "The patient is fluid responsive, since the maneuver acts as a reversible internal fluid bolus"
    },
    "answer": "D",
    "explanation": "Raising the legs shifts venous blood centrally and transiently increases preload, and a rise in stroke volume of about ten percent or more predicts that a fluid bolus would do the same, with the advantage that the effect reverses when the legs are lowered. A rise indicates responsiveness rather than overload. The maneuver works principally by changing preload. A failing right ventricle typically does not respond in this way.",
    "id": 376
  },
  {
    "chapter": 24,
    "domain": "monitoring",
    "question": "Which factor invalidates stroke volume variation as a predictor of fluid responsiveness?",
    "options": {
      "A": "A regular sinus rhythm, because it produces no measurable variation between beats",
      "B": "Atrial fibrillation, because beat to beat variation no longer reflects the ventilatory cycle",
      "C": "A closed chest, because the pressure swing of ventilation cannot reach the heart",
      "D": "Controlled ventilation, because it removes the respiratory variation the measure depends on"
    },
    "answer": "B",
    "explanation": "An irregular rhythm produces beat to beat differences in filling that have nothing to do with the ventilator, so the calculated variation becomes meaningless, and the same applies to frequent ectopics. A regular rhythm is a requirement rather than a problem. A closed chest is needed for the pressure swing to be transmitted. Controlled ventilation creates the cyclical preload change on which the measure entirely depends.",
    "id": 377
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which stimulation pattern is used to assess deep neuromuscular block when the train of four gives no response?",
    "options": {
      "A": "Post tetanic count, using a five second tetanus followed by single twitches at one hertz",
      "B": "Double burst stimulation, which is designed to make shallow residual fade easier to see",
      "C": "Single twitch at zero point one hertz, which is the most sensitive available pattern",
      "D": "Tetanus at fifty hertz alone, with the sustained response judged by hand"
    },
    "answer": "A",
    "explanation": "When the train of four is flat, a tetanic stimulus loads the nerve terminal with calcium and the twitches that follow can be counted, and the number gives an estimate of how deep the block is and how long until the first twitch returns. Double burst stimulation is for detecting residual block at the shallow end. A single twitch cannot quantify a block that already abolishes all four responses. Tetanus alone is painful and gives no count.",
    "id": 378
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Why is double burst stimulation easier to interpret by hand than train of four?",
    "options": {
      "A": "It uses a higher current, so the muscle response is stronger and simpler to observe",
      "B": "It produces no fade at all, so any second response confirms complete recovery",
      "C": "It stimulates the muscle directly, bypassing the nerve and any residual blockade",
      "D": "Two short bursts give two contractions whose difference is easier to feel than four fading twitches"
    },
    "answer": "D",
    "explanation": "Comparing two brief tetanic bursts produces two distinct contractions, and the human hand detects a difference between two responses far more reliably than a gradual decline across four, although quantitative monitoring remains more accurate than any tactile method. Current is set to supramaximal for both patterns. Fade is exactly what the pattern is designed to reveal. It stimulates the nerve, as all these patterns do.",
    "id": 379
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which method of measuring neuromuscular block gives an objective train of four ratio at the bedside?",
    "options": {
      "A": "Visual assessment of the thumb by an experienced anesthetist watching the four twitches",
      "B": "Tactile assessment with the fingers resting on the adductor pollicis muscle belly",
      "C": "Acceleromyography, which measures the acceleration of the moving thumb with a transducer",
      "D": "Observation of the patient's ability to sustain a head lift for five seconds after extubation"
    },
    "answer": "C",
    "explanation": "Acceleromyography uses a piezoelectric transducer to measure thumb acceleration, which is proportional to force, and reports a numerical ratio, which matters because residual weakness up to a ratio of zero point nine cannot be detected by any subjective method. Visual and tactile assessment both fail above a ratio of about zero point four. Head lift is a clinical sign that is insensitive to clinically important residual block.",
    "id": 380
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Why is the site of neuromuscular monitoring chosen carefully at the end of a case?",
    "options": {
      "A": "The eye muscles recover late like the hand, so they underestimate recovery of the airway",
      "B": "All monitoring sites give an identical ratio, so the site chosen makes no difference",
      "C": "The eye muscles recover early like the diaphragm, so they overestimate recovery of the airway",
      "D": "The hand is unsuitable because the ulnar nerve cannot be stimulated supramaximally"
    },
    "answer": "C",
    "explanation": "The orbicularis oculi behaves like the central muscles and recovers sooner than the adductor pollicis, so monitoring the face at the end of a case makes the patient look more recovered than the pharyngeal muscles actually are, and the thumb gives the safer conservative reading. The eye muscles recover early rather than late. Sites clearly differ. The ulnar nerve at the wrist is the standard and entirely accessible site.",
    "id": 381
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which core temperature site is most practical and accurate during a general anesthetic with a tracheal tube?",
    "options": {
      "A": "The lower esophagus, positioned behind the heart and away from the cooling of tracheal gas",
      "B": "The upper esophagus, where the probe sits close to the warmed inspired gas stream",
      "C": "The axilla, which reflects core temperature accurately in an anesthetized patient",
      "D": "The forehead skin, which tracks core temperature within zero point one degrees"
    },
    "answer": "A",
    "explanation": "A probe in the lower third of the esophagus lies close to the heart and great vessels and away from the influence of the airway, which makes it accurate and easy to place once the airway is secured. A probe placed too high is cooled by respiratory gas and reads falsely low. The axilla is a peripheral site that underestimates core temperature. Forehead skin temperature is influenced by vasoconstriction and ambient conditions.",
    "id": 382
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "What causes the initial rapid fall in core temperature during the first hour of general anesthesia?",
    "options": {
      "A": "Radiation of heat from the exposed skin surface to the cold operating operating room walls",
      "B": "Redistribution of heat from the core to vasodilated peripheral tissues rather than heat loss",
      "C": "Evaporation from the open surgical wound, which is greatest immediately after incision",
      "D": "Conduction into the cold operating table mattress underneath the anesthetized patient"
    },
    "answer": "B",
    "explanation": "Anesthesia abolishes tonic vasoconstriction, so warm blood from the core flows into cool peripheral tissue and the core temperature falls by up to one and a half degrees in the first hour even though little heat has actually left the body, which is why prewarming before induction is effective. Radiation is the largest route of true heat loss but produces the slower later decline. Evaporation and conduction contribute less.",
    "id": 383
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which consequence of perioperative hypothermia is supported by trial evidence?",
    "options": {
      "A": "Reduced surgical site infection because bacterial growth is slowed at lower temperature",
      "B": "Faster recovery from neuromuscular blockade because drug clearance is accelerated",
      "C": "Reduced blood loss because cold causes platelets to aggregate more effectively",
      "D": "Increased surgical site infection, greater blood loss and more cardiac events"
    },
    "answer": "D",
    "explanation": "Even mild hypothermia impairs neutrophil function and causes vasoconstriction that reduces wound oxygen tension, impairs platelet function and enzymatic coagulation, and triggers a sympathetic response on emergence, all of which have been shown to increase infection, bleeding and cardiac morbidity. Infection increases rather than falls. Cold prolongs rather than shortens neuromuscular blockade. Platelet function is impaired by cold, so bleeding increases.",
    "id": 384
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which warming method is most effective at maintaining normothermia during a long operation?",
    "options": {
      "A": "Forced air warming over the largest available body surface with warmed intravenous fluids",
      "B": "A warming mattress under the patient alone, which covers the greatest surface area",
      "C": "Raising the operating room temperature to twenty two degrees with no active patient warming",
      "D": "Warming and humidifying inspired gases, which accounts for most heat loss in adults"
    },
    "answer": "A",
    "explanation": "Convective forced air warming applied to as much exposed surface as possible is the most effective single method, and combining it with fluid warming prevents the cooling that large volume infusion causes. An underbody mattress works against the compressed dependent surface and is less effective alone. Ambient temperature helps but cannot maintain normothermia by itself. Respiratory heat loss accounts for only about ten percent of the total.",
    "id": 385
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Processed electroencephalographic depth of anesthesia monitors report an index. What does a value around forty to sixty represent?",
    "options": {
      "A": "A depth consistent with light sedation in which the patient can follow verbal commands",
      "B": "A depth generally consistent with surgical anesthesia and a low probability of awareness",
      "C": "A depth consistent with burst suppression and an excessively deep anesthetic state",
      "D": "A direct measurement of the plasma concentration of the anesthetic agent in use"
    },
    "answer": "B",
    "explanation": "The commonly quoted target range corresponds to general anesthesia adequate for surgery, with higher values suggesting the patient is becoming light and much lower values suggesting an unnecessarily deep anesthetic. Light sedation with responsiveness corresponds to considerably higher values. Burst suppression corresponds to values well below the range quoted. The index is derived from the electroencephalogram and measures no drug concentration.",
    "id": 386
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which limitation of processed electroencephalographic monitoring is most important to remember?",
    "options": {
      "A": "It is unaffected by any drug or artefact and gives a reliable value in every clinical situation",
      "B": "It measures neuromuscular blockade directly and therefore replaces peripheral nerve stimulation",
      "C": "It gives a value that is identical between patients receiving the same anesthetic dose",
      "D": "It performs poorly with ketamine and nitrous oxide and is affected by electromyographic activity"
    },
    "answer": "D",
    "explanation": "The algorithms were developed largely with drugs acting at the inhibitory chloride channel, so agents acting mainly on the excitatory glutamate receptor can produce a high index in a deeply anesthetized patient, and frontalis muscle activity, diathermy and warming devices all corrupt the signal. It is clearly affected by drug and artefact. It does not measure neuromuscular block. Individual variation is substantial.",
    "id": 387
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which patient group derives the clearest benefit from depth of anesthesia monitoring for preventing awareness?",
    "options": {
      "A": "Those receiving volatile anesthesia with an agent analyzer and no neuromuscular blocker",
      "B": "Those receiving regional anesthesia alone with light sedation and no airway device",
      "C": "Those receiving total intravenous anesthesia with a neuromuscular blocking drug",
      "D": "Those undergoing brief day case procedures under spontaneous ventilation by mask"
    },
    "answer": "C",
    "explanation": "When an intravenous technique is used there is no equivalent of the end tidal agent concentration to confirm delivery, and a paralyzed patient cannot move to signal that anesthesia is inadequate, so the electroencephalographic monitor supplies information that is otherwise missing. With a volatile agent the analyzer already gives a measured concentration. Regional anesthesia with sedation and brief mask cases carry a much lower risk of awareness.",
    "id": 388
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which electroencephalographic pattern indicates an excessively deep anesthetic and is associated with hypotension and delirium?",
    "options": {
      "A": "A dominant beta rhythm at high frequency and low amplitude across the frontal leads",
      "B": "A dominant alpha rhythm sitting in the frontal region during maintenance anesthesia",
      "C": "Continuous low amplitude activity with no identifiable pattern at any frequency",
      "D": "Burst suppression, in which periods of activity alternate with an isoelectric trace"
    },
    "answer": "D",
    "explanation": "Alternating bursts and flat periods indicate profound cortical depression, and cumulative time spent in this state has been linked to hypotension, postoperative delirium and worse outcomes in older patients, so it is a signal to reduce the anesthetic. A high frequency beta rhythm suggests a light or arousing state. Frontal alpha is characteristic of adequate anesthesia in a healthy brain. Featureless low amplitude activity is not the recognized pattern.",
    "id": 389
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which measure is most effective at preventing accidental awareness during a general anesthetic?",
    "options": {
      "A": "A structured checklist covering drug delivery, agent concentration and infusion line integrity",
      "B": "Reliance on the heart rate and blood pressure alone, which reliably rise with awareness",
      "C": "Routine administration of a benzodiazepine after the event to prevent memory formation",
      "D": "Deliberately deep anesthesia in every patient regardless of cardiovascular tolerance"
    },
    "answer": "A",
    "explanation": "Most reported cases follow a system failure such as a disconnected infusion, an empty vaporizer or a syringe swap, so a structured check that the drug is actually reaching the patient addresses the commonest cause. Hemodynamic signs are unreliable, particularly in patients taking beta blockers. Giving a benzodiazepine after the event does not undo an experience that has already occurred. Uniformly deep anesthesia causes its own harm.",
    "id": 390
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Which statement about the isolated forearm technique is correct?",
    "options": {
      "A": "A tourniquet keeps one arm paralyzed so that neuromuscular monitoring is more accurate",
      "B": "It measures regional cerebral oxygen saturation in the forearm as a surrogate for the brain",
      "C": "A tourniquet keeps one arm unparalyzed so the patient can signal wakefulness by moving",
      "D": "It is the standard monitor of anesthetic depth in routine practice worldwide"
    },
    "answer": "C",
    "explanation": "Inflating a tourniquet before the neuromuscular blocking drug is given keeps that forearm free of the drug, so the patient retains the ability to move the hand and can respond to command, and studies using it have found connected consciousness far more often than spontaneous reports of awareness suggest. It does not paralyze the arm. It is not an oximetry technique. It remains a research tool rather than routine practice.",
    "id": 391
  },
  {
    "chapter": 25,
    "domain": "monitoring",
    "question": "Near infrared spectroscopy of the forehead measures which quantity, and what is its main limitation?",
    "options": {
      "A": "A purely arterial saturation identical to that measured by a finger pulse oximeter",
      "B": "A mixed arterial and venous regional saturation, weighted to venous blood and to a small field",
      "C": "Absolute cerebral blood flow in milliliters per hundred grams per minute in real time",
      "D": "Intracranial pressure derived from the pulsatile component of the reflected light signal"
    },
    "answer": "B",
    "explanation": "The device samples a small volume of frontal cortex and reports a saturation weighted roughly three to one toward venous blood, so it reflects the local balance of supply and demand rather than a global value, and extracranial tissue contributes to the signal. It is not a purely arterial measurement. It gives no absolute flow figure. It provides no measure of intracranial pressure.",
    "id": 392
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which American Society of Anesthesiologists physical status class describes a patient with severe systemic disease that is a constant threat to life?",
    "options": {
      "A": "Class three, which describes mild systemic disease without functional limitation",
      "B": "Class two, which describes a moribund patient not expected to survive the operation",
      "C": "Class five, which describes a patient with well controlled systemic disease",
      "D": "Class four, which sits above severe systemic disease that is not a constant threat"
    },
    "answer": "D",
    "explanation": "The scale runs from a normal healthy patient through mild and then severe systemic disease to disease that constantly threatens life, which is class four, then to a moribund patient at class five and a declared brain dead organ donor at class six. Class three is severe disease without constant threat. Class two is mild systemic disease. Class five describes the moribund patient rather than well controlled disease.",
    "id": 393
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "A patient can climb two flights of stairs without stopping. What functional capacity does this represent and why does it matter?",
    "options": {
      "A": "About four metabolic equivalents, above which further cardiac testing is rarely useful",
      "B": "About one metabolic equivalent, which indicates severely limited functional reserve",
      "C": "About twenty metabolic equivalents, which is the level expected of a trained athlete",
      "D": "Functional capacity cannot be estimated from stair climbing in any patient group"
    },
    "answer": "A",
    "explanation": "Climbing two flights corresponds to roughly four metabolic equivalents, and a patient who achieves this without symptoms has a good enough reserve that preoperative cardiac investigation seldom changes management. One metabolic equivalent is resting metabolism. Twenty metabolic equivalents is far beyond ordinary daily activity. Stair climbing is one of the standard bedside estimates and is explicitly used in risk guidelines.",
    "id": 394
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which airway assessment finding is most predictive of difficult direct laryngoscopy when considered alone?",
    "options": {
      "A": "A Mallampati class one view with full mouth opening and normal dentition",
      "B": "A thyromental distance below six centimeters combined with limited neck extension",
      "C": "A history of easy intubation for a procedure five years earlier with no interval change",
      "D": "A body mass index above thirty in a patient with a normal neck circumference"
    },
    "answer": "B",
    "explanation": "A short thyromental distance reflects a receding mandible with little room to displace the tongue, and when it is combined with restricted atlanto occipital extension the axes cannot be aligned, which is why combinations of findings predict better than any single test. A class one view with good mouth opening is reassuring. A previous easy intubation is helpful but does not exclude change. Obesity alone predicts difficult mask ventilation better than difficult laryngoscopy.",
    "id": 395
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "What are the current fasting recommendations before elective anesthesia in a healthy adult?",
    "options": {
      "A": "Twelve hours for solid food and eight hours for clear fluids in every adult patient",
      "B": "Nil by mouth from midnight regardless of the time the operation is scheduled",
      "C": "Six hours for solid food and two hours for clear fluids, which should be encouraged",
      "D": "Two hours for solid food and thirty minutes for clear fluids in all healthy adults"
    },
    "answer": "C",
    "explanation": "Guidelines allow solids up to six hours and clear fluids up to two hours before induction, and drinking clear fluid is actively encouraged because prolonged thirst causes discomfort, hypotension and hypoglycemia without reducing gastric volume. Twelve and eight hours is far longer than any evidence supports. Nil by mouth from midnight leaves an afternoon patient dehydrated for many hours. Two hours for solids is far too short.",
    "id": 396
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "A patient takes clopidogrel after a drug eluting coronary stent placed two months ago and needs an elective hernia repair. What is the correct advice?",
    "options": {
      "A": "Proceed and stop clopidogrel seven days beforehand, since bleeding is the greater risk",
      "B": "Proceed with no change to the medication and accept whatever bleeding occurs",
      "C": "Postpone the operation, since stopping dual therapy this early risks stent thrombosis",
      "D": "Substitute a low molecular weight heparin, which prevents stent thrombosis equally well"
    },
    "answer": "C",
    "explanation": "Stopping dual antiplatelet therapy within the first months after a drug eluting stent carries a high risk of thrombosis with a substantial mortality, so an elective operation should wait until the recommended period of treatment is complete. Stopping the drug for a week is exactly the exposure that must be avoided. Proceeding without discussion ignores a decision that belongs with the cardiologist. Heparin does not prevent platelet mediated stent thrombosis.",
    "id": 397
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which preoperative investigation is indicated in an asymptomatic sixty year old undergoing minor surgery with no comorbidity?",
    "options": {
      "A": "A full blood count, urea and electrolytes, clotting screen, electrocardiogram and chest radiograph",
      "B": "None routinely, since indiscriminate testing produces false positives and delays without benefit",
      "C": "An echocardiogram and exercise tolerance test to establish a baseline before any anesthetic",
      "D": "Arterial blood gas analysis and pulmonary function tests in every patient over fifty"
    },
    "answer": "B",
    "explanation": "Guidance for a healthy patient having minor surgery recommends investigation driven by history and examination rather than a routine panel, because unselected testing generates abnormal results that lead to further tests, anxiety and cancellation without improving outcome. A full battery of tests is exactly what the guidance advises against. Cardiac imaging and exercise testing require a clinical indication. Blood gases and lung function are not age based screens.",
    "id": 398
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which finding in a patient with obstructive sleep apnea most changes perioperative planning?",
    "options": {
      "A": "Marked sensitivity to sedatives and opioids with a risk of airway obstruction after surgery",
      "B": "A predictably easy airway, since the anatomy that causes apnea aids laryngoscopy",
      "C": "Resistance to volatile anesthetic agents requiring a higher minimum alveolar concentration",
      "D": "An absolute contraindication to any form of regional or neuraxial anesthetic technique"
    },
    "answer": "A",
    "explanation": "These patients desaturate quickly, obstruct readily once sedated and are unusually sensitive to respiratory depressants, so the plan favors regional techniques, multimodal opioid sparing analgesia, careful positioning, continuous positive airway pressure and extended monitoring. Mask ventilation and laryngoscopy are more rather than less difficult. Anesthetic requirement is not increased. Regional anesthesia is preferred rather than contraindicated.",
    "id": 399
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "A patient with poorly controlled diabetes has a glycated hemoglobin of ninety millimoles per mole before elective surgery. What is the appropriate action?",
    "options": {
      "A": "Proceed unchanged, since glycated hemoglobin reflects only the last twenty four hours",
      "B": "Proceed but omit all diabetic medication for a week beforehand to normalize glucose",
      "C": "Start an insulin infusion in clinic and operate the same day once glucose reaches four",
      "D": "Defer elective surgery and improve control, since this predicts wound and cardiac complications"
    },
    "answer": "D",
    "explanation": "A markedly raised glycated hemoglobin reflects sustained hyperglycemia over the preceding weeks and is associated with poor wound healing, infection and cardiovascular events, so elective surgery is best deferred while control is improved with the diabetes team. It reflects months rather than a single day. Withdrawing treatment would worsen control. Driving glucose to four in clinic risks hypoglycemia and does not undo months of poor control.",
    "id": 400
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which perioperative approach to a patient taking a sodium glucose cotransporter two inhibitor is recommended?",
    "options": {
      "A": "Continue the drug throughout because it protects against perioperative hyperglycemia",
      "B": "Withhold the drug before surgery because of the risk of euglycemic ketoacidosis",
      "C": "Double the dose on the morning of surgery to offset the surgical stress response",
      "D": "Substitute metformin on the day of surgery, since the two drugs are interchangeable"
    },
    "answer": "B",
    "explanation": "These drugs can cause ketoacidosis with a normal or only mildly raised glucose, which makes it easy to miss, and the risk rises with fasting, dehydration and surgical stress, so they are stopped for a defined period beforehand. Continuing exposes the patient to exactly that risk. Increasing the dose compounds it. Metformin has a different mechanism and its own perioperative considerations, so the two are not interchangeable.",
    "id": 401
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which feature of a patient with severe aortic stenosis is most important to establish before anesthesia?",
    "options": {
      "A": "The exact date of the murmur being first heard by the general practitioner",
      "B": "The patient's response to a previous local anesthetic, which predicts valve behavior",
      "C": "The serum potassium alone, since electrolyte balance determines the safe anesthetic technique",
      "D": "The valve area, gradient and ventricular function, together with symptoms of syncope or angina"
    },
    "answer": "D",
    "explanation": "Echocardiographic assessment of valve area, mean gradient and ventricular function combined with the classic symptom triad determines both the severity and the urgency, and may indicate that valve intervention should precede elective noncardiac surgery. The date the murmur was noted adds nothing to severity. Response to a previous local anesthetic has no bearing on valve behavior. Potassium matters but is far from the central question.",
    "id": 402
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which patient is at greatest risk of postoperative pulmonary complications?",
    "options": {
      "A": "A never smoker with well controlled asthma having a peripheral limb procedure",
      "B": "A former smoker who stopped ten years ago having a day case cataract operation",
      "C": "A current smoker with chronic obstructive pulmonary disease having upper abdominal surgery",
      "D": "A young patient with hay fever having a short procedure under regional anesthesia"
    },
    "answer": "C",
    "explanation": "Existing lung disease, current smoking and an incision close to the diaphragm combine to give the highest risk, because upper abdominal and thoracic incisions reduce functional residual capacity and impair cough for days. Well controlled asthma with peripheral surgery carries little added risk. Remote smoking cessation with a superficial procedure is low risk. Hay fever with a regional technique is lower still.",
    "id": 403
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "How long before elective surgery should smoking cessation ideally begin to reduce pulmonary complications?",
    "options": {
      "A": "At least four to eight weeks, although carbon monoxide levels fall within twelve to twenty four hours",
      "B": "Twenty four hours, since this is sufficient for full recovery of ciliary and immune function",
      "C": "Six months at minimum, below which cessation increases rather than reduces complications",
      "D": "Cessation has no measurable effect on complications regardless of how early it begins"
    },
    "answer": "A",
    "explanation": "Carboxyhemoglobin and nicotine effects resolve within a day, which improves oxygen carriage immediately, but ciliary function, sputum volume and immune competence need several weeks to recover, so four to eight weeks is the target for reducing pulmonary complications. A single day is not enough for the airway changes. The claim that stopping increases complications has not been supported. Cessation clearly reduces risk.",
    "id": 404
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which anticoagulant requires the longest interval before neuraxial blockade in a patient with normal renal function?",
    "options": {
      "A": "A prophylactic dose of low molecular weight heparin, requiring about four hours",
      "B": "Unfractionated intravenous heparin, requiring about thirty minutes after it is stopped",
      "C": "Aspirin as a single antiplatelet agent, which requires seven days without exception",
      "D": "A treatment dose of low molecular weight heparin, requiring about twenty four hours"
    },
    "answer": "D",
    "explanation": "A full treatment dose of low molecular weight heparin requires about twenty four hours before a neuraxial technique, against roughly twelve hours for a prophylactic dose, with longer intervals if renal function is impaired. Four hours is far too short even for a prophylactic dose. Unfractionated heparin needs about four hours and a normal activated partial thromboplastin time rather than thirty minutes. Aspirin alone does not require an interval.",
    "id": 405
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which element of the World Health Organization surgical safety checklist happens at the sign in, before induction?",
    "options": {
      "A": "Confirming identity, site, procedure, consent, allergies, airway risk and blood loss risk",
      "B": "Confirming the swab, needle and instrument counts and labeling of surgical specimens",
      "C": "Introducing every team member by name and role and reviewing antibiotic prophylaxis",
      "D": "Reviewing the key concerns for recovery and the plan for postoperative analgesia"
    },
    "answer": "A",
    "explanation": "The sign in takes place before induction and covers patient identity, the marked site, consent, allergy, anticipated airway difficulty and anticipated blood loss, so that anesthesia begins only when these are confirmed. Counts and specimen labeling belong to the sign out. Team introductions and antibiotic timing belong to the time out immediately before incision. Recovery concerns are reviewed at the sign out.",
    "id": 406
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "A patient reports that a previous general anesthetic caused severe nausea and vomiting. What is the most useful response?",
    "options": {
      "A": "Reassure the patient that this is unavoidable and give a single antiemetic in recovery",
      "B": "Plan multimodal antiemetic prophylaxis and consider a technique that avoids volatile agents",
      "C": "Cancel the operation, since a previous episode predicts an unmanageable recurrence",
      "D": "Use a higher dose of opioid, since better analgesia prevents nausea in most patients"
    },
    "answer": "B",
    "explanation": "A previous episode is one of the strongest predictors of recurrence, so the plan should combine antiemetics acting at different receptors, minimize volatile agent and opioid, keep the patient well hydrated and consider a regional technique. Treating it as unavoidable ignores an effective strategy. Cancellation is disproportionate. Opioids are themselves emetogenic, so increasing the dose makes the problem worse.",
    "id": 407
  },
  {
    "chapter": 26,
    "domain": "clinical",
    "question": "Which statement best describes valid consent for anesthesia?",
    "options": {
      "A": "A signature on the surgical consent form, which automatically covers the anesthetic",
      "B": "A recitation of every recorded complication however rare, delivered on the morning of surgery",
      "C": "A discussion of the technique, common effects and material risks with a patient who has capacity",
      "D": "An agreement made with the next of kin whenever the patient appears anxious about surgery"
    },
    "answer": "C",
    "explanation": "Consent is a process in which a patient with capacity is given the information a reasonable person in their position would want, including the material risks and the alternatives, with enough time to consider it. A surgical signature does not cover anesthesia. Reciting every rare complication is neither useful nor what the standard requires. A relative cannot consent for an adult who has capacity.",
    "id": 408
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "The sniffing position improves the laryngoscopic view by which mechanism?",
    "options": {
      "A": "Full extension of the whole cervical spine brings the larynx forward into the line of sight",
      "B": "Lower cervical flexion with atlanto occipital extension aligns the oral, pharyngeal and laryngeal axes",
      "C": "Flexion of the whole neck and head lowers the larynx away from the base of the tongue",
      "D": "Rotation of the head to one side displaces the tongue and opens the glottic aperture"
    },
    "answer": "B",
    "explanation": "Raising the head about seven centimeters flexes the lower cervical spine while extending the head at the atlanto occipital joint, which brings the three axes into approximate alignment so a line of sight to the glottis becomes possible. Extending the whole spine moves the axes apart. Flexing everything closes the mouth and worsens the view. Head rotation is not part of the maneuver.",
    "id": 409
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which grade in the Cormack and Lehane classification describes a view of the epiglottis only?",
    "options": {
      "A": "Grade three, which sits between a partial cord view and no laryngeal structure at all",
      "B": "Grade one, which describes a full view of the glottis including both vocal cords",
      "C": "Grade two, which describes a view of the posterior cords or arytenoids only",
      "D": "Grade four, which describes a view of the soft palate with no epiglottis visible"
    },
    "answer": "A",
    "explanation": "The grading runs from a full glottic view at grade one, through a partial view of the posterior structures at grade two and the epiglottis alone at grade three, to no laryngeal structure at grade four. Grade one is the complete view. Grade two shows part of the glottis or the arytenoids. Grade four shows neither glottis nor epiglottis and is the most difficult.",
    "id": 410
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "What does the acronym in optimal external laryngeal manipulation describe, and how does it differ from cricoid pressure?",
    "options": {
      "A": "Backward pressure on the cricoid ring applied to occlude the esophagus during induction",
      "B": "Upward traction on the mandible applied by an assistant to open the mouth further",
      "C": "Rotation of the tracheal tube to negotiate the anterior commissure of the vocal cords",
      "D": "Backward upward rightward pressure on the thyroid cartilage to improve the laryngoscopic view"
    },
    "answer": "D",
    "explanation": "External laryngeal manipulation moves the thyroid cartilage backward, upward and to the patient's right to bring the glottis into view, and it is best performed by the laryngoscopist's own right hand before an assistant takes over. Backward pressure on the cricoid ring is a separate maneuver aimed at the esophagus and can worsen the view. Jaw thrust and tube rotation are different techniques entirely.",
    "id": 411
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which feature predicts difficult mask ventilation more strongly than difficult laryngoscopy?",
    "options": {
      "A": "A short thyromental distance combined with a receding mandible and prominent incisors",
      "B": "Limited atlanto occipital extension from rheumatoid disease of the cervical spine",
      "C": "A beard, edentulous jaw, obesity, age over fifty five and a history of snoring",
      "D": "A high arched palate with a long narrow mouth and a normal interincisor distance"
    },
    "answer": "C",
    "explanation": "The classic predictors of difficult mask ventilation are a beard preventing a seal, absent teeth removing facial support, obesity, older age and a history of snoring, and remembering them matters because failure to ventilate is more dangerous than failure to intubate. A short thyromental distance and receding mandible predict difficult laryngoscopy. Limited neck extension and palate shape also relate to the laryngoscopic view.",
    "id": 412
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "In a can not intubate can not oxygenate emergency in an adult, what is the recommended front of neck access technique?",
    "options": {
      "A": "Scalpel cricothyroidotomy with a bougie and a size six cuffed tracheal tube",
      "B": "Needle cricothyroidotomy with a fourteen gauge cannula and low pressure oxygen",
      "C": "Emergency surgical tracheostomy performed between the third and fourth tracheal rings",
      "D": "Repeated attempts at laryngoscopy with progressively larger blades until successful"
    },
    "answer": "A",
    "explanation": "Current guidance for the adult recommends a scalpel technique using a stab incision through the cricothyroid membrane, a bougie railroaded into the trachea and a small cuffed tube, because it is quicker to teach, more reliable and provides a definitive airway. Narrow bore cannula techniques fail frequently and cause barotrauma. A formal tracheostomy takes too long in an emergency. Repeated laryngoscopy is what caused the emergency.",
    "id": 413
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which device is most appropriate for a patient with a known difficult airway who must remain awake for intubation?",
    "options": {
      "A": "A rigid laryngoscope with a Macintosh blade after full induction and neuromuscular blockade",
      "B": "A supraglottic airway inserted blindly after a rapid sequence induction with suxamethonium",
      "C": "A flexible bronchoscope with topical anesthesia and conscious sedation titrated carefully",
      "D": "A lighted stylet used without any topical anesthesia to preserve protective reflexes"
    },
    "answer": "C",
    "explanation": "Awake flexible bronchoscopic intubation with thorough topicalization and light sedation keeps the patient breathing and maintains airway tone until the tube is confirmed in place, which is why it remains the standard for an anticipated difficult airway. Inducing anesthesia first removes the safety of spontaneous ventilation. A supraglottic device does not secure the trachea. A lighted stylet without topicalization would not be tolerated.",
    "id": 414
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which nerve block is used to abolish the cough reflex below the vocal cords during awake intubation?",
    "options": {
      "A": "Superior laryngeal nerve block at the greater cornu of the hyoid, which covers the trachea",
      "B": "Transtracheal injection through the cricothyroid membrane, blocking recurrent laryngeal afferents",
      "C": "Glossopharyngeal nerve block at the palatoglossal fold, which covers the subglottic airway",
      "D": "Inferior alveolar nerve block, which covers sensation from the larynx and upper trachea"
    },
    "answer": "B",
    "explanation": "Injecting local anesthetic through the cricothyroid membrane at the end of expiration provokes a cough that sprays the solution over the tracheal mucosa, anesthetizing the territory of the recurrent laryngeal nerve below the cords. The superior laryngeal nerve supplies the larynx above the cords. The glossopharyngeal nerve covers the posterior tongue and oropharynx. The inferior alveolar nerve supplies the lower teeth.",
    "id": 415
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which second generation supraglottic airway feature improves safety over a first generation device?",
    "options": {
      "A": "A smaller cuff volume that reduces mucosal pressure but lowers the achievable seal",
      "B": "A rigid metal shaft that prevents kinking but removes the ability to pass a tracheal tube",
      "C": "The absence of any cuff, which removes the risk of overinflation and nerve injury",
      "D": "A gastric drain channel with a higher oropharyngeal seal pressure to reduce aspiration risk"
    },
    "answer": "D",
    "explanation": "Second generation devices add a separate channel that allows a gastric tube to be passed and regurgitated fluid to be vented away from the airway, and they achieve a higher seal pressure that permits positive pressure ventilation with less leak. A smaller cuff with a lower seal would be a step backwards. A rigid metal shaft is not a feature of these devices. They retain a cuff, which is what creates the seal.",
    "id": 416
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "How is correct placement of a tracheal tube most reliably confirmed?",
    "options": {
      "A": "Visualization of the tube passing the cords alone, which is definitive in every patient",
      "B": "Auscultation over both lung fields alone, which reliably excludes esophageal placement",
      "C": "A sustained capnograph waveform over several breaths together with bilateral chest movement",
      "D": "Misting of the tube with each breath, which cannot occur with esophageal intubation"
    },
    "answer": "C",
    "explanation": "A persisting carbon dioxide waveform over several breaths is the single most reliable confirmation and is the standard against which every other sign is judged, supported by direct visualization and chest examination. Visualization can be mistaken and the tube can be displaced afterwards. Auscultation is unreliable, particularly in the obese or noisy environment. Misting occurs with esophageal placement too and proves nothing.",
    "id": 417
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which complication is most characteristic of prolonged overinflation of a tracheal tube cuff?",
    "options": {
      "A": "Mucosal ischemia leading to tracheal stenosis, since capillary pressure is around thirty",
      "B": "Immediate rupture of the trachea, which occurs within minutes of any overinflation",
      "C": "Vocal cord paralysis caused by direct pressure of the cuff against the arytenoids",
      "D": "Aspiration of gastric contents, which becomes more likely as cuff pressure increases"
    },
    "answer": "A",
    "explanation": "Tracheal mucosal capillary perfusion pressure is roughly thirty centimeters of water, so a cuff inflated above this occludes the capillaries, and sustained ischemia leads to ulceration, cartilage damage and later stenosis, which is why cuff pressure is measured rather than guessed. Rupture is rare and usually traumatic. Recurrent laryngeal palsy from cuff pressure is described but far less common. A higher cuff pressure reduces rather than increases aspiration.",
    "id": 418
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "A patient develops stridor and respiratory distress shortly after extubation. Which management sequence is appropriate?",
    "options": {
      "A": "Immediate surgical tracheostomy without any attempt at medical management first",
      "B": "Sedation with a benzodiazepine to relieve anxiety, which is the usual underlying cause",
      "C": "Observation alone, since post extubation stridor always resolves within a few minutes",
      "D": "High flow oxygen, nebulized adrenaline and steroid, with preparation to reintubate"
    },
    "answer": "D",
    "explanation": "Post extubation stridor usually reflects laryngeal edema or laryngospasm, and the response is oxygen, nebulized adrenaline to reduce mucosal swelling, corticosteroid, an upright position and readiness to reintubate with a smaller tube if obstruction worsens. A tracheostomy is a last resort rather than a first move. Sedation removes the respiratory drive maintaining a marginal airway. Waiting without treatment risks complete obstruction.",
    "id": 419
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "What is the immediate management of laryngospasm under anesthesia that does not respond to jaw thrust and positive pressure?",
    "options": {
      "A": "Attempt forceful bag mask ventilation at high pressure until the cords are forced apart",
      "B": "Deepen anesthesia and give suxamethonium, using a small intravenous or intramuscular dose",
      "C": "Perform an immediate surgical airway, since laryngospasm rarely responds to any drug",
      "D": "Reduce the inspired oxygen concentration to avoid absorption atelectasis during the episode"
    },
    "answer": "B",
    "explanation": "If a jaw thrust with pressure at the laryngospasm notch and continuous positive airway pressure fail, the reflex is broken by deepening anesthesia with propofol or by paralyzing the patient, and a small dose of suxamethonium is effective even by the intramuscular route. Forceful ventilation inflates the stomach and worsens the situation. A surgical airway is not the next step. Reducing oxygen during hypoxia is indefensible.",
    "id": 420
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which patient factor most increases the risk of aspiration at induction?",
    "options": {
      "A": "Bowel obstruction with a distended abdomen and recent oral intake before an emergency operation",
      "B": "An elective procedure in a fasted healthy patient with well controlled reflux on treatment",
      "C": "A body mass index of twenty six in an otherwise healthy patient having day case surgery",
      "D": "A well controlled hiatus hernia in a patient fasted for eight hours before elective surgery"
    },
    "answer": "A",
    "explanation": "Obstruction raises intragastric pressure and volume while gastric emptying stops, and an emergency with recent intake removes any benefit from fasting, so the combination gives the highest risk and calls for a rapid sequence induction with gastric decompression. A fasted elective patient with treated reflux is much lower risk. A body mass index of twenty six is barely above normal. A treated hiatus hernia after adequate fasting carries modest risk.",
    "id": 421
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which videolaryngoscope characteristic explains why the view can be good while intubation remains difficult?",
    "options": {
      "A": "The camera is positioned behind the cords, so the tube must be advanced blindly at all times",
      "B": "The image is inverted, so the operator must mentally reverse every movement of the tube",
      "C": "The device cannot be used with a bougie or stylet of any kind during the intubation",
      "D": "A hyperangulated blade sees around a corner that a straight tracheal tube cannot follow"
    },
    "answer": "D",
    "explanation": "A steeply curved blade brings the glottis into view without a direct line of sight, but the tube must then negotiate the same corner, which is why a preformed rigid stylet matched to the blade curvature is used and why the view and the intubation are separate problems. The camera sits on the blade in front of the cords. The image is not inverted. Stylets and bougies are routinely used with these devices.",
    "id": 422
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "Which principle underlies the difficult airway algorithm's emphasis on limiting intubation attempts?",
    "options": {
      "A": "Repeated attempts have no physical consequence but waste time that could be used for surgery",
      "B": "Repeated attempts cause bleeding and edema that convert a difficult airway into an impossible one",
      "C": "Each attempt improves the view, so a fourth or fifth attempt is usually the successful one",
      "D": "The algorithm limits attempts only for legal reasons rather than for any physiological reason"
    },
    "answer": "B",
    "explanation": "Every attempt traumatises the airway, and the resulting blood and swelling progressively obscure the view and impair mask ventilation, which is how patients move from difficult intubation to a can not intubate can not oxygenate emergency. The consequences are physical rather than merely a delay. Views typically deteriorate rather than improve with repetition. The limit rests on well documented physiology and outcome data.",
    "id": 423
  },
  {
    "chapter": 27,
    "domain": "clinical",
    "question": "What should be documented and communicated after an unexpectedly difficult intubation?",
    "options": {
      "A": "A note in the anesthetic chart only, since the patient does not need to know the detail",
      "B": "A verbal handover to the recovery nurse, which is sufficient for future anesthetics",
      "C": "A detailed airway alert to the patient and the record, describing what worked and what failed",
      "D": "Nothing, provided the airway was eventually secured and the patient came to no harm"
    },
    "answer": "C",
    "explanation": "The patient should be told, given a written alert and where possible registered on a database, and the record should describe the grade of view, the devices tried, what succeeded and what failed, because this information may prevent a catastrophe at a future anesthetic. Confining it to the chart leaves the patient unable to warn anyone. A verbal handover is not durable. Recording nothing repeats the risk.",
    "id": 424
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "What is the physiological purpose of preoxygenation before induction, and what defines an adequate endpoint?",
    "options": {
      "A": "Raising the arterial oxygen tension above five hundred, shown by the pulse oximeter reading one hundred",
      "B": "Increasing the amount of dissolved oxygen in plasma, shown by three deep breaths of oxygen",
      "C": "Filling the functional residual capacity with oxygen, shown by an end tidal oxygen above ninety percent",
      "D": "Reducing the metabolic rate before apnea, shown by a fall in end tidal carbon dioxide"
    },
    "answer": "C",
    "explanation": "Replacing the nitrogen in the resting lung volume with oxygen creates a reservoir of about two liters that supports gas exchange during apnea, and an end tidal oxygen fraction above about ninety percent shows the washout is complete. A saturation of one hundred percent occurs long before denitrogenation is finished and is not the endpoint. Dissolved oxygen contributes very little. Preoxygenation does not lower the metabolic rate.",
    "id": 425
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which modification of a classical rapid sequence induction is now widely accepted?",
    "options": {
      "A": "Omitting preoxygenation entirely to shorten the time between induction and intubation",
      "B": "Gentle mask ventilation at low pressure to prevent desaturation while the drugs take effect",
      "C": "Applying cricoid pressure with at least forty newtons of force before consciousness is lost",
      "D": "Using a smaller induction dose so that the patient can protect their own airway throughout"
    },
    "answer": "B",
    "explanation": "Evidence that careful low pressure ventilation avoids desaturation without measurably increasing regurgitation has made gentle mask ventilation acceptable in patients likely to desaturate quickly, particularly the obese, the pregnant and the critically ill. Preoxygenation is the single most important step and is never omitted. Cricoid force of that size before loss of consciousness is uncomfortable and can obstruct. An inadequate induction dose risks awareness and coughing.",
    "id": 426
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which factor most influences the choice between a tracheal tube and a supraglottic airway for a given case?",
    "options": {
      "A": "The anesthetist's personal preference alone, since the two devices are clinically equivalent",
      "B": "The patient's age alone, with a tracheal tube used for everyone over sixty five years",
      "C": "The expected duration alone, with a supraglottic airway used for anything under four hours",
      "D": "Aspiration risk, surgical position and access, and the airway pressure ventilation will require"
    },
    "answer": "D",
    "explanation": "The decision turns on whether the patient is at risk of regurgitation, whether the head will be accessible during surgery, whether the position is prone or steeply head down and whether the ventilation strategy will exceed the seal pressure of a supraglottic device. The two devices are not equivalent in these respects. Age alone is not a determinant. Duration matters far less than these considerations.",
    "id": 427
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "A patient becomes hypotensive immediately after induction with propofol and fentanyl. What is the most likely mechanism?",
    "options": {
      "A": "Vasodilatation with reduced venous return, compounded by loss of the sympathetic response",
      "B": "Acute myocardial infarction, which is the commonest cause of hypotension at induction",
      "C": "Anaphylaxis to propofol, which occurs in about one in every hundred inductions",
      "D": "Hemorrhage, which is expected before the surgeon has made any incision at all"
    },
    "answer": "A",
    "explanation": "Propofol reduces vascular tone and venous return while blunting the baroreflex, and an opioid removes the sympathetic drive that had been maintaining pressure, so a fall is expected and is exaggerated in the hypovolemic and the elderly. Infarction is a rare cause at this moment. Anaphylaxis to propofol is far rarer than one in a hundred and would carry other features. Hemorrhage before incision is not plausible.",
    "id": 428
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which strategy best blunts the pressor response to laryngoscopy in a patient with cerebral aneurysm?",
    "options": {
      "A": "An opioid such as fentanyl or remifentanil given to peak effect before laryngoscopy begins",
      "B": "A larger dose of neuromuscular blocking drug given immediately before laryngoscopy",
      "C": "A vasodilator given after the tube is in place once the pressure has already risen",
      "D": "Hyperventilation to a carbon dioxide of twenty before induction to lower cerebral pressure"
    },
    "answer": "A",
    "explanation": "Laryngoscopy provokes a sympathetic surge, and an opioid timed so that its effect site concentration peaks at the moment of laryngoscopy is the most effective way to blunt it, with deep anesthesia and topical anesthesia as adjuncts. Neuromuscular blockade prevents movement but does nothing to the autonomic response. Treating the surge after it happens is too late. Aggressive hypocapnia risks ischemia and does not prevent the surge.",
    "id": 429
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which end tidal agent concentration is generally accepted as protective against awareness during maintenance?",
    "options": {
      "A": "At least two minimum alveolar concentrations regardless of the patient's age",
      "B": "Any measurable concentration, since the presence of agent excludes awareness entirely",
      "C": "At least zero point seven of one minimum alveolar concentration adjusted for age",
      "D": "Zero point three of one minimum alveolar concentration, which reliably prevents recall"
    },
    "answer": "C",
    "explanation": "Maintaining an age adjusted end tidal concentration of about zero point seven of one unit gives a wide margin against awareness, and modern machines display this value with an alarm, which is why alarms should not be disabled. Two units would cause unnecessary cardiovascular depression. A merely measurable concentration is not protective. Zero point three of one unit is around the concentration at which recall becomes possible.",
    "id": 430
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which sign is most suggestive of inadequate anesthetic depth in a paralyzed patient?",
    "options": {
      "A": "A fall in blood pressure with a falling heart rate during a period of surgical stimulation",
      "B": "Hypertension, tachycardia, lacrimation and sweating in the absence of another explanation",
      "C": "A rise in end tidal carbon dioxide with no change in blood pressure or heart rate",
      "D": "A widening of the peak to plateau airway pressure difference during controlled ventilation"
    },
    "answer": "B",
    "explanation": "With movement abolished by paralysis, the autonomic signs of sympathetic activation become the available evidence, so unexplained hypertension, tachycardia, sweating and lacrimation should prompt a check of anesthetic delivery. Falling pressure and rate suggest excessive depth or another problem. A rising carbon dioxide points to ventilation or metabolism. A widening pressure gradient indicates airway resistance.",
    "id": 431
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "What is the main advantage of total intravenous anesthesia over a volatile technique?",
    "options": {
      "A": "A measurable end tidal concentration that confirms delivery to the patient continuously",
      "B": "Complete elimination of any risk of awareness because the infusion cannot be interrupted",
      "C": "Faster onset than any inhalational technique in a patient breathing spontaneously",
      "D": "Less postoperative nausea and no operating room pollution, with a smoother emergence in many patients"
    },
    "answer": "D",
    "explanation": "An intravenous technique reduces nausea and vomiting, avoids waste gas in the operating room, is preferred where hypoxic pulmonary vasoconstriction matters and often gives a clear headed emergence. The measurable expired concentration is an advantage of the volatile technique rather than this one. The risk of awareness is arguably higher because delivery cannot be confirmed if a line disconnects. Onset speed is not the main claim.",
    "id": 432
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which failure mode is specific to total intravenous anesthesia and must be actively guarded against?",
    "options": {
      "A": "An empty vaporizer producing a fall in the measured end tidal agent concentration",
      "B": "A disconnected, leaking or tissued infusion line delivering drug nowhere near the circulation",
      "C": "An exhausted carbon dioxide absorber allowing rebreathing during a low flow anesthetic",
      "D": "A stuck unidirectional valve in the breathing circuit causing a rise in inspired carbon dioxide"
    },
    "answer": "B",
    "explanation": "With no expired concentration to confirm delivery, a line that has come apart, leaked at a connector or infiltrated the tissues can leave the patient receiving nothing while the pump reports normal operation, which is why the cannula and the whole line should be visible and checked. An empty vaporizer, a spent absorber and a stuck valve are all failures of the inhalational and circuit side rather than of an intravenous technique.",
    "id": 433
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which criteria should be met before extubating a patient at the end of a general anesthetic?",
    "options": {
      "A": "Awake and obeying commands, adequate reversal confirmed, regular breathing and stable observations",
      "B": "A train of four count of two twitches, which shows sufficient recovery for airway protection",
      "C": "Absence of any cough reflex, which shows the airway will not be irritated by removal",
      "D": "A core temperature below thirty five degrees, which reduces the metabolic demand of emergence"
    },
    "answer": "A",
    "explanation": "Safe extubation requires the patient to be awake with intact airway reflexes, neuromuscular function objectively confirmed to have recovered, adequate spontaneous ventilation, normothermia and stable hemodynamics, with the equipment for reintubation ready. Two twitches represent substantial residual block. An absent cough reflex means the airway is unprotected. Hypothermia is a reason to delay extubation rather than a criterion for it.",
    "id": 434
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "What is the rationale for a deep extubation technique, and in whom is it inappropriate?",
    "options": {
      "A": "It protects the airway more completely, and is inappropriate only in children under five years",
      "B": "It shortens recovery room stay, and is inappropriate only where postoperative nausea is likely",
      "C": "It avoids coughing and straining, and is inappropriate where aspiration risk or a difficult airway exists",
      "D": "It reduces the dose of reversal agent needed, and is inappropriate in patients with asthma"
    },
    "answer": "C",
    "explanation": "Removing the tube while the patient is still deeply anesthetized avoids the coughing and hemodynamic surge that can threaten a fresh eye, ear or intracranial procedure, but it leaves the airway unprotected and unsupported, so it must not be used where the airway was difficult or where the stomach may be full. It offers less rather than more airway protection. It is used in children and is helpful in asthma.",
    "id": 435
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which technique is used to allow a controlled reintubation if extubation fails in a high risk patient?",
    "options": {
      "A": "A nasopharyngeal airway left in place, which allows a tracheal tube to be passed through it",
      "B": "A supraglottic airway inserted immediately after extubation in every high risk patient",
      "C": "A tracheostomy performed prophylactically before extubation is attempted in any difficult airway",
      "D": "An airway exchange catheter left in the trachea, permitting oxygenation and railroaded reintubation"
    },
    "answer": "D",
    "explanation": "A hollow exchange catheter left through the cords is usually tolerated, allows oxygen insufflation and gives a guide over which a tube can be railroaded if the patient fails, which is why it features in extubation guidelines for the at risk airway. A nasopharyngeal airway does not enter the trachea. A supraglottic device is a rescue rather than a planned conduit here. Prophylactic tracheostomy is disproportionate.",
    "id": 436
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "A patient develops negative pressure pulmonary edema after an episode of laryngospasm. What is the mechanism?",
    "options": {
      "A": "Positive pressure ventilation against the closed cords forces fluid into the alveolar space",
      "B": "Left ventricular failure caused directly by the hypoxia of the laryngospasm episode",
      "C": "Forceful inspiration against a closed glottis creates a large negative intrathoracic pressure",
      "D": "Aspiration of gastric acid during the period of glottic closure and subsequent inflammation"
    },
    "answer": "C",
    "explanation": "A vigorous inspiratory effort against an obstructed airway generates a markedly negative intrathoracic pressure that increases venous return, raises transmural pulmonary capillary pressure and drives fluid into the alveoli, typically in a young muscular patient. Positive pressure would not produce this. Ventricular failure is not the primary event. Aspiration causes a chemical pneumonitis with a different time course and appearance.",
    "id": 437
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which approach to postoperative nausea and vomiting prophylaxis is best supported?",
    "options": {
      "A": "Giving a single high dose of one antiemetic to every patient regardless of risk",
      "B": "Giving no prophylaxis and treating symptoms only when they appear in recovery",
      "C": "Doubling the dose of a single antiemetic rather than adding a second different drug",
      "D": "Combining antiemetics from different classes according to the number of risk factors present"
    },
    "answer": "D",
    "explanation": "Because several receptor systems drive vomiting, combining drugs acting at different receptors gives an additive effect, and risk scoring identifies who needs one, two or more agents alongside a technique that avoids emetogenic drugs. A uniform single dose overtreats the low risk and undertreats the high risk. Waiting for symptoms is less effective than prevention. Doubling one drug adds side effects without matching the benefit of combination.",
    "id": 438
  },
  {
    "chapter": 28,
    "domain": "clinical",
    "question": "Which feature distinguishes emergence delirium from residual anesthetic effect in recovery?",
    "options": {
      "A": "Reduced conscious level with slow regular breathing and pinpoint pupils on examination",
      "B": "Agitation and disorientation with normal oxygenation, glucose and hemodynamics on assessment",
      "C": "Complete unresponsiveness with absent airway reflexes and a rising carbon dioxide",
      "D": "Progressive weakness with a train of four ratio of one and full recovery of grip strength"
    },
    "answer": "B",
    "explanation": "Emergence delirium presents as agitation, confusion and inconsolable distress in a patient whose oxygenation, ventilation, glucose, pain control and bladder are all satisfactory, which is why those causes must be excluded before the label is applied. A reduced conscious level with pinpoint pupils suggests opioid effect. Unresponsiveness with a rising carbon dioxide suggests hypoventilation. A normal ratio with good grip excludes residual blockade.",
    "id": 439
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which factor most influences the spread of a hyperbaric spinal anesthetic solution?",
    "options": {
      "A": "Baricity of the solution together with the patient's position in the minutes after injection",
      "B": "The speed of injection, which is the dominant determinant of the final block height",
      "C": "The patient's weight, which reliably predicts the segmental level achieved by a fixed dose",
      "D": "The gauge of the spinal needle, which determines how far the solution travels cephalad"
    },
    "answer": "A",
    "explanation": "A solution denser than cerebrospinal fluid moves under gravity, so baricity and patient position dominate spread, along with dose and the curvature of the spine. Injection speed and barbotage have a modest and inconsistent effect. Weight correlates poorly with block height in adults, though height and pregnancy matter. Needle gauge affects the risk of headache rather than the spread of the solution.",
    "id": 440
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Why does a spinal anesthetic produce hypotension, and what is the first line treatment?",
    "options": {
      "A": "Sympathetic blockade causes venodilatation, treated with a vasopressor and appropriate fluid",
      "B": "Direct myocardial depression by the local anesthetic, treated with lipid emulsion immediately",
      "C": "Blockade of the vagus nerve, treated with an anticholinergic drug given intravenously",
      "D": "Reduced systemic vascular resistance alone, treated by placing the patient head down steeply"
    },
    "answer": "A",
    "explanation": "Preganglionic sympathetic fibers are blocked several segments above the sensory level, and the resulting venodilatation reduces venous return and cardiac output, so a vasopressor is given alongside sensible fluid loading rather than fluid alone. There is no direct myocardial depression at these doses. The vagus is not blocked, and a high block can leave vagal tone unopposed. Steep head down positioning risks a higher block.",
    "id": 441
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "A patient develops bradycardia and hypotension twenty minutes after a spinal to T4. Which mechanism explains the bradycardia?",
    "options": {
      "A": "Direct action of the local anesthetic on the sinoatrial node reached by systemic absorption",
      "B": "Reflex vagal stimulation caused by distension of the bladder during the block",
      "C": "Blockade of the cardiac accelerator fibers arising from the first to fourth thoracic segments",
      "D": "Hypothermia from vasodilatation, which slows conduction through the atrioventricular node"
    },
    "answer": "C",
    "explanation": "The sympathetic supply to the heart leaves the cord between the first and fourth thoracic segments, so a block reaching that level removes the accelerator drive and leaves vagal tone unopposed, and a reduction in venous return adds a further reflex slowing. Systemic absorption from a spinal dose is far too small to act on the node. Bladder distension is not the cause here. Hypothermia develops too slowly to explain this.",
    "id": 442
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which needle characteristic most reduces the incidence of post dural puncture headache?",
    "options": {
      "A": "A large gauge cutting tip, which produces a clean hole that seals more rapidly",
      "B": "A small gauge pencil point tip, which separates rather than cuts the dural fibers",
      "C": "A short bevel cutting needle inserted perpendicular to the long axis of the spine",
      "D": "A blunt introducer used alone without any spinal needle passing through the dura"
    },
    "answer": "B",
    "explanation": "Fine pencil point needles such as the Whitacre and Sprotte designs push the dural fibers aside rather than cutting them, and the combination of small diameter and non cutting tip gives the lowest reported headache rates. A large cutting needle produces the highest rate. A cutting needle inserted perpendicular to the fibers is the worst orientation. An introducer does not itself cross the dura.",
    "id": 443
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "What is the definitive treatment for a severe post dural puncture headache that has not settled with conservative measures?",
    "options": {
      "A": "Intravenous caffeine infusion continued for seven days, which is curative in most patients",
      "B": "Strict bed rest for two weeks, which allows the dural defect to close spontaneously",
      "C": "A repeat lumbar puncture at the same level to release the pressure causing the headache",
      "D": "An epidural blood patch, injecting autologous blood at or near the level of the puncture"
    },
    "answer": "D",
    "explanation": "Injecting fifteen to twenty milliliters of the patient's own blood into the epidural space seals the leak and raises cerebrospinal fluid pressure, giving rapid relief in the majority. Caffeine gives temporary relief at best and is not curative. Bed rest relieves symptoms while the patient is lying down but does not speed healing. A further dural puncture would create a second leak and worsen the problem.",
    "id": 444
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which symptom combination after neuraxial blockade should prompt urgent imaging for epidural hematoma?",
    "options": {
      "A": "A headache worse on sitting and relieved by lying flat, with normal limb power throughout",
      "B": "Shivering and mild hypotension appearing within ten minutes of the injection being given",
      "C": "Transient buttock and thigh pain appearing on the day after an uneventful spinal anesthetic",
      "D": "Back pain with a block that is denser or longer than expected and new bladder dysfunction"
    },
    "answer": "D",
    "explanation": "A block that deepens or fails to regress on schedule, especially with back pain and sphincter disturbance, suggests cord or cauda equina compression, and magnetic resonance imaging with surgical decompression within hours determines whether the patient walks again. A postural headache indicates a dural puncture. Shivering and hypotension are common early effects. Transient buttock and thigh pain suggests transient neurological symptoms.",
    "id": 445
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "How does the loss of resistance technique identify the epidural space?",
    "options": {
      "A": "Resistance to the plunger increases sharply as the needle tip enters the epidural space",
      "B": "Resistance to the plunger disappears as the needle tip passes through the ligamentum flavum",
      "C": "Cerebrospinal fluid appears at the needle hub once the epidural space has been entered",
      "D": "A distinct pop is felt as the needle passes through the dura into the subarachnoid space"
    },
    "answer": "B",
    "explanation": "The ligamentum flavum offers firm resistance to injection, and when the tip passes beyond it into the epidural space the plunger moves freely, which is the signal to stop advancing. Resistance falls rather than rises. Cerebrospinal fluid at the hub means the dura has been punctured, which is a complication of this technique. A pop through the dura indicates the needle has gone too far.",
    "id": 446
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "What is the purpose of a test dose through an epidural catheter, and what does a positive result look like?",
    "options": {
      "A": "To detect intravascular or intrathecal placement, shown by tachycardia or a rapid dense block",
      "B": "To confirm the catheter tip lies in the correct segment, shown by a bilateral sensory level",
      "C": "To assess the patient's sensitivity to local anesthetic, shown by perioral tingling only",
      "D": "To flush the catheter of air, shown by free flow of solution without any resistance"
    },
    "answer": "A",
    "explanation": "A small volume containing local anesthetic and adrenaline is given to detect misplacement, so a rise in heart rate suggests the catheter is in a vein while a rapid dense motor and sensory block suggests it is in the cerebrospinal fluid. It does not identify the segmental level. It is not a sensitivity test. Flushing the catheter is not the purpose, and free flow does not exclude misplacement.",
    "id": 447
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which complication is characteristic of an accidental total spinal after an intended epidural injection?",
    "options": {
      "A": "Slow onset unilateral leg weakness developing over the following two to three hours",
      "B": "Isolated urinary retention with normal power, sensation and cardiovascular observations",
      "C": "Rapid ascending block with apnea, profound hypotension and loss of consciousness",
      "D": "A gradual headache developing over twenty four hours and worse on standing upright"
    },
    "answer": "C",
    "explanation": "An epidural volume delivered into the cerebrospinal fluid blocks the whole cord and brainstem, so the block ascends quickly, the intercostals and diaphragm fail, sympathetic blockade is total and consciousness is lost, requiring immediate airway control, ventilation and cardiovascular support. A slow unilateral weakness suggests a different problem. Isolated retention is a minor effect. A postural headache indicates a dural puncture rather than a total spinal.",
    "id": 448
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which peripheral block provides analgesia for the anterior and medial thigh and the knee?",
    "options": {
      "A": "The sciatic nerve block, which covers the anterior thigh and the whole of the knee",
      "B": "The obturator nerve block, which covers the anterior thigh and the entire hip joint",
      "C": "The lateral cutaneous nerve block, which covers the knee joint and the medial calf",
      "D": "The femoral nerve block, which covers the anterior thigh and the medial lower leg"
    },
    "answer": "D",
    "explanation": "The femoral nerve supplies the anterior thigh muscles, much of the knee and, through its saphenous branch, the skin of the medial leg down to the ankle, which is why it is used for knee surgery and femoral fractures. The sciatic nerve supplies the posterior thigh and everything below the knee except the saphenous territory. The obturator nerve supplies the medial thigh and part of the hip. The lateral cutaneous nerve is purely sensory to the lateral thigh.",
    "id": 449
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which advantage does an adductor canal block offer over a femoral nerve block for knee surgery?",
    "options": {
      "A": "It largely spares quadriceps power, so the patient can mobilize earlier with less fall risk",
      "B": "It blocks the sciatic nerve as well, so no additional posterior block is required",
      "C": "It lasts substantially longer because the nerve is smaller and the canal holds the solution",
      "D": "It removes the need for any systemic analgesia after total knee replacement surgery"
    },
    "answer": "A",
    "explanation": "Blocking predominantly sensory branches within the adductor canal gives analgesia to the knee while preserving most quadriceps strength, which allows earlier safe mobilization and reduces the risk of falling. It does not reach the sciatic nerve. Duration is comparable rather than substantially longer. No single block removes the need for multimodal systemic analgesia after major joint surgery.",
    "id": 450
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which ultrasound finding indicates that an injection is intraneural rather than perineural?",
    "options": {
      "A": "Spread of injectate in a circumferential ring separating the nerve from surrounding tissue",
      "B": "Displacement of the nerve away from the needle tip as the solution is deposited",
      "C": "Swelling of the nerve with the injectate expanding within the hypoechoic fascicular pattern",
      "D": "Anechoic fluid tracking along the fascial plane between two adjacent muscle bellies"
    },
    "answer": "C",
    "explanation": "An injection inside the nerve makes it visibly swell and expand, and it is usually accompanied by high injection pressure and often pain, so injection must stop immediately. A circumferential doughnut of solution around the nerve is the appearance being aimed for. A nerve moving away from the needle indicates the tip is outside it. Fluid tracking along a fascial plane is the expected picture in a plane block.",
    "id": 451
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which monitoring measure most reduces the risk of nerve injury during a peripheral block?",
    "options": {
      "A": "Continuous electrocardiography, which detects the earliest sign of nerve contact by the needle",
      "B": "Injection pressure monitoring, since a high opening pressure suggests an intrafascicular tip",
      "C": "Capnography, since a rise in carbon dioxide accompanies intraneural injection reliably",
      "D": "Pulse oximetry on the blocked limb, which falls immediately if the nerve is punctured"
    },
    "answer": "B",
    "explanation": "Injecting against high pressure suggests the tip lies within a fascicle or against a tight structure, so monitoring opening pressure and stopping above a threshold adds a layer of protection alongside ultrasound and nerve stimulation. Electrocardiography monitors cardiac rhythm and detects systemic toxicity rather than needle position. Capnography and limb oximetry give no information about nerve contact.",
    "id": 452
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which nerve stimulator current threshold suggests the needle tip is dangerously close to the nerve?",
    "options": {
      "A": "A motor response first appearing at one point five milliamps, suggesting the tip is too close",
      "B": "No motor response at five milliamps, which confirms the tip is within the nerve itself",
      "C": "A motor response persisting below about zero point two milliamps, suggesting intraneural placement",
      "D": "A motor response at zero point five milliamps, which always indicates intraneural placement"
    },
    "answer": "C",
    "explanation": "A response that continues at very low current implies the tip is extremely close to or within the nerve, so the needle should be withdrawn slightly before injection. A response appearing only at high current suggests the tip is too far away. Absence of a response at high current suggests the tip is nowhere near the nerve. A response around zero point five milliamps is the conventional target for a perineural position.",
    "id": 453
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "Which block is most appropriate for analgesia after open thoracotomy when an epidural is contraindicated?",
    "options": {
      "A": "A paravertebral block, which produces unilateral segmental somatic and sympathetic blockade",
      "B": "A femoral nerve block, which covers the lower thoracic dermatomes through spread",
      "C": "An interscalene block, which covers the thoracic wall through the brachial plexus",
      "D": "A transversus abdominis plane block, which covers the thoracic wall above the costal margin"
    },
    "answer": "A",
    "explanation": "Injecting into the paravertebral space produces a unilateral block of several thoracic segments with analgesia comparable to an epidural and less hypotension and urinary retention, which makes it the usual alternative for thoracic surgery. The femoral nerve supplies the lower limb. The interscalene approach covers the shoulder and upper arm. A transversus abdominis plane block covers the abdominal wall below the costal margin.",
    "id": 454
  },
  {
    "chapter": 29,
    "domain": "clinical",
    "question": "What is the most important safety step before performing any regional block?",
    "options": {
      "A": "Administration of a sedative so the patient does not move during needle placement",
      "B": "A stop before you block check of side, site and consent with monitoring and resuscitation ready",
      "C": "Confirmation that the surgeon has already marked the incision line on the skin",
      "D": "Measurement of the patient's plasma protein level to calculate the maximum dose"
    },
    "answer": "B",
    "explanation": "A formal pause immediately before needle insertion to confirm the correct patient, side and site alongside consent, allergy, coagulation status and the availability of monitoring, resuscitation drugs and lipid emulsion is the step that prevents wrong side blocks and unmanaged toxicity. Sedation is optional and can obscure warning symptoms. A surgical mark is helpful but not sufficient. Routine protein measurement is not part of practice.",
    "id": 455
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which composition difference makes a balanced crystalloid preferable to normal saline for large volume resuscitation?",
    "options": {
      "A": "A higher chloride concentration than plasma, which corrects the acidosis of shock directly",
      "B": "A much higher sodium concentration, which draws fluid from the interstitium into the plasma",
      "C": "The presence of albumin, which holds the infused volume within the vascular compartment",
      "D": "A chloride concentration near plasma with a bicarbonate precursor, avoiding hyperchloremic acidosis"
    },
    "answer": "D",
    "explanation": "Balanced solutions carry roughly ninety eight to one hundred and eleven millimoles per liter of chloride together with lactate, acetate or gluconate that is metabolized to bicarbonate, so they avoid the hyperchloremic acidosis that follows large volumes of saline. Saline has the higher chloride and causes rather than corrects acidosis. Sodium content is similar to or slightly below that of saline. Crystalloids contain no albumin.",
    "id": 456
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Why are synthetic starch colloids no longer recommended for resuscitation in the critically ill?",
    "options": {
      "A": "Trials showed increased renal replacement therapy and mortality without an outcome benefit",
      "B": "They proved too expensive to justify, although the clinical outcomes were clearly superior",
      "C": "They caused hyperchloremic acidosis more severely than any crystalloid solution",
      "D": "They were withdrawn because they cannot be stored at normal room temperature safely"
    },
    "answer": "A",
    "explanation": "Large randomized trials in sepsis and general critical illness found more renal replacement therapy and, in some, higher mortality with hydroxyethyl starch, with no advantage in volume or outcome, which led regulators to restrict its use. Cost was not the deciding issue. The acidosis problem belongs to chloride rich crystalloid. Storage was never the difficulty.",
    "id": 457
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "What is the transfusion threshold now recommended for most stable hospitalized patients without acute coronary syndrome?",
    "options": {
      "A": "A hemoglobin of one hundred grams per liter, since liberal transfusion improves oxygen delivery",
      "B": "A hemoglobin of one hundred and twenty grams per liter, matching the lower limit of normal",
      "C": "A hemoglobin of seventy grams per liter, since restrictive transfusion is at least as safe",
      "D": "Any hemoglobin, since the decision should rest on the hematocrit rather than hemoglobin"
    },
    "answer": "C",
    "explanation": "Multiple randomized comparisons have shown that a restrictive threshold around seventy grams per liter gives outcomes as good as or better than a liberal strategy, with fewer transfusion related complications, and a slightly higher threshold is used in acute coronary syndrome. A threshold of one hundred represents the liberal strategy that was tested and not supported. A normal value is not a transfusion target. Hematocrit is a proportional restatement of the same measurement.",
    "id": 458
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which principle underlies damage control resuscitation in major hemorrhage?",
    "options": {
      "A": "Large volume crystalloid to restore normal blood pressure before any surgical intervention",
      "B": "Red cells alone until the hemoglobin is normal, with plasma withheld until bleeding stops",
      "C": "Delaying all transfusion until formal laboratory coagulation results are available",
      "D": "Early balanced blood products, limited crystalloid and rapid surgical control of bleeding"
    },
    "answer": "D",
    "explanation": "The approach gives red cells, plasma and platelets in a balanced ratio from the outset, keeps crystalloid to a minimum, tolerates a lower blood pressure until bleeding is controlled and prioritises rapid hemostasis, because dilution, acidosis and hypothermia together drive the coagulopathy. Large volume crystalloid dilutes clotting factors and displaces clot. Red cells alone produce a dilutional coagulopathy. Waiting for laboratory results costs time the patient does not have.",
    "id": 459
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which components make up the lethal triad of trauma, and why does each matter?",
    "options": {
      "A": "Hypoxia, hypercapnia and hypertension, which together reduce cerebral perfusion",
      "B": "Hypothermia, acidosis and coagulopathy, each of which worsens the other two",
      "C": "Hyperglycemia, hypernatremia and hypocalcemia, which impair myocardial function",
      "D": "Anemia, leucocytosis and thrombocytosis, which together indicate an inflammatory response"
    },
    "answer": "B",
    "explanation": "Cold slows the enzymatic reactions of coagulation, acidosis impairs the function of clotting factor complexes and the resulting coagulopathy causes further bleeding, which deepens both the cold and the acidosis, so all three must be attacked at once with warming, hemostasis and product replacement. The remaining combinations describe other clinical problems and are not the recognized triad in trauma.",
    "id": 460
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "What is the role of tranexamic acid in traumatic hemorrhage, and what timing matters?",
    "options": {
      "A": "It inhibits fibrinolysis and reduces mortality when given within three hours of injury",
      "B": "It replaces fibrinogen directly and can be given at any time in the first week after injury",
      "C": "It reverses warfarin by restoring vitamin K dependent factor synthesis within minutes",
      "D": "It stimulates platelet production and is therefore given only after the platelet count falls"
    },
    "answer": "A",
    "explanation": "Tranexamic acid blocks the binding of plasminogen to fibrin and so prevents clot breakdown, and trial evidence shows a mortality benefit when it is given within three hours, with possible harm when given later. It does not replace fibrinogen, which requires cryoprecipitate or concentrate. It has no effect on vitamin K dependent factors. It does not stimulate platelet production.",
    "id": 461
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which transfusion reaction presents with fever, hypotension and hemoglobinuria shortly after starting a unit?",
    "options": {
      "A": "Febrile nonhemolytic reaction, which is benign and requires only slowing the transfusion",
      "B": "Transfusion associated circulatory overload, which presents with hypertension and edema",
      "C": "Delayed hemolytic reaction, which presents about ten days after the transfusion is given",
      "D": "Acute hemolytic reaction, usually from an ABO incompatible unit given after a clerical error"
    },
    "answer": "D",
    "explanation": "Antibodies against mismatched red cells cause intravascular hemolysis with fever, loin pain, hypotension, free hemoglobin in the urine and disseminated intravascular coagulation, and the transfusion must be stopped immediately, most such events arising from a patient identification error. A febrile nonhemolytic reaction causes fever without hemolysis. Circulatory overload causes breathlessness with a raised pressure. A delayed reaction appears days later with a falling hemoglobin.",
    "id": 462
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "How is transfusion related acute lung injury distinguished from circulatory overload?",
    "options": {
      "A": "It presents with hypertension and a raised jugular venous pressure with peripheral edema",
      "B": "It responds promptly to diuretic therapy, which distinguishes it from every other reaction",
      "C": "It presents with hypotension and a normal filling pressure rather than a raised one",
      "D": "It occurs only after platelet transfusion and never after red cells or plasma are given"
    },
    "answer": "C",
    "explanation": "Lung injury from donor antibodies produces noncardiogenic pulmonary edema with bilateral infiltrates, hypoxemia, fever and hypotension in a patient whose filling pressures are normal, which separates it from overload where the pressure is high. Hypertension with a raised venous pressure and edema describes overload. Diuretics help overload rather than lung injury. It can follow any plasma containing component.",
    "id": 463
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which product is indicated when the fibrinogen concentration falls below one and a half grams per liter during obstetric hemorrhage?",
    "options": {
      "A": "Platelets alone, since the platelet count determines fibrin formation in obstetric bleeding",
      "B": "Cryoprecipitate or fibrinogen concentrate, since fibrinogen falls first and earliest in this setting",
      "C": "Packed red cells alone, since restoring oxygen carriage corrects the coagulopathy",
      "D": "Vitamin K, since obstetric hemorrhage causes an acute deficiency of that vitamin"
    },
    "answer": "B",
    "explanation": "Fibrinogen is consumed early in major obstetric bleeding and a level below about two grams per liter predicts progression, so cryoprecipitate or fibrinogen concentrate is given to restore it, guided where possible by viscoelastic testing. Platelets address a different part of hemostasis. Red cells restore oxygen carriage but do not replace clotting factors. Vitamin K works over hours and is not deficient in this situation.",
    "id": 464
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which viscoelastic testing parameter reflects clot strength and therefore fibrinogen and platelet contribution?",
    "options": {
      "A": "Reaction time or clotting time, measured from the start of the test to the first clot formation",
      "B": "The lysis index at thirty minutes, which measures how much clot has broken down",
      "C": "The alpha angle alone, which measures the concentration of vitamin K dependent factors",
      "D": "Maximum amplitude or maximum clot firmness, measured at the widest point of the trace"
    },
    "answer": "D",
    "explanation": "The widest point of the trace reflects the strength of the formed clot, which depends chiefly on fibrinogen and platelets, and a specific assay that removes the platelet contribution isolates the fibrinogen component. Reaction time reflects the initiation phase and the clotting factors. The lysis index measures fibrinolysis. The alpha angle reflects the speed of clot build up rather than vitamin K dependent factor concentration.",
    "id": 465
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which agent reverses warfarin most rapidly in a patient with life threatening bleeding?",
    "options": {
      "A": "Fresh frozen plasma alone, which corrects the ratio within about five minutes",
      "B": "Intravenous vitamin K alone, which restores clotting factor levels within fifteen minutes",
      "C": "Prothrombin complex concentrate with intravenous vitamin K given at the same time",
      "D": "Protamine sulfate, which neutralizes warfarin in a fixed ratio by direct binding"
    },
    "answer": "C",
    "explanation": "Concentrate replaces the missing vitamin K dependent factors immediately in a small volume, and vitamin K is given alongside because the concentrate is short lived and warfarin persists. Plasma requires large volumes, takes time to thaw and infuse and corrects incompletely. Vitamin K alone takes six to twelve hours to work. Protamine reverses heparin and has no effect on warfarin.",
    "id": 466
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which specific reversal agent is available for dabigatran?",
    "options": {
      "A": "Idarucizumab, a monoclonal antibody fragment that binds dabigatran with high affinity",
      "B": "Andexanet alfa, which is the specific reversal agent for direct thrombin inhibitors",
      "C": "Protamine sulfate, which binds dabigatran in the same way that it binds heparin",
      "D": "Vitamin K, since dabigatran acts by inhibiting vitamin K dependent factor synthesis"
    },
    "answer": "A",
    "explanation": "Idarucizumab binds dabigatran with an affinity far greater than that of the drug for thrombin and reverses its effect within minutes. Andexanet alfa is the reversal agent for the direct factor Xa inhibitors such as apixaban and rivaroxaban rather than for a thrombin inhibitor. Protamine binds heparin only. Dabigatran inhibits thrombin directly and does not interfere with vitamin K dependent synthesis.",
    "id": 467
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which metabolic complication should be anticipated during rapid transfusion of many units of stored blood?",
    "options": {
      "A": "Hypercalcemia from calcium released as stored red cells break down during transfusion",
      "B": "Citrate induced hypocalcemia with hypotension, prolonged QT interval and reduced contractility",
      "C": "Hypokalemia from potassium moving into cells as the stored blood rewarms in the patient",
      "D": "Metabolic alkalosis from the immediate metabolism of citrate to bicarbonate in the liver"
    },
    "answer": "B",
    "explanation": "Citrate anticoagulant binds ionized calcium, and when transfusion outpaces hepatic citrate metabolism, particularly in a cold or shocked patient with poor liver perfusion, ionized calcium falls and causes hypotension, arrhythmia and impaired contractility, so calcium is given and monitored. Calcium falls rather than rises. Stored blood delivers a potassium load, so hyperkalemia is the concern. Alkalosis appears later once citrate is eventually metabolized.",
    "id": 468
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which measure is central to a patient blood management programme before elective surgery?",
    "options": {
      "A": "Identifying and treating preoperative anemia and iron deficiency well before the operation",
      "B": "Transfusing every anemic patient to a normal hemoglobin on the day before surgery",
      "C": "Stopping all antiplatelet and anticoagulant drugs four weeks before any procedure",
      "D": "Avoiding all preoperative blood tests so that mild anemia does not delay the list"
    },
    "answer": "A",
    "explanation": "Preoperative anemia is common, independently associated with worse outcome and often correctable with iron, so finding it early enough to treat is the first pillar of blood management, alongside minimizing blood loss and applying restrictive thresholds. Transfusing to normal the day before exposes the patient to risk without addressing the cause. Blanket withdrawal of antithrombotic drugs creates thrombotic risk. Avoiding testing hides the problem.",
    "id": 469
  },
  {
    "chapter": 30,
    "domain": "clinical",
    "question": "Which statement about cell salvage is correct?",
    "options": {
      "A": "It returns whole blood complete with platelets and clotting factors ready for reinfusion",
      "B": "It is absolutely contraindicated in all obstetric surgery under every circumstance",
      "C": "It returns washed autologous red cells without plasma, platelets or clotting factors",
      "D": "It removes the need for any monitoring of coagulation during major hemorrhage"
    },
    "answer": "C",
    "explanation": "The device collects shed blood, washes it and returns concentrated red cells in saline, so plasma proteins, platelets and clotting factors are discarded and must be replaced separately when large volumes are returned. It does not return whole blood. Its use in obstetrics is now accepted with appropriate precautions rather than being absolutely contraindicated. Coagulation monitoring becomes more rather than less important.",
    "id": 470
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which nerve is the most commonly injured during anesthesia, and what position protects it?",
    "options": {
      "A": "The median nerve, protected by pronating the forearm and extending the wrist fully",
      "B": "The ulnar nerve, protected by supinating the forearm and padding the medial elbow",
      "C": "The radial nerve, protected by abducting the arm beyond ninety degrees on a board",
      "D": "The axillary nerve, protected by placing the arm across the chest and strapping it"
    },
    "answer": "B",
    "explanation": "The ulnar nerve lies superficially in the cubital tunnel behind the medial epicondyle with little protective tissue, and pronation presses it against the table, so the forearm is supinated or kept neutral with the elbow padded. The median nerve is less exposed and full wrist extension risks carpal tunnel compression. Abduction beyond ninety degrees stretches the brachial plexus. Strapping the arm across the chest does not protect the axillary nerve.",
    "id": 471
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which positioning error most risks brachial plexus injury?",
    "options": {
      "A": "Arm adduction alongside the body with the elbow flexed to thirty degrees and padded",
      "B": "Placing the arm on a padded board at seventy degrees of abduction with slight flexion",
      "C": "Tucking the arm at the side with the palm facing the thigh and the wrist in neutral",
      "D": "Arm abduction beyond ninety degrees with external rotation and posterior shoulder displacement"
    },
    "answer": "D",
    "explanation": "Abduction beyond ninety degrees with external rotation and the shoulder allowed to fall backward stretches the plexus over the humeral head and the first rib, which is why the limit of ninety degrees is applied and shoulder braces are avoided in the head down position. Adduction with a padded flexed elbow is safe. Seventy degrees of abduction is within the accepted range. Tucking the arm neutrally is the recommended alternative.",
    "id": 472
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "A patient develops foot drop after prolonged lithotomy positioning. Which nerve was injured and where?",
    "options": {
      "A": "The femoral nerve, compressed under the inguinal ligament by excessive hip flexion",
      "B": "The common peroneal nerve, compressed against the fibular head by the stirrup support",
      "C": "The sciatic nerve, compressed at the greater sciatic foramen by external hip rotation",
      "D": "The obturator nerve, compressed within the obturator canal by prolonged hip abduction"
    },
    "answer": "B",
    "explanation": "The common peroneal nerve winds superficially around the neck of the fibula with almost no covering, so pressure from a stirrup or a poorly padded support causes loss of dorsiflexion and eversion with numbness over the dorsum of the foot. Femoral nerve injury causes quadriceps weakness and loss of the knee jerk. Sciatic injury causes wider deficits below the knee. Obturator injury affects hip adduction and medial thigh sensation.",
    "id": 473
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which complication is most specifically associated with the steep head down lithotomy position for prolonged robotic surgery?",
    "options": {
      "A": "Reduced intraocular pressure with a fall in intracranial pressure and facial pallor",
      "B": "Increased functional residual capacity with improved respiratory compliance",
      "C": "Raised intraocular and intracranial pressure with facial and airway edema",
      "D": "Reduced venous return with a fall in central venous pressure and cardiac filling"
    },
    "answer": "C",
    "explanation": "Prolonged steep head down tilt raises venous pressure in the head and neck, which increases intraocular and intracranial pressure and produces facial, conjunctival and laryngeal edema that must be assessed before extubation. Both pressures rise rather than fall. The abdominal contents push the diaphragm cephalad, so functional residual capacity falls and compliance worsens. Venous return and filling pressures increase.",
    "id": 474
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which factor is most strongly associated with perioperative ischemic optic neuropathy?",
    "options": {
      "A": "Brief supine surgery under regional anesthesia with minimal blood loss",
      "B": "Direct pressure on the globe, which is the mechanism in almost all reported cases",
      "C": "The use of a volatile rather than an intravenous anesthetic technique during surgery",
      "D": "Prolonged prone spinal surgery with substantial blood loss and a long operating time"
    },
    "answer": "D",
    "explanation": "The recognized associations are prone positioning, spinal fusion, prolonged duration, large blood loss, anemia and large volume crystalloid, and the injury involves the optic nerve rather than the retina. Brief supine regional cases carry negligible risk. Direct globe pressure causes central retinal artery occlusion, which is a different and much rarer injury. The choice of anesthetic agent has not been implicated.",
    "id": 475
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which measure most reduces the risk of pressure injury during a long operation?",
    "options": {
      "A": "Redistributing pressure with appropriate padding and checking bony prominences and heels",
      "B": "Keeping the patient as cold as possible to reduce the metabolic demand of compressed tissue",
      "C": "Using a rigid unpadded surface, which spreads the load evenly across the whole back",
      "D": "Elevating the head of the table so that all the patient's weight rests on the sacrum"
    },
    "answer": "A",
    "explanation": "Injury occurs where pressure over a bony prominence exceeds capillary perfusion pressure for long enough, so padding that redistributes the load, attention to heels, sacrum and occiput and periodic checks are what reduce risk. Hypothermia impairs perfusion and increases rather than reduces risk. A rigid surface concentrates pressure at prominences. Concentrating weight on the sacrum is precisely the arrangement to avoid.",
    "id": 476
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which position carries the greatest risk of venous air embolism, and why?",
    "options": {
      "A": "Trendelenburg, because the operative site sits well below the level of the right atrium",
      "B": "Supine, because the operative site is level with the right atrium throughout",
      "C": "Lateral, because the dependent lung compresses the great veins against the mediastinum",
      "D": "Sitting, because the operative site sits well above the level of the right atrium"
    },
    "answer": "D",
    "explanation": "When the wound is above the heart the pressure in an open vein can be subatmospheric, so air is entrained, which is why the sitting position for posterior fossa or shoulder surgery calls for specific monitoring such as precordial Doppler and a plan for management. A site below the heart has a positive venous pressure and does not entrain air. A level site carries little gradient. The lateral position does not create this gradient.",
    "id": 477
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which sign is the earliest and most sensitive indicator of venous air embolism under anesthesia?",
    "options": {
      "A": "A rise in end tidal carbon dioxide with an unchanged Doppler signal and rising saturation",
      "B": "A change in the precordial Doppler sound, followed by a fall in end tidal carbon dioxide",
      "C": "A mill wheel murmur on auscultation, which appears before any other detectable change",
      "D": "A fall in central venous pressure occurring several minutes before any other sign"
    },
    "answer": "B",
    "explanation": "Precordial Doppler is the most sensitive practical monitor and its characteristic change precedes the fall in end tidal carbon dioxide caused by increased alveolar dead space, with hypotension and desaturation following. End tidal carbon dioxide falls rather than rises. The mill wheel murmur is a very late sign of a large embolus. Central venous pressure rises rather than falls as the outflow tract is obstructed.",
    "id": 478
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "What is the immediate management of a suspected significant venous air embolism?",
    "options": {
      "A": "Flood the field, stop nitrous oxide, give pure oxygen and position the patient head down",
      "B": "Continue nitrous oxide to maintain anesthetic depth and place the patient head up",
      "C": "Ask the surgeon to continue while the anticoagulant infusion is prepared for administration",
      "D": "Deliberately hyperventilate to a carbon dioxide of twenty to dissolve the air embolus"
    },
    "answer": "A",
    "explanation": "The steps are to stop further entrainment by flooding the wound and lowering the site, discontinue nitrous oxide because it expands the bubble, give one hundred percent oxygen, place the patient head down and left lateral, aspirate from a central line if one is present and support the circulation. Continuing nitrous oxide enlarges the embolus. Anticoagulation does not treat a gas embolus. Hypocapnia does not dissolve air.",
    "id": 479
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which definition of perioperative hypothermia is used in most guidelines?",
    "options": {
      "A": "A core temperature below thirty two degrees Celsius, which is the threshold for arrhythmia",
      "B": "A peripheral skin temperature below thirty four degrees measured at the fingertip",
      "C": "A core temperature below thirty six degrees Celsius at any point in the perioperative period",
      "D": "Any fall in temperature from the patient's own preoperative baseline value however small"
    },
    "answer": "C",
    "explanation": "Guidelines define inadvertent perioperative hypothermia as a core temperature below thirty six degrees and recommend measuring and documenting it before, during and after surgery, with active warming when it falls or is expected to fall. Thirty two degrees is severe hypothermia rather than the working definition. Peripheral skin temperature is not the measure. A trivial fall from baseline within the normal range is not defined as hypothermia.",
    "id": 480
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which patient should receive active warming before induction rather than only during surgery?",
    "options": {
      "A": "One whose preoperative temperature is above thirty seven degrees, to prevent a later fall",
      "B": "One whose preoperative temperature is below thirty six degrees or who has multiple risk factors",
      "C": "Only patients undergoing procedures expected to last longer than six hours in the operating room",
      "D": "No patient, since warming before induction has been shown to increase surgical infection"
    },
    "answer": "B",
    "explanation": "Prewarming raises the heat content of the peripheral tissues so that the redistribution which follows induction produces a smaller fall in core temperature, and it is recommended for patients who are already cool or who carry several risk factors. A patient who is already warm still benefits but is not the priority group. A six hour threshold is far too restrictive. Prewarming reduces rather than increases infection.",
    "id": 481
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which physiological consequence explains why shivering on emergence is harmful in a patient with coronary disease?",
    "options": {
      "A": "Oxygen consumption falls sharply, which reduces the driving gradient for tissue uptake",
      "B": "Shivering causes a marked fall in blood pressure through skeletal muscle vasodilatation",
      "C": "Shivering directly reduces coronary blood flow by constricting the coronary arteries",
      "D": "Oxygen consumption can rise several fold, increasing myocardial demand sharply"
    },
    "answer": "D",
    "explanation": "Vigorous shivering can raise whole body oxygen consumption several fold along with a sympathetic surge, which increases heart rate and blood pressure and can push a coronary supply and demand balance into ischemia. Consumption rises rather than falls. Pressure rises rather than falls. Shivering does not act directly on the coronary vessels, and the harm comes from the demand it creates.",
    "id": 482
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which drug is commonly used to treat postoperative shivering, and how does it work?",
    "options": {
      "A": "Naloxone, which reverses opioid mediated suppression of the thermoregulatory center",
      "B": "Suxamethonium, which abolishes shivering by paralyzing the skeletal muscle involved",
      "C": "Pethidine, which acts at kappa opioid receptors to lower the shivering threshold",
      "D": "Atropine, which raises the shivering threshold by blocking muscarinic receptors centrally"
    },
    "answer": "C",
    "explanation": "Small doses of pethidine are effective against shivering through an action at kappa receptors that lowers the threshold at which shivering is triggered, and clonidine, tramadol and doxapram have similar effects, alongside active warming. Naloxone would reverse analgesia and does not treat shivering. Paralyzing an awake patient is indefensible. Atropine has no established role in shivering.",
    "id": 483
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Which mechanism of heat loss accounts for the largest proportion in an anesthetized patient?",
    "options": {
      "A": "Radiation to the cooler surfaces of the operating operating room, at around forty percent of the total",
      "B": "Respiration through the airway, which accounts for about half of all perioperative heat loss",
      "C": "Conduction into the operating table, which accounts for about sixty percent of the total",
      "D": "Evaporation from the skin, which is negligible in a patient who is not sweating"
    },
    "answer": "A",
    "explanation": "Radiation from exposed skin to the cooler surfaces of the room is the largest single route, at roughly forty percent, followed by convection, with evaporation from skin and wound and conduction contributing less and respiratory loss accounting for only about ten percent. Respiratory loss is much smaller than half. Conduction into a padded table is small. Evaporation from an open wound and prepared skin is significant rather than negligible.",
    "id": 484
  },
  {
    "chapter": 31,
    "domain": "special_topics",
    "question": "Why is a patient in the prone position at particular risk of airway problems?",
    "options": {
      "A": "The prone position raises functional residual capacity so much that ventilation becomes impossible",
      "B": "The tube is hard to access, dislodgement is difficult to correct and facial edema develops",
      "C": "The tube cuff deflates spontaneously when the patient is turned face down onto the supports",
      "D": "Capnography cannot be used in the prone position, so ventilation cannot be monitored"
    },
    "answer": "B",
    "explanation": "Once a patient is prone the airway is largely inaccessible, an accidental extubation requires turning the patient back before it can be corrected, and dependent facial, tongue and laryngeal swelling develops over a long case, which is why the tube is secured carefully and a plan is agreed in advance. Functional residual capacity actually improves prone. Cuffs do not deflate on turning. Capnography works normally in any position.",
    "id": 485
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which criteria must be met before a patient is discharged from the postanesthesia care unit to a ward?",
    "options": {
      "A": "A single normal set of observations recorded at any point during the recovery stay",
      "B": "The passage of at least two hours since arrival regardless of the patient's condition",
      "C": "A stable airway, adequate oxygenation, stable observations, controlled pain and normothermia",
      "D": "The ability to tolerate oral fluid and to pass urine before any other consideration"
    },
    "answer": "C",
    "explanation": "Discharge criteria cover airway patency and protective reflexes, adequate oxygenation and ventilation, cardiovascular stability, an appropriate conscious level, controlled pain and nausea, normothermia and satisfactory surgical site observations, and scoring systems such as the modified Aldrete formalize them. A single normal set of observations proves nothing about stability. A fixed time is not a criterion. Fluid tolerance and voiding are day case criteria rather than universal ones.",
    "id": 486
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which cause of postoperative hypoxemia is most commonly present in the first hour after a general anesthetic?",
    "options": {
      "A": "Pulmonary embolism, which is the most frequent cause of early postoperative hypoxemia",
      "B": "Myocardial infarction, which characteristically presents with isolated hypoxemia",
      "C": "Pneumonia, which develops within the first sixty minutes after most operations",
      "D": "Atelectasis with hypoventilation from residual anesthetic, opioid and neuromuscular block"
    },
    "answer": "D",
    "explanation": "Collapse of dependent lung develops within minutes of induction and persists, and it combines with residual respiratory depression from anesthetic drugs and incomplete reversal of blockade to produce the hypoxemia typically seen in early recovery. Pulmonary embolism is uncommon this early. Infarction usually presents with chest pain or hemodynamic change rather than isolated hypoxemia. Pneumonia takes days to develop.",
    "id": 487
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "A patient in recovery has a low saturation with a normal respiratory rate and pinpoint pupils. What is the appropriate response?",
    "options": {
      "A": "Give oxygen, stimulate the patient and titrate small doses of naloxone while watching for resedation",
      "B": "Give a large single bolus of naloxone to guarantee complete reversal of the opioid",
      "C": "Give a benzodiazepine to relieve the anxiety causing the fall in oxygen saturation",
      "D": "Discharge the patient to the ward where nursing observation will be more frequent"
    },
    "answer": "A",
    "explanation": "The picture suggests opioid induced respiratory depression, so oxygen and stimulation come first and naloxone is titrated in small increments to restore ventilation without abolishing analgesia, with continued observation because naloxone is shorter acting than most opioids. A large bolus causes severe pain, hypertension and occasionally pulmonary edema. A benzodiazepine deepens the depression. Ward observation is less intensive rather than more.",
    "id": 488
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which feature distinguishes anaphylaxis from a vasovagal episode during anesthesia?",
    "options": {
      "A": "Bradycardia with pallor that resolves promptly when the legs are elevated",
      "B": "Hypertension with flushing that settles once the surgical stimulus is removed",
      "C": "Bronchospasm with a rising airway pressure, a rash and a sustained tachycardia",
      "D": "A gradual fall in blood pressure over an hour with no change in airway pressure"
    },
    "answer": "C",
    "explanation": "Anaphylaxis under anesthesia typically presents with sudden cardiovascular collapse and often bronchospasm with a rising airway pressure, and cutaneous signs may be hidden under drapes, with a tachycardia that persists rather than resolving. Bradycardia with pallor resolving on leg elevation describes a vasovagal event. Hypertension with flushing does not fit either. A slow decline over an hour suggests bleeding or another cause.",
    "id": 489
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which investigation confirms anaphylaxis after the acute episode, and when should it be taken?",
    "options": {
      "A": "Serum tryptase taken only once, at least a week after the event, to allow levels to rise",
      "B": "Serum mast cell tryptase, sampled as soon as possible, at one to two hours and at twenty four hours",
      "C": "Total immunoglobulin E measured at the time of the reaction, which is diagnostic alone",
      "D": "A full blood count showing eosinophilia, which confirms the diagnosis within minutes"
    },
    "answer": "B",
    "explanation": "Timed tryptase samples show a rise and then a fall back to the patient's own baseline, and the twenty four hour sample provides that baseline, with later specialist allergy testing identifying the culprit agent. A single late sample cannot demonstrate the rise and fall. Total immunoglobulin E does not diagnose an acute reaction. Eosinophilia is neither immediate nor specific.",
    "id": 490
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which change in ventilation is used during resuscitation from malignant hyperthermia, and why?",
    "options": {
      "A": "Hyperventilation with high flow oxygen through a clean circuit to clear the carbon dioxide load",
      "B": "Deliberate hypoventilation to reduce the work of breathing and lower oxygen consumption",
      "C": "Unchanged ventilation, since carbon dioxide production is normal in this condition",
      "D": "Ventilation with a nitrous oxide and oxygen mixture to maintain anesthesia without triggering"
    },
    "answer": "A",
    "explanation": "The hypermetabolic state generates carbon dioxide far beyond normal, so minute ventilation is increased substantially with high flow oxygen through a circuit free of volatile agent, alongside dantrolene, active cooling and treatment of hyperkalemia and acidosis. Hypoventilation would worsen the acidosis. Carbon dioxide production is markedly raised rather than normal. Nitrous oxide is not a trigger but does not address the ventilation requirement described.",
    "id": 491
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which laboratory finding supports a diagnosis of malignant hyperthermia during a crisis?",
    "options": {
      "A": "A pure respiratory alkalosis with hypokalemia and a normal creatine kinase concentration",
      "B": "An isolated metabolic alkalosis with hypernatremia and a low serum myoglobin",
      "C": "A normal blood gas with a raised white cell count and a low serum lactate concentration",
      "D": "A mixed respiratory and metabolic acidosis with hyperkalemia and a rising creatine kinase"
    },
    "answer": "D",
    "explanation": "Uncontrolled muscle metabolism produces carbon dioxide faster than it can be cleared and lactate from anaerobic metabolism, while damaged muscle releases potassium, creatine kinase and myoglobin, giving the characteristic combined acidosis with hyperkalemia. An alkalosis with a normal creatine kinase argues against the diagnosis. A metabolic alkalosis with low myoglobin is the opposite picture. A normal blood gas would be inconsistent with a crisis.",
    "id": 492
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which arrhythmia management is appropriate during a malignant hyperthermia crisis?",
    "options": {
      "A": "Give verapamil promptly, since it is the first line agent for arrhythmia in this condition",
      "B": "Treat the underlying hyperkalemia and acidosis, and avoid calcium channel blocking drugs",
      "C": "Withhold all treatment, since arrhythmia in this setting resolves without intervention",
      "D": "Give a beta agonist infusion to increase the heart rate and improve cardiac output"
    },
    "answer": "B",
    "explanation": "Arrhythmia usually reflects hyperkalemia and acidosis, so correcting those and giving dantrolene is the treatment, and calcium channel blockers are specifically avoided because combining them with dantrolene can cause severe hyperkalemia and cardiovascular collapse. Verapamil is contraindicated rather than first line. Ignoring the arrhythmia ignores its dangerous cause. A beta agonist would increase the metabolic rate further.",
    "id": 493
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which rhythm requires immediate defibrillation rather than synchronized cardioversion?",
    "options": {
      "A": "Ventricular fibrillation, which has no organized complex for the machine to synchronize with",
      "B": "Atrial fibrillation with a rapid ventricular response and hemodynamic compromise",
      "C": "Supraventricular tachycardia in a patient with a blood pressure of sixty systolic",
      "D": "Ventricular tachycardia with a palpable pulse and a systolic pressure of seventy"
    },
    "answer": "A",
    "explanation": "There is no organized electrical activity in ventricular fibrillation, so the defibrillator cannot synchronize its shock and an unsynchronized discharge is delivered immediately. Unstable atrial fibrillation and supraventricular tachycardia are treated with synchronized cardioversion. Ventricular tachycardia with a pulse is also cardioverted with synchronization, since a shock delivered on the T wave of an organized rhythm can precipitate fibrillation.",
    "id": 494
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which reversible causes of cardiac arrest are grouped as the four Hs?",
    "options": {
      "A": "Hypertension, hyperglycemia, hypercapnia and hyperthyroidism in the perioperative period",
      "B": "Hemorrhage, hemothorax, hemolysis and hepatic failure occurring during surgery",
      "C": "Hypoventilation, hyponatremia, hypocalcemia and hypoalbuminemia after major surgery",
      "D": "Hypoxia, hypovolemia, hyperkalemia or hypokalemia and hypothermia"
    },
    "answer": "D",
    "explanation": "The four Hs are hypoxia, hypovolemia, metabolic disturbance chiefly of potassium and other electrolytes, and hypothermia, paired with the four Ts of tension pneumothorax, tamponade, toxins and thrombosis. The remaining combinations name real clinical problems but are not the recognized grouping used in the advanced life support algorithm to prompt a systematic search for a treatable cause.",
    "id": 495
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which modification applies to cardiac arrest occurring during anesthesia compared with an out of hospital arrest?",
    "options": {
      "A": "Chest compressions are unnecessary because the patient is already receiving oxygen",
      "B": "Adrenaline should never be given, since the patient has already received anesthetic drugs",
      "C": "The cause is usually witnessed and identifiable, and the airway and access are already established",
      "D": "Defibrillation should be delayed until the surgical drapes have been completely removed"
    },
    "answer": "C",
    "explanation": "An arrest under anesthesia is monitored and witnessed, the airway is usually secured, intravenous access is in place and the likely cause is often apparent, so the emphasis shifts to identifying and reversing that cause quickly alongside standard resuscitation. Compressions remain essential. Adrenaline is given according to the algorithm. Defibrillation is not delayed, although pads are placed to avoid arcing.",
    "id": 496
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which feature of local anesthetic induced cardiac arrest changes the resuscitation approach?",
    "options": {
      "A": "Prolonged resuscitation with lipid emulsion is required, and adrenaline is given in smaller doses",
      "B": "Resuscitation should be abandoned after twenty minutes because recovery is not possible",
      "C": "Standard adrenaline doses should be doubled because the myocardium is unusually resistant",
      "D": "Chest compressions are contraindicated because they accelerate distribution of the drug"
    },
    "answer": "A",
    "explanation": "Bupivacaine binds cardiac sodium channels tightly, so arrest can be prolonged and resuscitation must continue for an extended period while lipid emulsion is given, with adrenaline in reduced doses because large boluses impair the effect of lipid and worsen outcome in animal models. Abandoning resuscitation early ignores documented late recoveries. Doubling adrenaline is the opposite of the recommendation. Compressions remain essential.",
    "id": 497
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "A patient becomes hypotensive with a raised airway pressure and distended neck veins during laparoscopy. Which diagnosis should be considered first?",
    "options": {
      "A": "Simple hypovolemia, requiring a rapid fluid bolus and continuation of the procedure",
      "B": "Tension pneumothorax or capnothorax, requiring desufflation and urgent decompression",
      "C": "Vasovagal bradycardia, requiring an anticholinergic and no change to the insufflation",
      "D": "Postoperative nausea, requiring an antiemetic and reassurance to the surgical team"
    },
    "answer": "B",
    "explanation": "The combination of hypotension, high airway pressure and distended neck veins indicates obstruction to filling, and during laparoscopy gas tracking into the pleural space is a recognized cause, so insufflation is stopped and decompression considered urgently. Hypovolemia lowers rather than raises venous filling. A vasovagal response causes bradycardia without raised airway pressure. Nausea does not explain any of these signs.",
    "id": 498
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "Which principle should guide the immediate response to any unexplained critical event under anesthesia?",
    "options": {
      "A": "Continue alone until a diagnosis is certain, so that colleagues are not disturbed unnecessarily",
      "B": "Reduce the inspired oxygen concentration so that any deterioration becomes obvious sooner",
      "C": "Call for help early, give one hundred percent oxygen and check the patient before the monitor",
      "D": "Change the monitoring equipment first, since artefact explains most critical events in the operating room"
    },
    "answer": "C",
    "explanation": "Summoning help early, giving full oxygen and looking at the patient and the surgical field before troubleshooting the equipment is the standard opening to any crisis, because it buys time and addresses the commonest immediately reversible threats. Working alone delays effective management. Reducing oxygen removes the safety margin. Assuming artefact risks dismissing a real event.",
    "id": 499
  },
  {
    "chapter": 32,
    "domain": "special_topics",
    "question": "What is the purpose of a structured handover from the anesthetist to the recovery nurse?",
    "options": {
      "A": "To satisfy a documentation requirement rather than to convey clinically useful information",
      "B": "To hand over responsibility completely so the anesthetist need not be contacted again",
      "C": "To describe the surgical findings in detail, which are the recovery nurse's main concern",
      "D": "To transfer the airway, analgesic and hemodynamic plan with specific concerns and instructions"
    },
    "answer": "D",
    "explanation": "A structured handover covers the procedure, the airway management and any difficulty, the drugs given, fluid balance and blood loss, the analgesic and antiemetic plan and the specific things to watch for, because most recovery incidents follow information that was never transferred. It is a clinical safety measure rather than paperwork. The anesthetist remains contactable and responsible. Surgical detail matters but is not the central content.",
    "id": 500
  }
];
