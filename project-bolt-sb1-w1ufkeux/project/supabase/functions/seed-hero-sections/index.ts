import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: existingData } = await supabase
      .from('hero_sections')
      .select('count');

    if (existingData && existingData.length > 0) {
      return new Response(
        JSON.stringify({ message: 'Database already seeded', count: existingData.length }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const heroSections = generateHeroSections();

    const { error } = await supabase
      .from('hero_sections')
      .insert(heroSections);

    if (error) throw error;

    return new Response(
      JSON.stringify({ message: 'Successfully seeded database', count: heroSections.length }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function generateHeroSections() {
  const sections = [];

  const categories = {
    minimal: generateMinimal(),
    centered: generateCentered(),
    split: generateSplit(),
    gradient: generateGradient(),
    bold: generateBold(),
    elegant: generateElegant(),
    modern: generateModern(),
    creative: generateCreative(),
    professional: generateProfessional(),
    startup: generateStartup(),
  };

  for (const [category, templates] of Object.entries(categories)) {
    sections.push(...templates.map(t => ({ ...t, category })));
  }

  return sections;
}

function generateMinimal() {
  const variations = [];
  const texts = [
    { title: 'Simple. Clean. Effective.', subtitle: 'Build amazing things with minimal design' },
    { title: 'Less is More', subtitle: 'Focused design for maximum impact' },
    { title: 'Clarity First', subtitle: 'Clear message, clear action' },
    { title: 'Minimal Design', subtitle: 'Maximum results with minimal effort' },
    { title: 'Pure Simplicity', subtitle: 'Where design meets function' },
  ];

  const layouts = [
    (text: any) => `<div class="min-h-screen flex items-center justify-center bg-white"><div class="text-center"><h1 class="text-5xl font-light mb-4">${text.title}</h1><p class="text-gray-600 mb-8">${text.subtitle}</p><button class="px-8 py-3 border border-black hover:bg-black hover:text-white transition">Get Started</button></div></div>`,
    (text: any) => `<div class="min-h-screen flex items-center justify-center bg-gray-50"><div class="max-w-2xl text-center"><h1 class="text-6xl font-extralight mb-6">${text.title}</h1><p class="text-lg text-gray-500 mb-10">${text.subtitle}</p><button class="px-10 py-4 bg-black text-white text-sm tracking-wider">LEARN MORE</button></div></div>`,
    (text: any) => `<div class="min-h-screen flex flex-col items-center justify-center bg-white px-4"><h1 class="text-4xl md:text-6xl font-thin mb-4">${text.title}</h1><p class="text-gray-400 text-lg mb-12">${text.subtitle}</p><button class="border-b-2 border-black pb-1">Explore</button></div>`,
  ];

  for (const text of texts) {
    for (let i = 0; i < layouts.length; i++) {
      variations.push({
        title: text.title,
        description: `Minimal hero with ${text.title}`,
        html_code: layouts[i](text),
      });
    }
  }

  for (let i = 0; i < 100; i++) {
    const randomText = texts[i % texts.length];
    const randomLayout = layouts[i % layouts.length];
    variations.push({
      title: `Minimal Variant ${i + 1}`,
      description: `Clean minimal design variation`,
      html_code: randomLayout(randomText),
    });
  }

  return variations;
}

function generateCentered() {
  const variations = [];
  const colors = ['blue', 'green', 'purple', 'red', 'orange', 'teal', 'pink'];

  for (let i = 0; i < 150; i++) {
    const color = colors[i % colors.length];
    variations.push({
      title: `Centered Hero ${i + 1}`,
      description: `Centered layout with ${color} accent`,
      html_code: `<div class="min-h-screen flex items-center justify-center bg-gray-900 text-white"><div class="text-center max-w-4xl px-4"><h1 class="text-5xl md:text-7xl font-bold mb-6">Welcome to the Future</h1><p class="text-xl text-gray-300 mb-8">Discover amazing possibilities</p><div class="flex gap-4 justify-center"><button class="px-8 py-3 bg-${color}-600 rounded-lg hover:bg-${color}-700">Get Started</button><button class="px-8 py-3 border border-white rounded-lg hover:bg-white hover:text-gray-900">Learn More</button></div></div></div>`,
    });
  }

  return variations;
}

function generateSplit() {
  const variations = [];

  for (let i = 0; i < 150; i++) {
    variations.push({
      title: `Split Layout ${i + 1}`,
      description: `Split screen hero design`,
      html_code: `<div class="min-h-screen grid md:grid-cols-2"><div class="flex items-center justify-center bg-gray-900 text-white p-12"><div><h1 class="text-5xl font-bold mb-4">Innovation Starts Here</h1><p class="text-gray-300 mb-6">Transform your ideas into reality</p><button class="px-6 py-3 bg-white text-gray-900 rounded">Start Now</button></div></div><div class="bg-gradient-to-br from-blue-500 to-purple-600"></div></div>`,
    });
  }

  return variations;
}

function generateGradient() {
  const variations = [];
  const gradients = [
    'from-blue-400 to-purple-500',
    'from-green-400 to-blue-500',
    'from-pink-500 to-orange-400',
    'from-purple-600 to-pink-600',
    'from-cyan-500 to-blue-500',
  ];

  for (let i = 0; i < 150; i++) {
    const gradient = gradients[i % gradients.length];
    variations.push({
      title: `Gradient Hero ${i + 1}`,
      description: `Gradient background variation`,
      html_code: `<div class="min-h-screen flex items-center justify-center bg-gradient-to-r ${gradient} text-white"><div class="text-center max-w-3xl px-4"><h1 class="text-6xl font-extrabold mb-6">Create. Build. Launch.</h1><p class="text-2xl mb-10 opacity-90">Your vision, powered by technology</p><button class="px-10 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:scale-105 transition">Get Started Free</button></div></div>`,
    });
  }

  return variations;
}

function generateBold() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Bold Design ${i + 1}`,
      description: `Bold and impactful hero`,
      html_code: `<div class="min-h-screen flex items-center bg-black text-white px-8"><div class="max-w-6xl"><h1 class="text-7xl md:text-9xl font-black mb-8">BOLD<br/>IDEAS</h1><p class="text-2xl text-gray-400 mb-10 max-w-xl">Making statements that matter in the digital world</p><button class="px-12 py-5 bg-white text-black font-bold text-lg hover:bg-gray-200">EXPLORE NOW</button></div></div>`,
    });
  }

  return variations;
}

function generateElegant() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Elegant Hero ${i + 1}`,
      description: `Sophisticated and elegant design`,
      html_code: `<div class="min-h-screen flex items-center justify-center bg-neutral-100"><div class="text-center max-w-4xl px-4"><p class="text-sm tracking-widest uppercase text-gray-500 mb-4">Introducing</p><h1 class="text-5xl md:text-7xl font-serif mb-6">Timeless Elegance</h1><p class="text-xl text-gray-600 mb-10 font-light">Experience luxury in every detail</p><button class="px-8 py-3 bg-gray-900 text-white tracking-wide text-sm hover:bg-gray-800">DISCOVER MORE</button></div></div>`,
    });
  }

  return variations;
}

function generateModern() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Modern Hero ${i + 1}`,
      description: `Contemporary modern design`,
      html_code: `<div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex items-center"><div class="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center"><div><span class="inline-block px-4 py-1 bg-blue-600 rounded-full text-sm mb-6">New Release</span><h1 class="text-6xl font-bold mb-6">Next Generation Platform</h1><p class="text-xl text-gray-300 mb-8">Build faster, scale better, succeed sooner</p><div class="flex gap-4"><button class="px-8 py-4 bg-blue-600 rounded-lg hover:bg-blue-700">Get Started</button><button class="px-8 py-4 border border-gray-600 rounded-lg hover:bg-gray-800">Watch Demo</button></div></div><div class="h-96 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl"></div></div></div>`,
    });
  }

  return variations;
}

