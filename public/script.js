/**
 * ToolHub - Vanilla JavaScript Logic
 */

// --- Tool Definitions ---
const TOOLS = [
    // Text Tools
    {
        id: 'word-counter',
        category: 'text',
        title: 'Word Counter',
        icon: '📊',
        desc: 'Count words, characters, and lines in real-time.',
        placeholder: 'Type or paste text here...',
        init: (input, output, controls) => {
            const update = () => {
                const text = input.value.trim();
                const words = text ? text.split(/\s+/).length : 0;
                const chars = input.value.length;
                const lines = text ? input.value.split('\n').length : 0;
                output.value = `Words: ${words}\nCharacters: ${chars}\nLines: ${lines}`;
            };
            input.addEventListener('input', update);
            update();
        }
    },
    {
        id: 'case-converter',
        category: 'text',
        title: 'Case Converter',
        icon: 'Aa',
        desc: 'Convert text to UPPERCASE, lowercase, Title Case, etc.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <button class="btn-secondary" data-case="upper">UPPERCASE</button>
                <button class="btn-secondary" data-case="lower">lowercase</button>
                <button class="btn-secondary" data-case="title">Title Case</button>
                <button class="btn-secondary" data-case="sentence">Sentence case</button>
            `;
            controls.addEventListener('click', (e) => {
                const type = e.target.dataset.case;
                if (!type) return;
                let text = input.value;
                if (type === 'upper') output.value = text.toUpperCase();
                if (type === 'lower') output.value = text.toLowerCase();
                if (type === 'title') {
                    output.value = text.toLowerCase().split(' ').map(s => s.charAt(0).toUpperCase() + s.substring(1)).join(' ');
                }
                if (type === 'sentence') {
                    output.value = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
                }
            });
            input.addEventListener('input', () => output.value = input.value);
        }
    },
    {
        id: 'remove-spaces',
        category: 'text',
        title: 'Remove Extra Spaces',
        icon: '⌴',
        desc: 'Clean up text by removing multiple spaces and tabs.',
        init: (input, output) => {
            const clean = () => {
                output.value = input.value.replace(/\s+/g, ' ').trim();
            };
            input.addEventListener('input', clean);
            clean();
        }
    },
    {
        id: 'text-reverser',
        category: 'text',
        title: 'Text Reverser',
        icon: '⇄',
        desc: 'Flip your text backwards instantly.',
        init: (input, output) => {
            const reverse = () => {
                output.value = input.value.split('').reverse().join('');
            };
            input.addEventListener('input', reverse);
            reverse();
        }
    },
    {
        id: 'duplicate-remover',
        category: 'text',
        title: 'Duplicate Line Remover',
        icon: '👯',
        desc: 'Remove duplicate lines from your list or text.',
        init: (input, output) => {
            const process = () => {
                const lines = input.value.split('\n');
                output.value = [...new Set(lines)].join('\n');
            };
            input.addEventListener('input', process);
            process();
        }
    },
    {
        id: 'lorem-ipsum',
        category: 'text',
        title: 'Lorem Ipsum Generator',
        icon: '📝',
        desc: 'Generate placeholder text for your designs.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <div class="control-group">
                    <label>Paragraphs</label>
                    <input type="number" id="loremCount" value="3" min="1" max="20">
                </div>
                <button class="btn-primary" id="genLorem">Generate</button>
            `;
            const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
            const gen = () => {
                const count = parseInt(document.getElementById('loremCount').value);
                output.value = Array(count).fill(lorem).join('\n\n');
            };
            document.getElementById('genLorem').addEventListener('click', gen);
            gen();
        }
    },
    {
        id: 'fancy-text',
        category: 'text',
        title: 'Fancy Text Generator',
        icon: '✨',
        desc: 'Convert text into stylish unicode variants.',
        init: (input, output, controls) => {
            const maps = {
                bubble: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
                square: '🄰🄱🄲🄳🄴🄵🄿🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
                bold: '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳'
            };
            controls.innerHTML = `
                <select id="fancyStyle">
                    <option value="bubble">Bubbles</option>
                    <option value="square">Squares</option>
                    <option value="bold">Bold Serif</option>
                </select>
            `;
            const convert = () => {
                const style = document.getElementById('fancyStyle').value;
                const map = maps[style];
                output.value = input.value.toLowerCase().split('').map(c => {
                    const code = c.charCodeAt(0);
                    if (code >= 97 && code <= 122) return Array.from(map)[code - 97];
                    return c;
                }).join('');
            };
            input.addEventListener('input', convert);
            document.getElementById('fancyStyle').addEventListener('change', convert);
            convert();
        }
    },
    {
        id: 'text-to-list',
        category: 'text',
        title: 'Text to List',
        icon: '•',
        desc: 'Convert lines of text into a bulleted or numbered list.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <select id="listType">
                    <option value="bullet">• Bullet Point</option>
                    <option value="number">1. Numbered</option>
                    <option value="dash">- Dash</option>
                </select>
            `;
            const convert = () => {
                const type = document.getElementById('listType').value;
                const lines = input.value.split('\n').filter(l => l.trim());
                output.value = lines.map((l, i) => {
                    if (type === 'bullet') return `• ${l}`;
                    if (type === 'number') return `${i + 1}. ${l}`;
                    if (type === 'dash') return `- ${l}`;
                }).join('\n');
            };
            input.addEventListener('input', convert);
            document.getElementById('listType').addEventListener('change', convert);
            convert();
        }
    },

    // Developer Tools
    {
        id: 'json-formatter',
        category: 'dev',
        title: 'JSON Formatter',
        icon: '{}',
        desc: 'Format, prettify, and validate JSON data.',
        init: (input, output) => {
            const format = () => {
                if (!input.value.trim()) return;
                try {
                    const parsed = JSON.parse(input.value);
                    output.value = JSON.stringify(parsed, null, 2);
                    output.style.color = 'inherit';
                } catch (e) {
                    output.value = "Invalid JSON: " + e.message;
                    output.style.color = '#ef4444';
                }
            };
            input.addEventListener('input', format);
            format();
        }
    },
    {
        id: 'base64',
        category: 'dev',
        title: 'Base64 Encode/Decode',
        icon: '64',
        desc: 'Convert text to Base64 and vice versa.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <button class="btn-secondary" id="b64Encode">Encode</button>
                <button class="btn-secondary" id="b64Decode">Decode</button>
            `;
            document.getElementById('b64Encode').addEventListener('click', () => {
                try { output.value = btoa(input.value); } catch(e) { output.value = "Error: " + e.message; }
            });
            document.getElementById('b64Decode').addEventListener('click', () => {
                try { output.value = atob(input.value); } catch(e) { output.value = "Error: " + e.message; }
            });
        }
    },
    {
        id: 'url-codec',
        category: 'dev',
        title: 'URL Encode/Decode',
        icon: '🔗',
        desc: 'Safely encode or decode URLs and parameters.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <button class="btn-secondary" id="urlEncode">Encode</button>
                <button class="btn-secondary" id="urlDecode">Decode</button>
            `;
            document.getElementById('urlEncode').addEventListener('click', () => {
                output.value = encodeURIComponent(input.value);
            });
            document.getElementById('urlDecode').addEventListener('click', () => {
                try { output.value = decodeURIComponent(input.value); } catch(e) { output.value = "Error: " + e.message; }
            });
        }
    },
    {
        id: 'color-picker',
        category: 'dev',
        title: 'Color Picker',
        icon: '🎨',
        desc: 'Pick colors and get HEX, RGB, and HSL codes.',
        init: (input, output, controls) => {
            input.style.display = 'none';
            controls.innerHTML = `
                <div class="control-group">
                    <label>Pick Color</label>
                    <input type="color" id="colorInput" value="#4f46e5" style="width:100px; height:40px;">
                </div>
            `;
            const picker = document.getElementById('colorInput');
            const update = () => {
                const hex = picker.value;
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                output.value = `HEX: ${hex}\nRGB: rgb(${r}, ${g}, ${b})`;
            };
            picker.addEventListener('input', update);
            update();
        }
    },
    {
        id: 'uuid-gen',
        category: 'dev',
        title: 'UUID Generator',
        icon: '🆔',
        desc: 'Generate secure, random UUIDs (v4).',
        init: (input, output, controls) => {
            input.style.display = 'none';
            controls.innerHTML = `<button class="btn-primary" id="genUuid">Generate New UUID</button>`;
            const gen = () => {
                output.value = crypto.randomUUID();
            };
            document.getElementById('genUuid').addEventListener('click', gen);
            gen();
        }
    },
    {
        id: 'gradient-gen',
        category: 'dev',
        title: 'Gradient Generator',
        icon: '🌈',
        desc: 'Create beautiful CSS linear gradients.',
        init: (input, output, controls) => {
            input.style.display = 'none';
            const preview = document.getElementById('livePreview');
            preview.style.display = 'block';
            preview.className = 'gradient-preview';
            
            controls.innerHTML = `
                <div class="control-group">
                    <label>Color 1</label>
                    <input type="color" id="grad1" value="#4f46e5">
                </div>
                <div class="control-group">
                    <label>Color 2</label>
                    <input type="color" id="grad2" value="#06b6d4">
                </div>
                <div class="control-group">
                    <label>Angle</label>
                    <input type="number" id="gradAngle" value="135" min="0" max="360">
                </div>
            `;
            const update = () => {
                const c1 = document.getElementById('grad1').value;
                const c2 = document.getElementById('grad2').value;
                const angle = document.getElementById('gradAngle').value;
                const css = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
                preview.style.background = css;
                output.value = `background: ${css};`;
            };
            controls.addEventListener('input', update);
            update();
        }
    },
    {
        id: 'box-shadow',
        category: 'dev',
        title: 'Box Shadow Generator',
        icon: '🔲',
        desc: 'Design custom CSS box shadows with live preview.',
        init: (input, output, controls) => {
            input.style.display = 'none';
            const preview = document.getElementById('livePreview');
            preview.style.display = 'flex';
            preview.className = 'shadow-preview';
            preview.innerHTML = '<div class="shadow-box" id="shadowBox"></div>';
            
            controls.innerHTML = `
                <div class="control-group"><label>X Offset</label><input type="number" id="shX" value="0"></div>
                <div class="control-group"><label>Y Offset</label><input type="number" id="shY" value="10"></div>
                <div class="control-group"><label>Blur</label><input type="number" id="shB" value="15"></div>
                <div class="control-group"><label>Spread</label><input type="number" id="shS" value="-3"></div>
                <div class="control-group"><label>Color</label><input type="color" id="shC" value="#000000"></div>
            `;
            const update = () => {
                const x = document.getElementById('shX').value;
                const y = document.getElementById('shY').value;
                const b = document.getElementById('shB').value;
                const s = document.getElementById('shS').value;
                const c = document.getElementById('shC').value;
                const shadow = `${x}px ${y}px ${b}px ${s}px ${c}`;
                document.getElementById('shadowBox').style.boxShadow = shadow;
                output.value = `box-shadow: ${shadow};`;
            };
            controls.addEventListener('input', update);
            update();
        }
    },
    {
        id: 'random-text',
        category: 'text',
        title: 'Random Text Generator',
        icon: '🎲',
        desc: 'Generate random strings of characters or words.',
        init: (input, output, controls) => {
            controls.innerHTML = `
                <div class="control-group"><label>Length</label><input type="number" id="randLen" value="10"></div>
                <button class="btn-primary" id="genRand">Generate</button>
            `;
            const gen = () => {
                const len = parseInt(document.getElementById('randLen').value);
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
                let res = '';
                for (let i = 0; i < len; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
                output.value = res;
            };
            document.getElementById('genRand').addEventListener('click', gen);
            gen();
        }
    },
    {
        id: 'html-formatter',
        category: 'dev',
        title: 'HTML Formatter',
        icon: '<html>',
        desc: 'Prettify and indent your HTML code.',
        init: (input, output) => {
            const format = () => {
                let html = input.value.trim();
                let tab = '  ';
                let result = '';
                let indent = '';
                html.split(/>\s*</).forEach(element => {
                    if (element.match(/^\/\w/)) indent = indent.substring(tab.length);
                    result += indent + '<' + element + '>\r\n';
                    if (element.match(/^<?\w[^>]*[^\/]$/) && !element.startsWith('input') && !element.startsWith('img') && !element.startsWith('br') && !element.startsWith('hr')) indent += tab;
                });
                output.value = result.substring(1, result.length - 3);
            };
            input.addEventListener('input', format);
            format();
        }
    },
    {
        id: 'js-minifier',
        category: 'dev',
        title: 'JS Minifier',
        icon: 'js',
        desc: 'Basic JavaScript minification by removing comments and spaces.',
        init: (input, output) => {
            const minify = () => {
                output.value = input.value
                    .replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm, '$1') // Remove comments
                    .replace(/\s+/g, ' ')                                  // Collapse whitespace
                    .replace(/\s*([=+\-*/%&|^!<>?:;{},()])\s*/g, '$1')     // Remove spaces around operators
                    .trim();
            };
            input.addEventListener('input', minify);
            minify();
        }
    },
    {
        id: 'css-minifier',
        category: 'dev',
        title: 'CSS Minifier',
        icon: '🎨',
        desc: 'Compress your CSS code to reduce file size.',
        init: (input, output) => {
            const minify = () => {
                output.value = input.value
                    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
                    .replace(/\s+/g, ' ')             // Collapse whitespace
                    .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around symbols
                    .trim();
            };
            input.addEventListener('input', minify);
            minify();
        }
    }
];

// --- Core App Logic ---

const state = {
    theme: localStorage.getItem('theme') || 'light',
    recentlyUsed: JSON.parse(localStorage.getItem('recentlyUsed') || '[]'),
    activeTool: null
};

// DOM Elements
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const toolSearch = document.getElementById('toolSearch');
const textToolsGrid = document.getElementById('textToolsGrid');
const devToolsGrid = document.getElementById('devToolsGrid');
const recentlyUsedGrid = document.getElementById('recentlyUsedGrid');
const recentlyUsedSection = document.getElementById('recentlyUsedSection');
const toolModal = document.getElementById('toolModal');
const closeModal = document.querySelector('.close-modal');
const toolInput = document.getElementById('toolInput');
const toolOutput = document.getElementById('toolOutput');
const toolControls = document.getElementById('toolControls');
const modalTitle = document.getElementById('modalTitle');
const copyOutput = document.getElementById('copyOutput');
const clearInput = document.getElementById('clearInput');
const pasteInput = document.getElementById('pasteInput');
const downloadOutput = document.getElementById('downloadOutput');
const livePreview = document.getElementById('livePreview');

// Initialize App
function init() {
    applyTheme();
    renderTools();
    renderRecentlyUsed();
    setupEventListeners();
}

function applyTheme() {
    body.className = state.theme + '-mode';
}

function renderTools(filter = '') {
    textToolsGrid.innerHTML = '';
    devToolsGrid.innerHTML = '';

    const filtered = TOOLS.filter(t => 
        t.title.toLowerCase().includes(filter.toLowerCase()) || 
        t.desc.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(tool => {
        const card = createToolCard(tool);
        if (tool.category === 'text') textToolsGrid.appendChild(card);
        else devToolsGrid.appendChild(card);
    });
}

function createToolCard(tool) {
    const div = document.createElement('div');
    div.className = 'tool-card';
    div.innerHTML = `
        <div class="icon">${tool.icon}</div>
        <h3>${tool.title}</h3>
        <p>${tool.desc}</p>
        <div class="open-tool-btn">Open Tool <span>→</span></div>
    `;
    div.onclick = () => openTool(tool);
    return div;
}

function renderRecentlyUsed() {
    if (state.recentlyUsed.length === 0) {
        recentlyUsedSection.style.display = 'none';
        return;
    }
    recentlyUsedSection.style.display = 'block';
    recentlyUsedGrid.innerHTML = '';
    state.recentlyUsed.slice(0, 4).forEach(id => {
        const tool = TOOLS.find(t => t.id === id);
        if (tool) recentlyUsedGrid.appendChild(createToolCard(tool));
    });
}

function openTool(tool) {
    state.activeTool = tool;
    modalTitle.textContent = tool.title;
    toolInput.value = localStorage.getItem(`input_${tool.id}`) || '';
    toolInput.placeholder = tool.placeholder || 'Paste or type your content here...';
    toolOutput.value = '';
    toolControls.innerHTML = '';
    toolInput.style.display = 'block';
    livePreview.style.display = 'none';
    downloadOutput.style.display = 'block';
    
    // Reset output color
    toolOutput.style.color = 'inherit';

    // Initialize tool specific logic
    tool.init(toolInput, toolOutput, toolControls);

    // Show modal with animation
    toolModal.style.display = 'block';
    setTimeout(() => toolModal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';

    // Add to recently used
    state.recentlyUsed = [tool.id, ...state.recentlyUsed.filter(id => id !== tool.id)].slice(0, 8);
    localStorage.setItem('recentlyUsed', JSON.stringify(state.recentlyUsed));
    renderRecentlyUsed();
}

function setupEventListeners() {
    themeToggle.onclick = () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', state.theme);
        applyTheme();
    };

    toolSearch.oninput = (e) => renderTools(e.target.value);

    closeModal.onclick = () => {
        toolModal.classList.remove('show');
        setTimeout(() => {
            toolModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
        
        // Save input
        if (state.activeTool) {
            localStorage.setItem(`input_${state.activeTool.id}`, toolInput.value);
        }
    };

    window.onclick = (e) => {
        if (e.target === toolModal) closeModal.onclick();
    };

    clearInput.onclick = () => {
        toolInput.value = '';
        toolInput.dispatchEvent(new Event('input'));
    };

    pasteInput.onclick = async () => {
        try {
            const text = await navigator.clipboard.readText();
            toolInput.value = text;
            toolInput.dispatchEvent(new Event('input'));
        } catch (err) {
            console.error('Failed to paste: ', err);
        }
    };

    copyOutput.onclick = () => {
        toolOutput.select();
        navigator.clipboard.writeText(toolOutput.value);
        const toast = document.getElementById('copySuccess');
        toast.style.display = 'inline-flex';
        setTimeout(() => toast.style.display = 'none', 2000);
    };

    downloadOutput.onclick = () => {
        const blob = new Blob([toolOutput.value], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${state.activeTool.id}_output.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };
}

init();
