// Shared by the folding viewer, diagrams and the photo gallery.
const words = {
  "צב": "Turtle",
  "התחילו מריבוע כשהצד הלבן כלפי מעלה.": "Start with a square, white side up.",
  "קפלו לחצי בקיפול עמק אופקי. קפלו את הפינות אל המרכז משני הצדדים.": "Valley fold in half horizontally. Fold the corners to the center on both sides.",
  "פתחו את הקיפול האופקי. קפלו קיפולי עמק לאורך שני קווי האמצע וקיפולי הר לאורך האלכסונים.": "Open the horizontal fold. Valley fold along both midlines and mountain fold along the diagonals.",
  "קרבו את הצדדים פנימה ושטחו למשולש. זהו בסיס פצצת מים.": "Bring the sides inward and flatten into a triangle to form a waterbomb base.",
  "קפלו את השכבה העליונה לאורך חוצה הזווית השמאלית.": "Fold the top layer along the bisector of the left corner.",
  "פתחו וחזרו על הקיפול מימין.": "Unfold and repeat on the right.",
  "הפכו את הדגם וחזרו על שלבים 5 ו־6. פתחו את הקיפול האחרון.": "Turn over and repeat steps 5 and 6. Unfold the last fold.",
  "קפלו את שתי השפות האלכסוניות של השכבה הקדמית אל קו האמצע.": "Fold both sloping edges of the front layer to the center line.",
  "פתחו את שני הקיפולים.": "Unfold both sides.",
  "משכו את הקודקוד הקדמי כלפי מטה. קפלו לאורך ארבעת הקפלים שסימנתם ושטחו את המשולש הקטן.": "Pull the front tip down. Collapse along the four creases and flatten the small triangle.",
  "הפכו וחזרו על שלבים 8–10 בצד השני.": "Turn over and repeat steps 8–10 on the back.",
  "העבירו שכבה אחת מצד לצד מלפנים ומאחור בקיפול עמק באמצע. סובבו את הדגם בחצי סיבוב.": "Turn one flap across the center on each side with a valley fold. Rotate the model 180°.",
  "חזרו על שלבים 5–11 בשני הצדדים שנחשפו.": "Repeat steps 5–11 on the two newly exposed sides.",
  "פתחו את בסיס פצצת המים והשאירו את ארבעת המשולשים הקטנים מקופלים.": "Open the waterbomb base, keeping the four small triangles folded.",
  "הפכו וסובבו בשמינית סיבוב. הניחו את הריבוע על קודקוד.": "Turn over and rotate 45° so the square rests on a corner.",
  "קפלו את הפינה העליונה ואת הפינה התחתונה כך ששני הקודקודים ייפגשו בדיוק במרכז. השאירו את ארבעת החודים מאחור.": "Fold the top and bottom corners so their tips meet exactly at the center. Leave the four points behind.",
  "קפלו את כל השכבות לאורך חוצה הזווית מהקודקוד השמאלי עד השפה הנגדית, כך שהשפה השמאלית העליונה תונח על קו האמצע האופקי.": "Fold all layers along the angle bisector from the left vertex to the opposite edge, bringing the upper left edge onto the horizontal center line.",
  "קפלו בחזרה את כל שכבות החלק שקיפלתם, לכל אורכו של חוצה הזווית החדש.": "Fold all layers of the flap back along the full length of the new angle bisector.",
  "חזרו על שלבים 17 ו־18 בשפה השמאלית התחתונה.": "Repeat steps 17 and 18 on the lower left edge.",
  "חזרו על שני הקיפולים בכל אחת מהשפות הימניות.": "Repeat both folds on each of the right edges.",
  "פתחו את הקיפולים של שלבים 17–20.": "Unfold the creases made in steps 17–20.",
  "קפלו לחצי בקיפול עמק אנכי.": "Valley fold in half vertically.",
  "קפלו לחצי בקיפול עמק אופקי.": "Valley fold in half horizontally.",
  "קפלו את הפינה השמאלית התחתונה. גודל הקיפול הוא כרבע מאורך השפה השמאלית, לפי הטעם.": "Fold the lower left corner. Use about a quarter of the left edge, adjusting to taste.",
  "קפלו יחד את המחצית הקדמית של השכבות בקיפול עמק. הקפל מחבר את הקצה השמאלי של הקפל הקודם עם הקצה הימני של הקטע האופקי בשפה העליונה.": "Valley fold the front half of the layers together. Join the left end of the previous crease to the right end of the horizontal section of the top edge.",
  "הכניסו את הקיפול האחרון פנימה.": "Tuck the last fold inside.",
  "חזרו על הקיפול בצד השני.": "Repeat on the other side.",
  "פתחו את הפינה ובטלו את הקיפול האופקי של שלב 23. השאירו את שני קיפולי ההיפוך בפנים והצמידו את השכבות זו לזו.": "Unfold the corner and undo the horizontal fold from step 23. Keep both inside reverse folds tucked in and press the layers together.",
  "פתחו את הדף למחצה. הכניסו את קיפול ההיפוך הפנימי השמאלי לתוך הכיס. השאירו בינתיים את הקיפול הימני בחוץ.": "Open the paper halfway. Tuck the left inside reverse fold into the pocket. Leave the right one outside for now.",
  "השלימו את ההכנסה לכיס ושטחו את השכבות.": "Slide the folds all the way into the pocket and flatten the layers.",
  "קפלו לרוחב באמצע.": "Fold in half horizontally.",
  "התחילו להכניס את השפות פנימה לאורך הקפלים משלבים 17–20.": "Start folding the edges inward along the creases from steps 17–20.",
  "המשיכו להכניס את השפה, והשאירו את קצה המשולש בחוץ.": "Continue tucking the edge in, leaving the tip of the triangle outside.",
  "השלימו את הקיפול בצד השני והדקו.": "Finish the fold on the other side and press flat.",
  "פתחו את הקיפול האמצעי.": "Open the center fold.",
  "קפלו את החלק העליון כלפי מטה בקיפול עמק אופקי.": "Valley fold the top down along a horizontal line.",
  "קפלו בחזרה כלפי מעלה מעט מתחת לקפל האחרון.": "Fold back up just below the last crease.",
  "קרבו את השפות אל האמצע ופתחו את השכבות משני הצדדים.": "Bring the edges to the center and open the layers on both sides.",
  "קפלו את שתי השפות העליונות אל קו האמצע לאורך חוצי הזוויות. הניחו לחלק התחתון של המשולש להתרומם.": "Fold both upper edges to the centerline along the angle bisectors. Let the bottom of the triangle lift up.",
  "שטחו את שני המשולשים שנוצרו בצדדים.": "Flatten the two triangles that form on the sides.",
  "קפלו את החלק התחתון כלפי מעלה בקיפול עמק אופקי.": "Valley fold the bottom up along a horizontal line.",
  "קפלו בחזרה כלפי מטה מעט מעל הקפל האחרון.": "Fold back down just above the last crease.",
  "צרו שני משולשים קטנים בצדדים ושטחו אותם.": "Form and flatten two small triangles on the sides.",
  "הרחיקו את השפות זו מזו והכניסו את הקצה התחתון פנימה.": "Spread the edges apart and tuck the bottom tip inside.",
  "הפכו את הצב כך שהשריון יפנה כלפי מעלה.": "Turn the turtle shell side up.",
  "קפלו פנימה את החלקים שליד הראש והזנב.": "Tuck in the sections next to the head and tail.",
  "הפכו וקפלו פנימה את ארבע הרגליים.": "Turn over and fold all four legs inward.",
  "הפכו בחזרה.": "Turn the turtle back over.",
  "עצבו בעדינות את כיפת השריון של הצב.": "Gently round the shell of the turtle.",
  "מקפלים מריבוע אחד, ללא גזירה. נייר שצבעו שונה בשני צדדיו נותן קרן וזנב בהירים. תחילת הקיפול, עד שלב 22, לקוחה מהגונדולה שבספרו של רוברט הארבין על אמנות קיפול הנייר.": "Fold from a single square, with no cuts. Paper with a different color on each side gives a light horn and tail. The first part of the folding, up to step 22, is taken from the gondola in Robert Harbin's book on the art of paper folding.",
  "קפל עמק": "Valley fold",
  "קפל הר": "Mountain fold",
  "סימן של קפל שנפתח": "Mark of a fold that was unfolded",
  "קיפול לפנים": "Fold in front",
  "קיפול לאחור": "Fold behind",
  "קיפול ופתיחה": "Fold and unfold",
  "דחיפה פנימה": "Push in",
  "מתחילים מריבוע, והצד הבהיר כלפי מעלה.": "Start with a square, light side up.",
  "מקפלים לחצי, את החלק העליון לאחור.": "Fold in half, folding the top half behind.",
  "מקפלים שתי פינות אל אמצע השפה העליונה.": "Fold two corners to the middle of the top edge.",
  "הופכים, ומקפלים גם את שתי הפינות האחרות.": "Turn over, and fold the other two corners as well.",
  "פותחים את הקיפול הראשון. ארבע הפינות נפגשות עכשיו במרכז.": "Unfold the first fold. The four corners now meet at the center.",
  "מקפלים את השוליים התחתונים אל השפה העליונה, בשכבה הקדמית בלבד.": "Fold the bottom edge up to the top edge, front layer only.",
  "הופכים וחוזרים על הקיפול בצד השני.": "Turn over and repeat on the other side.",
  "פותחים את שלושת הקיפולים האחרונים, ומסובבים ברבע סיבוב.": "Unfold the last three folds, and turn a quarter turn.",
  "מקפלים שוב לחצי, את החלק העליון לאחור.": "Fold in half again, folding the top half behind.",
  "שוב מקפלים את השוליים התחתונים אל השפה העליונה, וחוזרים בצד השני.": "Again fold the bottom edge up to the top edge, and repeat on the other side.",
  "פותחים הכול בחזרה אל הריבוע.": "Unfold everything back to the square.",
  "מקפלים לאורך אלכסון אחד.": "Fold along one diagonal.",
  "פותחים, ומקפלים לאורך האלכסון השני.": "Unfold, and fold along the other diagonal.",
  "פותחים, וצובטים את ארבע הפינות לאורך האלכסונים, כך שהנייר נעשה כמו צלחת.": "Unfold, and pinch the four corners along the diagonals, so that the paper becomes like a dish.",
  "מקפלים את הצדדים אל האמצע יחד עם השוליים העליונים והתחתונים. את שתי הפינות העליונות משטחים כלפי מעלה, ואת שתי התחתונות כלפי מטה.": "Fold the sides to the middle together with the top and bottom edges. Flatten the two top corners upward and the two bottom corners downward.",
  "הופכים את הדגם.": "Turn the model over.",
  "מקפלים את הצד הימני ואת הצד השמאלי אל קו האמצע.": "Fold the right side and the left side to the center line.",
  "הופכים בחזרה.": "Turn back over.",
  "פותחים את שני השוליים שבאמצע ומושכים אותם לצדדים. המשולש העליון מתקפל כלפי מעלה והתחתון כלפי מטה, ונוצרים שני טרפזים. זו הגונדולה.": "Open the two middle edges and pull them to the sides. The top triangle folds up and the bottom one down, and two trapezoids form. This is the gondola.",
  "אוחזים בפינה שמתחת לצד הימני, פותחים את קצה הנייר שעוטף את השפה, ומושכים אותה החוצה ימינה.": "Hold the corner under the right side, open the tip of the paper that wraps the edge, and pull it out to the right.",
  "מושכים כך גם את הפינה השמאלית, שמאלה.": "Pull the left corner out to the left in the same way.",
  "מקפלים לחצי, את החלק העליון לאחור, כך שהצד הבהיר בחוץ. מסובבים כך שהחודים כלפי מעלה.": "Fold in half, folding the top half behind, so that the light side is outside. Turn so that the points face up.",
  "מרימים את הקצה הימני, פותחים אותו ומשטחים אותו לריבוע.": "Lift the right tip, open it and squash it into a square.",
  "עושים כך גם בקצה השמאלי.": "Do the same with the left tip.",
  "בכל אחד משני הריבועים מקפלים את שני הצדדים אל קו האמצע, מהחוד העליון.": "In each of the two squares, fold both sides to the center line, from the top point.",
  "בצד ימין: מושכים את השכבה העליונה מהחוד כלפי מטה, ומשטחים, כמו בבסיס הציפור.": "On the right: pull the top layer down from the point and flatten it, as in the bird base.",
  "מקפלים את הלשון בחזרה כלפי מעלה.": "Fold the flap back up.",
  "עושים את שני השלבים האחרונים גם בצד שמאל.": "Repeat the last two steps on the left.",
  "בצד שמאל: מקפלים את שני הצדדים אל קו האמצע, דרך כל השכבות של אותו צד.": "On the left: fold both sides to the center line, through all the layers of that side.",
  "פותחים את הלשון הימנית מבין השתיים שנוצרו, ומשטחים אותה לשני הצדדים של קו הקפל שלה.": "Open the right one of the two flaps you made, and squash it flat on both sides of its fold line.",
  "כך נראית הלשון הימנית אחרי שנפחסה. פותחים ומשטחים כך גם את הלשון השמאלית.": "This is the right flap after squashing. Open and squash the left flap in the same way.",
  "שתי הלשונות פחוסות. פותחים הכול בחזרה, עד המצב שלפני הקיפול לחצי. סימני הקפלים נשארים בנייר.": "Both flaps are squashed. Unfold everything back to before the fold in half. The crease marks stay in the paper.",
  "הופכים את הדגם מלמטה למעלה. צד שמאל נשאר משמאל.": "Turn the model over from bottom to top. The left side stays on the left.",
  "מקפלים לחצי, את החלק התחתון לאחור. עכשיו הצד הצבעוני בחוץ, והחודים כלפי מעלה.": "Fold in half, folding the bottom half behind. Now the colored side is outside, and the points face up.",
  "דוחפים את הקצה הימני פנימה, בין השכבות, לפי הקפלים שהוכנו.": "Push the right tip inside, between the layers, along the prepared creases.",
  "כך נראה הצד הימני. מהדקים אותו.": "This is the right side. Crease it firmly.",
  "דוחפים פנימה גם את הקצה השמאלי, לפי הקפלים שהוכנו בשלבים 30 עד 32.": "Push the left tip inside too, along the creases prepared in steps 30 to 32.",
  "מהדקים את כל הקפלים. מהצד הימני, הפשוט, ייווצר הראש, ומהצד השמאלי הזנב.": "Crease all the folds firmly. The simple right side will become the head, and the left side the tail.",
  "מקפלים את שתי הפינות התחתונות.": "Fold the two bottom corners.",
  "פותחים את הפינה הימנית, והופכים אותה פנימה בקיפול שיקוע.": "Open the right corner, and turn it inside with a sink fold.",
  "משקיעים כך גם את הפינה השמאלית.": "Sink the left corner in the same way.",
  "בצד ימין: מקפלים את השוליים של הרגל הקדמית שמאלה, בקו שיוצא מהנקודה המסומנת על שפת השיקוע, בין אמצע השפה לקצה הימני שלה. הנייר שבין הרגל לקרן נפתח, והחלק הבהיר נחשף.": "On the right: fold the edge of the front leg to the left, along a line that starts at the marked point on the edge of the sink, between the middle of that edge and its right end. The paper between the leg and the horn opens, and the light part shows.",
  "מקפלים את השפה העליונה של הגוף קדימה, בקפל עמק שיוצא מהשקע שבאמצע, ומכניסים אותה אל בין הרגל לגוף. יחד איתה נכנס פנימה גם החלק הצבעוני שמעל הרצועה הבהירה.": "Fold the top edge of the body forward, with a valley fold that starts at the notch in the middle, and tuck it between the leg and the body. The colored part above the light strip goes in with it.",
  "45א": "45a",
  "כך נראית הרגל עכשיו. פותחים אותה בעדינות, רק מעט, כדי שאפשר יהיה לאחוז בשכבה הבהירה. הקיפולים של שלבים 43 ו־44 נשארים במקומם.": "This is the leg now. Open it gently, only a little, so that you can hold the light layer. The folds of steps 43 and 44 stay in place.",
  "45ב": "45b",
  "מקלפים את השכבה הבהירה מעל הרגל, מצד שמאל לצד ימין. היא נשארת מחוברת לשפה הימנית של הרגל.": "Peel the light layer off the leg, from the left side to the right side. It stays attached to the right edge of the leg.",
  "45ג": "45c",
  "הופכים אותה ימינה סביב השפה הזאת, כמו שהופכים דף. עכשיו רואים את הצד הצבעוני שלה.": "Turn it over to the right around that edge, like turning a page. Now its colored side shows.",
  "45ד": "45d",
  "מלבישים אותה חזרה על הרגל מהצד השני, מאחורי הדופן, ומהדקים.": "Put it back over the leg from the other side, behind the wall, and crease firmly.",
  "עוברים לרגל הקדמית השמאלית: מקפלים את השוליים שלה ימינה, שוב בקו שמתחיל על שפת השיקוע.": "Move to the front left leg: fold its edge to the right, again along a line that starts on the edge of the sink.",
  "גם כאן מקפלים את השפה העליונה של הגוף קדימה, ומכניסים אותה אל בין הרגל לגוף יחד עם החלק הצבעוני שמעל הרצועה הבהירה.": "Here too fold the top edge of the body forward, and tuck it between the leg and the body together with the colored part above the light strip.",
  "מעבירים גם את הרצועה הבהירה הזאת אל מאחורי הדופן, כמו בשלב 45. אחר כך הופכים את הדגם, עושים את שלבים 43 עד 48 גם בשתי הרגליים שבצד השני, והופכים בחזרה.": "Move this light strip behind the wall too, as in step 45. Then turn the model over, do steps 43 to 48 on the two legs of the other side as well, and turn back over.",
  "הקצה הבהיר שמימין הוא הקרן. מושכים את כל הראש עוד מעט ימינה. הוא מסתובב סביב הנקודה המסומנת, וקו הקפל שבינו לבין הרגל זז איתו.": "The light tip on the right is the horn. Pull the whole head a little further to the right. It turns around the marked point, and the fold line between it and the leg moves with it.",
  "הופכים את קצה הקרן כלפי מטה.": "Reverse fold the tip of the horn downward.",
  "הקצה הבהיר שמשמאל הוא הזנב. מקפלים את סופו פנימה, בין השכבות.": "The light tip on the left is the tail. Fold its end inside, between the layers.",
  "הופכים החוצה את קצות שתי הרגליים הימניות, כך שכל קצה עוטף את הרגל. אלה כפות הרגליים הקדמיות.": "Turn the tips of the two right legs inside out, so that each tip wraps the leg. These are the front feet.",
  "הופכים פנימה את קצות הרגליים השמאליות, כך שכל קצה נכנס בין שכבות הרגל. הסוליה מקבילה לגב.": "Turn the tips of the left legs inside, so that each tip goes between the layers of the leg. The sole is parallel to the back.",
  "מקפלים פנימה את החודים של כפות הרגליים הימניות.": "Fold in the points of the right feet.",
  "מקפלים פנימה גם את החודים של כפות הרגליים השמאליות.": "Fold in the points of the left feet as well.",
  "מקפלים את השפה התחתונה כלפי מעלה, דרך כל השכבות, ופותחים בחזרה. אפשר לקפל כך גם לצד השני. בגב נוצרים שני קווי קפל.": "Fold the bottom edge up, through all the layers, and unfold. You can fold it to the other side too. Two fold lines form on the back.",
  "מרחיקים את שני הצדדים זה מזה. הנייר שבין שני קווי הקפל נעשה הגב, והגוף נפתח כמו תיבה. פינות השיקוע נפתחות רק בחלקן. מעמידים את הקרנף על רגליו.": "Move the two sides apart. The paper between the two fold lines becomes the back, and the body opens like a box. The corners of the sink open only partly. Stand the rhinoceros on its feet.",
  "תבניות הקפלים": "Crease patterns",
  "הקפלים שמקופלים בכל אחד מהמצבים, על הריבוע הפרוש, כשהצד הבהיר כלפי הצופה. קפלי הר באדום וקפלי עמק בכחול.": "The creases that are folded in each of the stages, on the unfolded square, with the light side facing the viewer. Mountain folds in red and valley folds in blue.",
  "הבסיס, בסוף שלב 38": "The base, at the end of step 38",
  "לפני הגימורים, בתחילת שלב 50": "Before the finishing, at the start of step 50",
  "הרגליים כבר צרות והראש משוך החוצה. עוד לא קופלו קצות הקרן והזנב, כפות הרגליים והגב. משיכת הראש בשלב 49 לא מוסיפה הרבה קפלים, אלא מזיזה את הקפל שבין הראש לרגל. הקווים האפורים הרחבים, בצד שמאל של הריבוע, מראים איפה הוא היה לפניה.": "The legs are already narrow and the head is pulled out. The tips of the horn and the tail, the feet and the back are not folded yet. Pulling the head in step 49 adds few creases, but moves the crease between the head and the leg. The wide gray lines, on the left side of the square, show where it was before.",
  "הדגם המוגמר": "The finished model",
  "שני הקווים האפורים הם קפלי הגב.": "The two gray lines are the creases of the back.",
  "ציור של שלב 45א": "Drawing of step 45a",
  "ציור של שלב 45ב": "Drawing of step 45b",
  "ציור של שלב 45ג": "Drawing of step 45c",
  "ציור של שלב 45ד": "Drawing of step 45d",
  "תבנית הקפלים של הבסיס": "The crease pattern of the base",
  "תבנית הקפלים לפני הגימורים": "The crease pattern before the finishing",
  "תבנית הקפלים של הדגם הגמור": "The crease pattern of the finished model",
  "פותחים בחזרה את שתי הפינות. עכשיו משקיעים את הימנית, בשיקוע פתוח: פותחים את הנייר סביב הפינה עד שהוא שטוח שם, הופכים את הקפלים שסביבה, וסוגרים כשהפינה בפנים.": "Open the two corners again. Now sink the right one, with an open sink: open the paper around the corner until it is flat there, reverse the creases around it, and close it with the corner inside.",
  "פותחים מעט את הרגל, ודוחפים את השפה העליונה של הגוף פנימה, בין הרגל לגוף, בקיפול היפוך פנימי. יחד איתה נכנס פנימה גם החלק הצבעוני שמעל הרצועה הבהירה.": "Open the leg a little, and push the top edge of the body inside, between the leg and the body, with an inside reverse fold. The colored part above the light strip goes in with it.",
  "הראש נשאר במקומו. פותחים מעט את הרגל, ומעין קיפול היפוך פנימי: הופכים את השכבה הבהירה, יחד עם המשולש הקטן, סביב שפת הרגל אל הצד הפנימי. סוגרים.": "The head stays in place. Open the leg a little, and, in a kind of inside reverse fold, turn the light layer, together with the small triangle, around the edge of the leg to the inner side. Close.",
  "גם כאן דוחפים את השפה העליונה של הגוף פנימה, בין הרגל לגוף, בקיפול היפוך פנימי, יחד עם החלק הצבעוני שמעל הרצועה הבהירה.": "Here too push the top edge of the body inside, between the leg and the body, with an inside reverse fold, together with the colored part above the light strip.",
  "טוען…": "Loading…",
  "הדגם לא נטען. כדאי לרענן את הדף.": "The model did not load. Try reloading the page.",
  "הנייר פרוש. מזיזים את הסליידר כדי לקפל.": "The paper is unfolded. Move the slider to fold it.",
  "הפעלה": "Play",
  "עצירה": "Stop",
  "השלב הקודם": "Previous step",
  "השלב הבא": "Next step",
  "סוג הנייר": "Paper",
  "צד א": "Side A",
  "צד ב": "Side B",
  "הצבעים המקוריים": "Original colors",
  "גוררים את הדגם כדי לסובב אותו לכל כיוון, וגוללים כדי להתקרב.": "Drag the model to turn it any way, and scroll to zoom in.",
  "ציור הקפלים": "Show creases",
  "מבט התחלתי": "Starting view",
  "קאמי": "Kami",
  "אוריגמידו": "Origamido",
  "שלב הקיפול": "Folding step",
  "הדגם. גוררים כדי לסובב, וגוללים כדי להתקרב.": "The model. Drag to turn it, and scroll to zoom in.",
  "גלילה לאורך השלבים": "Scroll through the steps",
  "אוריגמי": "Origami",
  "טיוטות": "Drafts",
  "גרסה": "Version",
  "גרסה 1": "Version 1",
  "גרסה 2": "Version 2",
  "עגור": "Crane",
  "כוס": "Cup",
  "קפל נודד": "Moving crease",
  "קיפולי היפוך": "Reverse folds",
  "קיפולי היפוך 2": "Reverse folds 2",
  "רגל קרנף": "Rhino leg",
  "קרנף": "Rhinoceros",
  "דגמים": "Models",
  "גודל הנייר": "Paper size",
  "גודל": "Size",
  "קטן": "Small",
  "גדול": "Large",
  "ללא עובי": "Zero thickness",
  "סוג המודל": "Model type",
  "מודל": "Model",
  "גאומטרי": "Geometric",
  "גאומטרי 2": "Geometric 2",
  "גאומטרי 3": "Geometric 3",
  "פיזיקלי": "Physical",
  "עוד לא מוכן": "Not ready yet",
  "תבנית הקפלים והשילוש": "Crease pattern and triangulation",
  "דיאגרמות הקיפול": "Folding diagrams",
  "הר": "Mountain",
  "עמק": "Valley",
  "קפל שנפתח": "Unfolded crease",
  "פתיחה בגודל מלא": "Open full size",
  "סגירה": "Close",
  "תבנית הקפלים של הדגם, ועליה המשולשים שבהם נעשה החישוב": "Crease pattern with the triangles used in the calculation",
  "לחיצה מגדילה ומקטינה": "Click to zoom in or out",
  "קרנף: דיאגרמות קיפול": "Rhinoceros folding diagrams",
  "הדגם בתנועה": "Animated model",
  "צילומי הקיפול המקוריים": "Original folding photos",
  "הקרנף המוגמר": "The finished rhinoceros",
  "החישוב הגיע עד כאן": "Computed up to this point",
  "מרימים את מרכז הריבוע, ומביאים את ארבע הפינות זו אל זו. מתקבל בסיס ריבועי.": "Lift the center of the square and bring all four corners together to form a square base.",
  "מרימים את הפינה הקדמית אל מעל, והצדדים נסגרים פנימה.": "Lift the front corner up, letting the sides fold inward.",
  "חוזרים על כך מאחור. מתקבל בסיס הציפור.": "Repeat on the back to form a bird base.",
  "מצֵרים את שתי הרגליים מלפנים, בקיפול אל קו האמצע.": "Narrow both legs in front by folding the edges to the center line.",
  "מצֵרים אותן גם מאחור.": "Narrow them on the back as well.",
  "הופכים רגל אחת פנימה וכלפי מעלה, והיא הצוואר. הרגל השנייה היא הזנב.": "Inside reverse fold one leg upward to form the neck. The other leg forms the tail.",
  "הופכים את קצה הצוואר, ומתקבל הראש.": "Reverse fold the tip of the neck to form the head.",
  "מורידים את הכנפיים.": "Fold the wings down.",
  "מושכים בעדינות את בסיסי הכנפיים זה מזה, והגוף מתעגל.": "Gently pull the bases of the wings apart to round out the body.",
  "מגלגלים את הכנפיים כלפי מטה.": "Curl the wings downward.",
  "נושפים לתוך הגוף מלמטה, והוא מתנפח.": "Blow into the body from below to inflate it.",
  "מקפלים את הריבוע לאורך האלכסון.": "Fold the square along a diagonal.",
  "מקפלים את הפינה השמאלית אל השפה שממול.": "Fold the left corner to the opposite edge.",
  "מקפלים את הפינה הימנית אל הצד השני.": "Fold the right corner to the other side.",
  "פותחים מעט את הכיס הקדמי, ומגלגלים לתוכו את הקצה העליון הקדמי.": "Open the front pocket a little and roll the top front flap into it.",
  "מקפלים את הקצה האחורי לאחור.": "Fold the back flap behind.",
  "מושכים את שתי השפות זו מזו, והכוס נפתחת.": "Pull the two edges apart to open the cup.",
  "מעבירים את קו הקיפול מהקצה העליון הקדמי עד השפה, והקצה נכנס אל תוך הכיס.": "Move the crease from the top front corner to the edge, tucking the tip into the pocket.",
  "הנייר פרוש: רק פיסת הנייר שסביב רגל אחת של הקרנף, גזורה מהריבוע. מזיזים את הסליידר כדי לקפל.": "The paper lies flat. This is just the piece around one leg of the rhinoceros, cut from the square. Move the slider to fold it.",
  "מקפלים את הרגל: קפל אחד ליד הגוף, וקפל נגדי לידו.": "Shape the leg with one fold next to the body and another in the opposite direction beside it.",
  "מקפלים את הנייר סביב הבסיס של הרגל. הרצועה הבהירה מונחת עכשיו על הרגל. כך הרגל נראית אחרי שלב 44 של הקרנף.": "Fold the paper around the base of the leg. The light strip now lies on the leg. This is how the leg looks after step 44 of the rhinoceros.",
  "שלב 45 מתחיל כאן. הראש נשאר במקומו. פותחים מעט את הרגל, יחד עם דופן הגוף והרצועה.": "Step 45 starts here. Keep the head in place. Open the leg a little, along with the side of the body and the strip.",
  "מעין קיפול היפוך פנימי: הופכים את הרצועה הבהירה ואת המשולש הקטן סביב שפת הרגל, אל הצד הפנימי. כל השאר כמעט לא זז.": "Make a kind of inside reverse fold. Turn the light strip and the small triangle around the edge of the leg to the inside. Almost nothing else moves.",
  "ממשיכים באותו כיוון וסוגרים. הרצועה והמשולש הקטן נמצאים עכשיו מאחורי הרגל.": "Continue in the same direction and close the fold. The strip and the small triangle are now behind the leg.",
  "מקפלים את הריבוע לאורך האלכסון, ומשאירים אותו פתוח מעט.": "Fold the square along a diagonal, leaving it slightly open.",
  "קיפול היפוך פנימי: הקצה השמאלי נכנס בין שני הצדדים. מתחילים בקצה, והקיפול הולך וגדל.": "Make an inside reverse fold. Tuck the left tip between the two sides, starting at the tip and gradually extending the fold.",
  "קיפול היפוך חיצוני: הקצה הימני עוטף את שני הצדדים מבחוץ. גם הוא הולך וגדל.": "Make an outside reverse fold. Wrap the right tip around both sides, gradually extending this fold too.",
  "סוגרים ומהדקים.": "Close and press flat.",
  "מסמנים את הקפל: מקפלים את הקצה השמאלי למעלה דרך שתי השכבות, ופותחים בחזרה.": "Mark the crease by folding the left tip up through both layers and unfolding it.",
  "קיפול היפוך פנימי: פותחים את הנייר סביב הקפל, דוחפים את השדרה של הקצה פנימה, וסוגרים. הקצה נכנס בין שני הצדדים.": "Make an inside reverse fold. Open the paper around the crease, push the spine of the tip inward, and close. The tip lies between the two sides.",
  "מסמנים את הקפל השני: מקפלים את הקצה הימני למטה דרך שתי השכבות, ופותחים בחזרה.": "Mark the second crease by folding the right tip down through both layers and unfolding it.",
  "קיפול היפוך חיצוני: פותחים את הנייר סביב הקפל, הופכים את הקצה החוצה, וסוגרים. הקצה עוטף את שני הצדדים.": "Make an outside reverse fold. Open the paper around the crease, turn the tip outward, and close. The tip wraps around both sides.",
  "מקפלים את ארבע הפינות אל המרכז.": "Fold the four corners to the center.",
  "מקפלים את שני הצדדים אל קו האמצע, ופותחים את ארבע הפינות החוצה, שתיים למעלה ושתיים למטה.": "Fold both sides to the center line and open the four corners outward, two up and two down.",
  "מקפלים את שני הצדדים לאחור, אל קו האמצע.": "Fold both sides behind to meet at the center line.",
  "מושכים את השוליים שבאמצע לצדדים. הנייר נפתח ומשתטח.": "Pull the edges in the middle out to the sides. The paper opens and flattens.",
  "פותחים את קצה הנייר שעוטף את השפה, ומושכים את הפינה הימנית ימינה ואת הפינה השמאלית שמאלה, עד שהנייר נפרש.": "Unwrap the flap around the edge and pull the right corner to the right and the left corner to the left until the paper lies flat.",
  "מקפלים לשניים. שני הקצוות נכנסים פנימה בין השכבות ונעשים צרים.": "Fold in half. Both ends tuck between the layers and become narrower.",
  "משקיעים את שתי הפינות התחתונות: כל פינה נהפכת פנימה, בין השכבות.": "Sink both bottom corners, turning each one inward between the layers.",
  "מקפלים את ארבע הרגליים: שולי הנייר נכנסים פנימה, וכל רגל נעשית צרה.": "Fold all four legs. Tuck the edges inward to narrow each leg.",
  "מקפלים את הקצה השמאלי ומהדקים.": "Fold the left end over and press firmly.",
  "פותחים מעט, ומעבירים את קו הקיפול לאורך הנייר. האצבעות מחליקות את הנייר שהקיפול עזב.": "Open slightly and move the crease along the paper. Smooth the paper behind the moving crease with your fingers.",
  "מהדקים את הקפל במקומו החדש. מהקפל הראשון נשאר רק סימן.": "Press the crease firmly in its new position. Only a mark remains of the first fold."
};
export const english = () => document.documentElement.lang === 'en-US';
function translate(text) {
  const key = text.trim().replace(/\s+/g, ' ');
  if (words[key]) return words[key];
  if (/^ציור של שלב \d+$/.test(key)) return 'Drawing of step ' + key.split(' ').pop();
  const stop = ' (החישוב הגיע עד כאן)';
  if (key.endsWith(stop)) return translate(key.slice(0, -stop.length)) + ' (' + words['החישוב הגיע עד כאן'] + ')';
  return text;
}
export const tr = text => english() ? translate(text) : text;

