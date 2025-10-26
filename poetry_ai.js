// 嘉兴文化诗词鉴赏智能体数据库和主要功能

// 诗词数据库
const poemsDatabase = [
    {
        id: 1,
        title: "静夜思",
        author: "李白",
        dynasty: "唐",
        category: "tang",
        content: [
            "床前明月光，",
            "疑是地上霜。",
            "举头望明月，",
            "低头思故乡。"
        ],
        appreciation: {
            meaning: "诗人在静夜中望月思乡，表达了深深的思乡之情。明月、霜光营造出清冷孤寂的氛围。",
            technique: "运用了对比、想象等手法。'疑是'二字体现了恍惚的心境，'举头''低头'形成动作对比。",
            culture: "体现了中华民族深厚的故土情怀，月亮成为思乡的重要文化符号。"
        },
        background: "李白在异乡夜深人静时创作，表达对故乡的深切思念。"
    },
    {
        id: 2,
        title: "春晓",
        author: "孟浩然",
        dynasty: "唐",
        category: "tang",
        content: [
            "春眠不觉晓，",
            "处处闻啼鸟。",
            "夜来风雨声，",
            "花落知多少。"
        ],
        appreciation: {
            meaning: "描写春天早晨的美好景象，表达对春天的喜爱和对时光流逝的感慨。",
            technique: "运用了听觉描写和想象，通过'啼鸟'、'风雨'声营造春晨氛围。",
            culture: "体现了中国人对自然季节变化的细腻感受和诗意生活态度。"
        },
        background: "孟浩然隐居鹿门山时创作，展现了隐士生活的闲适与对自然的亲近。"
    },
    {
        id: 3,
        title: "忆江南·江南好",
        author: "白居易",
        dynasty: "唐",
        category: "jiaxing",
        content: [
            "江南好，",
            "风景旧曾谙。",
            "日出江花红胜火，",
            "春来江水绿如蓝。",
            "能不忆江南？"
        ],
        appreciation: {
            meaning: "回忆江南美景，表达对江南水乡的深深眷恋和赞美。",
            technique: "运用了对比色彩描写，'红胜火'与'绿如蓝'形成鲜明对比，突出江南之美。",
            culture: "体现了江南文化的精髓，嘉兴作为江南代表地区，正是这种美景的体现。"
        },
        background: "白居易晚年在洛阳时回忆江南生活，嘉兴等地的美景深深印在他心中。"
    },
    {
        id: 4,
        title: "乌衣巷",
        author: "刘禹锡",
        dynasty: "唐",
        category: "tang",
        content: [
            "朱雀桥边野草花，",
            "乌衣巷口夕阳斜。",
            "旧时王谢堂前燕，",
            "飞入寻常百姓家。"
        ],
        appreciation: {
            meaning: "通过乌衣巷的变迁，感慨世事变迁和历史沧桑。",
            technique: "运用了对比手法，'旧时'与'寻常'对比，突出时代变迁。",
            culture: "体现了中国人对历史变迁的深刻思考和人生哲理。"
        },
        background: "刘禹锡游历金陵时有感而发，借古迹抒发对历史兴衰的感慨。"
    },
    {
        id: 5,
        title: "水调歌头·明月几时有",
        author: "苏轼",
        dynasty: "宋",
        category: "song",
        content: [
            "明月几时有？把酒问青天。",
            "不知天上宫阙，今夕是何年。",
            "我欲乘风归去，又恐琼楼玉宇，高处不胜寒。",
            "起舞弄清影，何似在人间。",
            "转朱阁，低绮户，照无眠。",
            "不应有恨，何事长向别时圆？",
            "人有悲欢离合，月有阴晴圆缺，此事古难全。",
            "但愿人长久，千里共婵娟。"
        ],
        appreciation: {
            meaning: "通过咏月抒发对人生哲理的思考，表达对美好生活的向往和对离别的宽慰。",
            technique: "运用了对话、设问、对比等多种修辞手法，意境高远。",
            culture: "体现了宋词的哲理深度和苏轼豁达的人生态度。"
        },
        background: "苏轼在密州中秋夜思念弟弟苏辙时创作，表达兄弟情深和人生感悟。"
    },
    {
        id: 6,
        title: "南湖早春",
        author: "范成大",
        dynasty: "宋",
        category: "jiaxing",
        content: [
            "风蒲猎猎小池塘，",
            "过雨荷花满院香。",
            "沈李浮瓜冰雪凉，",
            "竹床瓦枕，日长神倦，",
            "静看儿童捉柳花。"
        ],
        appreciation: {
            meaning: "描写嘉兴南湖早春景色，展现江南水乡的宁静美好。",
            technique: "运用了多感官描写，视觉、嗅觉、触觉并用，营造生动画面。",
            culture: "体现了嘉兴南湖的自然美景和江南文化的闲适生活。"
        },
        background: "范成大游历嘉兴南湖时创作，记录了南湖的美丽春景。"
    }
];

