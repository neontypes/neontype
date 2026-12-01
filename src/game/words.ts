// NEONTYPE vocabulary database
// Organized into four difficulty groups with everyday common English words.
// All entries are lowercase, single words, no punctuation, no duplicates.

// ─────────────────────────────────────────────
// BEGINNER — mostly 2–3 letter words
// ─────────────────────────────────────────────
const BEGINNER_WORDS: string[] = [
  // 2-letter
  'am', 'an', 'as', 'at', 'be', 'by', 'do', 'go', 'he', 'hi',
  'if', 'in', 'is', 'it', 'me', 'my', 'no', 'of', 'ok', 'on',
  'or', 'so', 'to', 'up', 'us', 'we', 'ad', 'ah', 'ax', 'ex',
  'id', 'ox', 'pi', 'ad',
  // 3-letter
  'act', 'add', 'age', 'ago', 'air', 'all', 'and', 'any', 'arc', 'arm',
  'art', 'ask', 'bad', 'bag', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg',
  'big', 'bit', 'bow', 'box', 'boy', 'bug', 'bus', 'but', 'buy', 'cab',
  'cap', 'car', 'cat', 'cup', 'cut', 'dad', 'day', 'den', 'did', 'dig',
  'dim', 'dip', 'dog', 'dot', 'dry', 'due', 'dye', 'ear', 'eat', 'egg',
  'elf', 'end', 'era', 'eye', 'fan', 'far', 'fat', 'fed', 'fee', 'few',
  'fig', 'fin', 'fix', 'fly', 'fog', 'for', 'fox', 'fun', 'fur', 'gap',
  'gas', 'gem', 'get', 'god', 'got', 'gum', 'gun', 'guy', 'gym', 'had',
  'has', 'hat', 'hay', 'hen', 'her', 'hey', 'him', 'his', 'hit', 'hop',
  'hot', 'how', 'hub', 'hug', 'hum', 'hut', 'ice', 'icy', 'ill', 'ink',
  'inn', 'ion', 'its', 'jam', 'jar', 'jaw', 'jet', 'job', 'joy', 'key',
  'kid', 'kin', 'kit', 'lab', 'lap', 'law', 'lay', 'led', 'leg', 'let',
  'lid', 'lie', 'lip', 'log', 'lot', 'low', 'mad', 'man', 'map', 'mat',
  'may', 'men', 'met', 'mid', 'mix', 'mom', 'mud', 'mug', 'nap', 'net',
  'new', 'nod', 'not', 'now', 'nut', 'oak', 'odd', 'off', 'oil', 'old',
  'one', 'our', 'out', 'owe', 'own', 'pad', 'pan', 'pat', 'paw', 'pay',
  'pen', 'pet', 'pie', 'pig', 'pin', 'pit', 'pop', 'pot', 'pro', 'put',
  'ran', 'rat', 'raw', 'ray', 'red', 'ref', 'rid', 'rim', 'rip', 'rob',
  'rod', 'row', 'rub', 'rug', 'run', 'sad', 'sag', 'sat', 'saw', 'say',
  'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip', 'sir', 'sit',
  'six', 'ski', 'sky', 'sly', 'sob', 'son', 'sow', 'soy', 'spa', 'spy',
  'sun', 'tab', 'tag', 'tan', 'tap', 'tax', 'tea', 'ten', 'the', 'tie',
  'tin', 'tip', 'toe', 'ton', 'too', 'top', 'toy', 'try', 'tub', 'two',
  'use', 'van', 'vet', 'via', 'vow', 'war', 'was', 'wax', 'way', 'web',
  'wed', 'wet', 'who', 'why', 'wig', 'win', 'wit', 'woe', 'wok', 'won',
  'yes', 'yet', 'you', 'zip', 'zoo',
];