// The gallery imports a fresh fragment in just one language. On standalone
// pages keep both texts so switching never replaces a control or a diagram.
const initialized = new WeakSet();
export function localize(root, language) {
  if (initialized.has(root) && !language) return;
  initialized.add(root);
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (/[א-ת]/.test(n.data) && !n.parentElement.closest('style,script,noscript,.lang-switch,[data-l]')) nodes.push(n);
  }
  for (const n of nodes) {
    const he = n.data.trim(), en = translate(he);
    if (language) {
      if (language === 'en') n.data = n.data.replace(he, en);
      continue;
    }
    const pair = [he, en].map((text, i) => {
      const span = document.createElement('span');
      span.dataset.l = i ? 'en' : 'he';
      if (i) span.lang = 'en-US';
      span.textContent = text;
      return span;
    });
    n.replaceWith(n.data.match(/^\s*/)[0], ...pair, n.data.match(/\s*$/)[0]);
  }
  const labels = [];
  for (const el of root.querySelectorAll('[title],[alt],[aria-label]')) {
    for (const key of ['title','alt','aria-label']) {
      const he = el.getAttribute(key);
      if (he && translate(he) !== he) labels.push([el,key,he]);
    }
  }
  function update() {
    for (const [el,key,he] of labels) el.setAttribute(key, (language ? language === 'en' : english()) ? translate(he) : he);
    for (const a of root.querySelectorAll('[data-set-lang]')) {
      const url = new URL(location.href);
      url.searchParams.set('lang', a.dataset.setLang);
      if (url.hash === '#en') url.hash = '';
      a.href = url.href;
    }
  }
  update();
  if (!language) {
    new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    addEventListener('hashchange', update);
  }
}