// 嘉兴文化知识库
const jiaxingCulture = {
    places: {
        title: "嘉兴名胜古迹",
        content: {
            "南湖": {
                description: "嘉兴南湖是中国共产党第一次全国代表大会会址，具有重要历史意义。湖光山色优美，历代文人墨客留下许多诗篇。",
                poems: ["南湖早春 - 范成大", "南湖即事 - 朱彝尊"],
                culture: "南湖不仅是革命圣地，也是江南著名的风景名胜，承载着深厚的历史文化内涵。"
            },
            "乌镇": {
                description: "千年古镇，保存完好的江南水乡建筑群，是典型的江南古镇代表。",
                poems: ["乌镇怀古", "水乡吟"],
                culture: "乌镇体现了江南水乡文化的精髓，小桥流水人家的诗意生活。"
            },
            "西塘": {
                description: "生活着的千年古镇，以其原汁原味的江南水乡风情著称。",
                poems: ["西塘即景", "古镇新韵"],
                culture: "西塘保持着传统的生活方式，是活态的江南文化博物馆。"
            }
        }
    },
    poets: {
        title: "与嘉兴相关的文人墨客",
        content: {
            "朱彝尊": {
                description: "清代著名词人，嘉兴人，是浙西词派的代表人物。",
                works: ["鸳鸯湖棹歌", "南湖诗草"],
                contribution: "对嘉兴地方文化和词学发展做出重要贡献。"
            },
            "张岱": {
                description: "明末清初文学家，著有《陶庵梦忆》，多次游历嘉兴。",
                works: ["湖心亭看雪", "嘉兴府游记"],
                contribution: "以优美的散文记录了嘉兴的风土人情。"
            },
            "范成大": {
                description: "南宋著名诗人，多次游历嘉兴，留下许多描写嘉兴的诗作。",
                works: ["南湖早春", "嘉兴杂咏"],
                contribution: "用诗歌记录了嘉兴的自然美景和文化特色。"
            }
        }
    },
    customs: {
        title: "嘉兴民俗文化",
        content: {
            "嘉兴粽子": {
                description: "中国传统食品，嘉兴粽子以其独特的制作工艺和美味闻名全国。",
                culture: "承载着端午文化和江南饮食文化的深厚内涵。",
                poems: "历代诗人多有咏粽诗作，体现节庆文化。"
            },
            "皮影戏": {
                description: "嘉兴传统民间艺术，用灯光照射兽皮做成的人物剪影表演故事。",
                culture: "体现了民间文化的创造力和艺术表现力。",
                poems: "民间艺人常用诗歌形式演唱皮影戏剧本。"
            },
            "船歌": {
                description: "江南水乡特有的民歌形式，船工在水上劳作时演唱。",
                culture: "体现了水乡人民的生活智慧和乐观精神。",
                poems: "船歌本身就是诗歌的一种形式，富有韵律美。"
            }
        }
    },
    watertown: {
        title: "水乡诗韵",
        content: {
            "地理特色": {
                description: "嘉兴地处江南平原，河网密布，形成独特的水乡地貌。",
                influence: "水乡环境孕育了温婉柔美的文学风格。",
                poetry: "小桥流水、粉墙黛瓦成为诗歌中的经典意象。"
            },
            "文化氛围": {
                description: "江南文化注重文教，书香门第众多，文学传统深厚。",
                influence: "培养了众多文人墨客，形成了独特的文学流派。",
                poetry: "文人雅集、诗酒唱和成为江南文化的重要组成部分。"
            },
            "诗歌特色": {
                description: "嘉兴相关诗歌多以描写自然风光、抒发生活情感为主。",
                influence: "形成了清新淡雅、意境深远的诗歌风格。",
                poetry: "体现了江南人细腻的情感和对美好生活的追求。"
            }
        }
    }
};