// ─────────────────────────────────────────────
// INTERMEDIATE — mostly 4–5 letter words
// ─────────────────────────────────────────────
const INTERMEDIATE_WORDS: string[] = [
  // 4-letter
  'able', 'acid', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake', 'ball',
  'band', 'bank', 'bare', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat',
  'been', 'beer', 'bell', 'belt', 'bend', 'best', 'bike', 'bill', 'bird', 'bite',
  'blow', 'blue', 'boat', 'body', 'boil', 'bold', 'bone', 'book', 'boom', 'boot',
  'born', 'boss', 'both', 'bowl', 'brag', 'brew', 'buck', 'burn', 'busy', 'cafe',
  'cage', 'cake', 'calf', 'call', 'calm', 'came', 'camp', 'cape', 'card', 'care',
  'case', 'cash', 'cast', 'cave', 'cell', 'chat', 'chef', 'chew', 'chip', 'city',
  'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coin',
  'cold', 'come', 'cook', 'cool', 'cope', 'copy', 'core', 'cork', 'corn', 'cost',
  'crab', 'crew', 'crop', 'cure', 'curl', 'cute', 'damp', 'dare', 'dark', 'dash',
  'data', 'date', 'dawn', 'deal', 'dean', 'dear', 'debt', 'deck', 'deep', 'deer',
  'demo', 'deny', 'desk', 'diet', 'dirt', 'dish', 'dive', 'dock', 'does', 'done',
  'door', 'dose', 'down', 'draw', 'drew', 'drop', 'drug', 'drum', 'dual', 'duck',
  'duke', 'dull', 'duty', 'each', 'earn', 'ease', 'east', 'easy', 'edge', 'edit',
  'else', 'epic', 'even', 'ever', 'evil', 'exit', 'face', 'fact', 'fade', 'fail',
  'fair', 'fall', 'fame', 'farm', 'fast', 'fate', 'fear', 'feat', 'feed', 'feel',
  'fell', 'felt', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish',
  'fist', 'five', 'flag', 'flat', 'flee', 'flew', 'flex', 'flip', 'flow', 'flux',
  'folk', 'food', 'fool', 'foot', 'ford', 'fork', 'form', 'fort', 'four', 'free',
  'from', 'fuel', 'full', 'fund', 'gain', 'game', 'gate', 'gave', 'gear', 'gene',
  'gift', 'girl', 'give', 'glad', 'glow', 'goal', 'goat', 'gold', 'gone', 'good',
  'grab', 'gray', 'grew', 'grid', 'grim', 'grin', 'grip', 'grow', 'gulf', 'guru',
  'guts', 'guys', 'hack', 'hail', 'hair', 'half', 'hall', 'hand', 'hang', 'hard',
  'harm', 'hate', 'have', 'hawk', 'head', 'heal', 'heap', 'hear', 'heat', 'held',
  'hell', 'help', 'herb', 'here', 'hero', 'hers', 'hide', 'high', 'hike', 'hill',
  'hint', 'hire', 'hold', 'hole', 'holy', 'home', 'hood', 'hook', 'hope', 'hops',
  'horn', 'host', 'hour', 'huge', 'hung', 'hunt', 'hurl', 'hurt', 'hush', 'icon',
  'idea', 'idle', 'inch', 'into', 'iron', 'isle', 'item', 'jail', 'jazz', 'join',
  'joke', 'jolt', 'jump', 'june', 'junk', 'just', 'keen', 'keep', 'kept', 'kick',
  'kids', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee', 'knew', 'know', 'lack',
  'lady', 'lake', 'lamb', 'lamp', 'land', 'lane', 'last', 'late', 'lava', 'lawn',
  'lazy', 'lead', 'leaf', 'leak', 'lean', 'leap', 'left', 'lend', 'less', 'liar',
  'lick', 'lift', 'like', 'lily', 'lime', 'line', 'link', 'lion', 'lips', 'list',
  'live', 'load', 'loaf', 'loan', 'lock', 'logo', 'lone', 'long', 'look', 'loop',
  'lord', 'lose', 'loss', 'lost', 'loud', 'love', 'luck', 'lump', 'lung', 'made',
  'mail', 'main', 'make', 'male', 'mall', 'many', 'mark', 'mass', 'mate', 'math',
  'meat', 'meet', 'meld', 'melt', 'menu', 'mess', 'mice', 'mild', 'mile', 'milk',
  'mind', 'mine', 'mint', 'miss', 'mode', 'mood', 'moon', 'more', 'most', 'move',
  'much', 'must', 'myth', 'nail', 'name', 'navy', 'near', 'neat', 'neck', 'need',
  'nest', 'news', 'next', 'nice', 'nine', 'node', 'none', 'noon', 'norm', 'nose',
  'note', 'noun', 'oath', 'odds', 'okay', 'once', 'only', 'onto', 'open', 'oral',
  'over', 'pace', 'pack', 'page', 'paid', 'pain', 'pair', 'pale', 'palm', 'park',
  'part', 'pass', 'past', 'path', 'peak', 'pear', 'peer', 'pick', 'pile', 'pill',
  'pine', 'pink', 'pipe', 'plan', 'play', 'plot', 'plug', 'plus', 'poem', 'poet',
  'pole', 'pond', 'pony', 'pool', 'poor', 'pope', 'port', 'pose', 'post', 'pour',
  'pray', 'prep', 'prey', 'push', 'quad', 'quit', 'quiz', 'race', 'rack', 'rage',
  'raid', 'rail', 'rain', 'rank', 'rare', 'rate', 'rave', 'read', 'real', 'reap',
  'rear', 'rely', 'rent', 'rest', 'rice', 'rich', 'ride', 'ring', 'rink', 'rise',
  'risk', 'road', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose',
  'ruby', 'rude', 'ruin', 'rule', 'rush', 'safe', 'said', 'sail', 'sake', 'sale',
  'salt', 'same', 'sand', 'sang', 'sane', 'save', 'scan', 'seal', 'seat', 'seed',
  'seek', 'seem', 'seen', 'self', 'sell', 'send', 'sent', 'shed', 'shin', 'ship',
  'shoe', 'shop', 'shot', 'show', 'shut', 'sick', 'side', 'sigh', 'sign', 'silk',
  'sing', 'sink', 'site', 'size', 'skin', 'skip', 'slam', 'slap', 'sled', 'slim',
  'slip', 'slot', 'slow', 'snap', 'snow', 'soap', 'sock', 'soft', 'soil', 'sold',
  'solo', 'some', 'song', 'soon', 'sore', 'sort', 'soul', 'soup', 'spin', 'stay',
  'step', 'stir', 'stop', 'such', 'suit', 'sung', 'sunk', 'sure', 'surf', 'swap',
  'swim', 'tail', 'take', 'tale', 'talk', 'tall', 'tame', 'tank', 'tape', 'task',
  'taxi', 'team', 'tear', 'tech', 'tell', 'tend', 'tent', 'term', 'test', 'text',
  'than', 'that', 'them', 'then', 'they', 'thin', 'this', 'thud', 'thug', 'thus',
  'tide', 'tied', 'tile', 'till', 'time', 'tiny', 'tire', 'told', 'tone', 'took',
  'tool', 'tops', 'torn', 'tour', 'town', 'trap', 'tray', 'tree', 'trim', 'trip',
  'true', 'tube', 'tuna', 'tune', 'turn', 'twin', 'type', 'ugly', 'unit', 'upon',
  'urge', 'used', 'user', 'vain', 'vary', 'vase', 'vast', 'verb', 'very', 'veto',
  'vice', 'view', 'vine', 'void', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall',
  'want', 'ward', 'warm', 'warn', 'warp', 'wars', 'wash', 'wave', 'ways', 'weak',
  'wear', 'weed', 'week', 'well', 'went', 'were', 'west', 'what', 'when', 'whip',
  'whom', 'wide', 'wife', 'wild', 'will', 'wind', 'wine', 'wing', 'wink', 'wipe',
  'wire', 'wise', 'wish', 'with', 'wolf', 'wood', 'wool', 'word', 'wore', 'work',
  'worm', 'worn', 'wrap', 'yard', 'yarn', 'yeah', 'year', 'yell', 'your', 'zone',

  // 5-letter
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after',
  'again', 'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alien', 'align',
  'alike', 'alive', 'allow', 'alone', 'along', 'alpha', 'alter', 'amber', 'among',
  'anger', 'angle', 'angry', 'ankle', 'apart', 'apple', 'apply', 'april', 'arena',
  'argue', 'arise', 'armor', 'array', 'arrow', 'aside', 'asset', 'audio', 'audit',
  'avoid', 'award', 'aware', 'awful', 'bacon', 'badge', 'baker', 'baled', 'balls',
  'bands', 'banks', 'barns', 'basic', 'basin', 'basis', 'beach', 'beads', 'beams',
  'beans', 'bears', 'beast', 'began', 'begin', 'begun', 'being', 'belly', 'below',
  'bench', 'berry', 'bills', 'birds', 'birth', 'black', 'blade', 'blame', 'bland',
  'blank', 'blast', 'blaze', 'bleed', 'blend', 'bless', 'blind', 'block', 'blond',
  'blood', 'bloom', 'blown', 'blues', 'bluff', 'board', 'boats', 'bones', 'bonus',
  'books', 'boost', 'booth', 'bored', 'bound', 'brain', 'brake', 'brand', 'brass',
  'brave', 'bread', 'break', 'breed', 'brick', 'bride', 'brief', 'bring', 'broad',
  'broke', 'brown', 'brush', 'build', 'built', 'bunch', 'burns', 'burst', 'buyer',
  'cabin', 'cable', 'calls', 'camel', 'camps', 'candy', 'canoe', 'cards', 'cared',
  'cargo', 'carry', 'carte', 'cases', 'catch', 'cause', 'cease', 'cello', 'chain',
  'chair', 'chalk', 'champ', 'chant', 'chaos', 'charm', 'chart', 'chase', 'cheap',
  'cheat', 'check', 'cheek', 'cheer', 'chess', 'chest', 'chick', 'chief', 'child',
  'chill', 'chips', 'choir', 'choke', 'chord', 'chose', 'chunk', 'cider', 'cigar',
  'civic', 'civil', 'claim', 'clamp', 'clash', 'class', 'clean', 'clear', 'clerk',
  'click', 'cliff', 'climb', 'cling', 'clock', 'close', 'cloth', 'cloud', 'clown',
  'clubs', 'coach', 'coast', 'cocoa', 'color', 'combo', 'comedy', 'comet', 'comma',
  'coral', 'corps', 'couch', 'cough', 'could', 'count', 'court', 'cover', 'crack',
  'craft', 'crane', 'crash', 'crawl', 'crazy', 'cream', 'creek', 'creep', 'crest',
  'crime', 'crisp', 'cross', 'crowd', 'crown', 'crude', 'cruel', 'crush', 'crust',
  'curry', 'curve', 'cycle', 'daily', 'dairy', 'dance', 'deals', 'death', 'debit',
  'debut', 'decal', 'decay', 'decor', 'delay', 'demos', 'depth', 'diary', 'diced',
  'dimes', 'diner', 'dirts', 'dirty', 'ditch', 'diver', 'dizzy', 'doing', 'donor',
  'doses', 'doubt', 'dough', 'doves', 'dozen', 'draft', 'drain', 'drama', 'drank',
  'drawn', 'draws', 'dread', 'dream', 'dress', 'dried', 'drift', 'drill', 'drink',
  'drive', 'droid', 'drove', 'drown', 'drugs', 'drums', 'drunk', 'dryer', 'duchy',
  'dummy', 'dwarf', 'dwell', 'eager', 'early', 'earth', 'eaten', 'ebony', 'edges',
  'eight', 'elbow', 'elder', 'elect', 'elite', 'email', 'embed', 'ember', 'empty',
  'enact', 'ended', 'enemy', 'enjoy', 'enter', 'entry', 'epoch', 'equal', 'equip',
  'erase', 'error', 'ethic', 'event', 'every', 'exact', 'exams', 'exile', 'exist',
  'extra', 'fable', 'faced', 'facts', 'fails', 'faint', 'fairy', 'faith', 'false',
  'fancy', 'farms', 'fatal', 'fault', 'favor', 'fears', 'feast', 'feeds', 'feels',
  'fence', 'ferry', 'fever', 'fiber', 'field', 'fiery', 'fifth', 'fifty', 'fight',
  'filed', 'files', 'fills', 'films', 'final', 'finch', 'finds', 'fined', 'fines',
  'fires', 'firms', 'first', 'fishy', 'fixed', 'flame', 'flash', 'flask', 'fleet',
  'flesh', 'flies', 'fling', 'float', 'flock', 'flood', 'floor', 'flora', 'flour',
  'flown', 'fluid', 'flush', 'focus', 'foggy', 'folks', 'foods', 'force', 'forge',
  'forms', 'forth', 'forty', 'forum', 'fouls', 'found', 'frame', 'fraud', 'fresh',
  'fried', 'friar', 'front', 'frost', 'frown', 'froze', 'fruit', 'fully', 'funny',
  'fuzzy', 'gains', 'gamer', 'games', 'gates', 'gauge', 'geeky', 'genes', 'genre',
  'ghost', 'giant', 'gifts', 'given', 'gives', 'glade', 'glare', 'glass', 'gleam',
  'glide', 'globe', 'gloom', 'glory', 'gloss', 'glove', 'goals', 'going', 'goofs',
  'gowns', 'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'grasp', 'grass',
  'grave', 'gravy', 'great', 'greed', 'greek', 'green', 'greet', 'grief', 'grill',
  'grind', 'gripe', 'groan', 'gross', 'group', 'grove', 'grown', 'grows', 'guard',
  'guess', 'guest', 'guide', 'guild', 'guilt', 'habit', 'haiku', 'happy', 'harsh',
  'haste', 'hated', 'hates', 'haunt', 'heads', 'heals', 'heard', 'heart', 'heavy',
  'hedge', 'heels', 'heirs', 'hello', 'helps', 'hence', 'herbs', 'highs', 'hills',
  'hints', 'hired', 'hives', 'hobby', 'holds', 'holes', 'holly', 'homes', 'honey',
  'honor', 'horns', 'horse', 'hosts', 'hotel', 'house', 'hover', 'human', 'humor',
  'hurry', 'hybrid', 'icily', 'ideal', 'idiom', 'idiot', 'igloo', 'image', 'imply',
  'incur', 'index', 'infer', 'ingot', 'inner', 'input', 'intro', 'irony', 'issue',
  'items', 'ivory', 'jelly', 'jerky', 'jewel', 'jocks', 'joins', 'joint', 'joker',
  'joust', 'judge', 'juice', 'jumbo', 'jumpy', 'juror', 'karma', 'kayak', 'kebab',
  'kicks', 'kills', 'kindly', 'kinds', 'kings', 'kites', 'knack', 'kneel', 'knelt',
  'knife', 'knock', 'known', 'knows', 'label', 'labor', 'laced', 'lacks', 'ladle',
  'lager', 'lakes', 'lamed', 'lamps', 'lance', 'lands', 'lanes', 'lapse', 'large',
  'laser', 'lasso', 'latch', 'later', 'laugh', 'layer', 'leach', 'leads', 'leafy',
  'leaks', 'leaps', 'learn', 'lease', 'least', 'leave', 'ledge', 'legal', 'lemon',
  'level', 'lever', 'light', 'liked', 'likes', 'limbs', 'limit', 'linen', 'lined',
  'lines', 'links', 'lions', 'lipid', 'lists', 'lived', 'liver', 'lives', 'loads',
  'loans', 'lobby', 'local', 'locks', 'lodge', 'lofty', 'logic', 'loose', 'lords',
  'loser', 'loses', 'lousy', 'loved', 'loves', 'lower', 'loyal', 'lucky', 'lunar',
  'lunch', 'lurch', 'lying', 'lyric', 'macro', 'madam', 'magic', 'maids', 'major',
  'maker', 'makes', 'males', 'mamas', 'manor', 'march', 'marsh', 'masks', 'match',
  'mates', 'maths', 'maybe', 'mayor', 'meals', 'means', 'meant', 'medal', 'media',
  'melon', 'melts', 'memos', 'mercy', 'merge', 'merit', 'merry', 'metal', 'meter',
  'metro', 'midst', 'might', 'mimic', 'miner', 'minor', 'minty', 'minus', 'mixed',
  'mixer', 'moans', 'modal', 'model', 'modem', 'moist', 'money', 'month', 'moody',
  'moose', 'moral', 'motel', 'motor', 'mound', 'mount', 'mouse', 'mouth', 'moved',
  'moves', 'movie', 'muddy', 'mules', 'mummy', 'munch', 'mural', 'muse', 'music',
  'muted', 'naive', 'naked', 'named', 'names', 'nasal', 'nasty', 'naval', 'needs',
  'nerdy', 'nerve', 'never', 'newly', 'news', 'nicer', 'niche', 'niece', 'night',
  'ninja', 'noble', 'noise', 'noisy', 'nomad', 'noons', 'norms', 'north', 'nosed',
  'notch', 'noted', 'notes', 'novel', 'nudge', 'nurse', 'nutty', 'nylon', 'oasis',
  'ocean', 'octal', 'offer', 'often', 'older', 'olive', 'onion', 'onset', 'opens',
  'opera', 'opted', 'optic', 'orbit', 'order', 'organ', 'other', 'ought', 'ounce',
  'outer', 'owned', 'oxide', 'paced', 'packs', 'pages', 'pains', 'paint', 'pairs',
  'panda', 'panes', 'panic', 'paper', 'parks', 'parts', 'party', 'pasta', 'paste',
  'patch', 'paths', 'pause', 'peace', 'peach', 'pearl', 'pedal', 'peers', 'penny',
  'perch', 'perky', 'petty', 'phase', 'phone', 'photo', 'piano', 'picks', 'piece',
  'piers', 'piety', 'pills', 'pilot', 'pinch', 'pines', 'pinks', 'pints', 'piped',
  'piper', 'pipes', 'pitch', 'pivot', 'pixel', 'pizza', 'place', 'plain', 'plane',
  'plant', 'plate', 'play', 'plaza', 'plead', 'pleat', 'plots', 'plows', 'pluck',
  'plumb', 'plume', 'plump', 'plush', 'poems', 'point', 'poise', 'poked', 'polar',
  'poles', 'polls', 'polyp', 'ponds', 'pools', 'popes', 'porch', 'pores', 'ports',
  'posed', 'poses', 'posit', 'posse', 'posts', 'pouch', 'pound', 'power', 'prawn',
  'prays', 'press', 'price', 'pride', 'prime', 'print', 'prior', 'prism', 'prize',
  'probe', 'prods', 'prone', 'proof', 'prose', 'proud', 'prove', 'prune', 'pulse',
  'punch', 'pupil', 'pure', 'purge', 'purse', 'queen', 'queer', 'query', 'quest',
  'queue', 'quick', 'quiet', 'quill', 'quilt', 'quirk', 'quite', 'quoth', 'rabbi',
  'racer', 'races', 'racks', 'radar', 'radio', 'rainy', 'raise', 'ranch', 'ranks',
  'rants', 'rapid', 'rare', 'raven', 'razor', 'reach', 'react', 'ready', 'realm',
  'rebel', 'refer', 'reign', 'relax', 'relay', 'relic', 'renew', 'repay', 'reply',
  'reset', 'retro', 'reuse', 'rhino', 'ridge', 'rifle', 'right', 'rigid', 'rings',
  'rinse', 'ripen', 'risen', 'rises', 'risky', 'rival', 'river', 'roads', 'roams',
  'roars', 'roast', 'robin', 'robot', 'rocks', 'rocky', 'rodeo', 'rogue', 'roles',
  'rolls', 'roofs', 'rooms', 'roots', 'ropes', 'roses', 'rouge', 'rough', 'round',
  'route', 'royal', 'ruder', 'rugby', 'ruled', 'ruler', 'rumor', 'runic', 'rural',
  'rusty', 'saber', 'sadly', 'safer', 'sage', 'sails', 'saint', 'salad', 'sales',
  'salty', 'sands', 'sandy', 'satin', 'sauce', 'sauna', 'saved', 'saver', 'saves',
  'savor', 'scale', 'scalp', 'scamp', 'scams', 'scans', 'scare', 'scarf', 'scary',
  'scene', 'scent', 'scion', 'scope', 'score', 'scorn', 'scour', 'scout', 'scowl',
  'scrap', 'screw', 'scrub', 'scuba', 'seals', 'seats', 'seeds', 'seeks', 'seems',
  'seize', 'sells', 'semis', 'sends', 'sense', 'serfs', 'serve', 'setup', 'seven',
  'sever', 'sewer', 'shade', 'shaft', 'shaky', 'shall', 'shame', 'shank', 'shape',
  'share', 'shark', 'sharp', 'shave', 'sheds', 'sheen', 'sheep', 'sheer', 'sheet',
  'shelf', 'shell', 'shied', 'shift', 'shine', 'shiny', 'ships', 'shire', 'shirk',
  'shirt', 'shock', 'shoot', 'shore', 'short', 'shown', 'shows', 'shred', 'shrew',
  'shrub', 'shrug', 'shuns', 'shut', 'shyly', 'sided', 'sides', 'siege', 'sieve',
  'sifts', 'sights', 'sigma', 'signs', 'silky', 'silly', 'silos', 'since', 'sines',
  'sinew', 'sings', 'sinks', 'sissy', 'sixth', 'sixty', 'sized', 'sizes', 'skate',
  'skids', 'skier', 'skies', 'skiff', 'skill', 'skimp', 'skirt', 'skull', 'slack',
  'slang', 'slant', 'slash', 'slate', 'slats', 'slave', 'sleek', 'sleep', 'sleet',
  'slept', 'slice', 'slick', 'slide', 'slime', 'sling', 'slink', 'slips', 'slope',
  'slosh', 'sloth', 'slums', 'slung', 'slurp', 'slush', 'small', 'smart', 'smash',
  'smear', 'smell', 'smelt', 'smile', 'smirk', 'smite', 'smith', 'smoke', 'smoky',
  'snack', 'snail', 'snake', 'snaps', 'snare', 'snarl', 'sneak', 'sneer', 'sniff',
  'snipe', 'snore', 'snort', 'snout', 'snowy', 'snuck', 'soaks', 'soaps', 'sober',
  'socks', 'sofas', 'softy', 'soggy', 'solar', 'solid', 'solve', 'sonar', 'sonic',
  'sorry', 'sorts', 'sound', 'south', 'space', 'spade', 'spake', 'spank', 'spans',
  'spare', 'spark', 'spasm', 'spawn', 'speak', 'spear', 'speck', 'speed', 'spell',
  'spend', 'spent', 'sperm', 'spice', 'spicy', 'spied', 'spies', 'spike', 'spill',
  'spine', 'spiny', 'spire', 'spite', 'split', 'spoke', 'spool', 'spoon', 'sport',
  'spout', 'spray', 'spree', 'sprig', 'spurn', 'spurt', 'squab', 'squad', 'squat',
  'squaw', 'stab', 'stack', 'staff', 'stage', 'staid', 'stain', 'stair', 'stake',
  'stale', 'stalk', 'stall', 'stamp', 'stand', 'stank', 'stare', 'stark', 'start',
  'stash', 'state', 'stave', 'stays', 'stead', 'steak', 'steal', 'steam', 'steed',
  'steel', 'steep', 'steer', 'stems', 'steno', 'stern', 'stew', 'stick', 'stiff',
  'still', 'stilt', 'sting', 'stink', 'stirs', 'stock', 'stoic', 'stoke', 'stole',
  'stomp', 'stone', 'stony', 'stood', 'stool', 'stoop', 'stops', 'store', 'storm',
  'story', 'stout', 'stove', 'strap', 'straw', 'stray', 'strep', 'strew', 'strip',
  'strut', 'stuck', 'study', 'stuff', 'stump', 'stung', 'stunk', 'stunt', 'style',
  'suave', 'sugar', 'suite', 'suits', 'sulky', 'sully', 'sunny', 'super', 'surge',
  'swamp', 'swans', 'swarm', 'swash', 'swath', 'swear', 'sweat', 'swede', 'sweep',
  'sweet', 'swell', 'swept', 'swift', 'swill', 'swims', 'swine', 'swing', 'swirl',
  'sword', 'swore', 'sworn', 'swung', 'syrup', 'table', 'taboo', 'tacit', 'tacky',
  'tails', 'taint', 'taken', 'taker', 'takes', 'talon', 'tamed', 'tamer', 'tango',
  'tanks', 'taper', 'tapir', 'tardy', 'tasks', 'taste', 'tasty', 'taunt', 'tawny',
  'teach', 'teams', 'tears', 'teary', 'tease', 'teddy', 'teems', 'teens', 'teeth',
  'tempo', 'tempt', 'tenor', 'tense', 'tenth', 'tepid', 'terms', 'terse', 'tests',
  'testy', 'thank', 'theft', 'their', 'theme', 'there', 'these', 'theta', 'thick',
  'thief', 'thigh', 'thing', 'think', 'third', 'thong', 'thorn', 'those', 'three',
  'threw', 'throb', 'throw', 'thrum', 'thumb', 'thump', 'thyme', 'tiara', 'tibia',
  'tidal', 'tides', 'tiger', 'tight', 'tiled', 'tiles', 'tills', 'tilts', 'timed',
  'timer', 'times', 'timid', 'tinge', 'tipsy', 'tired', 'tires', 'titan', 'title',
  'toast', 'today', 'toddy', 'token', 'tonal', 'tonic', 'tools', 'tooth', 'topic',
  'torch', 'torso', 'torus', 'total', 'touch', 'tough', 'tours', 'towed', 'towel',
  'tower', 'towns', 'toxic', 'toxin', 'trace', 'track', 'tract', 'trade', 'trail',
  'train', 'trait', 'tramp', 'trans', 'trash', 'trawl', 'tread', 'treat', 'trees',
  'trend', 'tress', 'triad', 'tribe', 'trice', 'trick', 'tried', 'tries', 'trill',
  'tripe', 'trips', 'trite', 'troop', 'trope', 'trout', 'truce', 'truck', 'truly',
  'trump', 'trunk', 'trust', 'truth', 'tulip', 'tuned', 'tuner', 'tunes', 'tunic',
  'turbo', 'tutor', 'twain', 'twang', 'tweak', 'tweed', 'tweet', 'twice', 'twins',
  'twirl', 'twist', 'tying', 'udder', 'ulcer', 'ultra', 'unbar', 'uncle', 'under',
  'undid', 'undue', 'unfed', 'unfit', 'unify', 'union', 'unite', 'unity', 'unlit',
  'unmet', 'unset', 'untie', 'until', 'unwed', 'unzip', 'upper', 'upset', 'urban',
  'urged', 'usage', 'users', 'usher', 'using', 'usual', 'utter', 'vague', 'valet',
  'valid', 'value', 'valve', 'vapor', 'vault', 'vegan', 'venom', 'verge', 'verse',
  'vests', 'vexed', 'video', 'views', 'vigor', 'villa', 'vines', 'vinyl', 'viola',
  'viper', 'viral', 'virus', 'visas', 'vises', 'vista', 'vital', 'vivid', 'vocal',
  'vodka', 'vogue', 'voice', 'voila', 'voted', 'voter', 'votes', 'vouch', 'vowed',
  'vowel', 'voxel', 'vying', 'waded', 'wader', 'wades', 'wafer', 'wager', 'wages',
  'wagon', 'waist', 'waits', 'waive', 'waked', 'wakes', 'walks', 'walls', 'walnut',
  'waltz', 'wands', 'waned', 'wanes', 'wants', 'wards', 'wares', 'warms', 'warns',
  'warts', 'washy', 'waste', 'watch', 'water', 'watts', 'waved', 'waver', 'waves',
  'waxed', 'weary', 'weave', 'wedge', 'weeds', 'weeks', 'weigh', 'weird', 'welds',
  'wells', 'welsh', 'whack', 'whale', 'wharf', 'wheat', 'wheel', 'where', 'which',
  'whiff', 'while', 'whine', 'whiny', 'whirl', 'whisk', 'white', 'whole', 'whomp',
  'whoop', 'whose', 'wicks', 'widen', 'wider', 'width', 'wield', 'wifey', 'wight',
  'wilds', 'wills', 'wilts', 'wimps', 'wince', 'winch', 'winds', 'windy', 'wines',
  'wings', 'winks', 'wiped', 'wiper', 'wires', 'wired', 'wised', 'wiser', 'wishy',
  'witch', 'withe', 'wives', 'woken', 'womps', 'woody', 'wools', 'words', 'works',
  'world', 'worms', 'worry', 'worse', 'worst', 'worth', 'would', 'wound', 'woven',
  'wrack', 'wraps', 'wrath', 'wreak', 'wreck', 'wrest', 'wring', 'wrist', 'write',
  'wrong', 'wrote', 'wrung', 'yacht', 'yanks', 'yards', 'yarns', 'years', 'yeast',
  'yells', 'yield', 'yodel', 'young', 'yours', 'youth', 'zebra', 'zesty', 'zonal',
  'zooms',
];

