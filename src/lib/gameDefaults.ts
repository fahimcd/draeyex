export type GameSettings = {
  video: {
    graphics: "Fast" | "Fancy" | "Fabulous";
    renderDistance: number; // 2-32
    simulationDistance: number;
    maxFramerate: number;
    vsync: boolean;
    view_bobbing: boolean;
    gui_scale: number;
    fullscreen: boolean;
    fov: number;
    brightness: number;
    entity_shadows: boolean;
    entity_distance: number;
    biome_blend: number;
    clouds: "Off" | "Fast" | "Fancy";
  };
  quality: {
    smooth_lighting: boolean;
    mipmaps: number;
    render_regions: boolean;
    dynamic_lights: "Off" | "Fast" | "Fancy";
    animate_only_visible: boolean;
    use_persistent_mapping: boolean;
  };
  animations: {
    all_animations: boolean;
    water: boolean;
    lava: boolean;
    fire: boolean;
    portal: boolean;
    block_animations: boolean;
    smd_leaves: boolean;
  };
  particles: {
    all_particles: "All" | "Decreased" | "Minimal";
    rain_splash: boolean;
    explosion: boolean;
    block_break: boolean;
    smoke: boolean;
  };
  mouse: {
    sensitivity: number; // 0-200 (percent)
    invert_y: boolean;
    raw_input: boolean;
    touchscreen: boolean;
    discrete_scrolling: boolean;
  };
  sound: {
    master: number;
    music: number;
    jukebox: number;
    weather: number;
    blocks: number;
    hostile: number;
    friendly: number;
    players: number;
    ambient: number;
    voice: number;
    subtitles: boolean;
  };
  chat: {
    chat_visibility: "Shown" | "Commands only" | "Hidden";
    colors: boolean;
    web_links: boolean;
    prompt_on_links: boolean;
    text_background: number;
    line_spacing: number;
    chat_delay: number;
    reduced_debug: boolean;
    auto_suggest: boolean;
  };
  accessibility: {
    narrator: "Off" | "All" | "Chat" | "System";
    subtitles: boolean;
    high_contrast: boolean;
    monochrome_logo: boolean;
    hide_lightning_flashes: boolean;
    hide_splash_texts: boolean;
    text_background_opacity: number;
    darkness_pulsing: number;
    damage_tilt: number;
    glint_speed: number;
    glint_strength: number;
    panorama_speed: number;
  };
  controls: Array<{ action: string; key: string }>;
  credits: {
    author: string;
    year: string;
    thanks: string[];
  };
};

export const defaultGameSettings: GameSettings = {
  video: {
    graphics: "Fancy",
    renderDistance: 12,
    simulationDistance: 10,
    maxFramerate: 240,
    vsync: false,
    view_bobbing: true,
    gui_scale: 3,
    fullscreen: false,
    fov: 90,
    brightness: 70,
    entity_shadows: true,
    entity_distance: 100,
    biome_blend: 5,
    clouds: "Fancy",
  },
  quality: {
    smooth_lighting: true,
    mipmaps: 4,
    render_regions: true,
    dynamic_lights: "Fancy",
    animate_only_visible: true,
    use_persistent_mapping: true,
  },
  animations: {
    all_animations: true,
    water: true,
    lava: true,
    fire: true,
    portal: true,
    block_animations: true,
    smd_leaves: true,
  },
  particles: {
    all_particles: "All",
    rain_splash: true,
    explosion: true,
    block_break: true,
    smoke: true,
  },
  mouse: {
    sensitivity: 100,
    invert_y: false,
    raw_input: true,
    touchscreen: false,
    discrete_scrolling: false,
  },
  sound: {
    master: 100,
    music: 40,
    jukebox: 100,
    weather: 60,
    blocks: 100,
    hostile: 100,
    friendly: 100,
    players: 100,
    ambient: 60,
    voice: 100,
    subtitles: false,
  },
  chat: {
    chat_visibility: "Shown",
    colors: true,
    web_links: true,
    prompt_on_links: true,
    text_background: 50,
    line_spacing: 0,
    chat_delay: 0,
    reduced_debug: false,
    auto_suggest: true,
  },
  accessibility: {
    narrator: "Off",
    subtitles: false,
    high_contrast: false,
    monochrome_logo: false,
    hide_lightning_flashes: false,
    hide_splash_texts: false,
    text_background_opacity: 50,
    darkness_pulsing: 100,
    damage_tilt: 100,
    glint_speed: 50,
    glint_strength: 75,
    panorama_speed: 100,
  },
  controls: [
    { action: "Attack / Destroy", key: "Left Button" },
    { action: "Pick Block", key: "Middle Button" },
    { action: "Use Item / Place Block", key: "Right Button" },
    { action: "Walk Forward", key: "W" },
    { action: "Walk Backward", key: "S" },
    { action: "Strafe Left", key: "A" },
    { action: "Strafe Right", key: "D" },
    { action: "Jump", key: "Space" },
    { action: "Sneak", key: "Left Shift" },
    { action: "Sprint", key: "Left Ctrl" },
    { action: "Drop Selected Item", key: "Q" },
    { action: "Open/Close Inventory", key: "E" },
    { action: "Swap Item With Offhand", key: "F" },
    { action: "Chat", key: "T" },
    { action: "Command", key: "/" },
    { action: "List Players", key: "Tab" },
    { action: "Take Screenshot", key: "F2" },
    { action: "Toggle Perspective", key: "F5" },
    { action: "Toggle Cinematic Camera", key: "F8" },
  ],
  credits: {
    author: "DRAEYEX",
    year: "2026",
    thanks: [
      "To every player who slid into the lobby.",
      "To the modders keeping vanilla feeling fresh.",
      "To the community — you make this pack.",
    ],
  },
};