// 智能问答数据库
const qaDatabase = [
    {
        keywords: ["静夜思", "李白", "思乡"],
        question: "静夜思这首诗表达了什么情感？",
        answer: "《静夜思》表达了诗人李白在异乡夜深人静时对故乡的深切思念。诗中通过'床前明月光，疑是地上霜'的错觉描写，体现了诗人恍惚的心境，'举头望明月，低头思故乡'则直接抒发了浓浓的思乡之情。这首诗语言朴素，情感真挚，成为中华民族思乡情怀的永恒表达。"
    },
    {
        keywords: ["嘉兴", "南湖", "风景", "名胜"],
        question: "嘉兴有哪些著名的名胜古迹？",
        answer: "嘉兴的著名名胜古迹包括：1. 南湖 - 中共一大会址，风景秀丽，历史意义深远；2. 乌镇 - 千年古镇，保存完好的水乡建筑；3. 西塘 - 生活着的古镇，原汁原味的江南风情；4. 月河古街 - 明清建筑群，体现嘉兴历史文化；5. 梅花洲 - 千年古刹，佛教文化圣地。这些古迹承载着嘉兴深厚的历史文化底蕴。"
    },
    {
        keywords: ["古诗", "理解", "鉴赏", "方法"],
        question: "如何更好地理解古诗词？",
        answer: "理解古诗词可以从以下几个方面入手：1. 了解背景 - 诗人生平、创作背景、时代特色；2. 分析意象 - 理解诗中的意象含义和文化内涵；3. 把握情感 - 体会诗人表达的思想感情；4. 欣赏艺术 - 分析修辞手法、韵律节奏；5. 联系生活 - 将古诗与现代生活经验相结合。多读、多背、多思考，逐渐培养诗词鉴赏能力。"
    },
    {
        keywords: ["江南", "推荐", "诗词", "水乡"],
        question: "能推荐一些描写江南的经典诗词吗？",
        answer: "推荐几首描写江南的经典诗词：1. 白居易《忆江南》'江南好，风景旧曾谙'；2. 杜牧《江南春》'千里莺啼绿映红'；3. 韦庄《菩萨蛮》'人人尽说江南好'；4. 范成大《横塘》'南浦春来绿一川'；5. 马致远《天净沙·秋思》虽写秋思，但'小桥流水人家'成为江南经典意象。这些诗词展现了江南水乡的美丽风光和文化韵味。"
    },
    {
        keywords: ["诗词", "创作", "技巧", "方法"],
        question: "诗词创作有什么技巧？",
        answer: "诗词创作的基本技巧包括：1. 立意要新 - 选择有意义的主题，表达真挚情感；2. 意象选择 - 选用恰当的意象表达情感；3. 语言锤炼 - 用词准确，追求语言的音韵美；4. 格律掌握 - 了解平仄、对仗、押韵等基本规则；5. 意境营造 - 通过景物描写营造特定氛围；6. 修辞运用 - 恰当使用比喻、拟人、对比等手法。初学者可从模仿经典开始，逐步形成自己的风格。"
    }
];

// 智能体主类
class JiaxingPoetryAI {
    constructor() {
        this.currentPoem = 0;
        this.currentSection = 'poetry';
        this.chatHistory = [];
        this.displayedPoems = [];
        this.currentFilter = 'all';

        this.init();
    }