// ─────────────────────────────────────────────
// ADVANCED — mostly 6–8 letter words
// ─────────────────────────────────────────────
const ADVANCED_WORDS: string[] = [
  'absent', 'accept', 'access', 'across', 'action', 'active', 'actual', 'adjust',
  'admire', 'advice', 'afford', 'afraid', 'agency', 'agenda', 'almost', 'always',
  'amount', 'animal', 'another', 'answer', 'anyone', 'anyway', 'appear', 'around',
  'arrive', 'artist', 'asleep', 'aspect', 'assess', 'assist', 'assume', 'attach',
  'attack', 'attend', 'autumn', 'author', 'avenue', 'backup', 'barely', 'battle',
  'beauty', 'became', 'become', 'before', 'behalf', 'behave', 'behind', 'belief',
  'belong', 'better', 'beyond', 'binary', 'border', 'bottle', 'bottom', 'branch',
  'breath', 'bridge', 'bright', 'broken', 'browser', 'budget', 'bullet', 'butter',
  'button', 'camera', 'cancel', 'cancer', 'cannot', 'canvas', 'carbon', 'career',
  'castle', 'caught', 'center', 'change', 'charge', 'cheese', 'cherry', 'choice',
  'choose', 'chosen', 'church', 'circle', 'client', 'closed', 'closer', 'coffee',
  'column', 'combat', 'coming', 'common', 'comply', 'cookie', 'copper', 'corner',
  'correct', 'costly', 'cotton', 'couple', 'course', 'covers', 'create', 'credit',
  'crisis', 'critic', 'crowds', 'cruise', 'custom', 'danger', 'dating', 'dazzle',
  'debate', 'decade', 'decide', 'deeply', 'defeat', 'defend', 'define', 'degree',
  'delete', 'demand', 'depart', 'depend', 'deploy', 'design', 'desire', 'detail',
  'detect', 'device', 'devote', 'differ', 'dinner', 'direct', 'divide', 'dollar',
  'domain', 'double', 'driver', 'during', 'duster', 'easily', 'editor', 'effect',
  'effort', 'either', 'eldest', 'embark', 'emblem', 'emerge', 'empire', 'employ',
  'enable', 'ending', 'energy', 'engine', 'enough', 'ensure', 'entire', 'entity',
  'equity', 'escape', 'estate', 'ethics', 'euro', 'evenly', 'events', 'except',
  'excess', 'excite', 'excuse', 'expand', 'expect', 'expert', 'export', 'extend',
  'extent', 'fabric', 'facing', 'factor', 'fairly', 'fallen', 'family', 'famous',
  'farmer', 'father', 'fellow', 'female', 'figure', 'filter', 'finale', 'finder',
  'finger', 'finish', 'fiscal', 'flavor', 'flight', 'flower', 'follow', 'forced',
  'forest', 'forget', 'formal', 'format', 'former', 'fossil', 'foster', 'fourth',
  'framed', 'freely', 'french', 'friend', 'frozen', 'future', 'gadget', 'galaxy',
  'garden', 'gather', 'gender', 'gentle', 'gentry', 'global', 'glossy', 'golden',
  'google', 'gospel', 'gossip', 'govern', 'grader', 'graded', 'grades', 'grands',
  'grant', 'graphic', 'grasps', 'grass', 'gravel', 'greatly', 'greens', 'guitar',
  'gullet', 'hammer', 'handed', 'handle', 'happen', 'harbor', 'hardly', 'having',
  'header', 'health', 'heated', 'height', 'helper', 'hidden', 'highly', 'hockey',
  'holder', 'honest', 'honor', 'hornet', 'horror', 'hostel', 'hostile', 'humble',
  'hungry', 'hunter', 'hybrid', 'ignore', 'impact', 'import', 'income', 'indeed',
  'indoor', 'infant', 'inform', 'injury', 'insect', 'insert', 'inside', 'intact',
  'intend', 'intend', 'invest', 'invite', 'island', 'itself', 'jacket', 'jersey',
  'jewelry', 'joint', 'jungle', 'junior', 'justly', 'kettle', 'keyboard', 'kidney',
  'killer', 'kindly', 'kingdom', 'kitchen', 'knight', 'ladder', 'lately', 'latest',
  'latter', 'launch', 'lawyer', 'leader', 'league', 'legacy', 'legend', 'leisure',
  'lender', 'length', 'lesson', 'letter', 'likely', 'linear', 'listen', 'little',
  'living', 'locate', 'lonely', 'longer', 'loosen', 'lovely', 'lowers', 'luxury',
  'magnet', 'mainly', 'makeup', 'manage', 'manner', 'manual', 'margin', 'marine',
  'marked', 'market', 'marter', 'masses', 'master', 'matter', 'mature', 'maybe',
  'meaner', 'meaning', 'medal', 'median', 'medium', 'member', 'memory', 'mental',
  'merely', 'merger', 'method', 'middle', 'miller', 'mining', 'minute', 'mirror',
  'mobile', 'modern', 'modest', 'module', 'moment', 'mostly', 'mother', 'motion',
  'mostly', 'museum', 'muscle', 'myself', 'namely', 'narrow', 'nation', 'nature',
  'nearby', 'nearly', 'needle', 'nephew', 'nights', 'nobody', 'normal', 'notice',
  'notion', 'novelty', 'nuclear', 'number', 'object', 'obtain', 'occupy', 'ocean',
  'office', 'oldest', 'onward', 'opaque', 'option', 'orange', 'orbital', 'origin',
  'outfit', 'outlet', 'output', 'overdo', 'overly', 'oxygen', 'packet', 'palace',
  'parade', 'parcel', 'parent', 'partly', 'passage', 'passes', 'passion', 'patent',
  'patrol', 'people', 'pepper', 'period', 'permit', 'person', 'phrase', 'picked',
  'picnic', 'pillar', 'planet', 'player', 'please', 'plenty', 'pocket', 'poetic',
  'police', 'policy', 'polite', 'ponder', 'possess', 'poster', 'potato', 'powder',
  'prefer', 'pretty', 'prince', 'prison', 'profit', 'proper', 'protect', 'proud',
  'proven', 'public', 'pursue', 'puzzle', 'quaint', 'quarry', 'quench', 'query',
  'quiet', 'quiver', 'quorum', 'rabbit', 'racing', 'radial', 'radius', 'raised',
  'ranger', 'rarely', 'rather', 'rating', 'reader', 'reason', 'recall', 'recent',
  'recipe', 'record', 'redeem', 'reduce', 'reform', 'refuge', 'refuse', 'regain',
  'regard', 'region', 'regret', 'reject', 'relate', 'relief', 'remain', 'remark',
  'remedy', 'remind', 'remote', 'remove', 'render', 'rental', 'repair', 'repeat',
  'report', 'rescue', 'resist', 'resort', 'result', 'resume', 'retail', 'retain',
  'retire', 'return', 'reveal', 'review', 'reward', 'ribbon', 'richer', 'ridden',
  'rifle', 'rigged', 'rising', 'ritual', 'rocket', 'roller', 'room', 'roster',
  'rotate', 'rotten', 'rubber', 'rugged', 'ruling', 'rumor', 'runway', 'rural',
  'saddle', 'safari', 'safely', 'safety', 'salary', 'salmon', 'sample', 'sander',
  'sanity', 'savage', 'savior', 'saving', 'saying', 'scared', 'scenic', 'scheme',
  'school', 'scoped', 'scopes', 'scorer', 'screen', 'script', 'search', 'season',
  'second', 'secret', 'sector', 'secure', 'seeing', 'select', 'seller', 'senior',
  'sensor', 'served', 'server', 'settle', 'severe', 'shadow', 'shaken', 'shaped',
  'shares', 'shaver', 'shield', 'should', 'shower', 'shrink', 'signal', 'silent',
  'silver', 'simple', 'simply', 'single', 'sister', 'skater', 'sleeve', 'slight',
  'slowly', 'smoked', 'smooth', 'soccer', 'social', 'socket', 'soften', 'solely',
  'solemn', 'solid', 'solved', 'solver', 'sorry', 'source', 'spaced', 'spades',
  'speech', 'spider', 'spiral', 'spirit', 'splash', 'spoken', 'sponge', 'spread',
  'spring', 'sproud', 'square', 'stable', 'stages', 'stamps', 'stance', 'stand',
  'staple', 'starch', 'stared', 'starry', 'stated', 'states', 'status', 'stayed',
  'steady', 'stolen', 'strain', 'strand', 'straws', 'streak', 'stream', 'street',
  'stress', 'strict', 'strike', 'string', 'stripe', 'strode', 'stroke', 'strong',
  'struck', 'studio', 'stuff', 'stupid', 'submit', 'subtle', 'suburb', 'sudden',
  'suffer', 'summer', 'summit', 'sunken', 'sunset', 'supply', 'surely', 'surfer',
  'surfing', 'survey', 'switch', 'sword', 'symbol', 'system', 'tablet', 'tackle',
  'talent', 'tangle', 'target', 'taught', 'temper', 'temple', 'tenant', 'tender',
  'tennis', 'thanks', 'theirs', 'theory', 'thirst', 'thirty', 'thorough', 'though',
  'thread', 'threat', 'thrive', 'throat', 'throw', 'throne', 'thrush', 'thrust',
  'thwart', 'ticket', 'timber', 'timing', 'tingle', 'tinker', 'tipper', 'tiptoe',
  'tissue', 'title', 'toast', 'tongue', 'tooth', 'topic', 'topple', 'torrent',
  'tossup', 'tough', 'toward', 'towel', 'tower', 'toxic', 'tracer', 'tracks',
  'traffic', 'tragedy', 'trails', 'train', 'transit', 'travel', 'treaty', 'treble',
  'trench', 'trendy', 'trials', 'tribal', 'tricks', 'tries', 'trifle', 'trilogy',
  'triple', 'trophy', 'troupe', 'truant', 'truly', 'trumpet', 'trunks', 'trust',
  'trying', 'tunnel', 'turbo', 'turner', 'twelve', 'twenty', 'twice', 'twin',
  'twists', 'tycoon', 'typist', 'tyrant', 'umpire', 'unable', 'unfair', 'unhappy',
  'unique', 'united', 'unless', 'unlike', 'unload', 'unlock', 'unmask', 'unpack',
  'unseen', 'unsung', 'untold', 'unused', 'unwise', 'uphill', 'uphold', 'upkeep',
  'upload', 'upon', 'uproar', 'uproot', 'upset', 'upward', 'urgent', 'useful',
  'values', 'valve', 'vampire', 'vanish', 'vapor', 'varied', 'varies', 'varied',
  'vastly', 'vector', 'vehicular', 'vendor', 'vent', 'verbal', 'verge', 'verify',
  'versed', 'victim', 'victor', 'video', 'viewer', 'viking', 'village', 'vine',
  'vintage', 'violet', 'violin', 'viper', 'viral', 'vision', 'visit', 'visual',
  'vital', 'vivid', 'vocal', 'vodka', 'vogue', 'volume', 'voted', 'voter', 'votes',
  'voyage', 'wading', 'walked', 'walker', 'wallet', 'wander', 'warden', 'warm',
  'warmed', 'warmth', 'warning', 'warped', 'warrant', 'warrior', 'washed', 'waste',
  'wasted', 'watch', 'water', 'wattage', 'wavering', 'weaken', 'weaker', 'wealth',
  'weapon', 'weaver', 'webcam', 'wedge', 'weeder', 'weekly', 'weighed', 'weight',
  'weird', 'welder', 'wellness', 'whacky', 'wharf', 'whenever', 'wherever', 'whiff',
  'whilst', 'whiner', 'whisper', 'whistle', 'whoever', 'whole', 'wholly', 'wicked',
  'wider', 'widow', 'wildly', 'willed', 'willing', 'winker', 'winner', 'winter',
  'wisdom', 'wisely', 'withdraw', 'within', 'without', 'witness', 'witted', 'wizard',
  'wobble', 'wonder', 'wooded', 'wooden', 'worker', 'worms', 'worried', 'worst',
  'worthy', 'wound', 'woven', 'wrap', 'wreck', 'wrench', 'wrestle', 'wretch',
  'wring', 'wrinkle', 'writer', 'written', 'wrong', 'wrote', 'yanked', 'yanked',
  'yapping', 'yawning', 'yearly', 'yellow', 'yield', 'yipping', 'yodel', 'yogurt',
  'younger', 'youthful', 'zealot', 'zebra', 'zenith', 'zephyr', 'zigzag', 'zinc',
  'zinger', 'zipper', 'zombie', 'zoning',
];

