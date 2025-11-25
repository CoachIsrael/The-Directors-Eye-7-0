import React, { useState } from 'react';

interface PromptBookProps {
    onClose: () => void;
    onSelectPrompt: (prompt: string, category: 'solo' | 'couple' | 'family') => void;
}

const PROMPTS = {
    Solo: [
        "A hyper-realistic portrait of a woman wrapping herself in a chunky cream knit blanket by a frosted window, holding a steaming mug of cocoa, soft warm lighting.",
        "A glamorous New Year's Eve portrait in a sparkling gold sequin dress, holding a sparkler, bokeh city lights in the background, festive and luxurious.",
        "Walking through a snowy European Christmas market at night, wearing a stylish red wool coat and beret, soft snowfall, glowing market stalls.",
        "A cozy winter morning scene, sitting in a window nook wearing silk pajamas, reading a book, snow visible outside, soft morning light.",
        "High-fashion editorial shot in a snowy forest, wearing a dramatic faux fur coat and diamond earrings, majestic winter wonderland atmosphere.",
        "Casual holiday vibe: wearing a festive 'Ugly Christmas Sweater' and jeans, laughing while holding a wrapped gift, warm fireplace background.",
        "A cinematic shot of a man in a tailored tuxedo raising a glass of champagne at a luxury holiday gala, crystal chandeliers in the background.",
        "Winter sport chic: posing with a snowboard on a snowy peak, wearing a stylish white ski suit and mirrored goggles, blue sky and bright sun.",
        "Relaxed portrait by the fireplace, wearing cashmere loungewear, soft firelight glow on face, holding a glass of red wine.",
        "Ice skating at Rockefeller Center, wearing a vintage-inspired winter outfit with earmuffs and mittens, motion blur of skaters in background.",
        "A magical portrait blowing snow from hands, close up, snowflakes caught in eyelashes, wearing a fuzzy white hat and scarf.",
        "Standing in front of a giant, beautifully decorated Christmas tree in a luxury hotel lobby, wearing an elegant emerald green evening gown.",
        "Baking holiday cookies in a rustic kitchen, wearing a festive apron, flour on nose, warm and candid atmosphere.",
        "Shopping for gifts on a snowy 5th Avenue, carrying many shopping bags, wearing a stylish trench coat and scarf, city lights reflecting on wet pavement.",
        "A serene winter spa portrait, relaxing in an outdoor hot tub surrounded by snow, steam rising, peaceful expression.",
        "Wearing a Santa hat and holding a puppy with a red ribbon, sitting on a rug in front of a fireplace, cute and heartwarming.",
        "A moody, artistic shot of a person looking out a window at a blizzard, reflection in the glass, wearing a thick cable knit sweater.",
        "Sipping eggnog at a holiday house party, wearing a velvet blazer, laughing, warm ambient party lighting.",
        "A playful shot throwing a snowball, dynamic action, wearing a colorful winter puffer jacket and beanie.",
        "Decorating a gingerbread house, concentrated expression, wearing a festive headband, kitchen setting with holiday clutter.",
        "Portrait in a sleigh ride, wrapped in a plaid blanket, snowy forest background, horses visible in distance.",
        "A sophisticated winter portrait wearing a white turtleneck and diamond jewelry, lighting is crisp and cool like winter sun.",
        "Opening a gift with a look of pure joy, sitting on the floor amidst torn wrapping paper, wearing comfortable holiday pajamas.",
        "A winter fashion close-up: red lipstick, snowflakes in hair, faux fur hood framing the face.",
        "Sitting on a velvet armchair next to a roaring fire, reading 'The Night Before Christmas', classic holiday atmosphere.",
        "Standing under mistletoe, looking up with a hopeful smile, wearing a festive cocktail dress.",
        "A rustic winter woods portrait, holding a lantern, wearing a flannel shirt and vest, twilight lighting.",
        "Enjoying a candy cane, playful expression, festive red and white makeup look, studio lighting.",
        "A glamorous 'Ice Queen' conceptual makeup look with silver accents and frost effects, high fashion lighting.",
        "Walking a dog in the snow, both wearing matching holiday sweaters, suburban winter street background.",
        "A reflective moment lighting a menorah, warm candlelight illuminating the face, peaceful and spiritual.",
        "Ringing in the New Year with a noisemaker and party hat, confetti falling around, high energy celebration.",
        "A minimalist winter portrait: white outfit on white background, high key lighting, pure and ethereal.",
        "Holding a wreath, standing at a rustic wooden front door, welcoming expression, snowy porch setting.",
        "A cyberpunk holiday vibe: neon lights, futuristic winter fashion, snowy city street at night.",
        "A vintage 1950s style holiday portrait: pin-up curls, red lipstick, holding a vintage ornament.",
        "Cozy in a cabin: looking out at a frozen lake, wrapped in a buffalo plaid blanket, steaming tea.",
        "A candid laugh while ice skating, falling down but smiling, wearing a cute beanie and scarf.",
        "Luxurious shopping spree: walking out of a high-end store with designer bags, snowy street, chic winter coat.",
        "A dramatic silhouette against a bright snowy landscape, sun flaring behind, wearing a long coat."
    ],
    Couple: [
        "A romantic couple kissing under the mistletoe in a doorway, soft focus background, wearing matching holiday formal wear.",
        "Couple ice skating hand-in-hand at a crowded outdoor rink, city lights in background, wearing vintage winter coats.",
        "Cozy couple on a sofa in front of a fireplace, sharing a blanket and drinking hot cocoa, wearing matching pajamas.",
        "A glamorous couple at a New Year's Eve party, holding champagne flutes, confetti falling, wearing tuxedo and sequin gown.",
        "Walking away from camera through a snowy forest, holding hands, wearing winter coats and boots, peaceful nature scene.",
        "Couple decorating a Christmas tree together, one placing the star on top while the other steadies the ladder, warm living room.",
        "A playful snowball fight between a couple, action shot, laughing, snow flying in the air, park setting.",
        "Romantic dinner date in a snowy glass igloo restaurant, candlelight, fine dining setup, wearing elegant winter clothes.",
        "Couple wrapping gifts together on the floor, messy wrapping paper everywhere, laughing and having fun.",
        "A close-up portrait of a couple leaning heads together, wearing wool hats, snowflakes on their eyelashes, outdoors.",
        "Couple dancing in the living room to holiday music, soft tree lights in background, blurred motion, romantic mood.",
        "Shopping for a Christmas tree, carrying a small tree together, snowy tree farm background.",
        "Couple making snow angels side by side, view from above, laughing, snow-covered clothes.",
        "Toast to the New Year: couple looking into each other's eyes, clinking glasses, fireworks reflecting in the window.",
        "Couple baking holiday treats, one holding a mixing bowl, the other tasting with a spoon, flour on faces.",
        "A luxury travel couple: posing on the balcony of a Swiss Alps chalet, mountains in background, wearing designer ski wear.",
        "Couple opening stockings on Christmas morning, sitting on the floor, messy hair, coffee mugs, cozy vibe.",
        "Walking down a city street lit up with holiday lights, arm in arm, window shopping.",
        "Couple reading a storybook to each other by the fire, intimate and quiet moment.",
        "A fun selfie-style shot of a couple wearing ridiculous holiday hats and glasses.",
        "Couple standing on a snowy bridge, looking at the view, snow falling softly around them.",
        "A cinematic shot of a couple hugging at a train station, reuniting for the holidays, steam and snow.",
        "Couple lighting the Hanukkah menorah together, warm glow, spiritual and intimate.",
        "Drinking mulled wine at an outdoor Christmas market, holding warm mugs, laughing.",
        "Couple building a snowman together, adding the carrot nose, playful and childish fun.",
        "Formal holiday portrait: standing by a grand fireplace in a manor, regal and sophisticated.",
        "Couple watching a holiday movie, popcorn bowl between them, glow from TV on their faces.",
        "Sleigh ride for two, huddled under a thick fur blanket, horse drawn carriage in snow.",
        "Couple exchanging gifts, capturing the moment of surprise and delight.",
        "A tender forehead-touch moment in the snow, eyes closed, peaceful winter silence.",
        "Couple wearing matching 'Ugly Sweaters' posing awkwardly for a funny holiday card photo.",
        "Drinking coffee on a porch swing, wrapped in blankets, watching the snow fall.",
        "Couple dancing in a ballroom, wide shot, grand holiday decorations, fairytale atmosphere.",
        "Hiking in a snowy landscape, pausing to look at a map, adventurous vibe.",
        "Couple kissing at midnight, fireworks in the sky behind them, silhouette style."
    ],
    Family: [
        "A chaotic but happy family opening presents on Christmas morning, wrapping paper flying, kids laughing, parents smiling.",
        "Family portrait in front of a large fireplace, everyone wearing matching red plaid pajamas, golden retriever dog included.",
        "Building a giant snowman together in the front yard, dad lifting the smallest child to put on the hat.",
        "Family dinner scene: a long table filled with holiday food, everyone raising a glass/juice for a toast, warm lighting.",
        "Walking through a Christmas tree farm, dad carrying a tree on shoulder, kids running ahead.",
        "Family baking cookies, messy kitchen, flour everywhere, kids decorating cookies with frosting.",
        "A formal family portrait in a studio setting, wearing black tie and evening gowns, elegant grey background.",
        "Family ice skating together, parents holding kids' hands, one kid falling down safely, laughing.",
        "Decorating the tree: dad lifting child to put ornament high up, mom untangling lights.",
        "Family movie night: everyone piled on the sofa under blankets, popcorn, glow of TV, cozy atmosphere.",
        "Outdoor family fun: sledding down a hill, action shot, snow spraying, pure joy on faces.",
        "Family reading 'The Polar Express' together in bed, parents and kids huddled around one book.",
        "Lighting the Menorah: family gathered around, soft candlelight, peaceful observation.",
        "New Year's Eve family party: kids with noisemakers, parents with champagne, sparklers, festive hats.",
        "Family hiking in snowy woods, carrying hot thermoses, wearing colorful winter gear.",
        "Making a gingerbread house village, intense concentration from the kids, parents helping with icing.",
        "Family portrait on a staircase, arranged by height, wearing coordinating holiday outfits.",
        "Playing board games by the fire, laughing, competitive spirit, holiday decorations in background.",
        "Family walking down a street with spectacular holiday light displays, looking up in awe.",
        "A tender moment: family looking at a new baby's first Christmas ornament, soft focus.",
        "Family snowball fight: parents vs kids, hiding behind snow forts, dynamic action.",
        "Waiting for Santa: kids looking out the window at the night sky, parents standing behind smiling.",
        "Family breakfast: pancakes shaped like snowmen, syrup pouring, sunny winter morning kitchen.",
        "A multi-generational portrait: grandparents, parents, and kids sitting on a large velvet sofa.",
        "Family packing the car for a holiday road trip, gifts piled high, breath visible in cold air.",
        "Kids writing letters to Santa, parents peeking over shoulders, warm lamp light.",
        "Family singing carols at a piano, festive music sheets, open mouths, joyful expressions.",
        "A funny family portrait: everyone tangled in Christmas lights.",
        "Family decorating the exterior of the house, dad on ladder, kids handing up lights.",
        "Family drinking hot cocoa with marshmallows outdoors around a fire pit.",
        "Family shopping for toys, kids pointing excitedly at a shop window display.",
        "A quiet moment: family sleeping in a pile on the floor after opening gifts, exhausted but happy.",
        "Family portrait with a vintage truck filled with gifts and a tree.",
        "Family making holiday crafts, glue and glitter on table, creative chaos.",
        "Family group hug in the snow, wearing thick coats and scarves, rosy cheeks."
    ]
};