function generateCreative() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Creative Hero ${i + 1}`,
      description: `Unique creative layout`,
      html_code: `<div class="min-h-screen bg-yellow-400 flex items-center"><div class="max-w-6xl mx-auto px-8"><div class="bg-black text-white p-12 rounded-3xl transform -rotate-2"><h1 class="text-6xl font-black mb-4 transform rotate-1">Think Different</h1><p class="text-2xl mb-8">Break the rules. Make your mark.</p><button class="px-10 py-4 bg-yellow-400 text-black font-bold rounded-full hover:scale-105 transition">Let's Go!</button></div></div></div>`,
    });
  }

  return variations;
}

function generateProfessional() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Professional Hero ${i + 1}`,
      description: `Business professional layout`,
      html_code: `<div class="min-h-screen bg-white"><div class="max-w-7xl mx-auto px-8 py-20"><div class="grid md:grid-cols-2 gap-16 items-center"><div><h1 class="text-5xl font-bold text-gray-900 mb-6">Enterprise Solutions for Modern Business</h1><p class="text-lg text-gray-600 mb-8">Streamline operations and drive growth with our comprehensive platform</p><div class="flex gap-4"><button class="px-8 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">Request Demo</button><button class="px-8 py-3 border border-gray-300 rounded hover:bg-gray-50">Contact Sales</button></div></div><div class="bg-gray-100 h-96 rounded-lg"></div></div></div></div>`,
    });
  }

  return variations;
}

function generateStartup() {
  const variations = [];

  for (let i = 0; i < 100; i++) {
    variations.push({
      title: `Startup Hero ${i + 1}`,
      description: `Startup-focused design`,
      html_code: `<div class="min-h-screen bg-gradient-to-b from-white to-gray-100 flex items-center"><div class="max-w-5xl mx-auto px-8 text-center"><div class="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">🚀 Launch Special</div><h1 class="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Ship Your MVP in Days</h1><p class="text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">The fastest way to go from idea to product. Built for founders who move fast.</p><button class="px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:scale-105 transition">Start Building Free</button></div></div>`,
    });
  }

  return variations;
}