// ─────────────────────────────────────────────
// EXPERT — longer, commonly used English words (9+ letters)
// ─────────────────────────────────────────────
const EXPERT_WORDS: string[] = [
  'absolutely', 'accident', 'accurate', 'achieve', 'activity', 'actually',
  'addition', 'adequate', 'advanced', 'adventure', 'advertise', 'afternoon',
  'agreement', 'alongside', 'although', 'ambition', 'analysis', 'announce',
  'anything', 'anywhere', 'apparent', 'appendix', 'applause', 'approach',
  'approval', 'argument', 'arrangement', 'associate', 'assumption', 'atmosphere',
  'attention', 'attitude', 'attraction', 'available', 'awareness', 'background',
  'beautiful', 'beginning', 'behaviour', 'believable', 'benefit', 'birthday',
  'boundary', 'breakfast', 'brilliant', 'broadcast', 'brother', 'building',
  'business', 'calendar', 'campaign', 'candidate', 'careful', 'celebrate',
  'ceremony', 'challenge', 'champion', 'chapter', 'character', 'chemical',
  'chocolate', 'circumstance', 'classical', 'classroom', 'clipboard', 'clothing',
  'coincide', 'colleague', 'collection', 'collector', 'collision', 'colourful',
  'comfortable', 'commercial', 'commission', 'community', 'companion', 'completely',
  'component', 'comprehend', 'computer', 'concerning', 'conclude', 'condition',
  'conference', 'confidence', 'confident', 'confront', 'confused', 'congress',
  'connection', 'conscious', 'consider', 'constant', 'construct', 'container',
  'contemporary', 'contention', 'continent', 'continue', 'contract', 'contrary',
  'contribute', 'controversy', 'convenient', 'convention', 'conversation',
  'corporate', 'correctly', 'corridor', 'cosmetics', 'council', 'counsellor',
  'counter', 'countless', 'courteous', 'courtesy', 'coverage', 'creative',
  'creature', 'criminal', 'criticism', 'criticize', 'cultural', 'currently',
  'curriculum', 'customer', 'damaging', 'dangerous', 'daughter', 'deadline',
  'december', 'decision', 'declaration', 'dedicate', 'definitely', 'definition',
  'delegate', 'delicious', 'democracy', 'democratic', 'demonstrate', 'departure',
  'dependent', 'deposit', 'depressed', 'describe', 'designer', 'desirable',
  'desktop', 'desperate', 'destination', 'detailed', 'developer', 'devotion',
  'dialogue', 'diamond', 'difference', 'different', 'difficult', 'dilemma',
  'dimension', 'diploma', 'direction', 'director', 'disability', 'disagree',
  'disappear', 'disappoint', 'disaster', 'discipline', 'discomfort', 'discount',
  'discovery', 'discussion', 'disease', 'dismissal', 'display', 'disposable',
  'dispute', 'disrupt', 'distance', 'distant', 'distinct', 'distinction',
  'distribute', 'district', 'disturb', 'diverse', 'diversion', 'division',
  'doctrine', 'document', 'domestic', 'dominant', 'dominate', 'donation',
  'doorway', 'dormant', 'download', 'dramatic', 'dreadful', 'dropdown',
  'duplicate', 'dynamic', 'earnings', 'economic', 'economy', 'ecosystem',
  'educate', 'education', 'effective', 'efficient', 'elaborate', 'election',
  'electric', 'elegant', 'element', 'elephant', 'elevation', 'eligible',
  'eliminate', 'eloquent', 'embassy', 'embrace', 'emerging', 'emigrate',
  'emission', 'emotion', 'emphasis', 'employer', 'encounter', 'encourage',
  'endorse', 'endurance', 'energetic', 'enforced', 'engineer', 'enormous',
  'ensemble', 'entertain', 'enthusiasm', 'entirely', 'entrance', 'envelope',
  'environment', 'episode', 'equality', 'equation', 'equipment', 'essential',
  'establish', 'estate', 'estimate', 'ethics', 'everyday', 'everyone',
  'evidence', 'evident', 'evolution', 'excellent', 'exception', 'exchange',
  'excitement', 'exclaim', 'exercise', 'exhaust', 'exhibition', 'existence',
  'expansion', 'expectation', 'expensive', 'experience', 'experiment', 'expertise',
  'explanation', 'explicit', 'explored', 'extension', 'extensive', 'external',
  'extreme', 'fabulous', 'familiar', 'favourite', 'feasible', 'federal',
  'festival', 'frequent', 'friendly', 'frontier', 'function', 'fundamental',
  'generally', 'generate', 'generator', 'generous', 'genetics', 'genuine',
  'geometry', 'glorious', 'government', 'graduate', 'grateful', 'grocery',
  'happiness', 'hardware', 'headline', 'heritage', 'historical', 'homemaker',
  'homework', 'honestly', 'horizon', 'hospital', 'humanity', 'husband',
  'identical', 'identify', 'identity', 'ignorant', 'illustrate', 'imagination',
  'imagine', 'immense', 'imminent', 'important', 'improve', 'improvement',
  'incident', 'include', 'increase', 'incredible', 'independence', 'independent',
  'indicate', 'individual', 'industrial', 'industry', 'inevitable', 'infected',
  'influence', 'informal', 'information', 'ingredient', 'inherit', 'initial',
  'initiate', 'innocent', 'innovation', 'insistence', 'inspection', 'inspiration',
  'install', 'instance', 'instant', 'instead', 'institute', 'instruction',
  'instrument', 'integrate', 'intended', 'interest', 'interior', 'internal',
  'internet', 'interview', 'introduce', 'invention', 'inventory', 'investigate',
  'invitation', 'involve', 'isolated', 'journal', 'journalist', 'journey',
  'judgment', 'judicial', 'junction', 'kindness', 'knowledge', 'laboratory',
  'landscape', 'language', 'laughter', 'lavender', 'leadership', 'learning',
  'leisure', 'lifecycle', 'lifetime', 'lightning', 'likewise', 'literary',
  'literature', 'location', 'lunchtime', 'magazine', 'magnetic', 'maintain',
  'majority', 'management', 'manager', 'managing', 'manifold', 'manipulate',
  'manufacture', 'marathon', 'material', 'maternal', 'mathematics', 'maximum',
  'meaningful', 'meantime', 'measure', 'mechanic', 'mechanism', 'medication',
  'medicine', 'medieval', 'meeting', 'memorable', 'memorial', 'mental',
  'mention', 'message', 'metadata', 'midnight', 'military', 'mineral',
  'minister', 'ministry', 'minority', 'minute', 'miracle', 'miscarriage',
  'molecule', 'momentum', 'monarchy', 'monitor', 'monopoly', 'monument',
  'morning', 'mortgage', 'mountain', 'movement', 'multiple', 'municipal',
  'murder', 'mystical', 'narrative', 'national', 'natural', 'navigate',
  'necessary', 'negative', 'negotiate', 'neighbor', 'network', 'nighttime',
  'nominate', 'northern', 'notebook', 'noticeable', 'november', 'nucleus',
  'nuisance', 'numerous', 'observer', 'obstacle', 'occasion', 'occupy',
  'occurrence', 'october', 'operate', 'opinion', 'opponent', 'opportunity',
  'opposite', 'optimism', 'optional', 'ordinary', 'organize', 'origin',
  'original', 'ornament', 'outcome', 'outdoor', 'outline', 'output', 'overall',
  'overcome', 'overlook', 'overseas', 'overtime', 'overview', 'painful',
  'pamphlet', 'parallel', 'particle', 'passport', 'patience', 'patriot',
  'peaceful', 'peculiar', 'pedagogy', 'penalty', 'penetrate', 'pension',
  'perceive', 'percentage', 'perceive', 'perfect', 'perform', 'performance',
  'perhaps', 'permanent', 'persist', 'personal', 'personality', 'perspective',
  'persuade', 'petition', 'phantom', 'philosophy', 'physical', 'physician',
  'pioneer', 'platform', 'pleasure', 'plumber', 'poetical', 'politician',
  'portable', 'portrait', 'positive', 'possess', 'possibility', 'possible',
  'possibly', 'posture', 'potential', 'poverty', 'practical', 'practitioner',
  'precaution', 'precise', 'predict', 'preferable', 'premiere', 'presence',
  'preserve', 'pressure', 'pretend', 'pretty', 'prevent', 'previous',
  'primary', 'principal', 'principle', 'priority', 'prisoner', 'probable',
  'probably', 'problem', 'procedure', 'process', 'produce', 'producer',
  'product', 'profession', 'professor', 'profile', 'profound', 'program',
  'progress', 'project', 'prominent', 'promise', 'promote', 'promotion',
  'prompt', 'properly', 'property', 'proposal', 'proposition', 'prospect',
  'prosperity', 'protect', 'protocol', 'province', 'publicly', 'publisher',
  'purchase', 'pursuit', 'puzzling', 'quantity', 'question', 'questionnaire',
  'racetrack', 'radical', 'rainfall', 'rationale', 'reaction', 'readily',
  'realistic', 'reality', 'realize', 'reasonably', 'receive', 'recent',
  'reception', 'recipe', 'recognize', 'recommend', 'recover', 'recovery',
  'recreate', 'recruit', 'recycle', 'redirect', 'reduced', 'referee',
  'reference', 'reflect', 'reform', 'refugee', 'refusal', 'regarding',
  'regardless', 'regiment', 'register', 'regulation', 'rehearse', 'reject',
  'relate', 'relation', 'relative', 'relax', 'relevant', 'reliable',
  'relieve', 'reluctant', 'remember', 'remind', 'remnant', 'remote',
  'removal', 'removed', 'renaissance', 'render', 'renewal', 'repair',
  'repeated', 'replace', 'reporter', 'represent', 'reproduce', 'republic',
  'require', 'research', 'resemble', 'reservation', 'reserve', 'resident',
  'resign', 'resist', 'resolution', 'resolve', 'resource', 'respond',
  'response', 'responsibility', 'restaurant', 'restore', 'restrict',
  'result', 'retail', 'retain', 'retreat', 'retrieve', 'return', 'reveal',
  'revenge', 'revenue', 'reverse', 'review', 'revise', 'revival', 'revolve',
  'reward', 'rhythm', 'ridiculous', 'romantic', 'safeguard', 'sandwich',
  'satellite', 'scenario', 'schedule', 'scholar', 'scholarship', 'science',
  'scientific', 'scissors', 'sculpture', 'secondary', 'section', 'security',
  'selection', 'sensible', 'sentence', 'separate', 'sequence', 'sergeant',
  'serial', 'series', 'service', 'session', 'setting', 'settle', 'settlement',
  'severe', 'sharpen', 'shelter', 'shipping', 'shopping', 'shoulder',
  'sideways', 'signature', 'significant', 'similar', 'simple', 'simplify',
  'simulate', 'sincere', 'singular', 'situation', 'sketch', 'slender',
  'snapshot', 'society', 'software', 'soldier', 'solution', 'somebody',
  'someone', 'something', 'sometimes', 'somewhere', 'southern', 'spacecraft',
  'speaker', 'special', 'specialist', 'species', 'specific', 'spectacle',
  'spectrum', 'speculate', 'spelling', 'splendid', 'spokesperson', 'sponsor',
  'sporadic', 'spouse', 'spread', 'standard', 'standing', 'stapler', 'statement',
  'statistics', 'statue', 'status', 'stayed', 'staying', 'steadily', 'stiffen',
  'stimulate', 'stomach', 'storage', 'stranger', 'strategy', 'strength',
  'stress', 'strictly', 'struggle', 'student', 'studied', 'studio', 'stunning',
  'subject', 'submit', 'subordinate', 'subsequent', 'substance', 'substantial',
  'subtle', 'succeed', 'success', 'successful', 'sufficient', 'suggestion',
  'suitable', 'summarize', 'summary', 'superb', 'superior', 'supervisor',
  'supplement', 'supplier', 'supply', 'support', 'suppose', 'supreme',
  'surgeon', 'surprise', 'surround', 'survival', 'survive', 'suspect',
  'suspend', 'sustain', 'sustainable', 'swallow', 'swimsuit', 'switch',
  'symbol', 'sympathy', 'symptom', 'systematic', 'tablespoon', 'tactical',
  'talented', 'tangible', 'technology', 'teenager', 'telephone', 'telescope',
  'television', 'temperature', 'temporary', 'temptation', 'terminal', 'terrible',
  'territory', 'testimony', 'textbook', 'theatre', 'theirs', 'theology',
  'theoretical', 'therapy', 'therefore', 'thirsty', 'thorough', 'thoughtful',
  'thousand', 'threaten', 'threshold', 'throughout', 'thumbnail', 'timetable',
  'titanium', 'together', 'tolerance', 'tomorrow', 'tornado', 'tourniquet',
  'tradition', 'traditional', 'traffic', 'tragedy', 'trainer', 'transfer',
  'transform', 'translate', 'transmit', 'transparent', 'transport', 'treasure',
  'treatment', 'triangle', 'tribunal', 'trillion', 'triumph', 'tropical',
  'troublesome', 'trustee', 'trustworthy', 'tuition', 'tunnel', 'turbine',
  'tutorial', 'typical', 'ultimate', 'ultrasonic', 'unanimous', 'uncomfortable',
  'underline', 'underneath', 'understand', 'underwater', 'unfortunate',
  'unfortunately', 'universal', 'universe', 'university', 'unlawful', 'unlikely',
  'unlimited', 'unpleasant', 'unprecedented', 'unusual', 'upgrade', 'upholstery',
  'urban', 'useful', 'utility', 'vacation', 'vacuum', 'valid', 'valuable',
  'variable', 'vehicle', 'velocity', 'ventilation', 'venture', 'vertical',
  'veteran', 'victorious', 'victory', 'violate', 'violent', 'virtual',
  'virtually', 'virtue', 'visible', 'vision', 'visitor', 'visual', 'vital',
  'vitamin', 'vocal', 'voltage', 'volume', 'volunteer', 'voyage', 'warranty',
  'weakness', 'wealthy', 'weather', 'website', 'wedding', 'weekday', 'weekend',
  'weight', 'welcome', 'welfare', 'western', 'wherever', 'whichever',
  'whisper', 'willingness', 'windswept', 'wonderful', 'workshop', 'worship',
  'worthwhile', 'wrestler', 'yardstick', 'yesterday', 'youngster', 'yourself',
];