    init() {
        this.bindEvents();
        this.displayCurrentPoem();
        this.generatePoemCollection();
        this.addWelcomeMessage();
    }

    bindEvents() {
        // 导航按钮事件
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });

        // 诗词控制按钮
        document.getElementById('prev-poem').addEventListener('click', () => this.previousPoem());
        document.getElementById('next-poem').addEventListener('click', () => this.nextPoem());
        document.getElementById('random-poem').addEventListener('click', () => this.randomPoem());

        // 文化探索按钮
        document.querySelectorAll('.explore-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showCultureDetail(e.target.dataset.topic);
            });
        });

        // 聊天功能
        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // 快速问题按钮
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.getElementById('chat-input').value = e.target.textContent;
                this.sendMessage();
            });
        });

        // 诗词筛选
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterPoems(e.target.dataset.filter);
            });
        });

        // 加载更多
        document.getElementById('load-more-btn').addEventListener('click', () => {
            this.loadMorePoems();
        });
    }

    switchSection(section) {
        // 更新导航按钮状态
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // 切换内容区域
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');

        this.currentSection = section;
    }

    displayCurrentPoem() {
        const poem = poemsDatabase[this.currentPoem];
        document.getElementById('poem-title').textContent = poem.title;
        document.querySelector('.poet-name').textContent = poem.author;
        document.querySelector('.dynasty').textContent = poem.dynasty;

        const poemContent = document.getElementById('poem-text');
        poemContent.innerHTML = poem.content.map(line => `<p>${line}</p>`).join('');

        // 更新鉴赏内容
        const appreciationContent = document.getElementById('appreciation-content');
        appreciationContent.innerHTML = `
            <div class="appreciation-item">
                <h4>🎨 意境解读</h4>
                <p>${poem.appreciation.meaning}</p>
            </div>
            <div class="appreciation-item">
                <h4>✨ 艺术手法</h4>
                <p>${poem.appreciation.technique}</p>
            </div>
            <div class="appreciation-item">
                <h4>🌟 文化内涵</h4>
                <p>${poem.appreciation.culture}</p>
            </div>
            <div class="appreciation-item">
                <h4>📚 创作背景</h4>
                <p>${poem.background}</p>
            </div>
        `;
    }

    previousPoem() {
        this.currentPoem = this.currentPoem > 0 ? this.currentPoem - 1 : poemsDatabase.length - 1;
        this.displayCurrentPoem();
    }

    nextPoem() {
        this.currentPoem = (this.currentPoem + 1) % poemsDatabase.length;
        this.displayCurrentPoem();
    }

    randomPoem() {
        const randomIndex = Math.floor(Math.random() * poemsDatabase.length);
        this.currentPoem = randomIndex;
        this.displayCurrentPoem();
    }

    showCultureDetail(topic) {
        const cultureInfo = jiaxingCulture[topic];
        const detailTitle = document.getElementById('culture-detail-title');
        const detailContent = document.getElementById('culture-detail-content');

        detailTitle.textContent = cultureInfo.title;

        let contentHTML = '';
        Object.keys(cultureInfo.content).forEach(key => {
            const item = cultureInfo.content[key];
            contentHTML += `
                <div class="culture-detail-item">
                    <h4>🏛️ ${key}</h4>
                    <p>${item.description}</p>
                    ${item.culture ? `<p><strong>文化意义：</strong>${item.culture}</p>` : ''}
                    ${item.poems ? `<p><strong>相关诗作：</strong>${Array.isArray(item.poems) ? item.poems.join('、') : item.poems}</p>` : ''}
                    ${item.works ? `<p><strong>代表作品：</strong>${item.works.join('、')}</p>` : ''}
                    ${item.contribution ? `<p><strong>主要贡献：</strong>${item.contribution}</p>` : ''}
                    ${item.influence ? `<p><strong>文化影响：</strong>${item.influence}</p>` : ''}
                    ${item.poetry ? `<p><strong>诗歌特色：</strong>${item.poetry}</p>` : ''}
                </div>
            `;
        });

        detailContent.innerHTML = contentHTML;
    }

    addWelcomeMessage() {
        const messagesContainer = document.getElementById('chat-messages');
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'message ai-message';
        welcomeMessage.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                您好！我是嘉兴文化诗词鉴赏伴侣。您可以向我询问：<br>
                • 诗词的含义和背景<br>
                • 嘉兴的历史文化<br>
                • 诗词创作技巧<br>
                • 文学知识问答
            </div>
        `;
    }

    sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        this.addUserMessage(message);
        input.value = '';

        // 延迟回复营造思考效果
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addAIMessage(response);
        }, 500);
    }

    addUserMessage(message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">${message}</div>
            <div class="message-avatar">👤</div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    addAIMessage(message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">${message}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    generateResponse(userMessage) {
        // 简单的关键词匹配回复系统
        const message = userMessage.toLowerCase();

        // 查找匹配的问答
        for (let qa of qaDatabase) {
            if (qa.keywords.some(keyword => message.includes(keyword.toLowerCase()))) {
                return qa.answer;
            }
        }

        // 如果是询问当前诗词
        if (message.includes('这首诗') || message.includes('当前') || message.includes('现在')) {
            const currentPoem = poemsDatabase[this.currentPoem];
            return `当前显示的是${currentPoem.dynasty}代${currentPoem.author}的《${currentPoem.title}》。${currentPoem.appreciation.meaning} 这首诗${currentPoem.background}`;
        }

        // 默认回复
        const defaultResponses = [
            "这是一个很有趣的问题！让我想想... 建议您可以具体询问某首诗词的含义，或者嘉兴的文化特色。",
            "感谢您的提问！您可以问我关于诗词鉴赏、嘉兴文化或古典文学的任何问题。",
            "很高兴为您解答！如果您想了解特定的诗词或文化知识，请告诉我具体内容。",
            "您的问题很好！建议您可以从诗词的意境、创作背景或文化内涵等角度来探讨。"
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    filterPoems(filter) {
        // 更新筛选按钮状态
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');

        this.currentFilter = filter;
        this.displayedPoems = [];
        this.generatePoemCollection();
    }

    generatePoemCollection() {
        const container = document.getElementById('poems-grid');
        let poems = poemsDatabase;

        // 根据筛选条件过滤诗词
        if (this.currentFilter !== 'all') {
            poems = poemsDatabase.filter(poem => poem.category === this.currentFilter);
        }

        // 初始显示6首诗词
        const initialCount = 6;
        const startIndex = this.displayedPoems.length;
        const endIndex = Math.min(startIndex + initialCount, poems.length);

        if (startIndex === 0) {
            container.innerHTML = '';
        }

        for (let i = startIndex; i < endIndex; i++) {
            const poem = poems[i];
            const poemCard = this.createPoemCard(poem);
            container.appendChild(poemCard);
            this.displayedPoems.push(poem);
        }

        // 更新加载更多按钮状态
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (this.displayedPoems.length >= poems.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    createPoemCard(poem) {
        const card = document.createElement('div');
        card.className = 'poem-card-small';
        card.innerHTML = `
            <div class="poem-card-header">
                <h3>${poem.title}</h3>
                <span class="poem-meta">${poem.dynasty} · ${poem.author}</span>
            </div>
            <div class="poem-preview">
                ${poem.content.slice(0, 2).join('<br>')}
                ${poem.content.length > 2 ? '...' : ''}
            </div>
            <button class="view-poem-btn" data-poem-id="${poem.id}">查看详情</button>
        `;

        card.querySelector('.view-poem-btn').addEventListener('click', () => {
            this.viewPoemDetail(poem.id);
        });

        return card;
    }

    viewPoemDetail(poemId) {
        const poemIndex = poemsDatabase.findIndex(p => p.id === poemId);
        if (poemIndex !== -1) {
            this.currentPoem = poemIndex;
            this.switchSection('poetry');
            this.displayCurrentPoem();
        }
    }

    loadMorePoems() {
        this.generatePoemCollection();
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new JiaxingPoetryAI();
});