export const PromptBook: React.FC<PromptBookProps> = ({ onClose, onSelectPrompt }) => {
    const [activeCategory, setActiveCategory] = useState<'Solo' | 'Couple' | 'Family'>('Solo');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPrompts = PROMPTS[activeCategory].filter(p => 
        p.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/80 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-white w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl border border-neutral-200 rounded-xl overflow-hidden">
                
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-white">
                    <div>
                        <h2 className="text-2xl font-display font-black text-red-600 uppercase tracking-tighter">The Holiday Script</h2>
                        <p className="text-neutral-500 text-sm mt-1">Curated scenarios for your next masterpiece.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Controls */}
                <div className="p-4 bg-neutral-50 border-b border-neutral-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="flex bg-white p-1 border border-neutral-200 rounded-lg">
                        {(['Solo', 'Couple', 'Family'] as const).map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                                    activeCategory === cat 
                                    ? 'bg-red-600 text-white shadow-md' 
                                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full sm:w-64">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input 
                            type="text" 
                            placeholder="Search prompts..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                        />
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-6 bg-neutral-50 custom-scrollbar">
                    <div className="grid grid-cols-1 gap-3">
                        {filteredPrompts.map((prompt, index) => (
                            <button
                                key={index}
                                onClick={() => onSelectPrompt(prompt, activeCategory.toLowerCase() as 'solo' | 'couple' | 'family')}
                                className="text-left p-4 bg-white border border-neutral-200 hover:border-red-400 hover:shadow-md transition-all group rounded-lg"
                            >
                                <p className="text-neutral-800 text-sm leading-relaxed font-medium group-hover:text-red-900">
                                    {prompt}
                                </p>
                            </button>
                        ))}
                        {filteredPrompts.length === 0 && (
                            <div className="text-center py-12 text-neutral-400">
                                <p>No prompts found matching "{searchTerm}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};