/* אי המילים – משחק משפטים (אב טיפוס, רק באי של תותי) */
(function(){
const SETS={s:{dir:'ss',stories:[{"t": "שׁוּקִי וְאִישׁ הַשֶּׁלֶג", "cover": 5, "s": ["בַּבֹּקֶר שׁוּקִי רָאָה שֶׁיָּרַד שֶׁלֶג.", "שׁוּקִי לָבַשׁ מְעִיל וְיָצָא לַשֶּׁלֶג.", "הוּא גִּלְגֵּל שְׁלוֹשָׁה כַּדּוּרִים.", "וּבָנָה אִישׁ שֶׁלֶג גָּדוֹל.", "כְּשֶׁסִּיֵּם, שׁוּקִי נָתַן לוֹ אֶת הַצָּעִיף שֶׁלּוֹ."]}, {"t": "שׁוּקִי וְהַשְּׁזִיפִים", "cover": 10, "s": ["שׁוּקִי קָנָה שְׁזִיפִים בַּשּׁוּק.", "שְׁלוֹשָׁה שְׁזִיפִים נָפְלוּ וְהִתְגַּלְגְּלוּ.", "שׁוּקִי רָץ אַחֲרֵיהֶם בַּשְּׁבִיל.", "שָׁכֵן נֶחְמָד עָזַר לְשׁוּקִי לֶאֱסֹף.", "שְׁנֵיהֶם יָשְׁבוּ וְאָכְלוּ שְׁזִיפִים."]}, {"t": "שׁוּקִי בַּמַּגְלֵשָׁה", "cover": 15, "s": ["שׁוּקִי רָץ לַמַּגְלֵשָׁה שֶׁבַּמִּגְרָשׁ.", "שָׁפָן בַּיְשָׁן עָמַד שָׁם וּפָחַד.", "שׁוּקִי לָחַשׁ לוֹ שֶׁזֶּה כֵּיף.", "שְׁנֵיהֶם טִפְּסוּ בַּשְּׁלַבִּים עַד לְמַעְלָה.", "הַשָּׁפָן גָּלַשׁ וְצָחַק: \"שׁוּב!\""]}, {"t": "יוֹם הַהֻלֶּדֶת שֶׁל שׁוּקִי", "cover": 20, "s": ["שׁוּקִי אָפָה עוּגַת שׁוֹקוֹלָד.", "הוּא עָרַךְ שֻׁלְחָן לְשִׁשָּׁה חֲבֵרִים.", "הַשָּׁעָה עָבְרָה וְאִישׁ לֹא הִגִּיעַ.", "פִּתְאוֹם שׁוּקִי שָׁמַע רַעַשׁ מֵהַשַּׁעַר.", "כָּל הַחֲבֵרִים שָׁרוּ לְשׁוּקִי שִׁיר."]}]},r:{dir:'rr',stories:[{"t": "הַמָּרָק שֶׁל רוֹמִי", "cover": 5, "s": ["לָאַרְיֵה הָיָה קַר מְאוֹד.", "רוֹמִי בִּשְּׁלָה לוֹ מְרַק יְרָקוֹת.", "הִיא שָׂמָה בַּסִּיר כְּרוּב וּבְּרוֹקוֹלִי.", "הַמָּרָק רָתַח וְהָרֵיחַ נֶהְדָּר.", "הָאַרְיֵה אָמַר: \"תּוֹדָה רַבָּה, רוֹמִי!\""]}, {"t": "רוֹמִי וְהָאַרְנָב", "cover": 10, "s": ["רוֹמִי אָרְזָה בַּתִּיק גֶּזֶר טָרִי.", "בַּדֶּרֶךְ הִיא פָּגְשָׁה אַרְנָב רָעֵב.", "רוֹמִי רָצְתָה לַעֲזֹר לוֹ.", "הִיא פָּרְסָה אֶת הַגֶּזֶר לִפְרוּסוֹת.", "הָאַרְנָב אָמַר: \"אֵיזוֹ חֲבֵרָה!\""]}, {"t": "רוֹמִי וְהַמִּטְרִיָּה", "cover": 15, "s": ["רוֹמִי יָצְאָה לְטַיֵּל עִם מִטְרִיָּה.", "הָרוּחַ נָשְׁבָה וְיָרַד גֶּשֶׁם.", "רוֹמִי רָאֲתָה פָּרָה רְטוּבָה.", "\"פָּרָה, בּוֹאִי אֵלַי!\" קָרְאָה רוֹמִי.", "הֵן חָזְרוּ יַחַד מִתַּחַת לַמִּטְרִיָּה."]}, {"t": "רוֹמִי וְהָאוֹצָר", "cover": 20, "s": ["רוֹמִי מָצְאָה מַפַּת אוֹצָר.", "הִיא טִפְּסָה מַהֵר עַל הָהָר.", "רוֹמִי חָפְרָה בּוֹר עָמֹק.", "בַּבּוֹר הִסְתַּתֵּר אַרְגָּז גָּדוֹל.", "רוֹמִי פָּתְחָה אוֹתוֹ: הָאוֹצָר בְּיָדֶיהָ!"]}]},u:{dir:'nn',stories:[{"t": "נִינָה וְהָאוֹפַנַּיִם", "cover": 5, "s": ["נִינָה קִבְּלָה אוֹפַנַּיִם בְּמַתָּנָה.", "בַּהַתְחָלָה נִינָה נָפְלָה שׁוּב וָשׁוּב.", "אַבָּא נָתַן לָהּ יָד וְחִיֵּךְ.", "נִינָה לֹא נִכְנְעָה וְנִסְּתָה עוֹד.", "בַּסּוֹף נִינָה רָכְבָה לְבַד עַד הַגִּנָּה!"]}, {"t": "נִינָה וְהַנֶּבֶט", "cover": 10, "s": ["נִינָה שָׁתְלָה זֶרַע קָטָן בַּגִּנָּה.", "נִינָה נָתְנָה לוֹ מַיִם כָּל בֹּקֶר.", "הִיא הִמְתִּינָה בְּסַבְלָנוּת.", "בֹּקֶר אֶחָד נִינָה רָאֲתָה נֶבֶט קָטָן.", "בַּסּוֹף צָמְחָה חַמָּנִיָּה עֲנָקִית!"]}, {"t": "נִינָה וְהַנַּקָּר", "cover": 15, "s": ["נִינָה נָחָה מִתַּחַת לָעֵץ.", "פִּתְאוֹם נַקָּר הִתְחִיל לְנַקֵּר.", "נִינָה הֵרִימָה עֵינַיִם וְהִסְתַּכְּלָה.", "הַנַּקָּר בָּנָה קֵן לַגּוֹזָלִים.", "נִינָה חִיְּכָה וְנָתְנָה לוֹ לְסַיֵּם."]}, {"t": "אָחוֹת נִפְלָאָה", "cover": 20, "s": ["לְנִינָה נוֹלַד אָח קָטָן.", "הַתִּינוֹק בָּכָה וְלֹא נִרְגַּע.", "נִינָה נִגְּנָה לוֹ נְעִימָה.", "הָעֵינַיִם הַקְּטַנּוֹת שֶׁלּוֹ נֶעֶצְמוּ לְאַט.", "אִמָּא אָמְרָה: \"נִינָה, אַתְּ אָחוֹת נִפְלָאָה!\""]}]},p:{dir:'pp',stories:[{"t": "פּוּפִּיק וְהַפָּאזֶל", "cover": 5, "s": ["פִּיל בָּנָה פָּאזֶל עַל הַשָּׁטִיחַ.", "פּוּפִּיק קָפַץ וְהַפָּאזֶל הִתְפַּזֵּר.", "פּוּפִּיק רָאָה שֶׁהַפִּיל עָצוּב.", "\"סְלִיחָה, פִּיל,\" אָמַר פּוּפִּיק בְּשֶׁקֶט.", "הַפִּיל שָׂמַח, וְהֵם הִשְׁלִימוּ אֶת הַפָּאזֶל."]}, {"t": "פּוּפִּיק וְהַפּוֹנִי", "cover": 10, "s": ["פּוּפִּיק פָּגַשׁ פּוֹנִי קָטָן בַּפַּרְדֵּס.", "הַפּוֹנִי רָצָה תַּפּוּחַ, וְלֹא הִגִּיעַ.", "פּוּפִּיק טִפֵּס וְקָטַף לוֹ תַּפּוּחַ.", "הַפּוֹנִי אָכַל אֶת הַתַּפּוּחַ בְּתֵאָבוֹן.", "מֵאָז פּוּפִּיק וְהַפּוֹנִי חֲבֵרִים טוֹבִים."]}, {"t": "פּוּפִּיק וְהַפִּיצָה", "cover": 15, "s": ["פּוּפִּיק יָשַׁב בַּפַּארְק עִם פִּיצָה.", "הִיפּוֹפּוֹטָם רָעֵב הִסְתַּכֵּל עַל הַפִּיצָה.", "פּוּפִּיק חִלֵּק אֶת הַפִּיצָה שָׁוֶה בְּשָׁוֶה.", "הַהִיפּוֹפּוֹטָם הוֹצִיא תַּפּוּז מֵהַתִּיק.", "שְׁנֵיהֶם עָשׂוּ פִּיקְנִיק טָעִים בַּפַּארְק."]}, {"t": "פּוּפִּיק אֵצֶל הַסַּפָּר", "cover": 20, "s": ["פּוּפִּיק הָלַךְ לַסַּפָּר בַּפַּעַם הָרִאשׁוֹנָה.", "הוּא פָּחַד קְצָת מֵהַמִּסְפָּרַיִם.", "הַסַּפָּר סִפֵּר לוֹ סִפּוּר עַל פִּירָאט.", "פּוּפִּיק צָחַק, וְהַפַּחַד פָּשׁוּט נֶעְלַם.", "בַּסּוֹף הַסַּפָּר נָתַן לוֹ כּוֹבַע פִּירָאטִים!"]}]},m:{dir:'mm',stories:[{"t": "מִימִי לֹא מְפַחֶדֶת", "cover": 5, "s": ["מִימִי פָּחֲדָה לְהִכָּנֵס לַמַּיִם.", "אַבָּא שֶׁלָּהּ חִכָּה לָהּ בַּמַּיִם.", "קוֹדֶם הִיא הִכְנִיסָה רֶגֶל, לְאַט מְאוֹד.", "פִּתְאוֹם הִיא גִּלְּתָה שֶׁהַמַּיִם נְעִימִים.", "בַּסּוֹף מִימִי לֹא רָצְתָה לָצֵאת!"]}, {"t": "אֵיפֹה הַדֻּבִּי?", "cover": 10, "s": ["מִימִי חִפְּשָׂה אֶת הַדֻּבִּי שֶׁלָּהּ.", "מֵרֹב בָּלָגָן, הִיא לֹא מָצְאָה אוֹתוֹ.", "אָז מִימִי אָסְפָה אֶת הַצַּעֲצוּעִים.", "מִתַּחַת לַשְּׂמִיכָה הֵצִיץ הַדֻּבִּי!", "מִימִי חִבְּקָה אוֹתוֹ וְנִרְדְּמָה."]}, {"t": "מִימִי וְהַמָּנְגּוֹ", "cover": 15, "s": ["מִימִי קָטְפָה מָנְגּוֹ מָתוֹק.", "הַפִּיל הִסְתַּכֵּל עָלֶיהָ בְּעֵינַיִם עֲצוּבוֹת.", "גַּם הוּא מְאוֹד רָצָה לִטְעֹם.", "מִימִי חָתְכָה אֶת הַמָּנְגּוֹ בָּאֶמְצַע.", "יַחַד הֵם נֶהֱנוּ מִכָּל בִּיס."]}, {"t": "מַתָּנָה לְאִמָּא", "cover": 20, "s": ["לְאִמָּא הָיָה יוֹם הֻלֶּדֶת.", "מִימִי אָסְפָה צְדָפִים בַּחוֹף.", "הִיא הִדְבִּיקָה אוֹתָם עַל מִסְגֶּרֶת.", "בַּמִּסְגֶּרֶת הִיא שָׂמָה תְּמוּנָה.", "אִמָּא חִבְּקָה אוֹתָהּ מִכָּל הַלֵּב."]}]},t:{dir:'tt',stories:[
 {t:'תּוּתִי נוֹסַעַת לַטִּירָה',cover:2,s:['תּוּתִי אוֹרֶזֶת תַּרְמִיל.','תּוּתִי נוֹסַעַת בָּרַכֶּבֶת.','מֵהַחַלּוֹן תּוּתִי רוֹאָה תַּיִשׁ.','בַּדֶּרֶךְ תּוּתִי אוֹכֶלֶת תַּפּוּחַ.','תּוּתִי מַגִּיעָה לַטִּירָה.']},
 {t:'תּוּתִי בַּטִּירָה',cover:10,s:['לַטִּירָה יֵשׁ דֶּלֶת גְּדוֹלָה.','תּוּתִי פּוֹתַחַת אֶת הַדֶּלֶת.','בִּפְנִים יֵשׁ מֶלֶךְ עִם כֶּתֶר.','הַמֶּלֶךְ שָׂמֵחַ לִרְאוֹת אֶת תּוּתִי.','הַמֶּלֶךְ נוֹתֵן לְתוּתִי מַתָּנָה.']},
 {t:'יוֹם הוּלֶּדֶת לְסָבְתָא',cover:15,s:['לְסָבְתָא שֶׁל תּוּתִי יֵשׁ יוֹם הוּלֶּדֶת.','תּוּתִי כּוֹתֶבֶת לְסָבְתָא מִכְתָּב.','תּוּתִי עוֹטֶפֶת מַתָּנָה עִם סֶרֶט.','תּוּתִי מְתוֹפֶפֶת בַּתּוֹף.','בַּמַּתָּנָה יֵשׁ טַבַּעַת.']},
 {t:'תּוּתִי בַּצּוֹלֶלֶת',cover:18,s:['תּוּתִי נִכְנֶסֶת לַצּוֹלֶלֶת.','הַצּוֹלֶלֶת יוֹרֶדֶת לְמַטָּה.','תּוּתִי רוֹאָה תְּמָנוּן.','תּוּתִי רוֹאָה גַּם לִוְיָתָן.','הַצּוֹלֶלֶת חוֹזֶרֶת, וְתוּתִי אוֹמֶרֶת לְהִתְרָאוֹת.']}
]},
 b:{dir:'bb',stories:[{"t": "בּוֹבִּי אוֹפֶה עוּגָה", "cover": 4, "s": ["בּוֹבִּי נִכְנָס לַמִּטְבָּח.", "בּוֹבִּי לוֹקֵחַ בֵּיצָה וְגַם בָּנָנָה.", "בּוֹבִּי מְעַרְבֵּב בַּקְּעָרָה.", "בּוֹבִּי אוֹפֶה עוּגַת בָּנָנָה.", "בּוֹבִּי מְבַקֵּשׁ: בּוֹאוּ לֶאֱכֹל!"]}, {"t": "בּוֹבִּי בַּבְּרֵכָה", "cover": 10, "s": ["בּוֹבִּי הוֹלֵךְ לַבְּרֵכָה.", "בּוֹבִּי לוֹקֵחַ בָּלוֹן גָּדוֹל.", "בַּבְּרֵכָה שׂוֹחֶה בַּרְוָז.", "בּוֹבִּי וְהַבַּרְוָז מְשַׂחֲקִים בַּבָּלוֹן.", "בּוֹבִּי קוֹפֵץ לַמַּיִם: בּוּם!"]}, {"t": "אֵיפֹה הַדֻּבִּי?", "cover": 14, "s": ["בּוֹבִּי מְחַפֵּשׂ אֶת הַדֻּבִּי שֶׁלּוֹ.", "הַדֻּבִּי לֹא בַּמִּטָּה.", "הַדֻּבִּי לֹא בָּאַמְבַּטְיָה.", "הִנֵּה הַדֻּבִּי, בָּאָרוֹן!", "בּוֹבִּי מְחַבֵּק אֶת הַדֻּבִּי."]}, {"t": "בּוֹבִּי בַּגִּנָּה", "cover": 19, "s": ["בּוֹבִּי יוֹצֵא לַגִּנָּה.", "בַּגִּנָּה יֵשׁ עֵץ עִם בַּלּוּטִים.", "בּוֹבִּי מוֹצֵא בַּלּוּט קָטָן עַל הָאֲדָמָה.", "בּוֹבִּי בּוֹנֶה בַּיִת קָטָן לַבַּלּוּט.", "עַכְשָׁו גַּם לַבַּלּוּט יֵשׁ בַּיִת!"]}]},
 j:{dir:'gg',stories:[{"t": "גּוֹל וְהַגָּמָל", "cover": 5, "s": ["גּוֹל טִפֵּס עַל גִּבְעָה גְּבוֹהָה.", "לְמַטָּה הוּא רָאָה גָּמָל גָּדוֹל.", "הַגָּמָל הָיָה רָעֵב, הוּא רָצָה גֶּזֶר.", "גּוֹל הֵבִיא לַגָּמָל שַׂק שֶׁל גְּזָרִים.", "הַגָּמָל אָכַל הַכֹּל, וְנָתַן לְגוֹל נְשִׁיקָה גְּדוֹלָה!"]}, {"t": "גּוֹל וְהַגְּלִידָה", "cover": 10, "s": ["גּוֹל הִגִּיעַ לְדוּכָן גְּלִידָה.", "גּוֹל בִּקֵּשׁ גְּלִידָה בְּגָבִיעַ.", "הַמּוֹכֵר שָׁאַל: \"גְּלִידָה קְטַנָּה אוֹ גְּדוֹלָה?\"", "גּוֹל אָמַר: \"גְּלִידָה גְּדוֹלָה!\"", "\"בְּבַקָּשָׁה, גּוֹל, גְּלִידָה גְּדוֹלָה וּטְעִימָה!\""]}, {"t": "גֶּשֶׁם עַל הַגַּג", "cover": 13, "s": ["עַל הַגַּג שֶׁל גּוֹל יָרַד גֶּשֶׁם.", "גּוֹל לָבַשׁ מְעִיל גֶּשֶׁם וּמַגָּפַיִם.", "גּוֹל קָפַץ וְדִלֵּג בַּשְּׁלוּלִיּוֹת.", "אוֹי! הַגַּרְבַּיִם שֶׁל גּוֹל נִרְטְבוּ!", "אָז גּוֹל תָּלָה אוֹתָן עַל הַגָּדֵר, כְּדֵי שֶׁיִּתְיַבְּשׁוּ."]}, {"t": "גּוֹל וְהַגְּדִי", "cover": 20, "s": ["גּוֹל שָׁמַע גְּדִי בּוֹכֶה עַל הַגִּבְעָה.", "הַגְּדִי אָמַר לְגוֹל: \"אֲנִי מְחַפֵּשׂ אֶת אִמָּא!\"", "גּוֹל נִגֵּן בַּגִּיטָרָה חָזָק חָזָק.", "אִמָּא שֶׁל הַגְּדִי שָׁמְעָה וְהִגִּיעָה.", "הַגְּדִי וְאִמָּא אָמְרוּ: \"תּוֹדָה, גּוֹל!\""]}]}, d:{dir:'dd',stories:[{"t": "דִּידִי וְהַפַּנְדָּה", "cover": 5, "s": ["דִּידִי עָפָה בְּיַעַר הַבַּמְבּוּק.", "פִּתְאוֹם דִּידִי רָאֲתָה פַּנְדָּה עֲצוּבָה.", "הַפַּנְדָּה יָשְׁבָה לְבַד עַל הַנַּדְנֵדָה.", "דִּידִי נִדְנְדָה אֶת הַפַּנְדָּה לְאַט לְאַט.", "מֵאָז הַפַּנְדָּה כְּבָר לֹא הָיְתָה לְבַד!"]}, {"t": "חֲבִילָה לְדִידִי", "cover": 10, "s": ["הַדַּוָּר דָּפַק בַּדֶּלֶת שֶׁל דִּידִי.", "הוּא הֵבִיא חֲבִילָה מֵהַדּוֹדָה שֶׁל דִּידִי.", "דִּידִי פָּתְחָה אֶת הַחֲבִילָה מַהֵר.", "בִּפְנִים הָיְתָה שִׂמְלָה אֲדֻמָּה עִם נְקֻדּוֹת.", "דִּידִי לָבְשָׁה אֶת הַשִּׂמְלָה וְרָקְדָה!"]}, {"t": "דִּידִי וְהַדֻּבְדְּבָנִים", "cover": 15, "s": ["דִּידִי רָצְתָה לֶאֱכֹל דֻּבְדְּבָנִים.", "הַדֻּבְדְּבָנִים הָיוּ גָּבוֹהַּ עַל הָעֵץ.", "הִיא עָפָה לְמַעְלָה וְקָטְפָה דֻּבְדְּבָן אָדֹם.", "הַדֻּבְדְּבָן הָיָה מָתוֹק מְאֹד מְאֹד.", "אָז הִיא קָטְפָה דְּלִי מָלֵא בְּדֻבְדְּבָנִים!"]}, {"t": "דִּידִי מְכִינָה דַּיְסָה", "cover": 20, "s": ["דִּידִי הֵכִינָה דַּיְסָה בַּסִּיר.", "הַדֹּב הֵרִיחַ אֶת הַדַּיְסָה וּבָא.", "דִּידִי גַּם שָׂמָה דְּבַשׁ בַּדַּיְסָה.", "הַדֹּב אָכַל עַד הַסּוֹף.", "וְאָז נִרְדַּם לְיַד דִּידִי."]}]}, v:{dir:'vv',stories:[{"t": "הַוֶּרֶד שֶׁל וִיקִי", "cover": 5, "s": ["וִיקִי שָׁתְלָה זֶרַע שֶׁל וֶרֶד.", "וִיקִי הִשְׁקְתָה אוֹתוֹ כָּל יוֹם בְּאַהֲבָה.", "אֲבָל הַוֶּרֶד עוֹד לֹא צָמַח.", "וִיקִי לֹא וִתְּרָה, וְחִכְּתָה בְּסַבְלָנוּת.", "יוֹם אֶחָד פָּרַח וֶרֶד וָרֹד וְיָפֶה!"]}, {"t": "וִיקִי וְהָאֲוָז", "cover": 10, "s": ["הָאֲוָז בָּנָה מִגְדָּל גָּבוֹהַּ מִקֻּבִּיּוֹת.", "וִיקִי רָצָה מַהֵר וְהִפִּילָה אֶת הַמִּגְדָּל.", "הָאֲוָז הָיָה עָצוּב מְאֹד.", "וִיקִי אָמְרָה: \"סְלִיחָה, אֲוָז! בּוֹא נִבְנֶה מִגְדָּל חָדָשׁ.\"", "וִיקִי וְהָאֲוָז בָּנוּ מִגְדָּל עוֹד יוֹתֵר גָּבוֹהַּ!"]}, {"t": "הַלְּבִיבוֹת שֶׁל וִיקִי", "cover": 15, "s": ["וִיקִי הֵכִינָה לְבִיבוֹת חַמּוֹת.", "וְהִזְמִינָה אֶת כָּל הַחֲבֵרִים.", "אֲבָל הָיוּ רַק מְעַט לְבִיבוֹת.", "וִיקִי חִלְּקָה כָּל לְבִיבָה לִשְׁנַיִם.", "כָּל חָבֵר קִבֵּל חֲצִי לְבִיבָה, וְכֻלָּם שָׂמְחוּ!"]}, {"t": "וִיקִי עוֹזֶרֶת לְסָבְתָא", "cover": 20, "s": ["סָבְתָא שֶׁל וִיקִי תָּלְתָה כְּבִיסָה.", "הַסַּל הָיָה כָּבֵד, וְסָבְתָא הִתְעַיְּפָה.", "וִיקִי אָמְרָה: \"סָבְתָא, אֲנִי אֶעֱזֹר לָךְ!\"", "וִיקִי תָּלְתָה אֶת כָּל הַכְּבִיסָה עַל הַחֶבֶל.", "סָבְתָא אָמְרָה: \"תּוֹדָה, וִיקִי!\""]}]},g:{dir:'zg',stories:[{"t": "זִיגִי וְהַפָּאזֶל", "cover": 5, "s": ["זִיגִי בָּנְתָה פָּאזֶל גָּדוֹל.", "הַזֶּבְּרָה שָׁאֲלָה: \"אֶפְשָׁר לְהִצְטָרֵף, זִיגִי?\"", "זִיגִי אָמְרָה: \"בֶּטַח! בּוֹאִי, זֶבְּרָה!\"", "זִיגִי וְהַזֶּבְּרָה חִפְּשׂוּ יַחַד אֶת הַחֲלָקִים.", "הַזֶּבְּרָה וְזִיגִי סִיְּמוּ לִבְנוֹת אֶת הַפָּאזֶל מַהֵר!"]}, {"t": "זִיגִי וְהַגּוֹזָל", "cover": 10, "s": ["גּוֹזָל קָטָן נָפַל מֵהָעֵץ שֶׁל זִיגִי.", "הַגּוֹזָל בָּכָה, וְזִיגִי שָׁמְעָה אוֹתוֹ.", "הִיא הֵרִימָה אֶת הַגּוֹזָל בִּזְהִירוּת.", "זִיגִי הֶחֱזִירָה אֶת הַגּוֹזָל לַקֵּן.", "אִמָּא שֶׁל הַגּוֹזָל חָזְרָה וְאָמְרָה לְזִיגִי תּוֹדָה."]}, {"t": "זִיגִי וְהַזָּהָב", "cover": 15, "s": ["זִיגִי מָצְאָה בַּדֶּשֶׁא מַטְבֵּעַ זָהָב.", "זִיגִי חָשְׁבָה: \"מִי אִבֵּד אֶת הַזָּהָב?\"", "פִּתְאוֹם זִיגִי רָאֲתָה חֲזִיר עָצוּב שֶׁחִפֵּשׂ מַשֶּׁהוּ.", "זִיגִי שָׁאֲלָה: \"חֲזִיר, זֶה שֶׁלְּךָ?\"", "הַחֲזִיר שָׂמַח מְאוֹד, וְנָתַן לְזִיגִי חִבּוּק גָּדוֹל."]}, {"t": "זִיגִי וְהַחִלָּזוֹן", "cover": 20, "s": ["זִיגִי וְהַחִלָּזוֹן הָיוּ בַּדֶּרֶךְ לַמִּזְרָקָה.", "הַחִלָּזוֹן זָחַל לְאַט לְאַט.", "זִיגִי לֹא מִהֲרָה, וְחִכְּתָה לַחִלָּזוֹן.", "זִיגִי שָׂמָה אֶת הַחִלָּזוֹן עַל הַזְּרוֹעַ שֶׁלָּהּ.", "זִיגִי וְהַחִלָּזוֹן הִגִּיעוּ יַחַד לַמִּזְרָקָה!"]}]},x:{dir:'kh',stories:[{"t": "חִילִי וְהַחֲבִיתָה", "cover": 5, "s": ["חִילִי הֵכִין חֲבִיתָה חַמָּה.", "הַחֲמוֹר הֵרִיחַ אֶת הַחֲבִיתָה וְהִתְקָרֵב.", "הַחֲמוֹר אָמַר: \"גַּם אֲנִי רוֹצֶה חֲתִיכָה!\"", "חִילִי חָתַךְ אֶת הַחֲבִיתָה לִשְׁתֵּי חֲתִיכוֹת.", "חִילִי וְהַחֲמוֹר אָכְלוּ יַחַד וְשָׂמְחוּ."]}, {"t": "חֲתַלְתּוּל עַל הָעֵץ", "cover": 10, "s": ["חֲתַלְתּוּל קָטָן טִפֵּס עַל עֵץ, וְלֹא הִצְלִיחַ לָרֶדֶת.", "חִילִי שָׁמַע חֲתַלְתּוּל בּוֹכֶה: \"מְיָאוּ! מִי יַעֲזֹר לִי?\"", "חִילִי לֹא חִכָּה, וְהֵבִיא סֻלָּם אָרֹךְ.", "חִילִי הוֹרִיד אוֹתוֹ מֵהָעֵץ וְחִבֵּק אוֹתוֹ.", "חִילִי צָחַק, כִּי הַחֲתַלְתּוּל לִקֵּק לוֹ אֶת הַלֶּחִי."]}, {"t": "חִילִי וְהַחַרְדּוֹן", "cover": 15, "s": ["חִילִי יָשַׁב עַל מַחְצֶלֶת בַּחוֹף.", "הַחַרְדּוֹן עָמַד בַּשֶּׁמֶשׁ, וְהָיָה לוֹ חַם מְאוֹד.", "חִילִי קָרָא: \"בּוֹא, חַרְדּוֹן! יֵשׁ מָקוֹם גַּם לְךָ.\"", "הַחַרְדּוֹן נָח לְיַד חִילִי בַּצֵּל.", "חִילִי וְהַחַרְדּוֹן אָכְלוּ אֲבַטִּיחַ וְשָׂמְחוּ."]}, {"t": "חִילִי וְהַחֲפַרְפֶּרֶת", "cover": 20, "s": ["הַחֲפַרְפֶּרֶת הָיְתָה חוֹלָה וְנִשְׁאֲרָה בַּבַּיִת.", "חִילִי בִּשֵּׁל לָהּ מָרָק חַם וּמְחַזֵּק.", "חִילִי הֵבִיא אֶת הַמָּרָק לַחוֹר שֶׁל הַחֲפַרְפֶּרֶת.", "הַחֲפַרְפֶּרֶת אָכְלָה אֶת כָּל הַמָּרָק בְּשִׂמְחָה.", "לְמָחֳרָת, הַחֲפַרְפֶּרֶת כְּבָר שִׂחֲקָה עִם חִילִי!"]}]},q:{dir:'kq',stories:[{"t": "קוֹקוֹ וְהַקִּפּוֹד", "cover": 5, "s": ["בַּלַּיְלָה הָיָה קַר, וְהַקִּפּוֹד רָעַד.", "פִּתְאוֹם, קוֹקוֹ שָׁמַע קוֹל קָטָן מִתּוֹךְ הַקַּשׁ.", "\"קִפּוֹד קָטָן, בּוֹא אֵלַי לַמְּעָרָה!\"", "קוֹקוֹ הִדְלִיק אֵשׁ קְטַנָּה, וְהַקִּפּוֹד הִתְחַמֵּם.", "\"תּוֹדָה, קוֹקוֹ! עַכְשָׁו כְּבָר לֹא קַר לִי.\""]}, {"t": "קוֹקוֹ וְהַקַּרְפָּדָה", "cover": 10, "s": ["קוֹקוֹ בָּעַט בַּכַּדּוּר חָזָק חָזָק.", "הַכַּדּוּר נָפַל לַבְּרֵכָה, וְהֵעִיר אֶת הַקַּרְפָּדָה.", "הַקַּרְפָּדָה קָפְצָה הַחוּצָה, וְהָיְתָה קְצָת כּוֹעֶסֶת.", "\"סְלִיחָה, קַרְפָּדָה! לֹא הִתְכַּוַּנְתִּי.\"", "הַקַּרְפָּדָה צָחֲקָה, וְקָפְצָה עִם קוֹקוֹ לַמַּיִם."]}, {"t": "קוֹקוֹ וְהַקּוֹסֵם", "cover": 15, "s": ["קוֹסֵם הִגִּיעַ לַכְּפָר שֶׁל קוֹקוֹ.", "הַקּוֹסֵם הוֹצִיא אַרְנָב מִתּוֹךְ הַכּוֹבַע.", "קוֹקוֹ נִסָּה, אֲבָל מֵהַכּוֹבַע שֶׁלּוֹ יָצָא קַשׁ.", "קוֹקוֹ לֹא וִתֵּר, וְנִסָּה עוֹד פַּעַם.", "אוֹי, מֵהַכּוֹבַע קָפַץ קוֹף קָטָן!"]}, {"t": "קוֹקוֹ וְהַכְּלַבְלָב", "cover": 20, "s": ["כְּלַבְלָב קָטָן הָלַךְ לְאִבּוּד בַּשָּׂדֶה.", "קוֹקוֹ מָצָא אוֹתוֹ לְיַד הַקַּקְטוּס.", "\"כְּלַבְלָב קָטָן, אֵיפֹה הַבַּיִת שֶׁלְּךָ?\"", "הַכְּלַבְלָב הֵרִיחַ וְהֵרִיחַ, וְהוֹבִיל אֶת קוֹקוֹ.", "הַמִּשְׁפָּחָה שֶׁל הַכְּלַבְלָב קָפְצָה מִשִּׂמְחָה!"]}]},l:{dir:'ll',stories:[{"t": "לוּלוּ וְהַלְּטָאָה", "cover": 5, "s": ["לוּלוּ הֵכִינָה לִימוֹנָדָה קָרָה.", "לְטָאָה קְטַנָּה הִסְתַּכְּלָה עַל הַלִּימוֹנָדָה.", "\"לְטָאָה! אַתְּ רוֹצָה לִטְעֹם?\"", "לוּלוּ מָזְגָה כּוֹס מְלֵאָה לַלְּטָאָה.", "הַלְּטָאָה שָׁתְתָה, וְלִקְּקָה אֶת הַשְּׂפָתַיִם."]}, {"t": "לוּלוּ וְהַבָּלוֹן", "cover": 10, "s": ["לוּלוּ קִבְּלָה בָּלוֹן לָבָן וְגָדוֹל.", "פִּתְאוֹם הַבָּלוֹן עָלָה לְמַעְלָה, אֶל הָעֵץ.", "לוּלוּ הֵבִיאָה סֻלָּם גָּבוֹהַּ.", "וְטִפְּסָה לְאַט לְאַט בַּסֻּלָּם.", "לוּלוּ תָּפְסָה אֶת הַבָּלוֹן, וְצָחֲקָה!"]}, {"t": "לוּלוּ וְהַפִּיל", "cover": 15, "s": ["פִּיל גָּדוֹל הָלַךְ בַּשְּׁבִיל, וְהָיָה לוֹ חַם.", "הַפִּיל חִפֵּשׂ מַיִם, אֲבָל לֹא מָצָא.", "לוּלוּ מִלְּאָה דְּלִי מָלֵא מַיִם.", "וְהֵבִיאָה אֶת הַדְּלִי לַפִּיל.", "הַפִּיל שָׁתָה, וְהִשְׁפְּרִיץ מַיִם עַל לוּלוּ!"]}, {"t": "לוּלוּ וְהַלִּוְיָתָן", "cover": 20, "s": ["לוּלוּ יָשְׁבָה לְיַד הַיָּם, וְהִסְתַּכְּלָה עַל הַגַּלִּים.", "פִּתְאוֹם, לִוְיָתָן גָּדוֹל עָלָה מִן הַמַּיִם.", "\"שָׁלוֹם, לוּלוּ! אַתְּ רוֹצָה לְשַׂחֵק?\"", "לוּלוּ עָלְתָה עַל הַגַּב שֶׁל הַלִּוְיָתָן.", "הַלִּוְיָתָן שָׂחָה, וְלוּלוּ צָחֲקָה כָּל הַדֶּרֶךְ!"]}]}};
function isl(){const k=window.__ISLK;return SETS[k]?k:'t'}
let K='t',STORIES=SETS.t.stories,DIR='tt';
function useIsl(){K=isl();STORIES=SETS[K].stories;DIR=SETS[K].dir;let h='';try{h=((window.__SNDL||{})[K]||'').split('/').map(c=>'<b>'+c+'</b>').join('<i>·</i>')}catch(e){}document.querySelectorAll('#sbshelf .sndl,#sbook .top .sndl').forEach(e=>e.innerHTML=h);const m=document.querySelector('#sbcele img.m');if(m)m.src=DIR+'/mon/p_cheer.png';const st=document.querySelector('#sbook .bstage');if(st)st.style.setProperty('background-image','url('+DIR+'/bg/feed.jpg)','important')}

const pad=n=>String(n).padStart(2,'0');
const IMG=i=>DIR+'/story/s'+pad(i)+'.jpg?v=19', VOX=i=>DIR+'/vo/sent/s'+pad(i)+'.mp3';
const REC_MS=6500;
const $b=id=>document.getElementById(id);

/* copy every "#game …" style rule to "#sbook …" so the book screen looks exactly like the game screens */
function cloneGameCss(){const out=[];for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
 const walk=(rules,wrap)=>{for(const r of rules){if(r.cssRules&&r.media){walk(r.cssRules,'@media '+r.media.mediaText);continue}
  if(r.selectorText&&r.selectorText.includes('#game')){const sel=r.selectorText.replace(/#game\b/g,'#sbook');const txt=sel+'{'+r.style.cssText+'}';out.push(wrap?wrap+'{'+txt+'}':txt)}}};walk(rs,'')}
 const st=document.createElement('style');st.textContent=out.join('\n');document.head.appendChild(st)}

const css=`
#games .g.gbook{display:none}
#start.tuti #games .g.gbook{display:flex}
#start.tuti .games{grid-template-columns:repeat(4,minmax(0,1fr))}
#sbook .bstage{position:relative;grid-column:1;grid-row:2;min-height:0;flex:1;overflow:hidden;background:#cfe9f2 url(tt/bg/feed.jpg) center/cover no-repeat!important;display:flex;align-items:center;justify-content:center;perspective:2200px}
#sbook .bstage{container-type:size}
#sbook .bookbox{position:relative;aspect-ratio:1.06/1;height:auto;width:min(92cqh * 1.06,100cqw - 2 * clamp(165px,21cqw,260px))}
#sbook .page{position:absolute;inset:0;background:#fffdf7;border-radius:16px 6px 6px 16px;box-shadow:0 10px 30px rgba(80,50,10,.18), inset -16px 0 18px -14px rgba(80,50,10,.35);display:flex;flex-direction:column;align-items:center;padding:3.5% 3.5% 2%;box-sizing:border-box;transform-origin:right center;backface-visibility:hidden;will-change:transform}
#sbook .page img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
#sbook .page .txt{flex:1;display:flex;align-items:center;justify-content:center;white-space:nowrap;font-size:clamp(20px,3.6dvh,36px);color:#3b2c1c;font-weight:500;padding-top:2%}
#sbook .page .txt.reading{color:#e07a1f}
#sbook .flip{animation:sbSlide .6s cubic-bezier(.5,0,.75,.4) forwards;z-index:5}
@keyframes sbSlide{0%{transform:none;opacity:1}100%{transform:translateX(115%) rotate(5deg);opacity:0}}
#sbook .page.under{animation:sbIn .6s ease-out}
@keyframes sbIn{0%{transform:scale(.96);opacity:.6}100%{transform:none;opacity:1}}
#sbook .tuti{position:absolute;left:1.5%;bottom:2%;height:42%;z-index:6;pointer-events:none;transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
#sbook .tuti.hop{transform:translateY(-14%)}
#sbook .say{z-index:8}
#sbshelf{position:fixed;inset:0;z-index:58;background:#FFF4E0;display:none;flex-direction:column;align-items:center;direction:rtl}
#sbshelf.on{display:flex}
#sbshelf .shead{position:relative;width:100%;height:76px;flex:none}
#sbshelf .back{position:absolute;top:max(14px,env(safe-area-inset-top));right:calc(max(0px,(100vw - 1100px)/2) + 16px);margin:0;z-index:5;font-size:18px}
#sbshelf .sndl{position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);min-height:48px;padding:2px 18px;font-size:28px;color:#e07a1f}
#sbshelf h3{margin:0;font-size:clamp(22px,3.4dvh,32px);color:#3b2f2a;font-weight:500}
#sbshelf .grid{flex:1;display:grid;grid-template-columns:repeat(4,minmax(0,min(21vw,250px)));gap:clamp(14px,2.6vw,34px);align-content:center;justify-content:center;padding:10px}
#sbshelf .grid button{position:relative;border:0;background:none;padding:0;font:inherit;font-size:clamp(17px,2.6dvh,23px);color:#3b2f2a;cursor:pointer;transition:transform .2s}
#sbshelf .grid button .st{display:inline-block;margin:0 0 12px;font-weight:500;background:#fff;border-radius:16px;padding:5px 14px;border:3px solid #f1e0c4;box-shadow:0 4px 0 #ecd3ab;white-space:nowrap}
#sbshelf .grid img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:50%;display:block;border:6px solid #fff;box-sizing:border-box;box-shadow:0 0 0 3px #f1e0c4,0 7px 0 #ecd3ab;transition:box-shadow .2s}
#sbshelf .grid button.sel{transform:scale(1.07)}
#sbshelf .grid button.sel img{box-shadow:0 0 0 6px #FFB648,0 9px 0 #ecd3ab}
#sbshelf .grid button.sel .st{border-color:#FFB648}
#sbshelf .grid .done{position:absolute;bottom:6%;left:50%;transform:translateX(-50%);background:#7bc67e;color:#fff;border-radius:12px;font-size:14px;padding:2px 8px}
#sbcele{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(255,244,224,.7);direction:rtl;text-align:center}
#sbcele.on{display:flex}
#sbcele img.m{height:min(38dvh,330px)}
#sbcele h2{font-size:clamp(24px,3.4vw,40px);line-height:1.25;background:#fff;border-radius:30px;padding:10px 30px 12px;border:3px solid #f1e0c4;box-shadow:0 6px 0 #ecd3ab;display:inline-block;margin:10px 0}
#sbcele .stars{display:flex;gap:8px;justify-content:center;margin:6px 0 14px}
#sbcele .stars img{width:54px;height:54px;animation:sbPop .5s cubic-bezier(.3,1.6,.5,1) backwards}
@keyframes sbPop{0%{transform:scale(0)}100%{transform:scale(1)}}
#sbcele .btns button{border-radius:22px;padding:12px 24px;font:inherit;font-size:clamp(17px,2.4dvh,22px);margin:6px;background:#fff;color:#3b2f2a;border:3px solid #f1e0c4;box-shadow:0 5px 0 #ecd3ab;cursor:pointer}
#sbcele .btns button.main{background:#FFA94D;border-color:#f08a24;color:#3a1f00;box-shadow:0 5px 0 #c96a12}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- screens ---------- */
const shelf=document.createElement('div');shelf.id='sbshelf';
shelf.innerHTML=`<div class="shead"><button class="back navarrow" id="sbShelfBack" aria-label="חזרה"><img src="ui/back.png" alt=""></button><div class="sndl"><b>ט</b><i>·</i><b>ת</b></div></div><h3>תִּרְגּוּל מִשְׁפָּטִים</h3><div class="grid" id="sbGrid"></div>`;
document.body.appendChild(shelf);

const scr=document.createElement('section');scr.className='scr';scr.id='sbook';
scr.innerHTML=`<div class="top"><button class="homeb" id="sbHome" aria-label="חזרה"><img src="ui/back.png" alt=""></button><button class="pauseb" id="sbPause" aria-label="השהיה"><img class="pz-pause" src="ui/pause.png" alt=""><img class="pz-play" src="ui/resume.png" alt=""></button><button class="gearb" id="sbGear" aria-label="הגדרות להורה"><img src="ui/gear_w.png" alt=""></button><span class="score" id="sbScore">0/5</span><div class="sndl" aria-hidden="true"><b>ט</b><i>·</i><b>ת</b></div><div class="dots" id="sbDots"><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="bstage arena"><div class="say"><span id="sbSay"></span></div><div class="bookbox" id="sbBox"></div><img class="tuti" id="sbTuti" src="tt/mon/t_grin.png" alt="" style="display:none"></div>
<div class="ctrl"><div class="kid">
<button class="kb listen" id="sbListen" aria-label="שומעים את המשפט"><img class="ic" src="ui/speaker.png" alt=""><span>שומעים את המשפט</span></button>
<button class="kb mic" id="sbRec" aria-label="מדברים"><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="43.3" pathLength="100"></circle></svg><img class="ic" src="ui/mic.png" alt=""><img class="ic ic-stop" src="ui/stop.png" alt=""><span>מדברים</span></button>
<button class="kb replay" id="sbReplay" aria-label="שומעים את עצמי"><img class="ic" src="ui/replay.png" alt=""><span>שומעים את עצמי</span></button>
</div><div class="parent" id="sbParent"><button class="pbig yes" id="sbOk" aria-label="נכון"><img src="ui/ok.png" alt=""></button><button class="pbig no" id="sbNo" aria-label="עוד לא"><img src="ui/no.png" alt=""></button></div></div>`;
document.body.appendChild(scr);

const cele=document.createElement('div');cele.id='sbcele';
cele.innerHTML=`<div><img class="m" src="tt/mon/p_cheer.png" alt=""><br><h2 id="sbCeleT">כל הכבוד! קראתם את כל הסיפור!</h2><div class="stars" id="sbStars"></div><div class="btns"><button class="main" id="sbPlayMine">שומעים את הסיפור שלי</button><button id="sbNext">לספר אחר</button></div></div>`;
document.body.appendChild(cele);
cloneGameCss();

/* ---------- 4th game card on Tuti's start screen ---------- */
const CARDHTML='<span class="gi"><img src="ic/book.png" alt=""></span>משפטים';
function addCard(){const g=$b('games');if(!g||$b('sentCard'))return;const b=document.createElement('button');b.className='g gbook';b.id='sentCard';b.type='button';b.innerHTML=CARDHTML;g.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();openShelf()},true)}
function fixCard(){const c=$b('sentCard');if(c&&c.innerHTML!==CARDHTML)c.innerHTML=CARDHTML}
function markStart(){fixCard();const s=$b('start');if(!s)return;const h=($b('sndS')||{}).textContent||'';s.classList.toggle('tuti',!!SETS[window.__ISLK])}
addCard();setInterval(markStart,400);new MutationObserver(fixCard).observe($b('games')||document.body,{subtree:true,childList:true});

/* ---------- audio ---------- */
let MICS=null;
/* one persistent audio element (unlocked on the first tap) – iPad only lets an element play outside a tap after it was started by a tap */
const AE=new Audio();AE.setAttribute('playsinline','');AE.preload='auto';let AEtok=0,AEunlocked=false;window.__sbAE=AE;window.__sbAcx=()=>acx();
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
const FXE=[0,1,2].map(()=>{const a=new Audio();a.setAttribute('playsinline','');a.preload='auto';return a});let FXi=0;
function unlockAE(){if(AEunlocked)return;AEunlocked=true;[AE,...FXE].forEach(a=>{try{a.src=SILENT;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}})}


/* all book audio plays through Web Audio, like the word games (HTML audio elements upset the iPad microphone) */
const ABC=new Map();function wbuf(src){if(ABC.has(src))return ABC.get(src);const C=acx();const pr=fetch(src).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((ok,no)=>{const q=C.decodeAudioData(ab,ok,no);if(q&&q.catch)q.catch(no)}));if(!src.startsWith('blob:'))ABC.set(src,pr);pr.catch(()=>ABC.delete(src));return pr}
let WSRC=null;
function wplay(src,vol,onend){const C=acx();if(!C||C.state!=='running'){try{C&&C.resume()}catch(e){}rlog('ctx '+(C&&C.state));return Promise.reject()}return Promise.race([wbuf(src),new Promise((_,no)=>setTimeout(no,2500))]).then(buf=>{if(C.state!=='running')throw 0;const n=C.createBufferSource(),g=C.createGain();g.gain.value=vol;n.buffer=buf;if(vol>1){const k=C.createDynamicsCompressor();k.threshold.value=-20;k.knee.value=6;k.ratio.value=6;k.attack.value=.003;k.release.value=.15;n.connect(k).connect(g).connect(C.destination)}else n.connect(g).connect(C.destination);if(onend)n.onended=onend;n.start();return n})}
function fx(src,vol){wplay(src,vol).catch(()=>{try{const a=FXE[FXi++%FXE.length];a.pause();a.src=src;a.volume=vol;a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}})}
function stopAudio(){AEtok++;try{if(WSRC){WSRC.onended=null;WSRC.stop()}}catch(e){}WSRC=null;try{AE.onended=null;AE.onerror=null;AE.pause()}catch(e){}}
function playSrc(src,done){stopAudio();const tok=AEtok;let f=false;const fin=()=>{if(f||tok!==AEtok)return;f=true;done&&done()};
 
 wplay(src,src.startsWith('blob:')?2.4:0.7,fin).then(n=>{if(tok!==AEtok){try{n.onended=null;n.stop()}catch(e){}return}WSRC=n}).catch(()=>{if(tok!==AEtok)return;rlog('html play '+src.slice(0,30));AE.onended=fin;AE.onerror=fin;AE.src=src;AE.currentTime=0;const p=AE.play();if(p&&p.catch)p.catch(()=>setTimeout(fin,50))})}
document.addEventListener('touchend',unlockAE,{capture:true});document.addEventListener('click',unlockAE,{capture:true});
const FLIPA=new Audio('tt/vo/sent/pageflip.mp3');FLIPA.preload='auto';
function flipSnd(){fx('tt/vo/sent/pageflip.mp3',1)}
function sfx(n){fx('sfx/'+n+'.mp3',n==='recEnd'?1:.8)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const PRAISE=[['מושלם!','vo_pretty2'],['אלופים!','vo_done2'],['איזה יופי!','vo_so_pretty']];
const AGAIN=[['בואו ננסה עוד פעם!','vo_try_again'],['עוד פעם אחת?','vo_again2'],['ננסה שוב!','vo_again3']];
const DONE=[['כל הכבוד! הצלחתם!','vo_well_done'],['איזה כיף, סיימתם!','vo_done3']];

/* ---------- recording ---------- */
const RECS={};let recStop=null;
async function mic(){if(MICS&&MICS.getAudioTracks().some(t=>t.readyState==='live'))return MICS;try{if(navigator.audioSession&&navigator.audioSession.type!=='play-and-record')navigator.audioSession.type='play-and-record'}catch(e){}MICS=window.__ms?await window.__ms():await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});return MICS}
function relMic(){try{if(window.__msOff)window.__msOff();else MICS&&MICS.getTracks().forEach(t=>t.stop())}catch(e){}MICS=null}
/* make quiet iPad recordings loud and clear (same idea as the word games) */
let ACX=null;function acx(){try{if(!ACX)ACX=new (window.AudioContext||window.webkitAudioContext)();if(ACX.state==='suspended')ACX.resume()}catch(e){}return ACX}
document.addEventListener('touchend',acx,{capture:true});document.addEventListener('click',acx,{capture:true});
function boost(blob){const raw=URL.createObjectURL(blob);const C=acx();if(!C)return Promise.resolve(raw);
 return blob.arrayBuffer().then(ab=>new Promise((ok,no)=>{const pr=C.decodeAudioData(ab,ok,no);if(pr&&pr.catch)pr.catch(no)})).then(buf=>{
  const sr=buf.sampleRate,n=buf.length,ch=buf.numberOfChannels;const x=new Float32Array(n);for(let c=0;c<ch;c++){const d=buf.getChannelData(c);for(let i=0;i<n;i++)x[i]+=d[i]/ch}
  const W=Math.max(1,Math.round(sr*.02)),rs=[];for(let i=0;i+W<=n;i+=W){let e=0;for(let j=i;j<i+W;j++)e+=x[j]*x[j];rs.push(Math.sqrt(e/W))}
  const srt=rs.slice().sort((a,b)=>a-b);const ref=srt[Math.floor(srt.length*.9)]||.01;const g=Math.min(120,Math.max(1,.42/ref));
  const out=new DataView(new ArrayBuffer(44+n*2));const ws=(o,t)=>{for(let i=0;i<t.length;i++)out.setUint8(o+i,t.charCodeAt(i))};
  ws(0,'RIFF');out.setUint32(4,36+n*2,true);ws(8,'WAVE');ws(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,sr,true);out.setUint32(28,sr*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);ws(36,'data');out.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){let v=Math.tanh(x[i]*g*1.6)/Math.tanh(1.6);v=Math.max(-1,Math.min(1,v*.97));out.setInt16(44+i*2,v*32767,true)}
  URL.revokeObjectURL(raw);return URL.createObjectURL(new Blob([out],{type:'audio/wav'}))}).catch(()=>raw)}
const RDBG=/[?&]debug/.test(location.search);function rlog(m){window.__RD=(window.__RD||'')+m+' | ';if(RDBG){let d=document.getElementById('rdbg');if(!d){d=document.createElement('div');d.id='rdbg';d.style.cssText='position:fixed;left:6px;top:6px;z-index:99999;background:rgba(0,0,0,.8);color:#0f0;font:12px monospace;padding:6px;max-width:70vw;white-space:pre-wrap;pointer-events:none';document.body.appendChild(d)}d.textContent=(m+'\n'+d.textContent).slice(0,1200)}}
function pcmWav(bufs,sr){let n=0;bufs.forEach(b=>n+=b.length);if(!n)return null;const x=new Float32Array(n);let o=0;bufs.forEach(b=>{x.set(b,o);o+=b.length});
 const W=Math.max(1,Math.round(sr*.02)),rs=[];for(let i=0;i+W<=n;i+=W){let e=0;for(let j=i;j<i+W;j++)e+=x[j]*x[j];rs.push(Math.sqrt(e/W))}
 const srt=rs.slice().sort((a,b)=>a-b);const ref=srt[Math.floor(srt.length*.9)]||.01;const g=Math.min(120,Math.max(1,.42/ref));
 const out=new DataView(new ArrayBuffer(44+n*2));const ws=(q,t)=>{for(let i=0;i<t.length;i++)out.setUint8(q+i,t.charCodeAt(i))};
 ws(0,'RIFF');out.setUint32(4,36+n*2,true);ws(8,'WAVE');ws(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,sr,true);out.setUint32(28,sr*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);ws(36,'data');out.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){let v=Math.tanh(x[i]*g*1.6)/Math.tanh(1.6);v=Math.max(-1,Math.min(1,v*.97));out.setInt16(44+i*2,v*32767,true)}
 return URL.createObjectURL(new Blob([out],{type:'audio/wav'}))}
function recTone(){const C=acx();if(!C||C.state!=='running')return;const t0=C.currentTime;[[660,0,.13,'triangle'],[880,.11,.13,'triangle'],[1320,.22,.26,'sine']].forEach(([f,d,len,ty])=>{const o=C.createOscillator(),g=C.createGain();o.type=ty;o.frequency.value=f;const t=t0+d;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(C.destination);o.start(t);o.stop(t+len+.02)})}
function record(idx,done){const btn=$b('sbRec');let chunks=[],rec=null,fin=false,pcm=[],node=null,srcN=null,sr=44100,rate=0,finished=false;
 const finish=u=>{if(finished)return;finished=true;try{node&&node.disconnect();srcN&&srcN.disconnect()}catch(e){}if(u){if(RECS[idx])URL.revokeObjectURL(RECS[idx]);RECS[idx]=u}rlog('done '+(u?'ok':'EMPTY'));done(u||null)};
 const pcmPeak=()=>{let pk=0;pcm.forEach(b=>{for(let i=0;i<b.length;i+=8){const v=Math.abs(b[i]);if(v>pk)pk=v}});return pk};const fromPcm=why=>{const pk=pcmPeak();const u=pcmWav(pcm,sr);rlog('pcm '+why+' '+pcm.length+' bufs peak='+pk.toFixed(4));finish(u)};
 const stop=()=>{if(fin)return;fin=true;recStop=null;btn.classList.remove('live');rlog('stop rec='+(rec&&rec.state)+' chunks='+chunks.length+' pcm='+pcm.length);
  let ok=false;try{if(rec&&rec.state!=='inactive'){rec.stop();ok=true}}catch(e){rlog('stopErr '+e)}
  if(!ok){fromPcm('norec');return}setTimeout(()=>{if(!finished)fromPcm('timeout')},2500);sfx('recEnd')};recStop=stop;
 mic().then(s=>{if(fin){relMic();return}rlog('mic ok tracks='+s.getAudioTracks().map(t=>t.readyState+(t.muted?'/muted':'')).join(','));
  try{const C=acx();if(C){sr=C.sampleRate;srcN=C.createMediaStreamSource(s);node=C.createScriptProcessor(4096,1,1);node.onaudioprocess=e=>{if(!fin&&rate)pcm.push(new Float32Array(e.inputBuffer.getChannelData(0)))};const g0=C.createGain();g0.gain.value=0;srcN.connect(node);node.connect(g0);g0.connect(C.destination);rlog('ctx '+C.state)}}catch(e){rlog('pcmErr '+e)}
  try{const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));rec=new MediaRecorder(s,mt?{mimeType:mt}:undefined);
   rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
   rec.onstop=()=>{setTimeout(()=>{if(finished)return;rlog('onstop chunks='+chunks.length);if(!chunks.length||pcmPeak()>.002){fromPcm(chunks.length?'pref':'nochunks');return}const b=new Blob(chunks,{type:rec.mimeType||'audio/mp4'});boost(b).then(u=>finish(u))},150)}}catch(e){rlog('mrErr '+e);rec=null}
  (()=>{if(fin)return;rate=1;recTone();try{rec&&rec.start()}catch(e){rlog('startErr '+e);rec=null}btn.style.setProperty('--rl',REC_MS+'ms');btn.classList.add('live');face('t_neutral');setTimeout(stop,REC_MS)})()
 }).catch(e=>{fin=true;recStop=null;rlog('micErr '+(e&&e.name));say('צריך לאשר מיקרופון');done(null)})}

/* ---------- helpers ---------- */
function say(t){const s=$b('sbSay');s.classList.remove('on');if(!t)return;s.textContent=t;void s.offsetWidth;s.classList.add('on')}
function face(f){$b('sbTuti').src='tt/mon/'+f+'.png'}
function hop(){const t=$b('sbTuti');t.classList.add('hop');setTimeout(()=>t.classList.remove('hop'),380)}
function btns(o){[['sbListen','l'],['sbRec','r'],['sbReplay','p']].forEach(([id,k])=>$b(id).disabled=!o[k]);$b('sbParent').classList.toggle('on',!!o.y);['sbOk','sbNo'].forEach(id=>$b(id).disabled=!o.y)}
['t_grin','t_neutral','t_wow','t_open','p_cheer','p_clap','p_jump','p_thumb','p_hug'].forEach(f=>{const i=new Image();i.src='tt/mon/'+f+'.png'});

/* ---------- shelf ---------- */
let story=-1,page=0,done=JSON.parse(localStorage.getItem('sentDone')||'{}');
function openShelf(){useIsl();done=JSON.parse(localStorage.getItem('sentDone'+(K==='t'?'':K))||'{}');stopAudio();story=-1;scr.classList.remove('on');cele.classList.remove('on');shelf.classList.add('on');
 $b('sbGrid').innerHTML=STORIES.map((S,i)=>`<button data-i="${i}"><span class="st">${S.t}</span><img src="${IMG(S.cover)}" alt=""></button>`).join('');
 let sel=-1;const bs=[...$b('sbGrid').querySelectorAll('button')];
 bs.forEach(b=>{const i=+b.dataset.i;b.onclick=()=>{if(sel>=0)return;sel=i;bs.forEach((x,k)=>x.classList.toggle('sel',k===i));sfx('tap');playSrc(DIR+'/vo/sent/title'+(i+1)+'.mp3',()=>setTimeout(()=>{if(shelf.classList.contains('on'))openStory(i)},250))}});
 setTimeout(()=>{if(shelf.classList.contains('on')&&sel<0)playSrc('tt/vo/sent/intro.mp3')},300);
 STORIES.forEach((S,i)=>{const a=new Audio();a.preload='auto';a.src=DIR+'/vo/sent/title'+(i+1)+'.mp3'});}
function toStart(){stopAudio();if(recStop)recStop();relMic();shelf.classList.remove('on');scr.classList.remove('on');cele.classList.remove('on');const s=$b('start');if(s)s.classList.add('on')}
$b('sbShelfBack').onclick=toStart;
$b('sbHome').onclick=()=>{stopAudio();if(recStop)recStop();relMic();openShelf()};

/* ---------- book ---------- */
function pageEl(i){const n=story*5+i+1;const d=document.createElement('div');d.className='page';d.innerHTML=`<img src="${IMG(n)}" alt=""><div class="txt">${STORIES[story].s[i]}</div>`;return d}
function curPage(){const ps=$b('sbBox').querySelectorAll('.page');return ps[ps.length-1]}
function setDots(){[...$b('sbDots').children].forEach((d,k)=>d.classList.toggle('done',k<page));const sc=$b('sbScore');if(sc)sc.textContent=page+'/5'}
function hideOthers(){document.querySelectorAll('.scr.on').forEach(e=>{if(e!==scr)e.classList.remove('on')})}
function openStory(i){story=i;page=0;startPage.rep=0;shelf.classList.remove('on');hideOthers();scr.classList.add('on');setDots();
 for(let k=0;k<5;k++){const im=new Image();im.src=IMG(i*5+k+1);const a=new Audio();a.preload='auto';a.src=VOX(i*5+k+1)}
 const box=$b('sbBox');box.innerHTML='';box.appendChild(pageEl(0));fitText();face('t_grin');setTimeout(startPage,350)}
function fitText(){const t=curPage().querySelector('.txt');t.style.fontSize='';const max=t.parentElement.clientWidth*.94;let fs=parseFloat(getComputedStyle(t).fontSize);let g=0;while(t.scrollWidth>max&&fs>14&&g++<30){fs-=1;t.style.fontSize=fs+'px'}}
function startPage(){mic().catch(()=>{});btns({});face('t_wow');const t=curPage().querySelector('.txt');
 const read=()=>{say('תקשיבו...');t.classList.add('reading');const src=VOX(story*5+page+1),tk=++startPage.tk;playSrc(src,()=>{t.classList.remove('reading');yourTurn()});};
 if(page===0&&!startPage.rep){startPage.rep=1;say('חיזרו אחריי!');playSrc('tt/vo/sent/b/vo_rep.mp3',()=>setTimeout(read,200))}else read()}
startPage.tk=0;let GUIDED=false;
function yourTurn(){face('t_grin');say('עכשיו תורכם!');if(GUIDED){doRecord();return}playSrc('tt/vo/sent/b/vo_your_turn.mp3',()=>doRecord())}
function doRecord(){btns({r:1});record(story*5+page,url=>{if(!url){say('ננסה שוב!');playSrc('tt/vo/sent/b/vo_again3.mp3');face('t_grin');btns({l:1,r:1});return}
  face('t_open');say('שומעים את עצמכם...');btns({});const after=()=>{face('t_grin');say('איך היה?');if(!GUIDED)playSrc('tt/vo/sent/b/vo_how_was_it.mp3');GUIDED=true;btns({l:1,r:1,p:1,y:1})};if(GUIDED)playSrc(url,after);else playSrc('tt/vo/sent/b/vo_listen_self.mp3',()=>playSrc(url,after))})}
$b('sbListen').onclick=()=>{if(recStop)return;btns({});const t=curPage().querySelector('.txt');t.classList.add('reading');face('t_wow');playSrc(VOX(story*5+page+1),()=>{t.classList.remove('reading');face('t_grin');const has=!!RECS[story*5+page];btns({l:1,r:1,p:has,y:has})})};
$b('sbRec').onclick=()=>{if(recStop){if($b('sbRec').classList.contains('live'))recStop();return}stopAudio();doRecord()};
$b('sbReplay').onclick=()=>{const u=RECS[story*5+page];if(!u)return;btns({});face('t_open');playSrc(u,()=>{face('t_grin');btns({l:1,r:1,p:1,y:1})})};
$b('sbOk').onclick=()=>{stopAudio();btns({});page++;setDots();sfx(pick(['yay1','yay2','yay3','yay4','yay5','yay6']));face(pick(['p_cheer','p_clap','p_jump','p_thumb']));hop();if(page<5){const [t,v]=pick(PRAISE);say(t);playSrc('tt/vo/sent/b/'+v+'.mp3',()=>flipNext())}else{say('');setTimeout(endStory,500)}};
$b('sbNo').onclick=()=>{stopAudio();btns({});sfx('again');face('t_grin');const [t,v]=pick(AGAIN);say(t);playSrc('tt/vo/sent/b/'+v+'.mp3',()=>startPage())};
function flipNext(){const box=$b('sbBox');const cur=curPage();const nx=pageEl(page);nx.classList.add('under');box.insertBefore(nx,cur);flipSnd();cur.classList.add('flip');
 setTimeout(()=>{cur.remove();nx.classList.remove('under');fitText();face('t_grin');startPage()},620)}
function endStory(){done[story]=1;localStorage.setItem('sentDone'+(K==='t'?'':K),JSON.stringify(done));say('');sfx('fanfare');
 const [dt,dv]=pick(DONE);setTimeout(()=>playSrc('tt/vo/sent/b/'+dv+'.mp3'),900);
 $b('sbCeleT').textContent=dt;$b('sbStars').innerHTML=[0,1,2,3,4].map(k=>`<img src="ui/star.png" style="animation-delay:${k*.12}s" alt="">`).join('');
 $b('sbPlayMine').style.display='';(relMic(),cele.classList.add('on'))}
$b('sbNext').onclick=()=>openShelf();
$b('sbPlayMine').onclick=()=>{cele.classList.remove('on');const box=$b('sbBox');box.innerHTML='';page=0;setDots();box.appendChild(pageEl(0));fitText();btns({});say('בואו נשמע את הסיפור שלכם!');face('p_hug');
 const step=()=>{const t=curPage().querySelector('.txt');t.classList.add('reading');const u=RECS[story*5+page]||VOX(story*5+page+1);
  playSrc(u,()=>{t.classList.remove('reading');page++;setDots();if(page<5){const cur=curPage();const nx=pageEl(page);nx.classList.add('under');box.insertBefore(nx,cur);flipSnd();cur.classList.add('flip');setTimeout(()=>{cur.remove();nx.classList.remove('under');fitText();step()},620)}
   else{$b('sbCeleT').textContent='איזה סיפור יפה סיפרתם!';$b('sbPlayMine').style.display='none';sfx('fanfare');(relMic(),cele.classList.add('on'));setTimeout(()=>playSrc('tt/vo/sent/nicestory.mp3'),900)}})};playSrc('tt/vo/sent/yourstory.mp3',()=>setTimeout(step,250))};
window.__SENT={openShelf,STORIES};
})();

/* ---------- same top controls everywhere: pause + parent settings in the book, back arrow in the game's spot ---------- */
;(function(){
 const sb=document.getElementById('sbook'),ov=document.getElementById('pauseov');let PZ=false,aeWas=false;
 const AE=window.__sbAE,acx=window.__sbAcx;const pz=()=>{if(PZ)return;PZ=true;try{const C=acx();C&&C.suspend()}catch(e){}aeWas=!AE.paused;try{AE.pause()}catch(e){}sb.classList.add('paused');if(ov)ov.hidden=false};
 const rs=()=>{if(!PZ)return;PZ=false;try{const C=acx();C&&C.resume()}catch(e){}if(aeWas)try{AE.play()}catch(e){}sb.classList.remove('paused');if(ov)ov.hidden=true};
 const pb=document.getElementById('sbPause');if(pb)pb.addEventListener('click',e=>{e.stopPropagation();PZ?rs():pz()});
 const hb=document.getElementById('sbHome');if(hb)hb.addEventListener('click',()=>{if(PZ)rs()},true);
 if(ov)ov.addEventListener('click',()=>{if(PZ)rs()});
 const gb=document.getElementById('sbGear');if(gb)gb.addEventListener('click',e=>{e.stopPropagation();const b=document.getElementById('psetb');if(b)b.click()});
 // back arrows on the island page and the shelf sit exactly where the arrow is in the games
 const st=document.querySelector('#start .back');if(st){st.classList.add('navarrow');st.setAttribute('aria-label','חזרה למפה');st.innerHTML='<img src="ui/back.png" alt="">'}
 const css=document.createElement('style');css.textContent='.navarrow{position:fixed!important;z-index:61;border:0!important;background:none!important;padding:0!important;min-height:0!important;box-shadow:none!important;border-radius:0!important}.navarrow img{width:100%;height:100%;display:block;animation:iconBob 3.4s ease-in-out infinite}';document.head.appendChild(css);
 let R=null;const meas=()=>{const g=document.getElementById('game');if(!g)return null;const on=g.classList.contains('on');if(!on){g.style.visibility='hidden';g.classList.add('on')}const h=g.querySelector('.homeb');const r=h&&h.getBoundingClientRect();if(!on){g.classList.remove('on');g.style.visibility=''}return r&&r.width?{t:r.top,r:innerWidth-r.right,w:r.width}:null};
 const place=()=>{R=meas()||R;if(!R)return;document.querySelectorAll('.navarrow').forEach(b=>{b.style.top=R.t+'px';b.style.right=R.r+'px';b.style.left='auto';b.style.width=R.w+'px';b.style.height=R.w+'px'})};
 const sh=document.getElementById('sbshelf'),sS=document.getElementById('start');
 const mo=new MutationObserver(()=>{if((sS&&sS.classList.contains('on'))||(sh&&sh.classList.contains('on')))place()});
 [sS,sh].forEach(e=>e&&mo.observe(e,{attributes:true,attributeFilter:['class']}));
 window.addEventListener('resize',()=>setTimeout(place,200));setTimeout(place,500);
})();