// ─────────────────────────────────────────────
// Build a deduplicated master list
// ─────────────────────────────────────────────
const ALL_WORDS: string[] = [...BEGINNER_WORDS, ...INTERMEDIATE_WORDS, ...ADVANCED_WORDS, ...EXPERT_WORDS];

function dedupe(arr: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const w of arr) {
    const clean = w.toLowerCase().trim();
    if (clean.length >= 2 && !seen.has(clean)) {
      seen.add(clean);
      result.push(clean);
    }
  }
  return result;
}

const BEGINNER = dedupe(BEGINNER_WORDS);
const INTERMEDIATE = dedupe(INTERMEDIATE_WORDS);
const ADVANCED = dedupe(ADVANCED_WORDS);
const EXPERT = dedupe(EXPERT_WORDS);
const ALL = dedupe(ALL_WORDS);

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Settings-driven pools for the Space Shooter
const SHORT_POOL = [...BEGINNER, ...INTERMEDIATE.filter((w) => w.length <= 5)];
const LONG_POOL = [...ADVANCED, ...EXPERT];

// ─────────────────────────────────────────────
// Public API (signatures preserved)
// ─────────────────────────────────────────────
export function randomWord(level: number, wordLength: 'mixed' | 'short' | 'long'): string {
  let pool: string[];
  const r = Math.random();

  if (wordLength === 'short') {
    pool = SHORT_POOL;
  } else if (wordLength === 'long') {
    pool = LONG_POOL;
  } else if (level <= 2) {
    // Early levels: mostly beginner/intermediate
    pool = r < 0.55 ? BEGINNER : r < 0.9 ? INTERMEDIATE : ADVANCED;
  } else if (level <= 5) {
    pool = r < 0.3 ? BEGINNER : r < 0.7 ? INTERMEDIATE : r < 0.93 ? ADVANCED : EXPERT;
  } else if (level <= 9) {
    pool = r < 0.15 ? BEGINNER : r < 0.45 ? INTERMEDIATE : r < 0.8 ? ADVANCED : EXPERT;
  } else {
    pool = r < 0.08 ? BEGINNER : r < 0.3 ? INTERMEDIATE : r < 0.68 ? ADVANCED : EXPERT;
  }

  let word = pick(pool);
  let guard = 0;
  while (word.length > 14 && guard < 5) {
    word = pick(pool);
    guard++;
  }
  return word;
}

export function randomWordSequence(count: number, level: number, wordLength: 'mixed' | 'short' | 'long'): string[] {
  const words: string[] = [];
  const used = new Set<string>();
  const shuffled = shuffle(ALL);
  let i = 0;
  while (words.length < count && i < shuffled.length * 3) {
    const w = randomWord(level, wordLength);
    if (!used.has(w)) {
      used.add(w);
      words.push(w);
    } else {
      const candidate = shuffled[i % shuffled.length];
      if (!used.has(candidate)) {
        used.add(candidate);
        words.push(candidate);
      }
    }
    i++;
  }
  return words;
}

export function randomParagraph(minWords: number): string[] {
  const out: string[] = [];
  const used = new Set<string>();
  const shuffled = shuffle(ALL);
  let idx = 0;
  while (out.length < minWords && idx < shuffled.length) {
    const w = shuffled[idx];
    if (!used.has(w)) {
      used.add(w);
      out.push(w);
    }
    idx++;
  }
  // Fallback: if we ran through the entire shuffled list (unlikely with 800+ words)
  // allow repeats to fill the remaining slots.
  while (out.length < minWords) {
    out.push(pick(ALL));
  }
  return out;
}
