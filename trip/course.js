// Defterim Deutsch — Die Reise: a train trip through Germany, from first words to B2. All text written for this app.
// Each city:  # id|name|level|about    @ stop|goal    ? grammar tip (lines split by |)    = word|english|picture ; ...
//   S:line with one [gap]|english      > S:question|good answer      ## story|title  then  S|german|english  or  ?|question|right|wrong|wrong
window.TRIP = { cast: { M: 'Schnurri', I: 'Ines', G: 'Gustav', Z: 'Zoe', K: 'Malik', L: 'Lucie', P: 'Paul', N: 'Nino', R: 'Oma Rosa', C: 'Amara', H: 'Herr Hugo', T: 'Theo' },
// who they are | what they say | english
friends: {
M: `The conductor|Guten Tag! Bitte einsteigen!|Hello! All aboard!`,
I: `Travels with you|Ich reise unheimlich gern.|I love travelling.`,
L: `Mother of Ines, Zoe and Nino, a doctor|Ich bin Ärztin und habe drei Kinder.|I am a doctor and I have three children.`,
P: `Their father, needs his coffee|Ein Kaffee, und alles ist gut!|A coffee, and all is well!`,
Z: `The little sister|Ich bin klein, aber ich weiß alles!|I am small, but I know everything!`,
N: `The little brother, never sits still|Spielst du mit mir Ball?|Will you play ball with me?`,
K: `Student in Hamburg|Willkommen bei mir in Hamburg!|Welcome to my place, in Hamburg!`,
R: `Malik’s grandmother|Ist es kalt? Hier ist ein Schal.|Is it cold? Here is a scarf.`,
G: `The baker|Mein Brot ist noch warm!|My bread is still warm!`,
C: `The cook|Wer möchte einen Pfannkuchen?|Who wants a pancake?`,
H: `The teacher|Hören Sie gut zu und wiederholen Sie.|Listen carefully and repeat.`,
T: `The street musician|Ich singe an jedem Bahnhof.|I sing in every station.`,
B: `Keks, Gustav’s dog||`
},
cheers: { good: ['Super!', 'Bravo!', 'Perfekt!', 'Sehr gut!', 'Toll!'], bad: ['Fast!', 'Nur Mut!', 'Weiter geht’s!'], end: ['Was für eine Reise!', 'Bitte einsteigen!'] },
// words that keep their capital when they open a sentence and become a tile
nouns: `Entschuldigung Homeoffice Rauchen Sport Lachen Kochen Solidarität Fortschritt Forscher Kinder Katzen`,
raw: [
`# berlin|Berlin|A1|First words, first friends
@ Im Café|Order at a café
? To order politely, say **ich möchte**: {Ich möchte einen Kaffee}.|German nouns are **der** (masculine), **die** (feminine) or **das** (neuter), and always start with a capital letter.|When you order something, der becomes **einen**: {der Kaffee}, {einen Kaffee}. Die takes **eine**, das takes **ein**.
= der Kaffee|coffee|☕ ; der Tee|tea|🍵 ; die Brezel|pretzel|🥨 ; das Wasser|water|💧 ; die Milch|milk|🥛 ; der Orangensaft|orange juice|🍊 ; der Zucker|sugar ; und|and ; mit|with ; ohne|without
I:Einen [Kaffee], bitte.|A coffee, please.
G:Guten Tag, was [möchten] Sie?|Hello, what would you like?
P:Ich möchte einen [Tee].|I would like a tea.
I:Einen Tee und eine [Brezel].|A tea and a pretzel.
Z:Ich möchte [Milch].|I would like milk.
K:Einen Kaffee [mit] Zucker.|A coffee with sugar.
I:Einen Kaffee [ohne] Zucker.|A coffee without sugar.
M:Ein [Wasser], bitte.|A water, please.
G:Hier ist ein [Orangensaft].|Here is an orange juice.
L:Danke, das ist sehr [gut].|Thank you, it’s very good.
> G:Was möchten Sie?|Einen Kaffee, bitte.
> G:Mit Zucker?|Nein, ohne Zucker.
@ Freut mich!|Greet new people
? Say **du** to a friend, **Sie** to a stranger. Sie with a capital S is the polite you.|**Wie geht es dir?** How are you? The answer: **Mir geht es gut.**|My name is: **Ich heiße** … or simply **Ich bin** …
= hallo|hello|👋 ; guten Abend|good evening|🌙 ; auf Wiedersehen|goodbye ; danke|thank you ; ja|yes|👍 ; nein|no|👎 ; der Mann|man|👨 ; die Frau|woman|👩 ; der Freund|friend|🧑‍🤝‍🧑 ; ich|I
M:Hallo, ich [heiße] Schnurri.|Hello, my name is Schnurri.
I:[Freut] mich, ich bin Ines.|Pleased to meet you, I’m Ines.
K:Wie [heißt] du?|What is your name?
Z:Hi, wie [geht] es dir?|Hi, how are you?
K:Mir geht es [gut], danke.|I’m fine, thank you.
G:Guten [Abend], Frau Weber.|Good evening, Mrs Weber.
I:Malik ist ein [Freund].|Malik is a friend.
M:Wer ist diese [Frau]?|Who is this woman?
H:Auf [Wiedersehen], bis morgen!|Goodbye, see you tomorrow!
N:Vielen [Dank], Herr Weber.|Thank you very much, Mr Weber.
> K:Wie heißt du?|Ich heiße Ines.
> Z:Hi, wie geht es dir?|Gut, danke. Und dir?
@ Meine Familie|Talk about your family
? My is **mein** before der and das words, **meine** before die words and in the plural: {mein Vater}, {meine Mutter}, {meine Eltern}.|**Ich habe** means I have: {Ich habe einen Bruder}. For not a, use **kein**: {Ich habe keinen Bruder}.
= die Mutter|mother|👩‍👦 ; der Vater|father|👨‍👧 ; der Bruder|brother|👦 ; die Schwester|sister|👧 ; das Baby|baby|👶 ; die Großmutter|grandmother|👵 ; der Großvater|grandfather|👴 ; die Familie|family|👨‍👩‍👧‍👦 ; die Katze|cat|🐱 ; der Hund|dog|🐶
Z:Ich habe einen [Bruder].|I have a brother.
I:Meine [Schwester] heißt Zoe.|My sister is called Zoe.
K:Hast du [Kinder]?|Do you have children?
P:Das ist meine [Familie].|This is my family.
N:Mein [Vater] mag Kaffee.|My father likes coffee.
I:Meine [Mutter] ist bei der Arbeit.|My mother is at work.
G:Ich habe zwei [Hunde].|I have two dogs.
Z:Schnurri ist eine [Katze].|Schnurri is a cat.
K:Meine [Großmutter] ist nett.|My grandmother is kind.
M:Ich habe [keinen] Bruder.|I don’t have a brother.
> K:Hast du Geschwister?|Ja, ich habe zwei Brüder.
> G:Ist das deine Schwester?|Ja, sie heißt Zoe.
@ Wie ist er?|Describe people
? After **ist** the adjective never changes: {Er ist groß}, {sie ist groß}. Before a noun it takes an ending: {ein **kleines** Mädchen}.|**Ich bin**, **du bist**, **er ist**, **sie ist**, **wir sind**: I am, you are, he is, she is, we are.
= groß|tall, big|🦒 ; klein|small, short|🐁 ; jung|young ; alt|old ; nett|kind ; lustig|funny|🤡 ; müde|tired|😴 ; glücklich|happy|😊 ; traurig|sad|😢 ; sehr|very
I:Malik ist sehr [groß].|Malik is very tall.
Z:Ich bin [klein].|I am small.
K:Gustav ist [alt], aber lustig.|Gustav is old but funny.
L:Bist du [müde]?|Are you tired?
M:Ich bin eine sehr [glückliche] Katze.|I am a very happy cat.
K:Sie ist jung und [nett].|She is young and kind.
T:Warum bist du [traurig]?|Why are you sad?
Z:Mein Bruder ist nicht [lustig].|My brother is not funny.
R:Zoe ist ein [kleines] Mädchen.|Zoe is a little girl.
I:Wir [sind] glücklich.|We are happy.
> G:Bist du müde?|Ja, ich bin sehr müde.
> K:Wie ist Zoe?|Sie ist klein und lustig.
@ Auf dem Markt|Say what you want to buy
? **Ich will** means I want. **Ich möchte** is more polite.|To ask a price: {Was kostet das?}|Plurals come in many shapes: {der Apfel}, {die **Äpfel**}; {das Ei}, {die **Eier**}; {die Banane}, die **Bananen**. In the plural the word for the is always **die**.
= der Apfel|apple|🍎 ; die Banane|banana|🍌 ; die Tomate|tomato|🍅 ; das Brot|bread|🥖 ; der Käse|cheese|🧀 ; das Ei|egg|🥚 ; die Tasche|bag|👜 ; teuer|expensive|💸 ; wie viel|how much ; der Euro|euro|💶
I:Ich möchte ein paar [Äpfel].|I would like some apples.
K:Was [kostet] das?|How much is it?
G:Das macht drei [Euro].|It’s three euros.
I:Das ist zu [teuer]!|It’s too expensive!
N:Ich [will] eine Banane.|I want a banana.
G:Der [Käse] ist sehr gut.|The cheese is very good.
K:Haben Sie [Eier]?|Do you have eggs?
C:Ich nehme [Brot] und Tomaten.|I’ll take bread and tomatoes.
G:Möchten Sie eine [Tasche]?|Do you want a bag?
Z:Ich [kaufe] zwei Äpfel.|I am buying two apples.
> G:Möchten Sie eine Tasche?|Ja, bitte.
> K:Was kostet das?|Das kostet zwei Euro.
@ Wo ist mein Schlüssel?|Ask where your things are
? **Wo ist …?** asks about one thing, **Wo sind …?** about several.|**In** in, **auf** on, **unter** under. To say where something is, der and das become **dem**, die becomes **der**: {auf **dem** Tisch}, {in **der** Tasche}.
= der Schlüssel|key|🔑 ; das Handy|phone|📱 ; das Buch|book|📖 ; die Brille|glasses|👓 ; der Koffer|suitcase|🧳 ; der Tisch|table ; wo|where ; in|in ; auf|on ; unter|under
K:Wo ist mein [Schlüssel]?|Where is my key?
P:Der Schlüssel ist [auf] dem Tisch.|The key is on the table.
M:Die Katze ist [unter] dem Stuhl.|The cat is under the chair.
R:Wo ist meine [Brille]?|Where are my glasses?
Z:Mein Buch ist [in] der Tasche.|My book is in the bag.
K:Ich suche mein [Handy].|I am looking for my phone.
I:Mein [Koffer] ist hier.|My suitcase is here.
H:Das ist nicht mein [Buch].|It is not my book.
Z:Das Handy ist [dort].|The phone is over there.
M:Wo [sind] die Koffer?|Where are the suitcases?
> G:Wo ist meine Brille?|Sie ist auf dem Tisch.
> K:Ist das dein Koffer?|Ja, vielen Dank!
## story|Die Katze und die Brezel
G|Guten Morgen, Ines! Was möchten Sie?|Good morning, Ines! What would you like?
I|Guten Morgen, Gustav. Einen Kaffee und eine Brezel, bitte.|Good morning, Gustav. A coffee and a pretzel, please.
G|Bitte schön! Die Brezel ist auf dem Tisch.|Here you are! The pretzel is on the table.
?|Was möchte Ines?|einen Kaffee und eine Brezel|einen Tee und Brot|einen Orangensaft
I|Danke. Oh, mein Handy! Wo ist mein Handy?|Thank you. Oh, my phone! Where is my phone?
G|Es ist in Ihrer Tasche.|It is in your bag.
I|Ach ja, danke. Aber … wo ist meine Brezel?|Oh yes, thank you. But… where is my pretzel?
?|Wo ist das Handy?|in der Tasche|auf dem Tisch|unter dem Stuhl
G|Ich weiß es nicht. Sie ist nicht auf dem Tisch!|I don’t know. It is not on the table!
I|Schauen Sie, unter dem Tisch! Da ist eine Katze!|Look, under the table! There is a cat!
M|Guten Tag. Ich heiße Schnurri.|Hello. My name is Schnurri.
I|Schnurri, hast du meine Brezel?|Schnurri, do you have my pretzel?
M|Nein. Ich bin eine sehr nette Katze.|No. I am a very kind cat.
G|Und das da, in deinem Hut?|And that, in your hat?
M|Ah … das ist sehr gut, danke!|Ah… it’s very good, thank you!
?|Wo ist die Brezel?|in Schnurris Hut|in Ines’ Tasche|auf dem Markt
## story2|Sonntag mit der Familie
L|Hallo! Ich bin Lucie, die Mutter von Ines.|Hello! I am Lucie, Ines’s mother.
P|Und ich bin Paul, der Vater. Ich suche meinen Kaffee.|And I am Paul, the father. I am looking for my coffee.
L|Dein Kaffee ist auf dem Tisch, Paul.|Your coffee is on the table, Paul.
?|Was sucht Paul?|seinen Kaffee|seine Brille|seine Tasche
N|Mama! Wo ist mein Ball?|Mum! Where is my ball?
Z|Nino, dein Ball ist nicht im Haus!|Nino, your ball is not in the house!
I|Ist er unter dem Stuhl?|Is it under the chair?
N|Nein! Unter dem Stuhl ist ein Hund!|No! Under the chair, there is a dog!
?|Was ist unter dem Stuhl?|ein Hund|ein Ball|eine Katze
G|Entschuldigung. Das ist mein Hund, Keks.|Sorry. That’s my dog, Keks.
Z|Er ist sehr nett. Und er hat den Ball!|He is very nice. And he has the ball!
P|Und er hat auch meine Brezel …|And he has my pretzel too…
L|Ein Kaffee für Gustav und eine Brezel für Keks!|A coffee for Gustav, and a pretzel for Keks!
?|Wer hat den Ball?|Keks|Nino|Zoe
## radio|Radio Bahnhof
M|Hallo und willkommen bei Radio Bahnhof! Ich bin Schnurri.|Hello and welcome to Station Radio! I am Schnurri.
M|Heute ist Gustav auf dem Markt.|Today, Gustav is at the market.
?|Wo ist Gustav?|auf dem Markt|im Café|zu Hause
M|Er kauft Äpfel, Käse und sechs Eier.|He is buying apples, cheese and six eggs.
?|Wie viele Eier kauft Gustav?|sechs|zwei|zehn
M|Aber Gustav ist traurig. Er sucht seine Brille.|But Gustav is sad. He is looking for his glasses.
?|Was sucht Gustav?|seine Brille|sein Handy|seine Schlüssel
M|Gustav, Ihre Brille ist auf Ihrem Kopf! Auf Wiedersehen!|Gustav, your glasses are on your head! Goodbye!
?|Wo ist die Brille?|auf seinem Kopf|in seiner Tasche|unter dem Tisch`,
`# hamburg|Hamburg|A1|Find your way around a new city
@ Woher kommst du?|Say where you are from
? {**Ich komme aus** der Türkei}, {**ich wohne in** Hamburg}. Most countries have no article; a few do: {**die** Türkei}, **die** Schweiz.|Languages are nouns, so they take a capital letter: {Ich spreche **Deutsch**}.
= Deutschland|Germany|🇩🇪 ; die Türkei|Turkey|🇹🇷 ; Italien|Italy|🇮🇹 ; Spanien|Spain|🇪🇸 ; die Sprache|language ; Deutsch|German ; Englisch|English ; die Stadt|city|🏙️ ; wohnen|to live ; sprechen|to speak|💬
K:[Woher] kommst du?|Where are you from?
I:Ich [komme] aus der Türkei.|I come from Turkey.
Z:Ich [wohne] in Hamburg.|I live in Hamburg.
H:Sprichst du [Deutsch]?|Do you speak German?
I:Ja, ich spreche ein [bisschen] Deutsch.|Yes, I speak a little German.
T:Hamburg ist eine schöne [Stadt].|Hamburg is a beautiful city.
M:Ich [spreche] drei Sprachen.|I speak three languages.
K:Meine Mutter kommt aus [Italien].|My mother comes from Italy.
Z:Wir [wohnen] in Deutschland.|We live in Germany.
I:Ich [lerne] Deutsch.|I am learning German.
> K:Woher kommst du?|Ich komme aus der Türkei.
> G:Sprechen Sie Deutsch?|Ja, ein bisschen.
@ Immer geradeaus!|Ask for directions
? **Rechts** right, **links** left, **geradeaus** straight on. With **nach** you turn: {nach links}.|**Neben** next to and **in der Nähe von** near: {neben **dem** Café}, {in der Nähe **vom** Bahnhof}. Von + dem becomes vom.
= die Straße|street|🛣️ ; der Bahnhof|train station|🚉 ; das Museum|museum|🏛️ ; das Hotel|hotel|🏨 ; die Brücke|bridge|🌉 ; rechts|to the right|➡️ ; links|to the left|⬅️ ; geradeaus|straight ahead|⬆️ ; nah|near ; weit|far
I:Entschuldigung, wo ist der [Bahnhof]?|Excuse me, where is the station?
T:Gehen Sie immer [geradeaus].|Go straight ahead.
K:Geh nach [links].|Go left.
H:Das Museum ist [rechts].|The museum is on the right.
Z:Ist es [weit]?|Is it far?
K:Nein, es sind nur fünf [Minuten].|No, it’s only five minutes.
I:Ich [suche] mein Hotel.|I am looking for my hotel.
M:Das Hotel ist in der [Nähe] der Brücke.|The hotel is near the bridge.
R:Es ist in dieser [Straße].|It’s in this street.
I:Das Museum ist [neben] dem Café.|The museum is next to the café.
> I:Entschuldigung, wo ist das Museum?|Gehen Sie geradeaus.
> Z:Ist es weit?|Nein, nur fünf Minuten.
@ In der Bäckerei|Order at a bakery
? To eat: **ich esse**, **du isst**, **er isst**, **wir essen**. The e turns into i with du and er.|Meals: {das Frühstück}, {das Mittagessen}, {das Abendessen}. At a counter you hear **Sonst noch etwas?** Anything else?
= die Bäckerei|bakery|🏪 ; das Brötchen|bread roll|🥖 ; der Kuchen|cake|🎂 ; das Sandwich|sandwich|🥪 ; der Salat|salad|🥗 ; die Schokolade|chocolate|🍫 ; das Frühstück|breakfast|🍳 ; das Mittagessen|lunch|🍽️ ; essen|to eat ; Hunger haben|to be hungry
K:Ein [Brötchen], bitte.|A bread roll, please.
N:Ich habe [Hunger]!|I am hungry!
G:Sonst noch [etwas]?|Anything else?
I:Das ist [alles], danke.|That’s all, thank you.
Z:Ich will einen [Schokoladenkuchen].|I want a chocolate cake.
K:Ich [esse] ein Sandwich.|I am eating a sandwich.
C:[Was] isst du zum Frühstück?|What do you eat for breakfast?
G:Das Brot ist [warm].|The bread is warm.
M:Die Bäckerei ist [offen].|The bakery is open.
L:Mittags esse ich einen [Salat].|At noon, I eat a salad.
> G:Sonst noch etwas?|Das ist alles, danke.
> K:Hast du Hunger?|Ja, ich will ein Sandwich.
@ Komm zu mir|Invite a friend over
? At someone’s home is **bei**: {bei mir}, {bei Malik}. To someone’s home is **zu**: {Komm zu mir!}|To invite: {Willst du kommen?} To accept: {Sehr gern!}|**Es gibt** there is, there are.
= das Haus|house|🏠 ; die Wohnung|flat|🏢 ; das Schlafzimmer|bedroom|🛏️ ; die Küche|kitchen ; der Garten|garden|🌳 ; die Tür|door|🚪 ; das Fenster|window|🪟 ; heute Abend|this evening|🌆 ; morgen|tomorrow ; kommen|to come
K:Willst du zu mir [kommen]?|Do you want to come to my place?
I:Sehr [gern]!|With pleasure!
K:Das ist meine [Wohnung].|This is my flat.
C:Deine [Küche] ist sehr schön.|Your kitchen is very beautiful.
Z:Mein [Schlafzimmer] ist klein.|My bedroom is small.
R:Hinter dem Haus gibt es einen [Garten].|There is a garden behind the house.
M:Öffnen Sie die [Tür]!|Open the door!
Z:Die Katze ist am [Fenster].|The cat is at the window.
I:Hast du [morgen] Zeit?|Do you have time tomorrow?
K:Nein, aber heute [Abend] habe ich Zeit.|No, but this evening I have time.
> K:Willst du zu mir kommen?|Sehr gern!
> I:Hast du morgen Zeit?|Tut mir leid, morgen arbeite ich.
@ Bei der Arbeit|Talk about jobs
? Say jobs without ein or eine: {Ich bin Arzt}.|For a woman, add **-in**: {Lehrer}, {Lehrerin}; {Student}, {Studentin}; {Arzt}, **Ärztin**.
= der Arzt|doctor|🧑‍⚕️ ; der Lehrer|teacher|🧑‍🏫 ; der Bäcker|baker|🧑‍🍳 ; der Student|student|🧑‍🎓 ; der Verkäufer|salesman ; das Büro|office|🖥️ ; das Krankenhaus|hospital|🏥 ; die Schule|school|🏫 ; arbeiten|to work|💼 ; heute|today|📅
L:Ich bin [Ärztin].|I am a doctor.
K:Was [machst] du beruflich?|What do you do for a living?
G:Ich [arbeite] in der Bäckerei.|I work at the bakery.
K:Ich bin [Student] in Hamburg.|I am a student in Hamburg.
Z:Mein [Lehrer] ist sehr lustig.|My teacher is very funny.
L:Das [Krankenhaus] ist weit von hier.|The hospital is far from here.
M:Katzen [arbeiten] nicht.|Cats don’t work.
N:Heute gehe ich in die [Schule].|Today, I am going to school.
K:Mein Vater arbeitet in einem [Büro].|My father works in an office.
G:Ich [mag] meine Arbeit.|I like my job.
> K:Was machst du beruflich?|Ich bin Lehrer.
> I:Wo arbeitet Gustav?|In der Bäckerei.
@ Ein Tag|Describe your day
? To ask the time: {Wie spät ist es?} Answer: {Es ist acht Uhr}. At eight: {**um** acht Uhr}.|Some verbs split in two: aufstehen becomes {ich **stehe** um fünf Uhr **auf**}.|The verb is always second: {Abends **lese** ich}.
= der Morgen|morning|🌅 ; der Abend|evening|🌇 ; die Nacht|night|🌃 ; die Stunde|hour|🕐 ; die Dusche|shower|🚿 ; der Zug|train|🚆 ; aufstehen|to get up|⏰ ; schlafen|to sleep|😴 ; lesen|to read|📖 ; immer|always
K:Wie [spät] ist es?|What time is it?
R:Es ist acht [Uhr].|It is eight o’clock.
G:Ich stehe um fünf Uhr [auf].|I get up at five o’clock.
P:Am [Morgen] dusche ich.|In the morning, I have a shower.
K:Ich [nehme] den Zug um neun Uhr.|I take the train at nine o’clock.
Z:Am Abend [lese] ich ein Buch.|In the evening, I read a book.
M:Ich [schlafe] nachmittags immer.|I always sleep in the afternoon.
H:Wann [gehst] du ins Bett?|What time do you go to bed?
K:Der Zug [fährt] in zehn Minuten ab.|The train leaves in ten minutes.
Z:In der [Nacht] frisst die Katze alles.|At night, the cat eats everything.
> K:Wie spät ist es?|Es ist neun Uhr.
> I:Wann stehst du auf?|Um sieben Uhr.
## story|Ein Abend bei Malik
K|Hallo, Ines? Willst du heute Abend zu mir kommen?|Hello, Ines? Do you want to come to my place this evening?
I|Sehr gern! Um wie viel Uhr?|With pleasure! At what time?
K|Um acht Uhr. Ich wohne neben der Brücke.|At eight o’clock. I live next to the bridge.
?|Wo wohnt Malik?|neben der Brücke|neben dem Bahnhof|im Hotel
I|Ich bin auf der Straße. Ist es rechts oder links?|I am in the street. Is it on the right or the left?
Z|Links! Ich bin am Fenster!|On the left! I am at the window!
I|Guten Abend! Hier ist ein Schokoladenkuchen.|Good evening! Here is a chocolate cake.
K|Danke! Stell den Kuchen in die Küche.|Thank you! Put the cake in the kitchen.
?|Was bringt Ines mit?|einen Schokoladenkuchen|ein Brötchen|einen Salat
Z|Ich habe Hunger! Essen wir den Kuchen?|I’m hungry! Shall we eat the cake?
K|Ja, aber … die Küche ist leer!|Yes, but… the kitchen is empty!
I|Das Fenster ist offen. Und an der Tür ist Schokolade.|The window is open. And there is chocolate on the door.
M|Guten Abend. Ich arbeite hier, im Garten.|Good evening. I am working here, in the garden.
Z|Schnurri! Katzen arbeiten nicht!|Schnurri! Cats don’t work!
M|Das stimmt. Aber Katzen haben immer Hunger.|That’s true. But cats are always hungry.
?|Wer hat den Kuchen gegessen?|Schnurri|Zoe|Malik
## story2|Amaras Suppe
C|Guten Abend! Heute Abend mache ich eine große Suppe.|Good evening! This evening, I am making a big soup.
R|Womit, Amara?|With what, Amara?
C|Mit Tomaten, Wasser und Salz.|With tomatoes, water and salt.
?|Was macht Amara?|eine Suppe|einen Kuchen|einen Salat
H|Ich mag keine Tomaten.|I don’t like tomatoes.
R|Hugo! Sie sind Lehrer, kein Baby!|Hugo! You are a teacher, not a baby!
T|Ich habe eine Idee. Ich singe, und Hugo isst.|I have an idea. I sing, and Hugo eats.
?|Was ist Theos Idee?|er singt und Hugo isst|er macht die Suppe|er fährt mit dem Zug
H|Na gut … Oh! Das ist sehr gut!|All right… Oh! It’s very good!
C|Danke! Möchten Sie noch Suppe?|Thank you! Do you want more soup?
H|Ja, sehr gern. Aber … wo ist meine Suppe?|Yes, with pleasure. But… where is my soup?
R|Schauen Sie zum Fenster. Eine Katze mit einem Hut.|Look at the window. A cat, with a hat.
M|Guten Abend. Sie ist ein bisschen heiß, aber sehr gut.|Good evening. It is a little hot, but very good.
?|Wer hat Hugos Suppe?|die Katze|Theo|Amara
## radio|Radio Hamburg
M|Es ist sieben Uhr. Guten Morgen, Hamburg!|It is seven o’clock. Good morning, Hamburg!
?|Wie spät ist es?|sieben Uhr|acht Uhr|zwölf Uhr
M|Heute spreche ich mit Gustav, dem Bäcker.|Today, I am speaking with Gustav, the baker.
G|Guten Tag. Ich stehe um vier Uhr auf und arbeite am Morgen.|Hello. I get up at four o’clock and I work in the morning.
?|Was macht Gustav beruflich?|er ist Bäcker|er ist Arzt|er ist Student
M|Und was essen Sie am Morgen?|And what do you eat in the morning?
G|Warmes Brot mit Schokolade. Das ist sehr gut!|Warm bread with chocolate. It’s very good!
?|Was isst Gustav?|Brot mit Schokolade|einen Salat|Eier
M|Danke, Gustav. Die Bäckerei ist neben dem Bahnhof. Einen schönen Tag!|Thank you Gustav. The bakery is next to the station. Have a good day!
?|Wo ist die Bäckerei?|neben dem Bahnhof|im Garten|weit von der Brücke`,
`# kiel|Kiel|A1|Sun, sea and small talk
@ So ein Wetter!|Talk about the weather
? Weather uses **es**: {es ist kalt}, {es regnet}, es schneit.|**Es gibt Schnee** there is snow, **es ist windig** it’s windy, **die Sonne scheint** the sun is shining.|In summer: {**im** Sommer}. In winter: {**im** Winter}.
= die Sonne|sun|☀️ ; der Regen|rain|🌧️ ; der Schnee|snow|❄️ ; der Wind|wind|💨 ; die Wolke|cloud|☁️ ; der Regenschirm|umbrella|☂️ ; es ist heiß|it’s hot ; es ist kalt|it’s cold|🥶 ; der Sommer|summer|🏖️ ; der Winter|winter|⛄
R:Heute Morgen ist es [kalt].|It’s cold this morning.
T:Das Wetter in Kiel ist [schön].|The weather is nice in Kiel.
N:Es [regnet], nimm einen Regenschirm!|It’s raining, take an umbrella!
L:Wie ist das [Wetter]?|What is the weather like?
G:Heute ist es [windig].|It’s windy today.
Z:Ich mag [Schnee].|I like snow.
P:Im [Sommer] ist es sehr heiß.|In summer, it’s very hot.
H:Die [Sonne] scheint.|The sun is shining.
M:Katzen mögen keinen [Regen].|Cats don’t like rain.
I:Morgen wird es [schneien].|Tomorrow, it’s going to snow.
> L:Wie ist das Wetter?|Es ist schön.
> N:Es regnet!|Nimm einen Regenschirm.
@ Im Koffer|Say what you wear
? To wear is **tragen**: {ich trage}, {du **trägst**}, {er **trägt**}. To put on is **anziehen**: {Zieh den Mantel an!}|Trousers are one thing in German: {**die Hose** ist schwarz}.|After einen the ending is -en: {einen schwarz**en** Hut}.
= das Kleid|dress|👗 ; die Hose|trousers|👖 ; das Hemd|shirt|👔 ; der Schuh|shoe|👞 ; der Hut|hat|🎩 ; der Mantel|coat|🧥 ; der Schal|scarf|🧣 ; rot|red|🔴 ; blau|blue|🔵 ; schwarz|black|⚫
I:Ich trage ein rotes [Kleid].|I am wearing a red dress.
K:Wo ist meine schwarze [Hose]?|Where are my black trousers?
L:Dein [Hemd] ist schmutzig.|Your shirt is dirty.
Z:Meine [Schuhe] sind zu klein.|My shoes are too small.
M:Mein [Hut] ist sehr elegant.|My hat is very elegant.
R:Zieh deinen [Mantel] an, es ist kalt.|Put on your coat, it’s cold.
P:Dieser [Schal] gehört mir.|This scarf is mine.
T:Ich mag [Blau].|I like blue.
C:Du [trägst] eine schöne Jacke.|You are wearing a nice jacket.
N:Ich [finde] meine Socken nicht.|I can’t find my socks.
> R:Draußen ist es kalt.|Ich ziehe meinen Mantel an.
> Z:Gefällt dir mein Kleid?|Ja, es ist sehr schön.
@ Meine Freizeit|Talk about your hobbies
? To say you like doing something, add **gern** to the verb: {Ich tanze **gern**}.|**Können** means can: {ich kann}, {du kannst}, {wir können}. The other verb goes to the end: {Ich kann gut **schwimmen**}.
= spielen|to play|🎲 ; tanzen|to dance|💃 ; singen|to sing|🎤 ; schwimmen|to swim|🏊 ; laufen|to run|🏃 ; die Musik|music|🎵 ; der Film|film|🎬 ; der Ball|ball|⚽ ; das Wochenende|weekend ; zusammen|together
T:Ich [spiele] Gitarre.|I play the guitar.
N:Spielen wir [Fußball]?|Shall we play football?
I:Ich [tanze] gern.|I like dancing.
K:Samstags [laufe] ich im Park.|On Saturdays, I run in the park.
Z:Ich kann [schwimmen]!|I can swim!
C:Wir [singen] in der Küche.|We sing in the kitchen.
P:Siehst du heute Abend einen [Film]?|Are you watching a film this evening?
H:Mein [Hobby] ist Lesen.|My hobby is reading.
L:Am [Wochenende] fahren wir an den Strand.|At the weekend, we go to the beach.
R:Wir hören [zusammen] Musik.|We listen to music together.
> N:Spielen wir Fußball?|Gute Idee, ich komme!
> T:Magst du Musik?|Ja, ich singe gern.
@ Das tut weh!|Say what hurts
? **Weh tun**: {Mein Kopf tut weh}, {meine Füße **tun** weh}.|Or join the body part with **-schmerzen**: Kopfschmerzen, {Bauchschmerzen}, {Zahnschmerzen}.|With haben: {ich habe Hunger}, {ich habe Durst}, {ich habe Angst}. But: {**mir ist** kalt}.
= der Kopf|head|🗣️ ; die Hand|hand|✋ ; der Fuß|foot|🦶 ; der Zahn|tooth|🦷 ; das Auge|eye|👁️ ; das Ohr|ear|👂 ; der Bauch|stomach, belly ; krank|ill|🤒 ; das Medikament|medicine|💊 ; schlafen|to sleep|😴
N:Ich habe [Bauchschmerzen].|I have a stomach ache.
L:Tut dir der [Kopf] weh?|Does your head hurt?
P:Ich bin heute [krank].|I am ill today.
G:Mein [Rücken] tut weh.|My back hurts.
L:Öffnen Sie bitte den [Mund].|Open your mouth, please.
R:Ich habe [Zahnschmerzen].|I have toothache.
Z:Ich habe großen [Durst].|I am very thirsty.
L:Nehmen Sie dieses [Medikament].|Take this medicine.
K:Du siehst [müde] aus.|You look tired.
M:Ich muss [schlafen].|I need to sleep.
> L:Wo tut es Ihnen weh?|Mein Rücken tut weh.
> P:Ich bin krank.|Bleib im Bett!
@ Los geht’s!|Make plans
? For plans, German mostly uses the present: {Morgen **fahre** ich nach Kiel}.|To say what you want to do: **wollen** + verb at the end: {Wir wollen das Schiff **nehmen**}.|**Los geht’s!** Let’s go!
= morgen|tomorrow ; dieses Wochenende|this weekend ; der Strand|beach|🏖️ ; das Schiff|boat|⛵ ; der Berg|mountain|⛰️ ; die Reise|trip|🗺️ ; die Fahrkarte|ticket|🎫 ; losfahren|to leave|🚪 ; bleiben|to stay ; okay|okay|👌
I:Ich will Kiel [besuchen].|I want to visit Kiel.
K:Wir [nehmen] das Schiff.|We are taking the boat.
Z:[Kommst] du mit uns?|Are you coming with us?
L:Wir [essen] um zwölf Uhr.|We are eating at twelve o’clock.
P:Ich [bleibe] zu Hause.|I am staying at home.
N:Gehen wir [los]?|Shall we go?
T:Sie [fahren] morgen los.|They are leaving tomorrow.
M:Ich will nicht [schwimmen].|I don’t want to swim.
H:Was [machst] du heute?|What are you doing today?
C:Ich [bereite] ein Picknick vor.|I am preparing a picnic.
> K:Fahren wir an den Strand?|Okay, los geht’s!
> H:Was machst du heute Abend?|Ich sehe einen Film.
@ Im Restaurant|Eat out
? Useful phrases: **Haben Sie schon gewählt?** Have you chosen? **Zahlen, bitte!** The bill, please.|{**Noch** Wasser}: more water. {**Kein** Fleisch}: no meat.
= das Restaurant|restaurant ; die Speisekarte|menu|📋 ; der Fisch|fish|🐟 ; das Fleisch|meat|🥩 ; das Gemüse|vegetables|🥕 ; der Nachtisch|dessert|🍰 ; das Eis|ice cream|🍨 ; das Glas|glass|🥛 ; die Rechnung|bill|🧾 ; lecker|delicious|😋
C:Haben Sie schon [gewählt]?|Have you chosen?
P:Ich nehme den [Fisch].|I’ll have the fish.
L:Einen Tisch für [fünf] Personen.|A table for five people.
Z:Ich esse kein [Fleisch].|I don’t eat meat.
N:Ein [Schokoladeneis], bitte!|A chocolate ice cream, please!
G:Das ist [lecker]!|It’s delicious!
I:[Noch] etwas Wasser, bitte.|More water, please.
K:Die [Rechnung], bitte.|The bill, please.
R:Das [Gemüse] ist frisch.|The vegetables are fresh.
C:Guten [Appetit]!|Enjoy your meal!
> C:Haben Sie schon gewählt?|Ja, für mich den Fisch.
> K:Wollen wir zahlen?|Ja, ich bin fertig.
## story|Das Schiff um zwölf
I|Schnell, Malik! Das Schiff fährt um zwölf Uhr ab.|Quick, Malik! The boat leaves at noon.
K|Warte, ich suche meine blauen Schuhe.|Wait, I’m looking for my blue shoes.
I|Sie sind unter dem Bett. Es ist halb zwölf!|They are under the bed. It’s half past eleven!
?|Wann fährt das Schiff ab?|um zwölf Uhr|um elf Uhr|heute Abend
K|Hier. Und mein Regenschirm?|Here. And my umbrella?
I|Ein Regenschirm? Es sind dreißig Grad!|An umbrella? It’s thirty degrees!
T|Hallo! Fahrt ihr auch an den Strand?|Hello! Are you going to the beach too?
I|Ja, aber Malik ist sehr langsam.|Yes, but Malik is very slow.
?|Wie ist das Wetter?|es ist sehr heiß|es regnet|es schneit
T|Kein Problem. Schaut euch das Schiff an.|No problem. Look at the boat.
M|Guten Tag. Ich bin der Kapitän. Wir fahren nach meinem Mittagsschlaf los.|Hello. I am the captain. We leave after my nap.
K|Dann hole ich meinen Regenschirm!|So, I’m going to get my umbrella!
?|Warum fährt das Schiff nicht los?|der Kapitän schläft erst noch|es ist windig|Malik ist krank
## story2|Ein Eis für Nino
N|Mama, ich habe Bauchschmerzen.|Mum, my stomach hurts.
L|Zeig mal. Tut es hier weh?|Show me. Does it hurt here?
N|Ja … Ich gehe heute nicht in die Schule.|Yes… I’m not going to school today.
?|Was tut Nino weh?|der Bauch|der Kopf|der Fuß
L|Na gut. Bleib im Bett. Heute gibt es kein Eis.|All right. Stay in bed. No ice cream today.
N|Kein Eis? Warum?|No ice cream? Why?
P|Weil kranke Kinder kein Eis essen.|Because sick children don’t eat ice cream.
N|Oh! Es tut nicht mehr weh!|Oh! It doesn’t hurt any more!
Z|So eine Überraschung …|What a surprise…
?|Warum tut es Nino nicht mehr weh?|er will ein Eis|er hat geschlafen|er hat ein Medikament genommen
L|Sehr gut. Dann gehst du in die Schule!|Very good. So, you are going to school!
N|Und das Eis?|And the ice cream?
L|Heute Abend, nach den Hausaufgaben.|This evening, after homework.
?|Wann isst Nino sein Eis?|heute Abend|heute Morgen|nie
## radio|Radio Sonnenschein
M|Hallo, Kiel! Hier ist das Wetter.|Hello Kiel! Here is the weather.
M|Heute Morgen ist es schön, aber windig.|This morning the weather is nice, but it’s windy.
?|Wie ist das Wetter heute Morgen?|schön, aber windig|kalt, mit Schnee|es regnet
M|Heute Nachmittag regnet es. Nehmen Sie einen Regenschirm mit!|This afternoon it’s going to rain. Take an umbrella!
?|Was soll man mitnehmen?|einen Regenschirm|einen Hut|ein Schiff
M|Heute Abend um neun singt Theo am Strand.|This evening, Theo is singing on the beach at nine.
M|Es kostet nichts, und es gibt Eis!|It’s free, and there is ice cream!
?|Wo singt Theo?|am Strand|im Restaurant|am Bahnhof`,
`# koeln|Köln|A1|Hotels, buses and shopping
@ Im Hotel|Check in to a hotel
? **Ich habe eine Reservierung auf den Namen …** I have a booking under the name of …|A room {**für** zwei Nächte}, {**mit** Aussicht}, {**ohne** Frühstück}.|Floors: {im **ersten**}, **zweiten**, {**dritten** Stock}.
= der Schlüssel|key|🔑 ; das Bett|bed|🛏️ ; die Nacht|night|🌙 ; die Reservierung|booking ; der Stock|floor ; der Aufzug|lift|🛗 ; das Handtuch|towel ; das Badezimmer|bathroom|🛁 ; der Name|name ; sauber|clean|✨
I:Ich habe eine [Reservierung] für zwei Nächte.|I have a booking for two nights.
H:Auf welchen [Namen], bitte?|Under what name, please?
H:Ihr Zimmer ist im dritten [Stock].|Your room is on the third floor.
P:Der [Aufzug] funktioniert nicht.|The lift doesn’t work.
L:Hier fehlt ein [Handtuch].|There is a towel missing.
Z:Mein [Bett] ist riesig!|My bed is enormous!
K:Ist das [Frühstück] inklusive?|Is breakfast included?
I:Das Zimmer ist sehr [sauber].|The room is very clean.
R:Haben Sie ein Zimmer mit [Aussicht]?|Do you have a room with a view?
H:Hier ist Ihr [Schlüssel]. Schönen Aufenthalt!|Here is your key. Enjoy your stay!
> H:Auf welchen Namen?|Auf den Namen Martin.
> K:Ist das Frühstück inklusive?|Ja, von sieben bis zehn Uhr.
@ Mit dem Bus oder zu Fuß|Get around town
? **Mit** is followed by dem or der: {mit **dem** Bus}, {mit **der** U-Bahn}. On foot is **zu Fuß**.|**Müssen** means have to: {Sie **müssen** den Bus nehmen}. The second verb waits at the end.
= der Bus|bus|🚌 ; das Fahrrad|bicycle|🚲 ; das Auto|car|🚗 ; die U-Bahn|underground train|🚇 ; die Haltestelle|stop|🚏 ; zu Fuß|on foot|🚶 ; die Fahrkarte|ticket|🎫 ; nächste|next ; langsam|slow|🐢 ; schnell|fast|⚡
K:Ich fahre mit dem [Fahrrad] zur Arbeit.|I go to work by bike.
L:Sie müssen den Bus Nummer fünf [nehmen].|You have to take bus number five.
N:Wir steigen an der [nächsten] Haltestelle aus.|We get off at the next stop.
P:Das Auto ist [kaputt].|The car has broken down.
I:Ich gehe viel zu [Fuß].|I walk a lot.
R:Der Bus hat [Verspätung].|The bus is late.
G:Wo ist die [Haltestelle]?|Where is the bus stop?
T:Der Zug ist [schneller].|The train is faster.
Z:[Gehen] wir zu Fuß?|Shall we walk there?
H:Haben Sie Ihre [Fahrkarte]?|Do you have your ticket?
> G:Wo ist die Haltestelle?|Gegenüber der Bank.
> Z:Gehen wir zu Fuß?|Nein, das ist zu weit.
@ Wie viel?|Shop and count
? German says the small number first: 21 is ein**und**zwanzig, 45 is fünf**und**vierzig.|This is **dieser** Pullover, {**diese** Jacke}, {**dieses** Kleid}, {**diese** Schuhe}.|**Gefallen**: {Das Kleid gefällt mir}. I like the dress.
= zehn|ten|🔟 ; zwanzig|twenty ; fünfzig|fifty ; hundert|a hundred|💯 ; die Größe|size ; das Geschäft|shop|🏬 ; geöffnet|open ; geschlossen|closed ; billig|cheap ; anprobieren|to try on
C:Kann ich diese Jacke [anprobieren]?|Can I try on this jacket?
H:Welche [Größe] haben Sie?|What is your size?
I:Das ist mir zu [groß].|It’s too big for me.
R:Das Geschäft ist sonntags [geschlossen].|The shop is closed on Sundays.
P:Es kostet [fünfzig] Euro.|It costs fifty euros.
Z:Ich nehme lieber [dieses] Kleid.|I’d rather take this dress.
L:Haben Sie das in [Grün]?|Do you have it in green?
K:Ich [zahle] mit Karte.|I’m paying by card.
N:Ich habe nur [zehn] Euro.|I only have ten euros.
G:Das ist ein guter [Preis].|It’s a good price.
> H:Welche Größe haben Sie?|Ich habe Größe vierzig.
> C:Kann ich das anprobieren?|Natürlich, die Kabine ist dort.
@ Zu Hause|Talk about your home
? **Es gibt** + einen, eine, ein: {Es gibt **einen** Garten}. In the negative: {Es gibt **keinen** Garten}.|At home is **zu Hause**, going home is **nach Hause**.
= das Wohnzimmer|living room|🛋️ ; der Stuhl|chair|🪑 ; der Kühlschrank|fridge ; die Lampe|lamp|💡 ; der Spiegel|mirror|🪞 ; die Pflanze|plant|🪴 ; die Wand|wall|🧱 ; aufräumen|to tidy up ; putzen|to clean|🧹 ; schmutzig|dirty
L:Nino, [räum] dein Zimmer auf!|Nino, tidy your room!
R:Im Wohnzimmer steht eine [Pflanze].|There is a plant in the living room.
K:Es gibt keine [Stühle].|There are no chairs.
C:Der [Kühlschrank] ist leer.|The fridge is empty.
P:Ich [putze] die Küche.|I am cleaning the kitchen.
Z:Der Spiegel hängt an der [Wand].|The mirror is hanging on the wall.
I:Mach bitte die [Lampe] an.|Turn on the lamp, please.
G:Der Tisch ist sehr [schmutzig].|The table is very dirty.
T:Ich [wohne] im ersten Stock.|I live on the first floor.
M:Das Sofa gehört [mir].|The sofa is mine.
> L:Dein Zimmer ist schmutzig!|Ich räume es gleich auf.
> C:Ist noch Milch im Kühlschrank?|Nein, er ist leer.
@ Meine Woche|Describe a week
? **Montags** means every Monday. **Am Montag** means this Monday.|How often: immer, oft, manchmal, nie. {Sonntags arbeite ich **nie**}.|After a time word the verb comes first, then I: {Montags **fange ich** um acht an}.
= Montag|Monday ; Mittwoch|Wednesday ; Freitag|Friday ; Sonntag|Sunday ; oft|often ; manchmal|sometimes ; nie|never ; die Besprechung|meeting|👥 ; der Einkauf|shopping ; spät|late
P:[Montags] fange ich um acht Uhr an.|On Mondays, I start at eight o’clock.
K:Freitags gehe ich [oft] aus.|I often go out on Fridays.
G:Morgens schlafe ich [nie].|I never sleep in the mornings.
L:Am Mittwoch habe ich eine [Besprechung].|I have a meeting on Wednesday.
R:[Manchmal] gehe ich mit Malik einkaufen.|Sometimes, I go shopping with Malik.
Z:Sonntags stehen wir [spät] auf.|On Sundays, we get up late.
H:Der Unterricht [endet] um fünf Uhr.|Classes finish at five o’clock.
C:Am Donnerstagabend habe ich [Zeit].|On Thursday evening I have time.
T:Was machst du am [Wochenende]?|What are you doing this weekend?
N:Mittwochs habe ich [Fußball].|On Wednesdays, I have football.
> C:Hast du am Donnerstag Zeit?|Nein, aber am Freitag.
> P:Arbeitest du sonntags?|Nein, nie.
@ Am Telefon|Make a phone call
? Germans often answer the phone with their name: **Ines Weber, hallo?** To introduce yourself: {**Hier ist** Ines}.|To hold: **Einen Moment, bitte.** To end: **Auf Wiederhören!** or **Bis später!**
= die Nachricht|message|💬 ; die Nummer|number|🔢 ; anrufen|to call|📞 ; zuhören|to listen|👂 ; wiederholen|to repeat|🔁 ; das Problem|problem|⚠️ ; beschäftigt|busy ; bald|soon ; jemand|someone ; warten|to wait|⏳
I:Hallo, [hier] ist Ines.|Hello, this is Ines.
H:Einen [Moment], bitte.|Please hold.
K:Kann ich eine [Nachricht] hinterlassen?|Can I leave a message?
L:Ich bin [beschäftigt], ich rufe dich zurück.|I am busy, I’ll call you back.
R:Sprechen Sie [lauter], ich höre nichts!|Speak louder, I can’t hear anything!
P:Ich habe ein [Problem] mit meinem Handy.|I have a problem with my phone.
Z:Du hast die falsche [Nummer].|You have the wrong number.
G:Können Sie das [wiederholen]?|Can you repeat?
C:Ich [rufe] dich morgen früh an.|I’ll call you tomorrow morning.
T:Bis [bald]!|See you soon!
> H:Sie ist nicht da.|Kann ich eine Nachricht hinterlassen?
> P:Wie ist Ihre Nummer?|Null eins sieben, zwölf …
## story|Zimmer zwölf
H|Guten Abend. Haben Sie eine Reservierung?|Good evening. Do you have a booking?
R|Ja, auf den Namen Rosa. Ein ruhiges Zimmer, bitte.|Yes, under the name Rosa. A quiet room, please.
H|Zimmer zwölf ist sehr ruhig. Hier ist der Schlüssel.|Room twelve is very quiet. Here is the key.
?|Was möchte Oma Rosa?|ein ruhiges Zimmer|einen großen Garten|ein Taxi
R|Wo ist der Aufzug?|Where is the lift?
H|Er ist leider kaputt. Aber es ist im ersten Stock.|It’s out of order, sorry. But it’s on the first floor.
T|Guten Abend! Ich bin in Zimmer elf. Ich spiele Gitarre.|Good evening! I’m in room eleven. I play the guitar.
R|Die ganze Nacht?|All night?
T|Nein, nein. Nur bis drei Uhr.|No, no. Only until three o’clock.
?|Wo ist Theos Zimmer?|nebenan, Nummer elf|im dritten Stock|im Garten
R|Entschuldigung, ich möchte ein anderes Zimmer.|Excuse me, I would like another room.
H|Natürlich. Zimmer zwanzig ist frei. Da ist nur eine kleine Katze.|Of course. Room twenty is free. There is just a small cat.
M|Guten Abend. Ich schnarche ein bisschen.|Good evening. I snore a little.
?|Wer ist in Zimmer zwanzig?|Schnurri|Theo|niemand
## story2|Der Bus Nummer fünf
K|Entschuldigung, ist das der Bus Nummer fünf?|Excuse me, is this bus number five?
C|Ja, er fährt ins Zentrum. Er kommt in zwei Minuten.|Yes, it goes to the centre. It’s coming in two minutes.
K|Super. Ich habe um neun ein Vorstellungsgespräch.|Great. I have an interview at nine.
?|Wohin fährt der Bus?|ins Zentrum|an den Strand|zum Flughafen
C|Es ist zehn vor neun. Haben Sie eine Fahrkarte?|It’s ten to nine. Do you have a ticket?
K|Oh nein! Mein Portemonnaie ist zu Hause.|Oh no! My wallet is at home.
C|Kein Problem, ich habe zwei Fahrkarten.|No problem, I have two tickets.
K|Danke! Sie sind sehr nett. Wo arbeiten Sie?|Thank you! You are very kind. Where do you work?
C|Im Restaurant Zum Hafen. Ich suche einen Kellner.|At the restaurant Zum Hafen. I’m looking for a waiter.
?|Was hat Malik vergessen?|sein Portemonnaie|sein Handy|seinen Schlüssel
K|Zum Hafen? Aber … da ist mein Vorstellungsgespräch!|Zum Hafen? But… that’s where my interview is!
C|Dann kommen Sie. Wir machen das Gespräch im Bus!|Then come on. We’ll do the interview on the bus!
?|Warum ist das eine gute Überraschung?|Amara ist die Chefin|der Bus kostet nichts|Malik ist zu früh
## radio|Radio Rhein
M|Hallo, Köln! Heute fährt die U-Bahn nicht.|Hello Köln! Today, the underground isn’t running.
?|Was fährt heute nicht?|die U-Bahn|der Bus|das Schiff
M|Sie müssen den Bus nehmen oder zu Fuß gehen.|You have to take the bus or walk.
M|Die Geschäfte öffnen um zehn Uhr!|The shops open at ten!
?|Wann öffnen die Geschäfte?|um zehn Uhr|um zwölf Uhr|um fünf Uhr
M|Achtung, jemand hat am Bahnhof einen roten Koffer verloren.|Attention, someone has lost a red suitcase at the station.
M|Im Koffer sind drei Hüte und ein Fisch. Ah … das ist mein Koffer!|In the suitcase, there are three hats and a fish. Ah… it’s my suitcase!
?|Wem gehört der Koffer?|Schnurri|Gustav|einer Touristin`,
`# leipzig|Leipzig|A2|Say what happened
@ Gestern Abend|Talk about yesterday
? The Perfekt: **haben** + participle at the very end. {Ich **habe** mit meinen Eltern **gegessen**}.|Regular participles are ge- … -t: gemacht, gekauft, gespielt.|Irregular ones to know: gegessen, gesehen, genommen, getrunken, gelesen, geschlafen.
= gestern|yesterday ; das Essen|meal|🍽️ ; die Party|party|🎉 ; das Geschenk|present|🎁 ; das Foto|photo|📷 ; vergessen|to forget ; verlieren|to lose ; finden|to find|🔍 ; schon|already ; noch nicht|not yet
I:Gestern habe ich mit meinen Eltern [gegessen].|Yesterday, I ate with my parents.
K:Hast du diesen Film [gesehen]?|Have you seen this film?
P:Ich habe meinen Regenschirm [vergessen].|I forgot my umbrella.
Z:Wir haben einen Kuchen [gebacken].|We baked a cake.
T:Ich habe meine Gitarre [verloren]!|I have lost my guitar!
L:Haben Sie den Zug [genommen]?|Did you take the train?
N:Ich habe ein schönes Geschenk [bekommen].|I got a lovely present.
G:Ich habe letzte Nacht nicht [geschlafen].|I didn’t sleep last night.
R:Sie sind schon [fertig].|They are already finished.
H:Haben Sie dieses Buch [gelesen]?|Have you read this book?
> K:Hast du diesen Film gesehen?|Ja, er war toll.
> L:Was hast du gestern gemacht?|Ich habe gearbeitet.
@ Ich bin gefahren …|Tell a trip
? Verbs of moving from A to B take **sein**: gehen, fahren, fliegen, kommen, laufen, fallen, reisen. {Ich **bin** nach Spanien **gefahren**}.|So do **bleiben**, **werden** and **passieren**: {Wir sind geblieben}. {Was ist passiert?}
= ankommen|to arrive|🛬 ; fallen|to fall ; hinaufsteigen|to go up|🧗 ; hinuntergehen|to go down ; nach Hause gehen|to go home|🏠 ; geboren werden|to be born|👶 ; das Land|country|🌍 ; die Grenze|border ; das Andenken|souvenir ; im Ausland|abroad|✈️
I:Ich bin nach Spanien [gefahren].|I went to Spain.
K:Der Zug ist zu spät [angekommen].|The train arrived late.
Z:Nino ist vom Fahrrad [gefallen].|Nino fell off his bike.
R:Ich bin in Dakar [geboren].|I was born in Dakar.
L:Sie sind ohne uns [losgefahren].|They left without us.
P:Wir sind drei Tage [geblieben].|We stayed for three days.
T:Sie ist um Mitternacht nach Hause [gekommen].|She came home at midnight.
H:[Sind] Sie mit dem Auto gekommen?|Did you come by car?
C:Meine Schwester ist Ärztin [geworden].|My sister became a doctor.
M:Ich bin auf den Baum [geklettert].|I climbed up the tree.
> H:Wann bist du losgefahren?|Ich bin am Montag losgefahren.
> R:Wo bist du geboren?|Ich bin in Hamburg geboren.
@ Nichts, nie, niemand|Say no in many ways
? One word is enough: **nichts** nothing, **nie** never, **niemand** nobody, **nicht mehr** no longer. No second not.|**Nicht** or **kein**? Kein goes with a noun that would take ein or no article: {Ich habe **kein** Auto}. Otherwise use nicht: {Ich schlafe **nicht**}.
= nichts|nothing ; niemand|nobody ; nicht mehr|no longer ; etwas|something ; alle|everybody|👥 ; immer noch|still ; leer|empty ; voll|full ; der Nachbar|neighbour|🏘️ ; das Geräusch|noise|🔊
G:Abends esse ich [nie].|I never eat in the evening.
Z:Im Kühlschrank ist [nichts].|There is nothing in the fridge.
R:Ich höre nicht [mehr] so gut.|I no longer hear very well.
K:Ich kenne hier [niemanden].|I don’t know anybody here.
I:Ich habe nichts [verstanden].|I didn’t understand anything.
P:[Niemand] hat angerufen.|Nobody called.
L:Hast du noch [nicht] gegessen?|Haven’t you eaten yet?
T:Es regnet nicht [mehr].|It isn’t raining any more.
C:[Alle] sind da.|Everybody is here.
M:Ich habe [nichts] gemacht!|I didn’t do anything!
> C:Möchtest du etwas?|Nein danke, ich möchte nichts.
> R:Kennst du hier jemanden?|Nein, ich kenne niemanden.
@ Ich nehme ihn|Replace words
? Things follow their gender too: {der Kaffee}, {ich trinke **ihn**}; {die Zeitung}, {ich lese **sie**}; {das Buch}, {ich kenne **es**}; plural: {ich mag **sie**}.|People: mich, dich, ihn, sie, uns, euch, **Sie**. But after helfen it is **mir, dir**: {Kannst du **mir** helfen?}
= die Zeitung|newspaper|📰 ; der Brief|letter|✉️ ; die Kiste|box|📦 ; die Geschichte|story|📖 ; helfen|to help|🤝 ; einladen|to invite ; kennen|to know (someone, a place) ; suchen|to look for ; behalten|to keep ; wegwerfen|to throw away|🗑️
H:Dieses Buch? Ich kenne [es] gut.|This book? I know it well.
L:Die Kinder? Ich suche [sie].|The children? I am looking for them.
I:Deine Schwester? Ich lade sie auch [ein].|Your sister? I’m inviting her too.
K:Der Koffer? Ich will ihn [behalten].|The suitcase? I want to keep it.
R:Kannst du mir [helfen]?|Can you help me?
Z:Ich mag sie [nicht].|I don’t like them.
P:Die Zeitung? Ich habe sie [weggeworfen].|The newspaper? I threw it away.
G:Wir [warten] auf Sie.|We are waiting for you.
C:[Kennst] du sie?|Do you know her?
T:Ich höre [dir] zu.|I’m listening to you.
> P:Hast du die Zeitung?|Ja, ich lese sie gerade.
> R:Kannst du mir helfen?|Natürlich helfe ich dir.
@ Mehr oder weniger|Compare things
? Add **-er** and use **als** for than: ruhig, {ruhig**er als**}. Short words often get an umlaut: groß, gr**ö**ßer; alt, **ä**lter.|**So … wie** means as … as. The most: **am** ruhig**sten**, {die **älteste** Stadt}.|Irregular: gut, **besser**, am besten; viel, **mehr**, am meisten; gern, **lieber**.
= besser|better (adjective) ; schlechter|worse ; lieber|rather ; gleich|the same ; leicht|light|🪶 ; schwer|heavy|🏋️ ; ruhig|quiet, calm|🧘 ; laut|noisy ; modern|modern ; alt|old|🏛️
K:Leipzig ist [ruhiger] als Berlin.|Leipzig is quieter than Berlin.
G:Mein Brot ist [besser] als sein Brot.|My bread is better than his bread.
Z:Ich bin [so] groß wie du.|I am as tall as you.
P:Dieses Hotel ist [billiger].|This hotel is cheaper.
T:Sie singt besser [als] ich.|She sings better than me.
N:Mein Koffer ist [schwerer].|My suitcase is heavier.
H:Das ist die [älteste] Stadt.|It’s the oldest city.
C:Das ist das [beste] Restaurant.|It’s the best restaurant.
I:Das Viertel ist zu [laut].|The neighbourhood is too noisy.
L:Es ist [schlimmer] als gestern.|It’s worse than yesterday.
> P:Welches Hotel gefällt dir besser?|Das zweite, es ist ruhiger.
> G:Wie ist mein Brot?|Es ist das beste!
@ Was für ein Tag!|Tell a whole day
? Put events in order: **zuerst** first, **dann** or **danach** then, **schließlich** finally. The verb comes right after them: {Zuerst **habe ich** …}|**Vor** means ago: {**vor** zwei Tagen}, two days ago.
= zuerst|first ; dann|then ; schließlich|finally ; plötzlich|suddenly ; die Überraschung|surprise|😮 ; der Unfall|accident|💥 ; die Polizei|police|🚓 ; friedlich|quiet, peaceful ; sich beeilen|to hurry ; erzählen|to tell (a story)
L:[Zuerst] habe ich einen Kaffee getrunken.|First, I had a coffee.
K:[Dann] bin ich auf den Markt gegangen.|Then I went to the market.
P:Ich habe den Bus verpasst, [also] bin ich gelaufen.|I missed the bus, so I walked.
Z:[Endlich] sind wir angekommen!|Finally, we arrived!
R:Ich habe ihn [vor] zwei Tagen gesehen.|I saw him two days ago.
T:[Plötzlich] habe ich ein Geräusch gehört.|Suddenly, I heard a noise.
H:Erzählen Sie mir von Ihrem [Tag].|Tell me about your day.
G:Ich habe einen schönen Abend [gehabt].|I had a good evening.
N:Wir hatten viel [Spaß].|We had a lot of fun.
C:Es hat den ganzen Tag [geregnet].|It rained all day.
> H:Und danach?|Danach bin ich nach Hause gegangen.
> G:Hattest du einen schönen Abend?|Ja, wir hatten viel Spaß.
## story|Die verlorene Gitarre
T|Amara! Ich habe meine Gitarre verloren!|Amara! I’ve lost my guitar!
C|Beruhige dich. Wo bist du gestern gewesen?|Calm down. Where did you go yesterday?
T|Zuerst habe ich auf dem Markt gespielt. Dann habe ich den Bus genommen.|First, I played at the market. Then I took the bus.
?|Wo hat Theo gespielt?|auf dem Markt|im Bus|im Restaurant
C|Und danach?|And after that?
T|Danach bin ich hierhergekommen und habe eine Suppe gegessen.|After that, I came here and I had soup.
C|Hast du nichts im Bus gelassen?|You didn’t leave anything on the bus?
T|Nein, nichts. Ich habe den Fahrer gefragt.|No, nothing. I asked the driver.
?|Was hat er im Restaurant gemacht?|er hat eine Suppe gegessen|er hat geschlafen|er hat seine Tasche verloren
C|Warte … Hörst du diese Musik?|Wait… Do you hear that music?
T|Ja, das ist meine Gitarre! In der Küche!|Yes, it’s my guitar! In the kitchen!
M|Ich habe ein Instrument gefunden. Ich habe viel Talent, oder?|I found an instrument. I have a lot of talent, don’t I?
T|Äh … Die Stille spielst du besser.|Um… You play silence better.
?|Wo ist die Gitarre?|in der Küche|im Bus|auf dem Markt
## story2|Oma Rosas Reise
R|Neunzehnhundertsiebzig bin ich aus Dakar weggegangen.|In nineteen seventy, I left Dakar.
K|Bist du allein gekommen, Oma?|Did you come alone, Grandma?
R|Ja. Ich habe das Schiff genommen. An einem Wintermorgen bin ich in Hamburg angekommen.|Yes. I took the boat. I arrived in Hamburg one winter morning.
?|Wie ist Rosa angekommen?|mit dem Schiff|mit dem Flugzeug|mit dem Zug
K|Hast du jemanden gekannt?|Did you know anyone?
R|Niemanden. Ich habe den ganzen Tag ein Zimmer gesucht.|Nobody. I looked for a room all day.
R|Und dann hat mir ein Bäcker warmes Brot gegeben. Ich habe ihn nie vergessen.|And then a baker gave me some warm bread. I have never forgotten him.
K|Wie hieß er?|What was his name?
R|Marcel. Er war Gustavs Vater!|Marcel. He was Gustav’s father!
?|Was hat der Bäcker gemacht?|er hat Rosa Brot gegeben|er hat ein Schiff gefunden|er hat sein Haus verkauft
G|Wirklich? Mein Vater hat diese Geschichte hundertmal erzählt!|Really? My father told that story a hundred times!
R|Dann koche ich heute Abend das Essen.|So this evening, I’m the one making dinner.
?|Wer war Marcel?|Gustavs Vater|Rosas Bruder|ein Seemann
## radio|Radio Leipzig
M|Gestern Abend gab es am Fluss eine große Party.|Last night there was a big party by the river.
M|Dreitausend Menschen sind gekommen.|Three thousand people came.
?|Wie viele Menschen sind gekommen?|dreitausend|dreihundert|dreizehn
M|Um zehn Uhr hat es geregnet, aber niemand ist gegangen.|At ten o’clock it rained, but nobody left.
?|Was haben die Leute im Regen gemacht?|sie sind geblieben|sie sind gegangen|sie haben geschlafen
M|Jemand hat einen riesigen Kuchen gefunden und ganz allein gegessen.|Someone found an enormous cake and ate it all alone.
M|Die Polizei sucht eine kleine Katze mit einem Hut. Ich habe nichts gesehen!|The police are looking for a small cat with a hat. I didn’t see anything!
?|Was sucht die Polizei?|eine Katze mit Hut|einen Kuchen|ein Schiff`,
`# dresden|Dresden|A2|Memories, health and errands
@ Als ich klein war|Talk about childhood
? For the past, everyday German keeps a few short forms: **ich war** I was, **ich hatte** I had, **es gab** there was, **ich konnte** I could.|Others are common in stories: **lebte**, **spielte**, **ging**, **schrieb**.|**Als** means when, for one time in the past. The verb goes to the end: {Als ich klein **war** …}
= die Kindheit|childhood|🧒 ; das Spielzeug|toy|🧸 ; das Dorf|village|🏡 ; der Baum|tree|🌳 ; auf dem Land|in the countryside|🌾 ; der Fisch|fish|🐟 ; früher|in the past ; jeden Tag|every day ; aufwachsen|to grow up ; froh|happy|😊
R:Als ich klein [war], lebte ich auf dem Land.|When I was little, I lived in the countryside.
G:Mein Vater [backte] jeden Tag Brot.|My father baked bread every day.
K:Wir [spielten] auf der Straße.|We used to play in the street.
L:Ich [hatte] Angst im Dunkeln.|I used to be afraid of the dark.
P:Da [stand] ein großer Baum.|There was a big tree.
T:Mit fünf Jahren habe ich schon [gesungen].|I was already singing at five.
C:Meine Mutter [kochte] sehr gut.|My mother used to cook very well.
H:Die Schüler [schrieben] mit der Hand.|Pupils used to write by hand.
I:Jeden Sommer [fuhren] wir ans Meer.|We used to go to the sea every summer.
M:Ich war eine sehr [glückliche] Katze.|I was a very happy cat.
> K:Wo hast du als Kind gewohnt?|Ich habe in einem Dorf gewohnt.
> L:Hattest du Angst im Dunkeln?|Ja, ich habe mit Licht geschlafen.
@ Beim Arzt|See a doctor
? Advice: Sie **müssen** you must, Sie **sollten** you should, or the command form: {Trinken Sie viel Wasser!}|Since is **seit** with the present: {Ich habe **seit** drei Tagen Husten}.|Do it to yourself: {ich fühle **mich**}, Sie ruhen **sich** aus.
= das Fieber|fever|🤒 ; die Erkältung|cold|🤧 ; der Hals|throat ; das Rezept|prescription|📝 ; die Gesundheit|health|❤️ ; sich ausruhen|to rest|🛌 ; husten|to cough ; schlimm|serious ; einmal|once ; gesund werden|to recover
L:[Seit] wann husten Sie?|How long have you been coughing?
P:Ich habe seit gestern [Fieber].|I’ve had a fever since yesterday.
L:Sie müssen sich [ausruhen].|You need to rest.
L:Nehmen Sie den Saft [dreimal] am Tag.|Take this syrup three times a day.
G:Es ist nichts [Schlimmes], Frau Doktor?|It’s not serious, doctor?
R:Ich habe [Halsschmerzen].|I have a sore throat.
L:Sie [müssen] viel Wasser trinken.|You must drink a lot of water.
Z:Ich bin [allergisch] gegen Katzen.|I am allergic to cats.
K:Heute [fühle] ich mich besser.|I feel better today.
L:Hier ist Ihr [Rezept].|Here is your prescription.
> L:Seit wann haben Sie Schmerzen?|Seit drei Tagen.
> G:Ist es schlimm?|Nein, es ist nur eine Erkältung.
@ Auf dem Amt|Run errands
? **Brauchen** needs no extra word: {Ich brauche eine Briefmarke}.|To say what for, use **um … zu**: {Ich gehe zur Bank, **um** ein Konto **zu** eröffnen}.|Polite: {**Ich möchte** ein Konto eröffnen}.
= die Bank|bank|🏦 ; das Konto|account ; die Post|post office|🏤 ; die Briefmarke|stamp ; das Paket|parcel|📦 ; das Formular|form|📄 ; unterschreiben|to sign|✍️ ; schicken|to send|📤 ; die Adresse|address ; Schlange stehen|to queue
K:Ich möchte ein Konto [eröffnen].|I would like to open an account.
H:Sie müssen dieses [Formular] ausfüllen.|You need to fill in this form.
R:Ich brauche [Briefmarken].|I need some stamps.
P:Ich muss dieses [Paket] verschicken.|I have to send this parcel.
H:[Unterschreiben] Sie bitte hier.|Sign here, please.
I:Wie ist Ihre [Adresse]?|What is your address?
G:Wir stehen seit einer Stunde [Schlange]!|We’ve been queuing for an hour!
C:Die Post [schließt] um zwölf Uhr.|The post office closes at noon.
L:Haben Sie einen [Ausweis] dabei?|Do you have some ID?
T:Ich habe einen seltsamen [Brief] bekommen.|I got a strange letter.
> H:Haben Sie einen Ausweis dabei?|Ja, hier ist mein Pass.
> R:Ich möchte ein Paket schicken.|Füllen Sie dieses Formular aus.
@ Ein Stück Kuchen|Say how much
? No word for of: {ein Kilo **Mehl**}, {ein Glas **Wasser**}, {ein Stück **Kuchen**}.|Some or any of it: **welchen, welche, welches**. {Möchtest du Kaffee?} – {Ja, ich möchte **welchen**}. With a number: {Ich habe **zwei**}.|**Davon** means of that.
= das Kilo|kilo|⚖️ ; die Flasche|bottle|🍾 ; das Stück|piece ; die Scheibe|slice ; das Dutzend|dozen|🥚 ; genug|enough ; zu viel|too much ; ein bisschen|a little ; die Hälfte|half ; das Rezept|recipe|📖
C:Ich brauche ein [Kilo] Mehl.|I need a kilo of flour.
Z:Es sind noch zwei [übrig].|There are two left.
P:Möchtest du noch [etwas]?|Do you want some more?
N:Ja, ich will [drei]!|Yes, I want three!
L:Du isst zu [viel] Zucker.|You eat too much sugar.
G:Ein [Dutzend] Eier, bitte.|A dozen eggs, please.
R:Ich habe ein [bisschen] Salz hineingetan.|I put in a little salt.
K:Zum Bahnhof? Da gehe ich [auch] hin.|The station? I’m going there too.
C:Schneiden Sie es in kleine [Stücke].|Cut it into small pieces.
I:Es gibt nicht [genug] Stühle.|There aren’t enough chairs.
> P:Möchtest du Kuchen?|Ja, ich nehme gern ein Stück.
> G:Wie viele brauchen Sie?|Ein Dutzend.
@ Während …|Two things at once
? **Während** while, **als** when (once, in the past), **wenn** when (every time, or in the future). All send the verb to the end: {während du **kochst**}.|If that part comes first, the next verb follows at once: {Als du angerufen hast, **habe** ich geschlafen}.
= während|during, for ; auf einmal|all of a sudden ; das Licht|light|💡 ; anhalten|to stop|🛑 ; schreien|to shout|📢 ; lachen|to laugh|😂 ; weinen|to cry|😭 ; der Dieb|thief|🦹 ; hinterherlaufen|to run after ; zum Glück|luckily
K:Ich habe geschlafen, [als] du angerufen hast.|I was sleeping when you called.
L:Es hat geregnet, also sind wir nach Hause [gegangen].|It was raining, so we went home.
P:Ich habe gelesen, [während] du gekocht hast.|I was reading while you were cooking.
R:Als ich ankam, war es schon [spät].|When I arrived, it was already late.
T:Ich spielte, und auf [einmal] ist eine Saite gerissen.|I was playing, and all of a sudden a string broke.
G:Der Dieb [rannte] sehr schnell.|The thief was running very fast.
I:Was hast du gestern Abend [gemacht]?|What were you doing last night?
Z:Nino hat [geweint], weil es wehtat.|Nino cried because he was in pain.
H:Alle haben [gelacht].|Everybody was laughing.
C:Zum [Glück] ist nichts verbrannt.|Luckily, nothing burned.
> I:Was hast du gerade gemacht?|Ich habe geduscht.
> H:Warum hast du gelacht?|Weil es lustig war.
@ Meine Freunde|Describe friendships
? **Sich** also means each other: {Sie sehen **sich**}, {wir kennen **uns**}, {sie streiten **sich**}.|To miss: **Du fehlst mir.** Word for word: you are missing to me.|To trust takes dem: {Ich vertraue **dir**}.
= sich kennenlernen|to meet ; sich gut verstehen|to get along ; sich streiten|to argue ; das Geheimnis|secret|🤫 ; das Vertrauen|trust ; ehrlich|honest ; schüchtern|shy|😳 ; gesprächig|talkative|🗨️ ; faul|lazy|🦥 ; fehlen|to be missed, to miss
I:Wir haben uns im Zug [kennengelernt].|We met on a train.
K:Wir [verstehen] uns sehr gut.|We get along very well.
Z:Sie [streiten] sich ständig.|They argue all the time.
R:Du [fehlst] mir sehr.|I miss you a lot.
L:Sie ist schüchtern, aber sehr [ehrlich].|She is shy but very honest.
P:Gustav ist wirklich [gesprächig].|Gustav is really talkative.
T:Ich [vertraue] dir.|I trust you.
C:Wir [sehen] uns jede Woche.|We see each other every week.
H:Er ist mein [bester] Freund.|He is my best friend.
M:Ich bin nicht [faul], ich denke nach.|I’m not lazy, I’m thinking.
> C:Kennt ihr euch schon lange?|Seit zehn Jahren.
> R:Du fehlst mir.|Du fehlst mir auch.
## story|Der Bäcker singt nicht mehr
K|Guten Morgen, Gustav. Singst du heute gar nicht?|Hello Gustav. You’re not singing this morning?
G|Nein. Ich habe seit zwei Tagen Halsschmerzen.|No. I’ve had a sore throat for two days.
K|Du musst zum Arzt gehen!|You need to see a doctor!
G|Zum Arzt? Als ich jung war, haben wir heiße Milch getrunken, und das war alles.|A doctor? When I was young, we drank hot milk, and that was it.
?|Was fehlt Gustav?|er hat Halsschmerzen|er hat seinen Schlüssel verloren|er ist verliebt
L|Guten Tag! Ein Brot, bit… Oh, Gustav, Ihre Stimme!|Hello! A loaf of bread, pl… Oh, Gustav, your voice!
G|Das ist nichts, Frau Doktor.|It’s nothing, doctor.
L|Öffnen Sie den Mund. Hm. Sie müssen sich drei Tage ausruhen.|Open your mouth. Hmm. You must rest for three days.
G|Drei Tage? Und mein Brot?|Three days? And my bread?
?|Was muss Gustav tun?|sich ausruhen|Brot backen|verreisen
R|Ich kümmere mich darum. Meine Mutter war Bäckerin.|I’ll take care of it. My mother was a baker.
K|Oma! Das hast du mir nie erzählt!|Grandma! You never told me!
R|Du hast mich nie danach gefragt.|You never asked me.
?|Wer backt das Brot?|Oma Rosa|Lucie|Malik
## story2|Der Dieb aus der Gartenstraße
H|Erzählen Sie mir alles. Was haben Sie gesehen?|Tell me everything. What did you see?
Z|Es war acht Uhr. Es war dunkel. Ich habe aus dem Fenster geschaut.|It was eight o’clock. It was dark. I was looking out of the window.
H|Und auf einmal?|And all of a sudden?
Z|Ein Schatten ist in den Garten gesprungen. Er hatte eine Tasche dabei.|A shadow jumped into the garden. It was carrying a bag.
?|Was hat Zoe gemacht?|sie hat aus dem Fenster geschaut|sie hat geschlafen|sie hat eine Tasche getragen
N|Ich habe geschrien, und der Schatten ist weggerannt!|I shouted, and the shadow ran!
H|War er groß?|Was it tall?
Z|Nein, ziemlich klein. Mit Ohren.|No, quite small. With ears.
P|Es fehlt nur das Hähnchen fürs Abendessen.|Only the chicken for dinner is missing.
?|Was fehlt?|das Hähnchen|der Fernseher|eine Tasche
M|Guten Abend. Ich bin nur zufällig hier. Hat jemand Hähnchen gesagt?|Good evening. I was just passing. Did someone say chicken?
H|Schnurri, warum hast du eine Feder am Hut?|Schnurri, why do you have a feather on your hat?
M|Das ist … die neue Mode aus Berlin.|It’s… the Berlin fashion.
?|Was ist am Hut?|eine Feder|ein Fisch|eine Blume
## radio|Radio Rosa
R|Guten Abend. Heute Abend erzähle ich von meiner Kindheit.|Good evening. Tonight, I am talking about my childhood.
R|Wir waren zu Hause neun Personen, und wir hatten keinen Fernseher.|There were nine of us at home, and we didn’t have a television.
?|Wie viele waren sie zu Hause?|neun|zwei|zwanzig
R|Abends erzählte meine Großmutter Geschichten unter einem großen Baum.|In the evening, my grandmother told stories under a big tree.
?|Was hat die Großmutter gemacht?|sie hat Geschichten erzählt|sie hat ferngesehen|sie hat Bäume verkauft
R|Eines Tages kam ein Löwe. Alle rannten weg, nur sie nicht.|One day, a lion came. Everybody ran, except her.
R|Sie sagte: Setz dich, die Geschichte ist noch nicht zu Ende!|She said: sit down, the story isn’t finished!
?|Was hat die Großmutter zum Löwen gesagt?|setz dich|geh weg|guten Tag`,
`# nuernberg|Nürnberg|A2|Plans, homes and holidays
@ Eines Tages werde ich …|Talk about the future
? The future: **werden** + plain verb at the end. {Ich **werde** gewinnen}, {du **wirst**}, {er **wird**}, {wir **werden**}.|With a time word, the present is often enough: {Nächstes Jahr **fahren** wir nach Kanada}.|Used alone, werden means become: {Ich werde Pilotin}.
= die Zukunft|future|🔮 ; der Beruf|trade, job|🧰 ; werden|to become ; es schaffen|to succeed|🏆 ; träumen|to dream|💭 ; gewinnen|to win, to earn|🥇 ; berühmt|famous|🌟 ; reich|rich|💰 ; nächstes Jahr|next year ; vielleicht|maybe
Z:Eines Tages werde ich [Pilotin].|One day, I will be a pilot.
K:Nächstes Jahr werde ich mein Studium [abschließen].|Next year, I will finish my studies.
T:Ich werde um die [Welt] reisen.|I will travel around the world.
L:Sie [werden] viel Arbeit haben.|You will have a lot of work.
I:Wir werden nach Kanada [fliegen].|We will fly to Canada.
N:Ich werde die Weltmeisterschaft [gewinnen]!|I will win the World Cup!
R:Du wirst [sehen], alles wird gut.|You’ll see, everything will be fine.
P:Morgen [wird] es regnen.|It will rain tomorrow.
C:Ich werde noch ein Restaurant [eröffnen].|I will open another restaurant.
H:[Vielleicht] werden sie kommen.|Maybe they will come.
> K:Was machst du nach dem Studium?|Ich werde im Ausland arbeiten.
> R:Glaubst du, ich schaffe es?|Aber ja, du schaffst das!
@ Wohnung zu vermieten|Look for a flat
? Which and that are **der, die, das** again, with the verb at the end: {eine Wohnung, **die** einen Balkon **hat**}; {ein Nachbar, **der** wenig **schläft**}.|As an object, only der changes, to **den**: {der Mann, **den** ich kenne}.|Always put a comma before them.
= die Miete|rent|💶 ; mieten|to rent ; der Vermieter|landlord, owner ; der Keller|cellar ; der Balkon|balcony ; hell|bright|🌞 ; möbliert|furnished|🛋️ ; die Heizung|heating|🔥 ; umziehen|to move house|🚚 ; das Viertel|neighbourhood|🏘️
K:Ich suche eine Wohnung, [die] einen Balkon hat.|I’m looking for a flat that has a balcony.
H:Die [Miete] beträgt siebenhundert Euro.|The rent is seven hundred euros.
I:Die Wohnung, die ich besichtigt habe, ist [dunkel].|The flat I visited is dark.
C:Ist sie [möbliert]?|Is it furnished?
P:Die [Heizung] ist inklusive.|Heating is included.
L:Wir [ziehen] nächsten Monat um.|We are moving next month.
G:Das ist ein Viertel, [das] ich sehr mag.|It’s a neighbourhood I like a lot.
R:Das Wohnzimmer ist groß und [hell].|The living room is big and bright.
T:Mein Nachbar ist jemand, [der] wenig schläft.|My neighbour is someone who sleeps little.
H:Der [Vermieter] wohnt unten.|The landlord lives downstairs.
> C:Ist die Wohnung möbliert?|Ja, alles ist da.
> K:Wie hoch ist die Miete?|Sechshundert Euro im Monat.
@ Ich hätte gern …|Be polite
? Be extra polite: **könnten Sie** could you, **ich würde gern** I would like to, **ich hätte gern** I would like to have.|Use **du solltest** for advice: {Du solltest schlafen}.
= der Rat|piece of advice ; der Gefallen|favour ; annehmen|to accept ; ablehnen|to refuse ; gern|gladly ; Entschuldigung|sorry|🙇 ; leider|unfortunately ; stören|to disturb ; eher|rather ; das Vergnügen|pleasure
I:[Könnten] Sie mir helfen?|Could you help me?
L:Du [solltest] früher ins Bett gehen.|You should go to bed earlier.
P:Ich würde gern einen Tisch [reservieren].|I would like to book a table.
R:[Hätten] Sie einen Stift für mich?|Would you have a pen?
K:Wir [könnten] ins Kino gehen.|We could go to the cinema.
C:Ich komme [lieber] am Freitag.|I’d rather come on Friday.
H:[Leider] kann ich nicht.|Unfortunately, I can’t.
T:Hättest du [Lust] zu kommen?|Would you like to come?
G:Sehr [gern]!|With pleasure!
Z:Entschuldigen Sie die [Störung].|Sorry to bother you.
> T:Hättest du Lust auf ein Konzert?|Ja, sehr gern!
> I:Könnten Sie mir helfen?|Natürlich, gern.
@ Feste feiern|Celebrate
? Wishes: **Frohe Weihnachten**, **Frohes neues Jahr**, **Alles Gute zum Geburtstag**. To wish someone: {ich **wünsche dir** …}|To give a present: **schenken**. The person takes dem, the thing takes den: {Ich schenke **dem** Mann **einen** Hut}.
= Weihnachten|Christmas|🎄 ; der Geburtstag|birthday|🎂 ; die Kerze|candle|🕯️ ; der Tannenbaum|fir tree|🌲 ; schmücken|to decorate|🎀 ; schenken|to give (a present)|🎁 ; feiern|to celebrate|🥳 ; der Markt|market ; wünschen|to wish ; gemeinsam|together
N:Ich habe heute [Geburtstag]!|It’s my birthday!
R:Ich [wünsche] dir ein frohes neues Jahr.|I wish you a happy new year.
L:Heute Abend [schmücken] wir den Baum.|We’re decorating the tree tonight.
Z:Puste die [Kerzen] aus!|Blow out the candles!
C:Ich koche ein Essen für die ganze [Familie].|I’m preparing a meal for the whole family.
K:Was wirst du ihm [schenken]?|What are you going to give him?
P:Wir [feiern] Weihnachten bei Oma Rosa.|We are celebrating Christmas at Oma Rosa’s.
G:Der [Weihnachtsmarkt] ist wunderschön.|The Christmas market is magnificent.
T:Ich werde auf der [Party] singen.|I will sing for the party.
M:Mein liebstes [Geschenk] ist die Schachtel.|My favourite present is the box.
> N:Ich habe heute Geburtstag!|Alles Gute zum Geburtstag, Nino!
> K:Was wirst du ihm schenken?|Ein Buch, denke ich.
@ Ich sage ihm …|Talk to and about people
? To him is **ihm**, to her **ihr**, to them **ihnen**, to me **mir**, to you **dir**: {Ich erkläre **ihnen** die Lektion}.|Verbs that take these: geben, zeigen, sagen, erklären, leihen, schenken, antworten, helfen.|But anrufen takes sie or ihn: {Ich rufe **sie** an}.
= zeigen|to show ; leihen|to lend ; zurückgeben|to give back ; erklären|to explain ; versprechen|to promise|🤞 ; lügen|to lie|🤥 ; die Wahrheit|truth ; die Nachricht|piece of news|🗞️ ; antworten|to answer ; raten|to advise
I:Ich habe [sie] gestern angerufen.|I called her yesterday.
H:Ich erkläre [ihnen] die Lektion.|I explain the lesson to them.
K:Kannst du mir dein Fahrrad [leihen]?|Can you lend me your bike?
L:Sag mir die [Wahrheit].|Tell me the truth.
Z:Ich [verspreche] es dir!|I promise you!
R:Sie hat mir noch nicht [geantwortet].|She hasn’t answered me yet.
P:Ich habe [ihm] seine Schlüssel zurückgegeben.|I gave him back his keys.
T:Du solltest mit ihm [sprechen].|You should talk to him.
C:Ich habe ihnen das Rezept [gezeigt].|I showed them the recipe.
G:Ich habe gute [Nachrichten]!|I have good news!
> T:Hast du mit Ines gesprochen?|Ja, ich habe ihr alles gesagt.
> K:Kannst du mir dein Fahrrad leihen?|Ja, aber gib es mir heute Abend zurück.
@ Streit und Entschuldigung|Sort out a problem
? **Wegen** because of, **dank** thanks to: {wegen **des Regens**}, {dank **deiner** Hilfe}. With people: {wegen dir}, {dank dir}.|To apologise: **Es tut mir leid**, **entschuldige bitte**, {das war keine **Absicht**}.
= wütend|angry|😡 ; sich entschuldigen|to apologise ; der Fehler|mistake|❌ ; kaputt machen|to break|💔 ; reparieren|to repair|🔧 ; dank|thanks to ; wegen|because of ; verzeihen|to forgive ; absichtlich|on purpose ; trotzdem|and yet
L:Warum bist du [wütend]?|Why are you angry?
N:Das war keine [Absicht]!|It wasn’t on purpose!
Z:Er hat meinen Computer [kaputt] gemacht!|He broke my computer!
P:Wir können ihn [reparieren].|We can repair it.
K:Ich habe mich [geirrt].|I was wrong.
I:Wir kommen [wegen] dir zu spät.|We are late because of you.
R:[Dank] dir habe ich meine Tasche wiedergefunden.|Thanks to you, I found my bag.
H:Das ist ein [Fehler], verzeihen Sie mir.|It’s a mistake, forgive me.
T:Es tut mir wirklich [leid].|I am really sorry.
C:[Schon] gut, reden wir nicht mehr davon.|Never mind, let’s forget about it.
> N:Es tut mir leid.|Schon gut.
> I:Bist du wütend?|Ja, du hast mein Handy kaputt gemacht!
## story|Die perfekte Wohnung
K|Guten Tag, ich komme wegen der Wohnung im zweiten Stock.|Hello, I’m here about the flat on the second floor.
H|Kommen Sie herein! Sie ist klein, aber hell.|Come in! It’s small, but bright.
K|Wie hoch ist die Miete?|How much is the rent?
H|Dreihundert Euro.|Three hundred euros.
K|Das ist alles? Gibt es ein Problem?|That’s all? Is there a problem?
?|Warum ist Malik überrascht?|die Miete ist niedrig|die Wohnung ist dunkel|es gibt keine Küche
H|Nein, nein. Also … nachts hört man ein kleines Geräusch.|No, no. Well… there is a little noise, at night.
K|Was für ein Geräusch?|What kind of noise?
H|Der Nachbar von oben übt. Er ist Musiker.|The upstairs neighbour rehearses. He is a musician.
T|Malik! Du wirst hier wohnen? Ich spiele dir jeden Abend ein Lied!|Malik! You’re going to live here? I’ll play you a song every evening!
?|Wer ist der Nachbar?|Theo|Gustav|Schnurri
K|Jeden Abend …|Every evening…
H|Ich kann Ihnen zweihundertfünfzig anbieten.|I can offer you two hundred and fifty.
K|Zweihundert, und ich kaufe mir Ohrstöpsel.|Two hundred, and I’ll buy earplugs.
?|Wie viel bietet Malik an?|zweihundert Euro|dreihundert Euro|zweihundertfünfzig Euro
## story2|Pauls Geschenk
P|Zoe, ich brauche Hilfe. Am Samstag hat deine Mutter Geburtstag.|Zoe, I need help. Saturday is your mother’s birthday.
Z|Was wirst du ihr schenken?|What are you going to give her?
P|Letztes Jahr habe ich ihr einen Staubsauger geschenkt.|Last year, I gave her a vacuum cleaner.
Z|Papa … Sie war drei Tage lang wütend.|Dad… She was angry for three days.
?|Was hat Paul letztes Jahr geschenkt?|einen Staubsauger|eine Reise|Blumen
P|Was würde eine gute Tochter an meiner Stelle tun?|What would a good daughter do in my place?
Z|Ich würde ihr einen Brief schreiben. Und ich würde ein Abendessen kochen.|I would write her a letter. And I would make dinner.
P|Ein Brief! Das ist eine geniale Idee.|A letter! That’s a brilliant idea.
?|Was rät ihm Zoe?|einen Brief zu schreiben|einen Staubsauger zu kaufen|in den Urlaub zu fahren
L|Paul, dein Brief ist wunderschön. Ich habe geweint.|Paul, your letter is wonderful. I cried.
P|Wirklich? Und das Abendessen?|Really? And dinner?
L|Da habe ich auch geweint. Du hast Zucker in die Suppe getan.|I cried too. You put sugar in the soup.
?|Was war das Problem mit dem Essen?|in der Suppe war Zucker|es gab keine Suppe|es war kalt
## radio|Radio Zukunft
M|Hallo! Heute lese ich Ihre Zukunft.|Hello! Today, I am reading your future.
M|Lucie, Sie werden eine Reise machen, aber Ihr Koffer wird hierbleiben.|Lucie, you will go on a trip, but your suitcase will stay here.
?|Was wird Lucie passieren?|ihr Koffer wird hierbleiben|sie wird Geld gewinnen|sie wird schlafen
M|Theo, Sie werden berühmt sein, aber nur in Ihrer Straße.|Theo, you will be famous, but only in your street.
?|Wo wird Theo berühmt sein?|in seiner Straße|in der ganzen Welt|in Kanada
M|Gustav, Sie werden jemanden treffen, der Ihr Brot liebt. Er ist schwarz und grau und trägt einen Hut.|Gustav, you will meet someone who loves your bread. He is black and grey, and he wears a hat.
M|Lassen Sie bitte Ihre Tür offen.|Leave your door open, please.
?|Was soll Gustav tun?|seine Tür offen lassen|seine Bäckerei schließen|einen Hut kaufen`,
`# frankfurt|Frankfurt|B1|Work, opinions and what ifs
@ Das Vorstellungsgespräch|Get a job
? **Seit** with the present for something still going on: {Ich arbeite **seit** zwei Jahren hier}. For a finished stretch, just the time or **lang**: {Ich habe dort zwei Jahre (**lang**) gearbeitet}.|Many verbs come with a fixed little word: sich bewerben **um**, {suchen **nach**}, sich freuen **auf**.
= das Vorstellungsgespräch|interview|🤝 ; die Firma|company|🏢 ; die Stelle|position ; die Erfahrung|experience ; der Abschluss|degree|🎓 ; einstellen|to hire ; das Gehalt|salary|💶 ; das Team|team|👥 ; die Herausforderung|challenge ; motiviert|motivated|💪
H:Erzählen Sie mir von Ihrer [Erfahrung].|Tell me about your experience.
K:Ich habe zwei [Jahre] in einem Café gearbeitet.|I worked in a café for two years.
I:Ich suche eine neue [Herausforderung].|I am looking for a new challenge.
H:Warum haben Sie Ihre Stelle [gekündigt]?|Why did you leave your position?
K:Ich passe mich schnell an und arbeite gern im [Team].|I adapt easily and I like working in a team.
C:Wir suchen jemanden, der [motiviert] ist.|We are looking for someone motivated.
L:Wann könnten Sie [anfangen]?|When could you start?
P:Die [Firma] hat zehn Leute eingestellt.|The company has hired ten people.
T:Mein erstes [Gehalt] war lächerlich.|My first salary was ridiculous.
H:Wir geben Ihnen bis [Freitag] Bescheid.|We will give you an answer by Friday.
> H:Was sind Ihre Stärken?|Ich bin geduldig und gut organisiert.
> L:Wann könnten Sie anfangen?|Schon nächsten Montag.
@ Meiner Meinung nach|Give your opinion
? After **dass** the verb goes to the end: {Ich finde, **dass** die Leute zu viel **rennen**}. Without dass, normal order: {Ich finde, die Leute rennen zu viel}.|**Meiner Meinung nach** is followed by the verb: {Meiner Meinung nach **ist** das gut}.|To push back: {Das stimmt nicht}. **Im Gegenteil!**
= die Meinung|opinion|💭 ; recht haben|to be right|✅ ; unrecht haben|to be wrong|❎ ; die Debatte|debate|🗣️ ; überzeugen|to convince ; nützlich|useful|🛠️ ; nutzlos|useless ; der Vorteil|advantage|➕ ; der Nachteil|drawback|➖ ; einerseits|on the one hand
I:Meiner [Meinung] nach ist das eine gute Idee.|In my opinion, it’s a good idea.
P:Ich bin überhaupt nicht [einverstanden].|I don’t agree at all.
L:Du hast [recht], wir müssen handeln.|You are right, we must act.
G:Ich [finde], dass die Leute zu viel rennen.|I think people rush too much.
H:Was sind die [Vorteile] von Homeoffice?|What are the advantages of working from home?
K:Der größte [Nachteil] ist die Einsamkeit.|The main drawback is loneliness.
Z:Das kommt auf den Tag [an].|It depends on the day.
R:Im [Gegenteil], früher war es besser!|On the contrary, it was better before!
C:Du hast mich nicht [überzeugt].|You haven’t convinced me.
T:Einerseits ist es nützlich, [andererseits] ist es teuer.|On the one hand it’s useful, on the other it’s expensive.
> C:Bist du meiner Meinung?|Nicht ganz.
> H:Was halten Sie davon?|Meiner Meinung nach ist es zu riskant.
@ Es war dunkel …|Tell a story well
? Stories are told in the **Präteritum**: {es war}, {er ging}, sie sah, wir kamen, {jemand klopfte}.|Something that had already happened: **hatte** or **war** + participle. {Als ich ankam, **waren** alle schon **gegangen**}.|**Nachdem** after: {Nachdem er gegessen hatte, ging er}.
= das Gewitter|storm|⛈️ ; die Dunkelheit|darkness|🌑 ; klopfen|to knock|✊ ; verschwinden|to disappear|🫥 ; der Hinweis|clue|🕵️ ; seltsam|strange ; bemerken|to notice ; mitten in|in the middle of ; zittern|to tremble|🥶 ; als|when
R:Es war dunkel, und das [Gewitter] kam näher.|It was dark and the storm was coming.
I:Jemand [klopfte] an die Tür.|Somebody knocked on the door.
K:Als ich ankam, waren alle schon [gegangen].|When I arrived, everybody had left.
P:Ich [merkte], dass ich meine Schlüssel verloren hatte.|I noticed that I had lost my keys.
T:Die Katze war [verschwunden].|The cat had disappeared.
Z:Ich [zitterte] vor Angst.|I was trembling with fear.
L:Sie hatte diesen Mann schon einmal [gesehen].|She had already seen that man.
H:Es gab keinen [Hinweis].|There was no clue.
G:[Mitten] in der Nacht ging der Ofen an.|In the middle of the night, the oven turned on.
C:Niemand hatte mich [gewarnt].|Nobody had warned me.
> P:Warum bist du nicht hineingegangen?|Weil ich meine Schlüssel vergessen hatte.
> T:War die Katze da?|Nein, sie war verschwunden.
@ Unser Planet|Talk about the environment
? **Man sollte** one should, **wir könnten** we could. **Man** means people in general.|**Immer** + -er: more and more. {Das Klima ändert sich **immer schneller**}.|**Um … zu** in order to: {Ich fahre Rad, **um** weniger Müll **zu** machen}.
= die Umwelt|environment|🌍 ; die Verschmutzung|pollution|🏭 ; recyceln|to recycle|♻️ ; der Müll|rubbish, waste|🗑️ ; die Erwärmung|warming|🌡️ ; die Energie|energy|⚡ ; sparen|to save ; schützen|to protect|🛡️ ; die Art|species|🐼 ; verschwenden|to waste
L:Wir sollten weniger [Müll] machen.|We ought to make less waste.
Z:In der Schule [recyceln] wir Papier.|At school, we recycle paper.
G:Wir [verschwenden] zu viel Essen.|We waste too much food.
H:Das Klima ändert sich immer [schneller].|The climate is changing faster and faster.
K:Ich fahre Rad, um die [Umwelt] zu schützen.|I cycle in order to protect the environment.
R:Wir müssen die Wälder [schützen].|We must protect the forests.
C:Ich kaufe Produkte aus der [Region].|I buy local products.
P:Mach das Licht aus, wenn du [gehst].|Turn off the light when you go out.
I:Diese [Art] ist in Gefahr.|This species is in danger.
T:Jeder kleine [Schritt] zählt.|Every small step counts.
> Z:Warum fährst du mit dem Rad?|Um die Umwelt zu schützen.
> C:Was machst du mit den Resten?|Ich werfe nichts weg, ich koche Suppe daraus.
@ Wenn ich Zeit habe …|Say what will happen if
? **Wenn** means if, with the verb at the end. The other half starts with its verb: {Wenn ich Zeit **habe**, **komme** ich vorbei}.|**Sobald** as soon as, **falls** in case, **sonst** otherwise.|After sonst the verb comes second: {sonst **verpassen** wir den Zug}.
= die Bedingung|condition ; vorausgesetzt|provided that ; sonst|otherwise ; sobald|as soon as ; Bescheid sagen|to warn, to let know|📣 ; absagen|to cancel|🚫 ; verschieben|to postpone ; etwas Unerwartetes|something unexpected ; es schaffen|to manage to ; ein Versprechen halten|to keep a promise
I:Wenn ich Zeit habe, [komme] ich bei dir vorbei.|If I have time, I’ll come by and see you.
P:Wenn es regnet, [sagen] wir das Picknick ab.|If it rains, we’ll cancel the picnic.
K:Ich sage dir Bescheid, [sobald] ich es weiß.|I’ll let you know as soon as I know.
L:Beeil dich, [sonst] verpassen wir den Zug.|Hurry up, otherwise we’ll miss the train.
H:Wenn Sie es [schaffen], bekommen Sie die Stelle.|If you succeed, you will get the job.
Z:Wenn du lügst, [merke] ich es.|If you lie, I will notice.
C:Können wir das auf nächste Woche [verschieben]?|Can we postpone to next week?
R:Wenn dir kalt ist, [nimm] meinen Schal.|If you are cold, take my scarf.
T:Ich komme, [vorausgesetzt], ich darf singen.|I will come, provided that I sing.
G:Wenn der Ofen [kaputtgeht], sind wir verloren.|If the oven breaks down, we are lost.
> C:Und wenn es regnet?|Dann essen wir drinnen.
> K:Sagst du mir Bescheid?|Ja, sobald ich die Antwort habe.
@ Liebe und Familie|Discuss relationships
? Mine is **meiner** (der), **meine** (die), **meins** (das): {Das ist **meins**, nicht **deins**}. {Der Hund? Das ist **meiner**}.|Falling in love takes **in**: {Ich habe mich **in** sie verliebt}.|We are getting married: {Wir **heiraten**}.
= das Paar|couple|💑 ; heiraten|to get married|💍 ; sich scheiden lassen|to divorce ; großziehen|to raise (children) ; der Streit|argument ; teilen|to share|🤲 ; eifersüchtig|jealous ; unterstützen|to support ; der Schwiegervater|father-in-law ; sich verlieben|to fall in love|💘
L:Wir haben vor zwanzig Jahren [geheiratet].|We got married twenty years ago.
P:Wir [teilen] uns die Hausarbeit.|We share the housework.
R:Ich habe fünf Kinder [großgezogen].|I raised five children.
Z:Dieses Buch gehört mir, nicht dir. Es ist [meins]!|This book is mine, not yours. It’s mine!
T:Ich habe mich dreimal [verliebt].|I have fallen in love three times.
I:Meine Eltern haben mich immer [unterstützt].|My parents have always supported me.
K:Meine Familie ist klein, [deine] ist riesig.|My family is small, yours is huge.
C:Sie haben sich letztes Jahr [getrennt].|They separated last year.
N:Zoe ist [eifersüchtig] auf mich.|Zoe is jealous of me.
G:Mein Bruder und ich [reden] nicht mehr miteinander.|My brother and I don’t speak any more.
> N:Ist das dein Platz?|Ja, das ist meiner.
> K:Wie habt ihr euch kennengelernt?|Auf einer Reise nach Frankfurt.
## story|Theos Vorstellungsgespräch
H|Setzen Sie sich. Sie sind also Musiker?|Sit down. So you are a musician?
T|Ja, seit fünfzehn Jahren. Aber ich suche etwas Festes.|Yes, for fifteen years. But I’m looking for something more stable.
H|Und warum möchten Sie in der Bibliothek arbeiten?|And why do you want to work at the library?
T|Weil ich Bücher liebe … und weil es dort eine Heizung gibt.|Because I love books… and because there is heating.
?|Warum will Theo diese Stelle?|er sucht eine feste Arbeit|er will ein Buch schreiben|er mag keine Musik mehr
H|Sie wissen, dass man hier leise sein muss?|You know that you have to be quiet here?
T|Natürlich. Ich kann schweigen. Na ja, fast immer.|Of course. I know how to be quiet. Well, almost always.
H|Wenn ich Sie einstelle, werden Sie nicht singen?|If I hire you, you won’t sing?
T|Wenn Sie mich einstellen, singe ich nur nach Feierabend.|If you hire me, I will only sing after closing time.
?|Welche Bedingung ist wichtig?|leise zu sein|Englisch zu sprechen|einen Anzug zu tragen
H|Gut. Eine letzte Frage. Was ist Ihre größte Schwäche?|All right. One last question. What is your biggest flaw?
T|Ich klopfe mit dem Fuß, wenn ich nachdenke.|I tap my foot when I think.
H|Das habe ich gemerkt. Sie haben ein Brett im Boden kaputt gemacht.|I had noticed. You have broken a floorboard.
?|Was hat Theo kaputt gemacht?|ein Brett im Boden|seine Gitarre|einen Stuhl
## story2|Ein Essen ohne Müll
Z|Heute gibt es ein Abendessen ohne Müll. Wir dürfen gar nichts wegwerfen.|This evening is a zero-waste dinner. We’re not allowed to throw anything away.
C|Ausgezeichnete Idee. Was machen wir mit den Schalen?|Excellent idea. What do we do with the peelings?
Z|Chips!|Crisps!
P|Chips aus Schalen … Meiner Meinung nach sollten wir eine Pizza bestellen.|Peeling crisps… In my opinion, we ought to order a pizza.
?|Was will Zoe aus den Schalen machen?|Chips|eine Suppe|eine Pizza
Z|Und der Karton, Papa? Hast du daran gedacht?|And the box, Dad? Did you think about that?
L|Sie hat recht. Wir verschwenden viel zu viel.|She’s right. We waste far too much.
C|Probiert erst mal, bevor ihr meckert.|Taste before you criticise.
P|Aber … das ist ja köstlich!|But… it’s delicious!
?|Wie findet Paul die Chips am Ende?|sie sind köstlich|sie sind zu salzig|er will sie nicht probieren
N|Sind noch welche da? Schnurri hat den Teller schon leer gegessen.|Is there any left? Schnurri has already emptied the plate.
M|Ich schütze den Planeten. Nichts wird verschwendet.|I am protecting the planet. Nothing goes to waste.
?|Was hat Schnurri gemacht?|er hat alles gegessen|er hat den Karton recycelt|er hat eine Pizza bestellt
## radio|Die Morgendebatte
I|Guten Morgen. Unsere Frage des Tages: Sollte man Autos in der Stadt verbieten?|Hello. Our question of the day: should cars be banned in cities?
L|Meiner Meinung nach ja. Die Luft wird immer schlechter, und meine Patienten husten.|In my opinion, yes. The air is getting worse and worse, and my patients are coughing.
?|Warum ist Lucie dafür?|wegen der Gesundheit|wegen der Ruhe|wegen des Geldes
G|Und wie soll ich mein Brot liefern? Mit dem Fahrrad, mit dreihundert Broten?|And how will I deliver my bread? By bike, with three hundred loaves?
?|Was ist Gustavs Argument?|er muss sein Brot liefern|er hasst Fahrräder|er fährt gern schnell
K|Man könnte Lieferungen früh am Morgen erlauben. Das macht man anderswo schon.|We could allow deliveries early in the morning. That’s what is already done elsewhere.
I|Das ist ein Kompromiss. Gustav, sind Sie überzeugt?|There’s a compromise. Gustav, are you convinced?
G|Wenn mir jemand ein E-Bike leiht, probiere ich es gern aus.|If I’m lent an electric bike, I’m ready to try.
?|Was schlägt Malik vor?|Lieferungen früh am Morgen|mehr Parkplätze|kostenloses Brot`,
`# stuttgart|Stuttgart|B1|Wishes, news and dreams
@ Du musst sofort kommen|Say what must happen
? Six helpers: **müssen** must, **dürfen** be allowed to, **sollen** be supposed to, **können**, **wollen**, **mögen**. The main verb goes to the end.|Careful: **nicht dürfen** is must not; **nicht müssen** is don’t have to.|To want someone else to do something: {Ich will, **dass** du deine Hausaufgaben **machst**}.
= verpflichtend|compulsory ; die Regel|rule|📏 ; verboten|forbidden|⛔ ; verlangen|to demand ; verhindern|to prevent ; die Aufgabe|task|📋 ; dringend|urgent|🚨 ; respektieren|to respect ; zu früh|too early ; pünktlich|on time|⏰
L:Du [musst] sofort kommen.|You have to come right away.
P:Ich will, dass du deine Hausaufgaben [machst].|I want you to do your homework.
H:Wir müssen [pünktlich] sein.|We have to be on time.
K:Ich muss zur Bank [gehen].|I have to go to the bank.
C:Ich möchte, dass Sie dieses Gericht [probieren].|I would like you to taste this dish.
R:Du solltest ein bisschen [schlafen].|You had better sleep a little.
I:Es ist wichtig, dass alle die Wahrheit [kennen].|It is important that everyone knows the truth.
Z:Mama will nicht, dass ich [ausgehe].|Mum doesn’t want me to go out.
T:Du musst mir [zuhören]!|You have to listen to me!
G:Das Brot muss um sechs Uhr [fertig] sein.|The bread has to be ready at six.
> P:Gehst du heute Abend aus?|Nein, ich muss diese Arbeit fertig machen.
> C:Was soll ich machen?|Du sollst das Gemüse schneiden.
@ Ich habe Angst, dass …|Share feelings
? Feelings come with fixed little words: {stolz **auf**}, {froh **über**}, {Angst **vor**}, {enttäuscht **von**}, sich freuen **über** (now) or **auf** (later).|Or use a dass sentence: {Ich bin froh, **dass** du da bist}.
= das Gefühl|emotion|🎭 ; überrascht|surprised|😲 ; enttäuscht|disappointed|😞 ; stolz|proud|🦁 ; besorgt|worried|😟 ; sich schämen|to be ashamed|😳 ; erleichtert|relieved|😮‍💨 ; bedauern|to regret, to be sorry ; schade|a pity ; die Hoffnung|hope|🌈
R:Ich bin froh, dass du [da] bist.|I am happy that you are here.
L:Ich habe Angst, dass er sich [erkältet].|I’m afraid he will catch cold.
P:Ich bin [stolz] auf dich, mein Sohn.|I’m proud of you, my son.
C:[Schade], dass du nicht kommen kannst.|It’s a pity that you can’t come.
K:Ich [hoffe], dass alles gut geht.|I hope everything goes well.
Z:Ich bin von diesem Film [enttäuscht].|I’m disappointed with this film.
G:Es [wundert] mich, dass er das sagt.|It surprises me that he says that.
I:Ich bin [erleichtert], dass es dir besser geht.|I’m relieved that you are feeling better.
T:Es tut mir [leid], dass wir gestritten haben.|I’m sorry that we argued.
N:Ich [schäme] mich.|I am ashamed of myself.
> C:Ich kann am Samstag nicht kommen.|Wie schade!
> R:Mir geht es viel besser.|Da bin ich erleichtert.
@ Wenn ich reich wäre|Imagine
? Imagined situations: **wäre** would be, **hätte** would have, **könnte** could, and **würde** + verb for the rest: {Wenn ich reich **wäre**, **würde** ich eine Insel **kaufen**}.|If I were you: **an deiner Stelle**.
= der Traum|dream|🌠 ; sich vorstellen|to imagine|🎨 ; der Milliardär|billionaire|🤑 ; die Insel|island|🏝️ ; bauen|to build|🏗️ ; an deiner Stelle|if I were you ; sich trauen|to dare ; seine Meinung ändern|to change one’s mind ; die Wahl|choice|🔀 ; unmöglich|impossible
Z:Wenn ich reich wäre, würde ich eine Insel [kaufen].|If I were rich, I would buy an island.
K:Wenn du die Wahl hättest, wohin [würdest] du gehen?|If you had the choice, where would you go?
L:An deiner [Stelle] würde ich ihm alles sagen.|If I were you, I would tell him everything.
G:Wenn ich [könnte], würde ich zehn Stunden schlafen.|If I could, I would sleep ten hours.
T:Wenn die Leute mir zuhören würden, würde ich leiser [singen].|If people listened to me, I would sing less loudly.
M:Wenn ich ein Hund [wäre], wäre ich traurig.|If I were a dog, I would be sad.
I:Was würdest du tun, wenn du deine Arbeit [verlieren] würdest?|What would you do if you lost your job?
P:Wie [wäre] es mit einem Kaffee?|How about having a coffee?
H:Ich würde mich nie [trauen], sie zu fragen.|I would never dare ask her.
C:Wenn ich eine Zeitmaschine [hätte], würde ich meine Großmutter besuchen.|If I had a time machine, I would visit my grandmother.
> K:Was würdest du mit einer Million machen?|Ich würde eine Schule bauen.
> I:Was würdest du an meiner Stelle tun?|Ich würde in Ruhe darüber nachdenken.
@ Die Nachrichten|Follow the news
? The passive: **werden** + participle. Now: {Der Dieb **wird verhaftet**}. Past: {Der Dieb **wurde verhaftet**}. Who did it: {**von** der Polizei}.|**Laut** according to: {laut der Zeitung}.
= die Nachrichten|news|📺 ; der Journalist|journalist|🎙️ ; die Ermittlung|investigation|🔎 ; der Zeuge|witness ; verhaften|to arrest|👮 ; der Streik|strike|🪧 ; die Wahl|election|🗳️ ; der Brand|fire|🔥 ; laut|according to ; die Schlagzeile|headline
H:Der Dieb wurde gestern Abend [verhaftet].|The thief was arrested last night.
I:Es wurden [Ermittlungen] eingeleitet.|An investigation has been opened.
P:Morgen [streiken] die Lokführer.|Tomorrow the train drivers are on strike.
L:Niemand wurde [verletzt].|Nobody was injured.
K:[Laut] den Zeitungen hat er gelogen.|According to the newspapers, he lied.
R:Der Brand wurde [von] der Feuerwehr gelöscht.|The fire was put out by the firefighters.
T:Das Konzert fällt wegen des Streiks [aus].|The concert is cancelled because of the strike.
G:Ich glaube nicht alles, was im [Fernsehen] kommt.|I don’t believe everything that’s on TV.
C:Ein [Zeuge] hat alles gesehen.|A witness saw everything.
Z:Das ist eine [Falschmeldung]!|It’s fake news!
> P:Fahren morgen Züge?|Nein, es wird gestreikt.
> C:Wie hast du davon erfahren?|Ich habe es in der Zeitung gelesen.
@ Die Stadt meiner Träume|Link ideas smoothly
? With a little word in front: {die Stadt, **von der** ich träume}; {der Kunde, **von dem** ich dir erzählt habe} (der and das become dem, die becomes der).|**Wo** for places. **Was** after alles, nichts, das: **das, was** du sagst.|A day when: {der Tag, **an dem** …}
= die Landschaft|landscape|🏞️ ; die Zeit|time, era ; Lust haben auf|to feel like ; sich erinnern an|to remember ; sprechen über|to talk about ; der Ort|place|📍 ; mangeln an|to lack ; das Jahrhundert|century ; unvergesslich|unforgettable ; genau|exactly
I:Das ist die Stadt, von [der] ich träume.|It’s the city I dream of.
R:An dem Tag, an [dem] ich ankam, schneite es.|The day I arrived, it was snowing.
K:[Was] du sagst, ist interessant.|What you say is interesting.
G:Das ist der Kunde, von [dem] ich dir erzählt habe.|There is the customer I told you about.
L:Ich verstehe nicht, was hier [passiert].|I don’t understand what is happening.
T:Das ist der Ort, [wo] ich mein erstes Lied geschrieben habe.|It’s the place where I wrote my first song.
P:Ich [erinnere] mich nicht an seinen Namen.|I don’t remember his name.
C:Das ist [genau] das, was ich gebraucht habe.|It’s exactly what I needed.
H:Das ist eine Zeit, [die] ich nicht erlebt habe.|It’s a time I never knew.
Z:Weißt du, was ich mir zum Geburtstag [wünsche]?|Do you know what I want for my birthday?
> G:Ist das der Film, von dem du erzählt hast?|Ja, genau der ist es.
> P:Was ist hier los?|Ich weiß auch nicht, was hier los ist.
@ Kultur|Talk about books and films
? Say what a work is about: {**Es geht um** eine Frau}. {**Der Film handelt von** einer Frau}. {**Der Roman spielt in** Wien}.|To judge it: **Es lohnt sich.** It’s worth it. Mich hat … **berührt**.
= der Roman|novel|📚 ; die Figur|character ; das Theaterstück|play|🎭 ; der Schriftsteller|writer|✒️ ; die Ausstellung|exhibition|🖼️ ; das Meisterwerk|masterpiece ; langweilig|boring|🥱 ; berührend|moving|🥹 ; das Ende|end|🎬 ; empfehlen|to recommend|👍
H:Dieser [Roman] spielt im neunzehnten Jahrhundert.|This novel takes place in the nineteenth century.
I:Es [geht] um eine Frau, die alles verlässt.|It’s about a woman who leaves everything.
C:Die [Hauptfigur] ist sehr sympathisch.|The main character is very endearing.
P:Ich bin während des Stücks [eingeschlafen].|I fell asleep during the play.
K:Die Ausstellung [lohnt] sich.|The exhibition is worth it.
Z:Verrat mir nicht das [Ende]!|Don’t tell me the ending!
R:Dieser Film hat mich zum [Weinen] gebracht.|This film made me cry.
L:Das ist ein wahres [Meisterwerk].|It’s a true masterpiece.
T:Die Musik ist [berührender] als die Geschichte.|The music is more moving than the story.
G:Es war lang und [langweilig].|It was long and boring.
> H:Worum geht es in dem Roman?|Es geht um eine unmögliche Freundschaft.
> L:Kannst du ihn mir empfehlen?|Ja, er lohnt sich.
## story|Wenn Schnurri Bürgermeister wäre
N|Schnurri, was würdest du tun, wenn du Bürgermeister wärst?|Schnurri, what would you do if you were mayor?
M|Zuerst müsste es in jeder Straße ein Fischgeschäft geben.|First, every street would have to have a fishmonger’s.
Z|Und die Schulen?|And the schools?
M|Die würden erst mittags öffnen. Ich will, dass die Kinder schlafen.|They would open at noon. I want children to sleep.
N|Ich wähle dich!|I vote for you!
?|Wann würden die Schulen öffnen?|mittags|um acht Uhr|nie
H|Erlauben Sie mal. Und was würden die Lehrer am Morgen machen?|Excuse me. And what would the teachers do in the morning?
M|Sie würden mich hinter den Ohren kraulen.|They would scratch me behind the ears.
L|Jemand muss ihn vor der Wahl aufhalten.|Somebody has to stop him before the elections.
?|Was hält Lucie von diesem Plan?|man muss ihn aufhalten|er ist eine ausgezeichnete Idee|sie will Bürgermeisterin werden
P|Und die Hunde, in deiner Stadt?|And dogs, in your city?
M|Hunde wären willkommen. Im Norden. Weit im Norden.|Dogs would be welcome. In the north. Far in the north.
G|Keks ist sehr enttäuscht.|Keks is very disappointed.
?|Wo würden die Hunde leben?|weit im Norden|in der Schule|im Fischgeschäft
## story2|Der wiedergefundene Brief
R|Malik, schau mal, was ich in diesem alten Buch gefunden habe.|Malik, look what I found in this old book.
K|Ein Brief? Von wann ist er?|A letter? When is it from?
R|Von neunzehnhundertzweiundsiebzig. Ich hatte ihn noch nie gesehen.|From nineteen seventy-two. I had never seen it.
?|Wo hat Rosa den Brief gefunden?|in einem alten Buch|bei der Post|unter einem Baum
K|„Liebe Rosa, ich fahre morgen weg. Wenn du zum Bahnhof kommst, bleibe ich.“ Unterschrieben von Marcel!|“Dear Rosa, I am leaving tomorrow. If you come to the station, I will stay.” It’s signed Marcel!
R|Das wusste ich nicht … Ich dachte, er sei ohne ein Wort gegangen.|I didn’t know… I thought he had left without a word.
K|Was hättest du getan, wenn du ihn gelesen hättest?|What would you have done, if you had read it?
R|Ich wäre gerannt, mein Junge. Ich wäre gerannt.|I would have run, my dear. I would have run.
?|Was hätte Rosa getan?|sie wäre zum Bahnhof gerannt|sie hätte den Brief weggeworfen|sie hätte Gustav geschrieben
G|Dann wären wir ja fast eine Familie geworden!|So we almost were the same family!
R|Das sind wir doch, Gustav. Ich backe schließlich dein Brot, wenn du krank bist.|We are, Gustav. I’m the one who makes your bread when you are ill.
?|Welches Gefühl bleibt am Ende?|Zärtlichkeit|Wut|Eifersucht
## radio|Die Nachrichten um dreizehn Uhr
I|Guten Tag. Die Schlagzeilen: Die Lokführer streiken den dritten Tag.|Hello. The headlines: the train drivers are on strike for the third day.
I|Laut den Reisenden wird die Lage immer schwieriger.|According to travellers, the situation is more and more difficult.
?|Wie lange dauert der Streik schon?|drei Tage|dreizehn Stunden|eine Woche
I|Kultur: Herr Hugos neuer Roman hat sich zwölfmal verkauft.|Culture: Herr Hugo’s new novel has sold twelve copies.
H|Dreizehnmal! Meine Mutter hat heute Morgen einen gekauft.|Thirteen! My mother bought one this morning.
?|Wie viele Bücher wurden am Ende verkauft?|dreizehn|zwölf|drei
I|Und zum Schluss: Ein Brand wurde dank eines Hundes verhindert, der die ganze Nacht gebellt hat.|Finally, a fire was avoided thanks to a dog, who barked all night.
?|Wer hat den Brand verhindert?|ein Hund|ein Feuerwehrmann|ein Bäcker`,
`# muenchen|München|B1|Problems, technology and travel tales
@ Eine Beschwerde|Make a complaint
? Firm but polite: {Ich möchte mich beschweren}. {Ich hatte mehr erwartet}. {Ich hätte gern mein Geld zurück}.|This one here, that one there: **der hier**, **der da**. The one that: **der, den** ich bekommen habe.
= die Beschwerde|complaint ; erstatten|to refund|💵 ; die Rechnung|invoice, bill|🧾 ; der Mangel|fault ; die Garantie|guarantee ; umtauschen|to exchange|🔄 ; der Geschäftsführer|manager ; beschädigt|damaged ; übertreiben|to go too far ; zufrieden|satisfied|🙂
P:Ich möchte mich [beschweren].|I would like to make a complaint.
L:Dieses Gerät [funktioniert] nicht mehr.|This device no longer works.
K:Ich möchte mein Geld [zurück].|I would like my money back.
H:Haben Sie den [Kassenbon] noch?|Did you keep the receipt?
I:Der, den ich bekommen habe, ist [beschädigt].|The one I received is damaged.
C:Ich warte schon seit zwei [Wochen].|I’ve been waiting for two weeks.
R:Ich möchte mit dem [Geschäftsführer] sprechen.|I would like to speak to the manager.
G:Jetzt [übertreiben] Sie aber!|Now you’re going too far!
T:Man hat mir gestern eine Antwort [versprochen].|I was promised an answer yesterday.
H:Wir können Ihnen einen [Umtausch] anbieten.|We can offer you an exchange.
> H:Was ist das Problem?|Es geht nicht mehr an.
> C:Entschuldigen Sie die Wartezeit.|Ich warte seit einer Stunde!
@ Online|Live with technology
? **Indem** + verb at the end says how: {Ich lerne}, {**indem** ich spiele}.|**Beim** + verb with a capital letter: **beim Kochen** while cooking, **beim Spielen** while playing.
= der Bildschirm|screen|📱 ; das Passwort|password|🔐 ; herunterladen|to download|⬇️ ; das Netz|network|🌐 ; der Link|link|🔗 ; die App|app ; sich anmelden|to log in ; löschen|to delete|🗑️ ; das Privatleben|private life ; süchtig|hooked
K:Ich habe mein [Passwort] vergessen.|I have forgotten my password.
Z:Ich lerne Deutsch, [indem] ich spiele.|I learn German by playing.
P:Klick auf den [Link].|Click on the link.
R:Wie [löscht] man ein Foto?|How do you delete a photo?
L:Kinder sitzen zu lange vor dem [Bildschirm].|Children spend too much time in front of screens.
H:Das [Netz] ist heute sehr langsam.|The network is very slow today.
I:Beim Podcasthören kann ich mich [entspannen].|I relax by listening to podcasts.
C:Er hat sich beim [Kochen] verletzt.|He hurt himself while cooking.
T:Meine Lieder sind endlich [online].|My songs are finally online.
N:Ich bin nicht [süchtig], ich spiele nur sechs Stunden!|I’m not hooked, I only play for six hours!
> R:Wie lernst du so schnell?|Indem ich mit den Leuten rede.
> K:Ich kann mich nicht anmelden.|Hast du ein anderes Passwort probiert?
@ Sie hat gesagt, dass …|Report what people said
? In everyday speech tenses need no shift: {Sie hat gesagt, **dass** sie müde **ist**}.|For a promise about later, use **würde**: {Er hat versprochen, dass er kommen **würde**}.|Questions: {Er hat gefragt, **ob** ich komme}, {**wo** ich wohne}.
= erklären|to state, to declare ; behaupten|to claim ; hinzufügen|to add ; gestehen|to confess ; das Gerücht|rumour|👂 ; fragen, ob|to ask whether ; am Tag davor|the day before ; am nächsten Tag|the next day ; scheinen|to seem ; sich lustig machen über|to make fun of
I:Sie hat mir gesagt, dass sie müde [ist].|She told me she was tired.
K:Er hat versprochen, dass er kommen [würde].|He promised he would come.
L:Man hat mich gefragt, [ob] ich Zeit habe.|I was asked whether I was free.
Z:Nino [behauptet], dass er fertig ist.|Nino claims he has finished.
P:Sie hat [gestanden], dass sie gelogen hat.|She confessed that she had lied.
G:Ich habe ein [Gerücht] gehört.|I heard a rumour.
C:Er wollte wissen, wo ich [wohne].|He wanted to know where I lived.
H:Ich hatte Ihnen gesagt, Sie sollen nicht [rennen].|I had told you not to run.
R:Er ist am [nächsten] Tag gegangen.|He left the next day.
T:Sie haben sich über mein Lied [lustig] gemacht.|They made fun of my song.
> C:Was hat er dir gesagt?|Dass er später kommt.
> I:Was hat sie dich gefragt?|Ob ich mitkommen will.
@ Panne auf der Autobahn|Handle travel trouble
? **Statt … zu** instead of, **ohne … zu** without: {**statt** zu meckern}, {**ohne** auf die Karte **zu** schauen}.|**Egal** no matter: {**Egal, wie** lange ich suche, ich finde nichts}.
= die Autobahn|motorway|🛣️ ; die Panne|breakdown ; der Reifen|tyre|🛞 ; der Mechaniker|mechanic|👨‍🔧 ; der Stau|traffic jam|🚗 ; die Verspätung|delay ; der Anschluss|connection ; verpassen|to miss ; sich verfahren|to get lost|🗺️ ; die Versicherung|insurance
P:Wir hatten auf der Autobahn eine [Panne].|We broke down on the motorway.
L:Wir müssen einen [Mechaniker] rufen.|We need to call a mechanic.
K:Ich habe meinen Anschluss [verpasst].|I missed my connection.
I:Wir stehen im [Stau].|We’re stuck in a traffic jam.
G:Der [Reifen] ist platt.|The tyre is flat.
T:[Egal], wie lange ich suche, ich finde die Straße nicht.|However much I look, I can’t find the road.
H:Der Flug hat zwei Stunden [Verspätung].|The flight is two hours late.
C:[Statt] zu meckern, hilf mir!|Instead of moaning, help me!
R:Wegen dir haben wir uns [verfahren].|We got lost because of you.
Z:Papa fährt, ohne auf die Karte zu [schauen].|Dad drives without looking at the map.
> L:Was ist passiert?|Wir hatten eine Panne.
> K:Warum kommst du zu spät?|Da war ein Stau.
@ Ursache und Folge|Explain why
? Cause: **weil** and **da** send the verb to the end. **Denn** doesn’t: … , {denn es **regnet**}.|Result: **deshalb**, **also**, **darum**, with the verb right after: {Deshalb **sage** ich Nein}.|**So … dass** so … that. **Trotz** despite: {trotz **des Schnees**}.
= da|since ; daher|therefore ; deshalb|so, as a result ; der Grund|reason ; das Ergebnis|result|📊 ; verursachen|to cause ; vermeiden|to avoid ; die Mühe|effort ; das Risiko|risk|⚠️ ; trotz|despite
P:[Weil] es geregnet hat, sind wir zu Hause geblieben.|As it was raining, we stayed at home.
I:[Da] du darauf bestehst, komme ich.|Since you insist, I’m coming.
K:Ich habe den Bus verpasst, [deshalb] bin ich gelaufen.|I missed the bus, so I walked.
T:Er war [so] müde, dass er im Stehen geschlafen hat.|He was so tired that he slept standing up.
L:Rauchen [verursacht] Krankheiten.|Smoking causes diseases.
R:Ich bin [trotz] des Schnees gekommen.|I came despite the snow.
C:[Darum] sage ich Nein.|That’s why I say no.
H:Sie haben das Schlimmste [vermieden].|You avoided the worst.
G:Ich denke, [also] backe ich Brot.|I think, therefore I make bread.
Z:Es ist so laut, [dass] ich nichts höre.|It’s so loud that I can’t hear anything.
> H:Warum sind Sie nicht gekommen?|Weil ich krank war, bin ich im Bett geblieben.
> R:Kommst du trotz des Regens?|Ja, ich habe es doch versprochen.
@ Sich wohlfühlen|Talk about wellbeing
? **Sich fühlen**: {Ich fühle **mich** gut}, du fühlst **dich** gut. **Aussehen** to look: {Du **siehst** müde **aus**}.|**Das tut gut.** It does you good. **Das macht mich glücklich.** It makes me happy.
= der Stress|stress|😫 ; sich entspannen|to relax|🧘 ; die Gewohnheit|habit ; ausgeglichen|balanced|⚖️ ; der Schlaf|sleep|💤 ; abnehmen|to lose weight ; zunehmen|to put on weight ; sich Sorgen machen|to worry ; fit|in good shape|💪 ; die Sorge|worry
L:Man muss ein [Gleichgewicht] finden.|You need to find a balance.
K:Sport hilft mir, mich zu [entspannen].|Sport helps me relax.
R:Lachen tut [gut].|Laughing does you good.
I:Ich kann nicht [einschlafen].|I can’t fall asleep.
P:Ich habe schlechte [Gewohnheiten] entwickelt.|I have picked up bad habits.
C:Kochen [macht] mich glücklich.|Cooking makes me happy.
G:Mit sechzig bin ich richtig [fit].|At sixty, I’m in great shape.
T:Mach dir um mich keine [Sorgen].|Don’t worry about me.
H:Sie sehen [besorgt] aus.|You look worried.
M:Das Geheimnis sind sechzehn Stunden [Schlaf].|The secret is sixteen hours of sleep.
> H:Sie sehen müde aus.|Ich schlafe zurzeit schlecht.
> L:Was tun Sie, um sich zu entspannen?|Ich gehe am Fluss spazieren.
## story|Eine Panne und drei Brote
P|Ich verstehe das nicht. Egal, wie oft ich den Schlüssel drehe, es passiert nichts.|I don’t understand. However much I turn the key, nothing happens.
L|Paul, wann hast du zuletzt getankt?|Paul, when did you last put petrol in?
P|Der Mechaniker hat gesagt, dass der Tank voll ist!|The mechanic told me the tank was full!
L|Wann war das?|When was that?
P|Im September.|In September.
?|Warum ist das Auto stehen geblieben?|es ist kein Benzin mehr da|ein Reifen ist platt|der Schlüssel ist kaputt
Z|Statt euch zu streiten, schaut mal: Da drüben ist ein Bauernhof.|Instead of arguing, look: there is a farm over there.
N|Ich habe Hunger. Wie viele Brote sind noch da?|I’m hungry. How many sandwiches are left?
L|Drei. Und wir sind zu viert.|Three. And there are four of us.
P|Da es meine Schuld ist, nehme ich keins.|As it’s my fault, I won’t have one.
?|Warum isst Paul nichts?|er fühlt sich schuldig|er hat keinen Hunger|er mag kein Brot
Z|Papa, der Bauer sagt, dass er uns Benzin gibt, unter einer Bedingung.|Dad, the farmer says he will give us some petrol, on one condition.
P|Welche denn?|Which one?
Z|Du musst ihm helfen, seine Kühe in den Stall zu bringen.|You have to help him bring in his cows.
?|Was muss Paul tun?|die Kühe in den Stall bringen|hundert Euro zahlen|den Bauernhof reparieren
## story2|Oma Rosa geht online
R|Malik, ich will ein kluges Telefon. Meins ist dumm.|Malik, I want a smartphone. Mine is stupid.
K|Sehr gern! Zuerst brauchst du ein Passwort, das niemand erraten kann.|With pleasure! First, you need a password that nobody can guess.
R|„Malik“.|“Malik”.
K|Oma … Das würde jeder erraten.|Grandma… Everyone would guess it.
?|Was ist das Problem mit dem Passwort?|es ist zu einfach|es ist zu lang|sie hat es vergessen
R|Na gut. Und wie verschickt man ein Foto?|Fine. And how do you send a photo?
K|Indem du hier klickst. So, du hast es verschickt.|By clicking here. There, you’ve sent it.
R|An wen?|To whom?
K|Äh … an alle deine Kontakte. Dreihundertzwölf Leute.|Um… to all your contacts. Three hundred and twelve people.
?|An wen wurde das Foto verschickt?|an alle ihre Kontakte|an Malik|an niemanden
R|Das war das Foto von Gustav im Schlafanzug.|It was the photo of Gustav in his pyjamas.
G|Rosa! Das ganze Viertel fragt mich, wo ich meinen Schlafanzug gekauft habe!|Rosa! The whole neighbourhood is asking me where I bought my pyjamas!
R|Siehst du? Technik bringt die Menschen zusammen.|You see? Technology brings people together.
?|Was war auf dem Foto?|Gustav im Schlafanzug|Malik als Baby|ein Kuchen
## radio|Hallo, Frau Doktor
L|Guten Tag, Sie sind auf Sendung. Was macht Ihnen Sorgen?|Hello, you’re on the air. What is your worry?
T|Guten Tag, Frau Doktor. Ich kann seit einem Monat nicht mehr schlafen.|Hello doctor. I haven’t been able to sleep for a month.
?|Seit wann schläft Theo schlecht?|seit einem Monat|seit gestern|seit einem Jahr
L|Was machen Sie, bevor Sie ins Bett gehen?|What do you do before going to bed?
T|Ich trinke einen Kaffee, dann komponiere ich am Bildschirm.|I drink a coffee, then I compose while looking at a screen.
?|Was macht Theo vor dem Schlafen?|er trinkt Kaffee und komponiert|er liest einen Roman|er macht Sport
L|Ich verstehe. Ersetzen Sie den Kaffee durch einen Kräutertee und den Bildschirm durch ein langweiliges Buch.|I see. Replace the coffee with a herbal tea, and the screen with a boring book.
T|Man hat mir das von Herrn Hugo empfohlen.|Somebody recommended Herr Hugo’s.
L|Perfekt. Zwei Seiten werden reichen.|Perfect. Two pages will be enough.
?|Warum ist Hugos Buch nützlich?|es ist langweilig|es handelt von Gesundheit|es ist sehr kurz`,
`# heidelberg|Heidelberg|B2|Nuance, regret and debate
@ Obwohl es schwierig ist|Weigh both sides
? These send the verb to the end: **obwohl** although, **damit** so that, **bevor** before, **bis** until. **Es sei denn** unless is followed by normal order: {es sei denn, du **brauchst** mich}.|If both parts share a subject, **um … zu** is lighter than damit.
= obwohl|although ; damit|so that ; es sei denn|unless ; bis|until ; jedoch|however ; die Einschränkung|constraint ; worum es geht|what is at stake ; zum Ziel führen|to succeed, to lead to a result ; differenzieren|to qualify (a statement) ; berücksichtigen|to take into account
I:[Obwohl] es spät ist, mache ich weiter.|Although it’s late, I’m carrying on.
H:Ich wiederhole es, [damit] Sie es verstehen.|I’m repeating so that you understand.
L:Gehen wir, [bevor] es regnet.|Let’s leave before it rains.
K:Ich gehe hin, es sei [denn], du brauchst mich.|I’ll go, unless you need me.
C:Rühren Sie, [bis] die Soße dick wird.|Stir until the sauce thickens.
P:Man muss das Budget [berücksichtigen].|The budget must be taken into account.
R:Das stimmt; man sollte [jedoch] differenzieren.|That’s true; it should be qualified, however.
T:Ich habe zugesagt, unter der [Bedingung], dass ich frei bleibe.|I accepted, provided that I’m left free.
G:[Egal], was du sagst, ich behalte mein Rezept.|Whatever you say, I’m keeping my recipe.
Z:Er ist gegangen, [ohne] dass ich es gemerkt habe.|He left without my noticing.
> H:Bleiben Sie bei Ihrem Projekt?|Ja, obwohl die Zeit knapp ist.
> L:Fahren wir jetzt los?|Ja, bevor es dunkel wird.
@ Hätte ich doch …|Express regret and blame
? Unreal past: **hätte** or **wäre** + participle: {Wenn ich das **gewusst hätte**, **wäre** ich **geblieben**}.|I should have, you could have: **hätte** + verb + **sollen** or **können** at the very end: {Ich hätte auf dich **hören sollen**}.
= das Bedauern|regret ; der Vorwurf|reproach, criticism ; die Gelegenheit|opportunity ; verpassen|to miss, to botch ; übel nehmen|to hold it against ; macht nichts|never mind ; aus Mangel an|for lack of ; vorhersehen|to foresee, to plan ; nachgeben|to give in ; Verantwortung übernehmen|to accept responsibility
K:Ich hätte auf dich hören [sollen].|I should have listened to you.
L:Du hättest mich warnen [können]!|You could have warned me!
T:Wenn ich das [gewusst] hätte, wäre ich geblieben.|If I had known, I would have stayed.
P:Ich nehme es dir nicht [übel].|I don’t hold it against you.
I:Wir haben eine tolle [Gelegenheit] verpasst.|We missed a great opportunity.
R:Wenn du gekommen wärst, [hättest] du gelacht.|If you had come, you would have laughed.
C:Aus Mangel an [Zeit] habe ich alles vereinfacht.|For lack of time, I simplified everything.
H:Er will nicht zu seinen [Fehlern] stehen.|He refuses to own up to his mistakes.
G:Wir hätten [reservieren] sollen.|We should have booked.
Z:Am Ende habe ich [nachgegeben].|I ended up giving in.
> L:Bereust du deine Entscheidung?|Ja, ich hätte warten sollen.
> G:Bist du mir böse?|Nein, das kann jedem passieren.
@ Überzeugen|Build an argument
? Structure: **zunächst**, **außerdem**, **darüber hinaus**, **zwar … aber**, **insgesamt**.|**Nicht nur … sondern auch** not only … but also. **Was mich betrifft** as for me.
= das Argument|argument (reasoning) ; der Beweis|proof|🔬 ; zwar|admittedly ; darüber hinaus|moreover ; außerdem|furthermore ; was … betrifft|as for ; infrage stellen|to call into question ; das Vorurteil|prejudice ; betonen|to emphasise|🖍️ ; die Hypothese|hypothesis
H:Es ist [zwar] teuer, aber es hält lange.|Admittedly it’s expensive, but it lasts.
I:Diesen Punkt möchte ich [betonen].|I want to emphasise this point.
L:Das ist nicht nur falsch, [sondern] auch gefährlich.|Not only is it false, it’s dangerous.
K:Ihr [Argument] überzeugt mich nicht.|Your argument doesn’t convince me.
P:Was mich [betrifft], ich bleibe skeptisch.|As for me, I remain sceptical.
C:Wir müssen unsere Gewohnheiten [infrage] stellen.|We must question our habits.
R:Das ist nur ein altes [Vorurteil].|It’s only an old prejudice.
T:[Insgesamt] hat jeder ein bisschen recht.|All in all, everyone is partly right.
G:Sie haben überhaupt keinen [Beweis]!|You have no proof!
Z:Nehmen wir ein konkretes [Beispiel].|Let’s take a concrete example.
> P:Ihr Projekt kostet zu viel.|Das stimmt zwar, aber es lohnt sich bald.
> K:Wie können Sie da so sicher sein?|Eine neue Studie beweist es.
@ Die Arbeitswelt|Handle work conflicts
? Written German likes nouns: **der Anstieg der Preise** rather than die Preise steigen; **die Ablehnung des Chefs** rather than der Chef lehnt ab.|**Es stellt sich heraus, dass** it turns out that. **Sollen**: {Ich **soll** heute fertig werden}. I’m supposed to.
= der Konflikt|conflict|⚔️ ; verhandeln|to negotiate|🤝 ; entlassen|to lay off ; kündigen|to resign ; die Gewerkschaft|trade union ; der Anstieg|rise|📈 ; der Rückgang|fall|📉 ; sollen|to be supposed to ; die Frist|deadline, time allowed|⌛ ; überarbeitet|overworked|🥵
K:Ich habe beschlossen zu [kündigen].|I have decided to resign.
H:Die Gewerkschaften [verhandeln] mit der Leitung.|The unions are negotiating with management.
L:Sie sind [überarbeitet], machen Sie eine Pause.|You are overworked, stop.
P:Ich [soll] heute Abend fertig werden.|I’m supposed to finish this evening.
I:Die [Frist] ist nicht einzuhalten.|The deadline is impossible to meet.
C:Der [Anstieg] der Preise macht meinen Kunden Sorgen.|The rise in prices worries my customers.
G:Man hat mich wie einen Anfänger [behandelt].|I was treated like a beginner.
T:Die Firma hat die Hälfte der Leute [entlassen].|The company laid off half the staff.
R:Es stellt sich [heraus], dass sie recht hatte.|It turns out that she was right.
Z:Homeoffice hat seine [Grenzen].|Working from home has its limits.
> L:Warum kündigen Sie?|Die Arbeitsbedingungen sind schlechter geworden.
> P:Wann musst du den Bericht abgeben?|Ich soll ihn morgen abgeben.
@ Redewendungen|Sound natural with idioms
? Idioms rarely translate word for word. **Ich verstehe nur Bahnhof** (I only understand train station) means it’s all Greek to me.|Learn them whole, with a situation.
= jemanden versetzen|to stand someone up|💔 ; einen Kater haben|to have a hangover|🐈 ; nur Bahnhof verstehen|to understand nothing|🚉 ; ein Vermögen kosten|to cost a fortune|💰 ; die Daumen drücken|to keep one’s fingers crossed|👍 ; keinen Bock haben|to not feel like doing it|🐐 ; aus einer Mücke einen Elefanten machen|to make a mountain out of a molehill|🐘 ; es regnet in Strömen|it’s pouring|🌧️ ; von heute auf morgen|overnight ; die Katze aus dem Sack lassen|to let the cat out of the bag
T:Sie hat mich [versetzt]!|She stood me up!
R:Ich verstehe nur [Bahnhof].|It’s all Greek to me.
P:Dieses Auto kostet ein [Vermögen].|This car costs a fortune.
N:Ich habe keinen [Bock] aufzuräumen.|I can’t be bothered to tidy up.
M:Wer hat eine [Katze] in einen Sack gesteckt? Unerhört!|Who put a cat in a bag? Outrageous!
L:Er ist in [Ohnmacht] gefallen.|He fainted.
G:Mach aus einer Mücke keinen [Elefanten].|Don’t make a mountain out of a molehill.
K:Es regnet in [Strömen], bleiben wir hier.|It’s pouring, let’s stay here.
Z:Wer hat die Katze aus dem [Sack] gelassen?|Who let the cat out of the bag?
I:Er hat von heute auf [morgen] alles verlassen.|He left everything overnight.
> K:Kommst du mit joggen?|Nein, ich habe keinen Bock.
> Z:Morgen habe ich meine Prüfung.|Ich drücke dir die Daumen!
@ Zusammen leben|Discuss society
? Impersonal statements suit serious topics: **es ist bedauerlich, dass**, **es ist entscheidend, dass** …|**Zumal** all the more so because. **Umso** + -er: umso wichtiger, all the more important. **Genauso wie** just as much as.
= die Gesellschaft|society ; die Gleichheit|equality|🟰 ; das Recht|right ; das Gesetz|law|⚖️ ; die Armut|poverty ; der Freiwillige|volunteer|🙋 ; die Aufnahme|welcome, reception ; die Ungleichheit|inequality ; sich engagieren|to commit oneself ; die Solidarität|solidarity
R:Der [Umgang] mit Fremden sagt alles über ein Land.|How it treats strangers says everything about a country.
L:Der Zugang zu Medizin ist ein [Recht].|Access to healthcare is a right.
K:Ich arbeite [ehrenamtlich] in einem Verein.|I am a volunteer in an association.
I:Die [Ungleichheit] nimmt zu.|Inequality is growing.
H:Dieses [Gesetz] wurde nur knapp angenommen.|This law was only just passed.
C:Es ist entscheidend, dass jeder zu essen [hat].|It’s essential that everyone has food.
G:[Solidarität] beginnt beim Nachbarn.|Solidarity starts next door.
T:Das ist ungerecht, [zumal] nichts erklärt wurde.|It’s unfair, all the more so because nothing was explained.
P:Junge Leute [engagieren] sich mehr, als man denkt.|Young people are more committed than we think.
Z:Warum sollten Mädchen [weniger] verdienen?|Why should girls earn less?
> K:Warum arbeitest du ehrenamtlich?|Weil ich etwas Nützliches tun möchte.
> H:Was halten Sie von diesem Gesetz?|Es geht in die richtige Richtung, aber es reicht nicht.
## story|Das Abendessen der Meinungen
C|Essen ist fertig! Heute Abend gilt eine Regel: keine Politik.|Dinner’s ready! I have one rule tonight: no politics.
H|Sehr gut. Reden wir also über die Schule.|Very well. Let’s talk about school, then.
L|Schule ist Politik, Hugo.|School is politics, Hugo.
P|Was mich betrifft, ich würde lieber über den Auflauf reden.|As for me, I’d rather talk about the gratin.
?|Wie lautet Amaras Regel?|nicht über Politik reden|nicht über das Essen reden|pünktlich kommen
H|Obwohl ich Ihre Meinung respektiere, Frau Doktor, sind Hausaufgaben unverzichtbar.|Although I respect your opinion, doctor, homework is essential.
L|Das mag sein, aber überarbeitete Kinder lernen nichts.|Admittedly, but overworked children learn nothing.
Z|Ich möchte betonen, dass uns niemand nach unserer Meinung gefragt hat.|I’d like to point out that nobody asked for our opinion.
N|Wenn man mich gefragt hätte, hätte ich den Montag abgeschafft.|If I’d been asked, I would have abolished Mondays.
?|Was wirft Zoe den Erwachsenen vor?|die Kinder nicht zu fragen|zu schnell zu essen|den Montag abzuschaffen
C|Der Auflauf wird kalt, während ihr euch streitet.|The gratin is getting cold while you argue.
R|In meinem Dorf haben wir zuerst gegessen. Danach waren wir uns immer einig.|In my village, we ate first. Afterwards we always agreed.
H|Es stellt sich heraus, dass dieser Auflauf … ein bemerkenswertes Argument ist.|It turns out that this gratin is… a remarkable argument.
?|Was ist Rosas Botschaft?|esst zuerst, dann seid ihr euch einig|esst niemals zusammen|beim Essen ist Streit nutzlos
## story2|Das verpasste Konzert
T|An jenem Abend hätte ich berühmt werden können.|That evening, I could have become famous.
I|Was ist passiert?|What happened?
T|Ein Produzent wartete in einem Café auf mich. Ich habe ihn versetzt, ohne es zu wollen.|A producer was waiting for me in a café. I stood him up, without meaning to.
I|Wie kann man so eine Verabredung vergessen?|How can anyone forget a meeting like that?
?|Wer wartete auf Theo?|ein Produzent|eine Freundin|ein Lehrer
T|Ich habe sie nicht vergessen. Unterwegs traf ich eine alte Dame, die ihren Bus verpasst hatte.|I didn’t forget it. On the way, I came across an old lady who had missed her bus.
T|Es regnete in Strömen. Ich habe sie begleitet, bis sie zu Hause war.|It was pouring. I walked with her until she was home.
I|Bereust du es?|Do you regret it?
T|Wenn ich noch einmal wählen könnte, würde ich genau dasselbe tun.|If I had to do it again, I would do exactly the same thing.
?|Warum hat Theo die Verabredung verpasst?|er hat einer alten Dame geholfen|er ist eingeschlafen|er hat die Adresse verloren
R|Hat er dir nicht erzählt, wie es weiterging? Die alte Dame war ich.|Didn’t he tell you the rest? The old lady was me.
R|Und seitdem isst er jeden Sonntag bei mir. Das ist besser als Ruhm.|And since then, he has eaten at my place every Sunday. It’s better than fame.
?|Was hat Theo an jenem Abend gewonnen?|eine Freundschaft|einen Vertrag|einen Regenschirm
## radio|Von Angesicht zu Angesicht
I|Unser Thema: Sollte die Arbeit immer an erster Stelle stehen?|Our topic: should work come before everything?
P|Das habe ich lange geglaubt. Zehn Jahre lang kam ich spät nach Hause, weil ich nicht Nein sagen konnte.|I long believed so. I came home late for ten years, for want of knowing how to say no.
?|Warum kam Paul spät nach Hause?|er konnte nicht Nein sagen|er wohnte weit weg|er mochte die Nacht
P|Eines Abends fragte mich mein Sohn, ob ich im Büro wohne. Das hat alles infrage gestellt.|One evening, my son asked me whether I lived at the office. That called everything into question.
?|Was hat ihn verändert?|eine Frage seines Sohnes|ein Brief seines Chefs|eine Krankheit
K|Bei meiner Generation ist es umgekehrt. Man wirft uns vor, zu wenig zu tun, obwohl wir erschöpft sind.|For my generation, it’s the opposite. We are blamed for not doing enough, although we are exhausted.
I|Vielleicht sollten wir aufhören, die Generationen gegeneinander auszuspielen.|Perhaps we should stop setting generations against each other.
?|Was ist Ines’ Fazit?|man sollte die Generationen nicht gegeneinander ausspielen|junge Leute arbeiten zu wenig|die Arbeit kommt immer zuerst`,
`# konstanz|Konstanz|B2|Style, irony and big ideas
@ Ein formeller Brief|Write formally
? Open with **Sehr geehrte Damen und Herren,** and close with **Mit freundlichen Grüßen**.|After the opening comma, go on with a small letter.|Useful links: **bezüglich** regarding, **im Anhang** attached, **im Anschluss an** following.
= anbei|attached|📎 ; bezüglich|regarding ; bitten um|to request ; die Bewerbung|application|📨 ; in Erwartung|while awaiting ; das Schreiben|letter, mail|✉️ ; profitieren von|to benefit from ; wir bitten Sie|we ask you (formal) ; die Verpflichtung|commitment ; Näheres|further details
I:Im [Anschluss] an unser Gespräch sende ich Ihnen meine Unterlagen.|Further to our conversation, I am sending you my file.
K:Hiermit [bitte] ich Sie um einen Termin.|I hereby ask you for an appointment.
H:[Anbei] finden Sie meinen Lebenslauf.|Please find attached my CV.
L:Ich freue mich auf Ihre [Antwort] und stehe Ihnen gern zur Verfügung.|I look forward to your reply and remain at your disposal.
P:Was die [Zahlung] betrifft, ist alles erledigt.|As regards the payment, everything is settled.
C:Für eine schnelle Antwort wäre ich Ihnen [dankbar].|I would be grateful for a prompt reply.
R:Ihr [Schreiben] vom dritten März habe ich erhalten.|I have received your letter of the third of March.
I:Ich würde gern [mehr] darüber erfahren.|I would like to know more.
T:Wir [bedauern], Ihnen mitteilen zu müssen, dass das Konzert ausfällt.|We regret to inform you that the concert is cancelled.
H:Mit freundlichen [Grüßen], Ihr Hugo Weber|Yours faithfully, Hugo Weber
> H:Wie beende ich diesen Brief?|Mit freundlichen Grüßen.
> K:Haben Sie meine Unterlagen erhalten?|Ja, wir prüfen sie sorgfältig.
@ Bis dahin bin ich fertig|Look back from the future
? For what will be done before a point in the future, everyday German uses the **Perfekt**: {Bis Freitag **habe** ich alles **erledigt**}.|In careful style: **werden** + participle + haben or sein: {Bis dahin **wird** sich alles **geändert haben**}.|**Sobald** as soon as, **wenn … erst einmal** once.
= bis dahin|by then ; wenn … erst einmal|once ; die Etappe|stage, step|🪜 ; vollbringen|to accomplish|🏅 ; das Ziel|goal|🎯 ; die Rente|retirement|🏖️ ; überschreiten|to cross, to get past ; sobald|as soon as ; langfristig|in the long term ; die Bilanz|assessment, review|📊
K:Wenn du nach Hause kommst, bin ich schon [fertig].|When you come home, I will have finished.
L:Bis [dahin] wird sich alles geändert haben.|By then, everything will have changed.
P:Wenn du erst [einmal] gegessen hast, geht es dir besser.|Once you have eaten, you will feel better.
Z:In zehn Jahren werde ich alle Kontinente [besucht] haben.|In ten years, I will have visited every continent.
R:[Sobald] wir weg sind, wird es regnen.|As soon as we have left, it will rain.
I:Man muss sich realistische [Ziele] setzen.|You have to set yourself realistic goals.
G:Wenn ich in [Rente] bin, schlafe ich morgens aus.|When I retire, I’ll sleep in the mornings.
H:Ziehen wir [Bilanz] für dieses Jahr.|Let’s take stock of the year.
C:Wir haben eine wichtige [Etappe] geschafft.|We have passed an important milestone.
T:Morgen wirst du diese Geschichte [vergessen] haben.|You will have forgotten this story tomorrow.
> P:Wann bist du fertig?|Bis Freitag habe ich alles erledigt.
> H:Wo sehen Sie sich in fünf Jahren?|Bis dahin habe ich meine eigene Praxis eröffnet.
@ Die Kunst der Nuance|Say it with subtlety
? Tiny words change the tone: **doch** softens or insists (Komm **doch**!), **ja** says we both know it (Das ist **ja** toll!), **halt** shrugs (Das ist **halt** so), **mal** makes it casual (Schau **mal**).|Understatement is praise too: **nicht schlecht**, **gar nicht dumm**.
= subtil|subtle ; die Ironie|irony|😏 ; die Anspielung|insinuation ; offen|frank ; ungeschickt|clumsy|🤕 ; das Missverständnis|misunderstanding ; unter dem Vorwand|on the pretext that ; gewissermaßen|in a way ; oder sogar|or even ; beleidigen|to offend|😤
I:Das ist gar nicht [schlecht]!|It’s really quite good!
T:Er ist nicht [ohne] Talent.|He is not without talent.
K:Ich habe [nur] fünf Minuten.|I only have five minutes.
L:Das ist ein einfaches [Missverständnis].|It’s a simple misunderstanding.
R:Du hast ihn mit deiner Bemerkung [beleidigt].|You offended him with your remark.
H:Ihre Arbeit ist, sagen wir [mal], originell.|Your paper is, let’s say, original.
C:Es ist schwierig, wenn nicht [sogar] unmöglich.|It’s difficult, or even impossible.
G:Ich bin ganz [ehrlich]: Das ist misslungen.|I’ll be frank: it’s a failure.
P:Es hätte nicht [klarer] sein können.|It couldn’t have been clearer.
Z:Er kam nicht, unter dem [Vorwand], dass es regnete.|He didn’t come on the pretext that it was raining.
> T:Na, wie ist mein Lied?|Es ist nicht ohne Charme.
> C:Bist du böse?|Nein, das war ein Missverständnis.
@ Wissenschaft und Zukunft|Debate science and progress
? To pass on what others claim, use **sollen**: {Der Roboter **soll** allein lernen können}. He is said to.|News writing uses the **Konjunktiv I**: {Der Forscher sagt, die Methode **sei** sicher, man **habe** sie getestet}.
= der Forscher|researcher|🧑‍🔬 ; die Entdeckung|discovery|🔭 ; die künstliche Intelligenz|artificial intelligence|🤖 ; der Fortschritt|progress ; die Daten|data|💾 ; ersetzen|to replace ; die Behandlung|treatment|💉 ; vorsichtig|careful, cautious ; die Folge|consequence ; in Zukunft|in future
H:[Forscher] haben eine große Entdeckung gemacht.|Researchers have made a major discovery.
K:Dieser Roboter [soll] allein lernen können.|This robot is reportedly able to learn on its own.
L:Die neue [Behandlung] bringt gute Ergebnisse.|The new treatment is giving good results.
I:Es [kann] sein, dass wir uns irren.|It may be that we are wrong.
P:Sind unsere [Daten] wirklich geschützt?|Is our data really protected?
G:Keine Maschine wird meine Hände [ersetzen].|No machine will replace my hands.
R:[Fortschritt] macht die Menschen nicht immer glücklich.|Progress doesn’t always make people happy.
Z:In [Zukunft] leben wir vielleicht auf dem Mars.|In future, we may live on Mars.
C:Seien wir [vorsichtig], bevor wir urteilen.|Let’s be cautious before drawing conclusions.
T:Kann eine Maschine Musik [fühlen]?|Can a machine feel music?
> G:Werden Roboter eines Tages Brot backen?|Das kann sein, aber etwas wird fehlen.
> L:Was sagen die Forscher?|Die Behandlung sei wirksam.
@ Porträts|Paint a person in words
? Endings tell you who is who: {**ein großer** Mann}, {**eine große** Frau}, **ein großes** Kind; with der, die, das it’s simply **-e**: {der große Mann}.|German builds words for people: **hilfsbereit** ready to help, **warmherzig** warm-hearted, **dickköpfig** thick-headed, stubborn.
= der Charakter|personality ; stur|stubborn|🐴 ; großzügig|generous|💝 ; liebenswert|endearing ; das Auftreten|look, bearing ; schlau|cunning|🦊 ; sich hüten vor|to be wary of ; die Schwäche|flaw ; die Stärke|quality ; ähneln|to look like|👯
R:Er war ein [großer] Mann, in jeder Hinsicht.|He was a great man, in every sense.
C:Sie ist [stur] wie ein Esel.|She is as stubborn as a mule.
I:Er versteckt seine Schüchternheit [hinter] Humor.|He hides his shyness behind humour.
L:Zoe [ähnelt] ihrer Großmutter immer mehr.|Zoe looks more and more like her grandmother.
K:Mein [ehemaliger] Chef hat mir alles beigebracht.|My former boss taught me everything.
G:Hinter seiner rauen Art ist er sehr [großzügig].|Beneath his gruff look, he is very generous.
H:[Hüten] Sie sich vor zu höflichen Leuten.|Be wary of people who are too polite.
P:Er ist jemand, auf den man sich [verlassen] kann.|He is someone you can count on.
T:Sie hat das [Auftreten] einer Königin.|She has the bearing of a queen.
Z:Schnurri ist [schlau] wie ein Fuchs.|Schnurri is as cunning as a fox.
> P:Wie würdest du Gustav beschreiben?|Rau, aber unglaublich großzügig.
> K:Kann man ihm vertrauen?|Ja, auf ihn kann man sich verlassen.
@ Das Ende der Reise|Say goodbye in style
? Books tell stories in the **Präteritum**: {Der Zug **kam** an}, sie **nahm** seine Hand, {es **war einmal** …}|**Je … desto** the more … the more: {**Je** älter ich werde, **desto** mehr lache ich}.|**Im Laufe** + Genitiv: {im Laufe **der Zeit**}.
= der Abschied|farewell|👋 ; im Laufe|over the course of ; je … desto|the more … the more ; der Weg|way, path|🛤️ ; durchqueren|to travel through ; wehmütig|nostalgic ; der Wendepunkt|turning point|↪️ ; für immer|forever ; sich erinnern|to remember ; wie es weitergeht|what comes next
R:Je älter ich werde, [desto] mehr lache ich.|As I grow older, I laugh more.
I:Was für einen langen [Weg] wir gegangen sind!|What a long way we have come!
H:Es war [einmal] eine Katze, die von Zügen träumte.|Once upon a time there was a cat who dreamed of trains.
T:Der Zug [kam] im Morgengrauen an.|The train arrived at dawn.
K:Daran werde ich mich mein Leben lang [erinnern].|I will remember it all my life.
L:Diese Reise war ein [Wendepunkt].|This trip was a turning point.
G:Man sagt nicht [Lebewohl], man sagt bis bald.|We don’t say farewell, we say see you soon.
C:Ihr werdet uns [fehlen].|We are going to miss you.
P:Im [Laufe] der Monate haben Sie Ihre Stimme gefunden.|Over the months, you have found your voice.
M:Wie es [weitergeht]? Das liegt bei Ihnen.|What comes next? That belongs to you.
> C:Gehen Sie schon?|Ja, aber wir sehen uns wieder.
> M:Bereit für das nächste Abenteuer?|Mehr denn je!
## story|Die Brotmaschine
H|Gustav, haben Sie den Artikel gelesen? Eine Maschine soll so gutes Brot backen wie Sie.|Gustav, have you read the article? A machine is said to make bread as good as yours.
G|Eine Maschine … Tut ihr um fünf Uhr morgens der Rücken weh?|A machine… Does its back ache at five in the morning?
H|Eben nicht. Genau darum geht es ja.|Precisely not. That’s the whole point.
?|Was steht in dem Artikel?|eine Maschine soll genauso gutes Brot backen|Brot soll teurer werden|Gustav soll in Rente gehen
G|Na schön. Machen wir einen Wettbewerb. Soll sie nur kommen!|Very well. Let’s hold a contest. Let it come!
C|Ich habe beide mit geschlossenen Augen probiert. Das eine ist perfekt.|I tasted both, with my eyes closed. One is perfect.
G|Und das andere?|And the other?
C|Das andere ist ein bisschen verbrannt, ein bisschen schief … und ich will mehr davon.|The other is a little burnt, a little crooked… and I want more.
?|Welches Brot mag Amara lieber?|das unperfekte Brot|das perfekte Brot|keins von beiden
H|Vielleicht fehlt der Perfektion der Geschmack.|It may be that perfection lacks flavour.
G|Diesen Satz hätten Sie in Ihren Roman schreiben sollen.|There’s a sentence you should have put in your novel.
H|Sie haben ihn also gelesen!|So you have read it!
G|Ich bin auf der zweiten Seite. Seit März.|I’m on page two. Since March.
?|Wie weit ist Gustav mit dem Roman?|auf der zweiten Seite|am Ende|er hat ihn nicht geöffnet
## story2|Der letzte Bahnsteig
M|Meine Damen und Herren, wir erreichen in Kürze den Bahnhof Konstanz.|Ladies and gentlemen, our train is arriving at Konstanz station.
I|Schon? Mir kommt es vor, als wären wir gestern losgefahren.|Already? I feel as if we left yesterday.
K|Und doch, was für ein langer Weg. Am Anfang konnte ich nicht einmal einen Kaffee bestellen.|And yet, what a long way we’ve come. At the start, I couldn’t even order a coffee.
?|Was konnte Malik am Anfang nicht?|einen Kaffee bestellen|mit dem Zug fahren|singen
R|Und ich habe einen Brief, einen Freund und den Geschmack von warmem Brot wiedergefunden.|As for me, I found a letter, a friend, and the taste of warm bread again.
Z|Ich habe gelernt, dass sich Erwachsene oft irren.|I learned that adults are often wrong.
L|Und was hast du ihnen geantwortet?|And what did you answer them?
Z|Nichts. Ich lasse sie Fortschritte machen.|Nothing. I’m letting them make progress.
?|Was hat Zoe gelernt?|dass sich Erwachsene oft irren|dass Züge langsam sind|dass man immer antworten muss
M|Gut. Es bleibt nur noch eine Frage. Wo ist meine Brezel geblieben?|Good. Only one question remains. Where has my pretzel gone?
N|Welche Brezel?|What pretzel?
M|Endlich! Jemand hat meinen Unterricht verstanden.|At last! Somebody has understood my lessons.
?|Wer hat die Brezel genommen?|Nino|Gustav|niemand
## radio|Die letzte Sendung
M|Liebe Hörerinnen und Hörer, das ist meine letzte Sendung in dieser Saison.|Dear listeners, this is my last programme of the season.
M|Man hat mich oft gefragt, warum eine Katze einen Zug leitet.|I have often been asked why a cat was running a train.
?|Was wurde Schnurri oft gefragt?|warum er einen Zug leitet|warum er einen Hut trägt|warum er schläft
M|Die Wahrheit ist: Ich war in einem Waggon eingeschlafen, und niemand hat sich getraut, mich zu wecken.|The truth is that I had fallen asleep in a carriage, and nobody dared to wake me.
?|Wie hat alles angefangen?|er war in einem Waggon eingeschlafen|er hatte eine Fahrkarte gekauft|er hatte eine Prüfung bestanden
M|Manchmal muss man eben in den falschen Zug steigen, um am richtigen Ort anzukommen.|Which goes to show that sometimes you only need to board the wrong train to reach the right place.
M|Sprechen Sie weiter, machen Sie Fehler und fangen Sie neu an. Bis ganz bald!|Keep speaking, making mistakes and starting again. See you very soon!
?|Was ist sein letzter Rat?|trotz der Fehler weitermachen|nie mit dem Zug fahren|mehr schlafen`
] };
