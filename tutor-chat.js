document.addEventListener('DOMContentLoaded', () => {
    const yearSelect = document.getElementById('year-select');
    const subjectBtns = document.querySelectorAll('.subject-select-btn');
    const chatSubtitle = document.getElementById('chat-subtitle');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send');
    const questionCounter = document.getElementById('question-counter');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const tutorSidebar = document.getElementById('tutor-sidebar');
    
    let currentSubjectId = 'mathematics';
    let currentSubjectName = 'Mathematics';
    let currentYear = 'Year 9';
    let questionsRemaining = 5;

    const suggestionsDb = {
        'mathematics': ["How do I solve linear equations?", "What is the Pythagorean theorem?", "Explain how fractions work"],
        'english': ["How do I structure an NCEA essay?", "Tips for creative writing", "How to analyse unfamiliar texts"],
        'science': ["Explain photosynthesis", "What is atomic structure?", "Explain Newton's laws of motion"],
        'biology': ["Explain cell structure", "How does DNA work?", "What is natural selection?"],
        'chemistry': ["Explain ionic and covalent bonding", "Types of chemical reactions", "What is the periodic table?"],
        'physics': ["Explain basic circuits and Ohm's law", "How do waves work?", "What is velocity vs acceleration?"],
        'history': ["Explain the Treaty of Waitangi", "How to evaluate historical sources", "Key events in NZ history"],
        'geography': ["What is sustainability?", "How to read topographic maps", "Explain natural hazards in NZ"],
        'economics': ["Explain supply and demand", "What is inflation?", "How do markets work?"],
        'te-reo': ["How to write a pepeha", "Basic grammar and tenses", "Common greetings and phrases"],
        'digital-tech': ["What is an algorithm?", "How to build a website", "Explain programming basics"],
        'accounting': ["Explain the balance sheet", "What is double-entry bookkeeping?", "How to read financial statements"]
    };

    const responsesDb = {
        'mathematics': [
            {
                keywords: ["linear equation", "solve equation", "algebra"],
                response: "<p>Kia ora! Let's break down solving linear equations. A linear equation is like a balanced scale — whatever you do to one side, you must do to the other to keep it balanced.</p><p>For example, let's solve: <strong>2x + 5 = 15</strong>.</p><ul><li>First, we want to isolate the term with 'x'. We subtract 5 from both sides: 2x = 10.</li><li>Next, to get 'x' by itself, we divide both sides by 2: x = 5.</li></ul><p>Ka pai! You can always check your answer by substituting it back into the original equation: 2(5) + 5 = 15. Sweet as!</p>"
            },
            {
                keywords: ["pythagorean", "pythagoras", "triangle"],
                response: "<p>The Pythagorean theorem is a fantastic tool for finding the length of a side in a right-angled triangle. The formula is: <strong>a² + b² = c²</strong>.</p><p>Here, 'c' is the longest side (the hypotenuse), and 'a' and 'b' are the other two shorter sides.</p><p>For example, if side a = 3 and side b = 4:<br>3² + 4² = c²<br>9 + 16 = c²<br>25 = c²<br>To find 'c', we take the square root of 25, which gives us c = 5. Easy as!</p>"
            },
            {
                keywords: ["fraction", "fractions"],
                response: "<p>Let's look at fractions! A fraction represents a part of a whole. There are three main types:</p><ul><li><strong>Proper fractions:</strong> The top number (numerator) is smaller than the bottom (denominator), like 1/2.</li><li><strong>Improper fractions:</strong> The top is larger than or equal to the bottom, like 5/3.</li><li><strong>Mixed numbers:</strong> A whole number combined with a fraction, like 1 2/3.</li></ul><p>To add or subtract fractions, you need a <em>common denominator</em> (the same bottom number). Once the bottoms match, you just add or subtract the top numbers and keep the bottom the same!</p>"
            },
            {
                keywords: ["percentage", "percent"],
                response: "<p>Percentages are just a way of expressing a number as a fraction of 100. 'Percent' literally means 'per hundred'. So, 45% means 45 out of 100.</p><p>To convert a percentage to a decimal, simply divide by 100 (move the decimal point two places left). E.g., 45% = 0.45.</p><p>To find a percentage of an amount, say 20% of $50, you can multiply the decimal version (0.20) by the amount: 0.20 × 50 = $10. Ka pai!</p>"
            }
        ],
        'english': [
            {
                keywords: ["essay", "write essay", "essay structure"],
                response: "<p>Kia ora! A solid NCEA essay structure is key to getting those Merit and Excellence grades. You should aim for an Introduction, 3-4 Body Paragraphs, and a Conclusion.</p><p>For your body paragraphs, the <strong>PEEL</strong> structure works great:</p><ul><li><strong>Point:</strong> State your main idea (topic sentence).</li><li><strong>Evidence:</strong> Provide a quote or specific example from the text.</li><li><strong>Explain:</strong> Explain how the evidence supports your point and analyze the language features used.</li><li><strong>Link:</strong> Link back to your main argument or the wider context/theme.</li></ul><p>Make sure you also weave in the author's purpose and how the text connects to human experiences!</p>"
            },
            {
                keywords: ["creative writing", "story", "narrative"],
                response: "<p>Creative writing is an awesome way to express yourself! When crafting a narrative for NCEA, focus on quality over quantity.</p><p>Start with a strong <strong>hook</strong> to grab the reader's attention. Develop your <strong>setting</strong> using sensory details (sight, sound, smell, touch). Build a compelling <strong>character</strong> who faces a clear <strong>conflict</strong> (internal or external).</p><p>Don't forget to use language features deliberately — metaphors, similes, personification — to show, not just tell, your story. Sweet as!</p>"
            },
            {
                keywords: ["unfamiliar text", "close reading", "reading"],
                response: "<p>Unfamiliar text can be tricky, but it's all about close reading. The key is to analyze <em>how</em> the writer creates effects, not just what they are saying.</p><p>When reading, look for specific language features (like imagery, tone, sentence structure) and highlight them. Think about:</p><ul><li>What is the writer's purpose?</li><li>Who is the target audience?</li><li>How does the language feature help achieve the purpose?</li></ul><p>Always support your answers with brief, relevant quotes from the text. Ka pai!</p>"
            }
        ],
        'science': [
            {
                keywords: ["photosynthesis"],
                response: "<p>Photosynthesis is how plants make their own food! They take carbon dioxide (CO₂) from the air, water (H₂O) from the soil, and use sunlight energy to create glucose (sugar) and oxygen (O₂).</p><p>The simple equation is: <strong>Carbon Dioxide + Water + Sunlight → Glucose + Oxygen</strong>.</p><p>This happens in the chloroplasts of plant cells, which contain chlorophyll (the green pigment that catches the light). It's incredibly important because it provides the oxygen we breathe and forms the base of most food webs!</p>"
            },
            {
                keywords: ["atom", "atomic", "element"],
                response: "<p>Let's dive into atoms! An atom is the basic building block of all matter. It has a central nucleus surrounded by an electron cloud.</p><p>The nucleus contains:<ul><li><strong>Protons:</strong> Positively charged particles.</li><li><strong>Neutrons:</strong> Particles with no charge (neutral).</li></ul>Orbiting the nucleus are <strong>Electrons</strong>, which are negatively charged and much smaller.</p><p>The 'Atomic Number' of an element tells you exactly how many protons it has. E.g., Carbon's atomic number is 6, so it has 6 protons! Sweet as.</p>"
            },
            {
                keywords: ["force", "newton", "motion"],
                response: "<p>Kia ora! Newton's Three Laws of Motion are the foundation of physics.</p><ol><li><strong>Inertia:</strong> An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction unless acted upon by an unbalanced force. (Like a ball sitting still until you kick it).</li><li><strong>F = ma:</strong> Force equals mass times acceleration. It takes more force to move a heavy object than a light one.</li><li><strong>Action/Reaction:</strong> For every action, there is an equal and opposite reaction. (When you push against a wall, it pushes back against you with the exact same force!).</li></ol>"
            }
        ],
        'biology': [
            {
                keywords: ["cell", "cells", "organelle"],
                response: "<p>Cells are the basic units of life! Both plant and animal cells share some key organelles, but have differences too.</p><p>Important shared organelles:<ul><li><strong>Nucleus:</strong> The control center containing DNA.</li><li><strong>Mitochondria:</strong> The powerhouse, where cellular respiration happens to release energy.</li><li><strong>Cell Membrane:</strong> Controls what enters and exits the cell.</li></ul></p><p>Plant cells also have a rigid <strong>Cell Wall</strong> for support, <strong>Chloroplasts</strong> for photosynthesis, and a large central <strong>Vacuole</strong> for storage. Animal cells don't have these! Ka pai!</p>"
            },
            {
                keywords: ["dna", "genetics", "gene"],
                response: "<p>DNA (Deoxyribonucleic Acid) is the instruction manual for your body! It's shaped like a twisted ladder, called a double helix.</p><p>A <strong>gene</strong> is a specific section of DNA that codes for a particular trait (like eye color). Different versions of a gene are called <strong>alleles</strong>.</p><p>You inherit one allele from each parent. If the alleles are the same, you're homozygous; if they are different, you're heterozygous. The dominant allele determines what trait is actually expressed! Sweet as.</p>"
            },
            {
                keywords: ["evolution", "natural selection"],
                response: "<p>Natural selection is the driving mechanism of evolution, famously proposed by Charles Darwin. It's often called 'survival of the fittest'.</p><p>Here's how it works: within any population, there is variation (different traits). When environmental pressures arise (like a predator or a change in climate), individuals with advantageous traits are more likely to survive and reproduce.</p><p>For example, in NZ, many native birds like the kiwi evolved to be flightless because there were originally no ground-dwelling mammalian predators! They survived better by saving energy rather than flying.</p>"
            }
        ],
        'chemistry': [
            {
                keywords: ["bonding", "ionic", "covalent"],
                response: "<p>Chemical bonding is all about atoms trying to get a full outer shell of electrons to become stable!</p><p><strong>Ionic Bonding</strong> happens between a metal and a non-metal. The metal <em>donates</em> electrons to the non-metal. This creates positive and negative ions that are strongly attracted to each other (like table salt, NaCl).</p><p><strong>Covalent Bonding</strong> happens between non-metals. They <em>share</em> pairs of electrons so both can achieve a full outer shell (like water, H₂O). Ka pai!</p>"
            },
            {
                keywords: ["reaction", "chemical reaction"],
                response: "<p>There are several main types of chemical reactions you'll study in NCEA:</p><ul><li><strong>Combustion:</strong> A substance burns in oxygen, usually producing heat, carbon dioxide, and water.</li><li><strong>Neutralisation:</strong> An acid reacts with a base to produce a salt and water (pH moves towards 7).</li><li><strong>Precipitation:</strong> Two soluble aqueous solutions are mixed, forming an insoluble solid (a precipitate).</li><li><strong>Decomposition:</strong> A single compound breaks down into two or more simpler substances.</li></ul><p>Always remember to balance your equations! Sweet as.</p>"
            }
        ],
        'physics': [
            {
                keywords: ["electricity", "circuit", "current"],
                response: "<p>Let's talk about electricity! A circuit is a closed loop that allows electrons to flow.</p><ul><li><strong>Voltage (V):</strong> The 'push' or energy given to the electrons by the battery, measured in Volts.</li><li><strong>Current (I):</strong> The rate of flow of electrons, measured in Amps.</li><li><strong>Resistance (R):</strong> How much a component opposes the flow of current, measured in Ohms.</li></ul><p>These are connected by <strong>Ohm's Law: V = I × R</strong>. If you increase the voltage, the current increases (if resistance stays the same)!</p>"
            },
            {
                keywords: ["wave", "waves", "frequency"],
                response: "<p>Waves transfer energy from one place to another without transferring matter. There are two main types:</p><ul><li><strong>Transverse waves:</strong> The particles vibrate at right angles to the direction the wave travels (like light or water waves).</li><li><strong>Longitudinal waves:</strong> The particles vibrate parallel to the direction of travel (like sound waves).</li></ul><p>Key terms: <strong>Wavelength</strong> is the distance between two peaks. <strong>Frequency</strong> is how many waves pass a point per second (measured in Hertz). The wave equation is <strong>v = f × λ</strong> (velocity = frequency × wavelength). Ka pai!</p>"
            }
        ],
        'history': [
            {
                keywords: ["treaty", "waitangi", "te tiriti"],
                response: "<p>Te Tiriti o Waitangi (The Treaty of Waitangi) is New Zealand's founding document, signed in 1840. It's crucial for NCEA History!</p><p>A major focus is the differences between the English and Māori texts. In the English version, Māori supposedly ceded 'sovereignty' to the Crown. However, in the Māori version (Te Tiriti), they gave 'kawanatanga' (governorship) but retained 'tino rangatiratanga' (absolute authority) over their lands and taonga.</p><p>Understanding these differing expectations is key to analyzing the subsequent conflicts and the modern Treaty settlement process. Sweet as.</p>"
            },
            {
                keywords: ["source", "evidence", "primary"],
                response: "<p>When analyzing historical sources for NCEA, you need to evaluate their usefulness and reliability.</p><p><strong>Primary sources</strong> were created at the time of the event (e.g., a diary, photograph, or newspaper article from the era). <strong>Secondary sources</strong> were created later by someone studying the event (e.g., a modern history textbook).</p><p>Consider: Who created it? Why did they create it (purpose)? Is there bias? Does it corroborate with other evidence? Remember, even a biased primary source is highly useful for showing the attitudes of the time!</p>"
            }
        ],
        'geography': [
            {
                keywords: ["sustainability", "environment", "sustainable"],
                response: "<p>Kia ora! Sustainability in Geography means meeting the needs of the present without compromising the ability of future generations to meet their own needs.</p><p>Geographers look at this through different perspectives (e.g., environmental, economic, social, and Māori perspectives like kaitiakitanga — guardianship of the land).</p><p>For example, sustainable tourism in NZ means protecting natural environments (like Milford Sound) while still allowing economic benefits, ensuring local communities aren't negatively impacted.</p>"
            },
            {
                keywords: ["map", "topographic", "contour"],
                response: "<p>Topographic mapping is a core geographic skill! Topo maps use <strong>contour lines</strong> to show the height and shape of the land. Close contour lines mean a steep slope, while widely spaced lines mean gentle or flat land.</p><p>You also need to master <strong>grid references</strong>. Remember the rule: 'along the corridor and up the stairs' (read the eastings/horizontal numbers first, then the northings/vertical numbers).</p><p>Always check the <strong>scale</strong> (e.g., 1:50,000 means 1 unit on the map represents 50,000 units in reality) and the key/legend! Ka pai!</p>"
            }
        ],
        'economics': [
            {
                keywords: ["supply", "demand", "market"],
                response: "<p>Supply and demand are the core of microeconomics! They determine the price of goods in a market.</p><p><strong>Demand</strong> is how much consumers are willing and able to buy at a certain price. As price goes up, demand usually goes down (the law of demand).</p><p><strong>Supply</strong> is how much producers are willing to sell. As price goes up, supply usually goes up, because there's more profit to be made. The point where the supply and demand curves cross is the <strong>market equilibrium</strong> — the price where the market clears! Sweet as.</p>"
            },
            {
                keywords: ["inflation", "gdp"],
                response: "<p>Let's look at macroeconomics! <strong>Inflation</strong> is the general increase in prices and fall in the purchasing value of money. A little bit of inflation (around 1-3%) is normal, but high inflation makes the cost of living difficult.</p><p><strong>GDP (Gross Domestic Product)</strong> is the total value of all goods and services produced in a country over a year. It's the main way we measure economic growth. If GDP is rising, the economy is growing; if it falls for two consecutive quarters, that's a recession.</p>"
            }
        ],
        'te-reo': [
            {
                keywords: ["pepeha", "mihi"],
                response: "<p>Kia ora! A pepeha is a beautiful way to introduce yourself in te reo Māori by sharing your connections to the land and your people.</p><p>A basic structure might look like this:<br>Ko [Mountain] te maunga (My mountain is...)<br>Ko [River] te awa (My river is...)<br>Ko [Waka] te waka (My canoe is...)<br>Ko [Iwi] te iwi (My tribe is...)<br>Ko [Your Name] tōku ingoa (My name is...)</p><p>It's about establishing your roots and relationships (whakapapa) before you just say your name. Ka pai!</p>"
            },
            {
                keywords: ["verb", "tense", "grammar"],
                response: "<p>Basic te reo Māori sentence structure often follows a Verb-Subject-Object order, which is different from English!</p><p>Tense markers are placed before the verb to show when the action happened:<br>• <strong>Kei te</strong> [verb]: Present tense (happening now)<br>• <strong>I</strong> [verb]: Past tense (happened already)<br>• <strong>Ka</strong> [verb]: Future tense (will happen)</p><p>For example: 'Kei te haere au' (I am going), 'I haere au' (I went), 'Ka haere au' (I will go). Sweet as!</p>"
            }
        ],
        'digital-tech': [
            {
                keywords: ["algorithm", "programming", "code"],
                response: "<p>An algorithm is simply a step-by-step set of instructions to solve a problem or complete a task. Think of it like a recipe for baking a cake!</p><p>In programming, we write these algorithms using code so a computer can understand them. Key concepts include:<br>• <strong>Sequence:</strong> Doing things in order.<br>• <strong>Selection:</strong> Making decisions (like 'if/else' statements).<br>• <strong>Iteration:</strong> Repeating tasks (like 'loops').</p><p>Mastering these basics will let you build almost anything. Ka pai!</p>"
            },
            {
                keywords: ["html", "website", "web"],
                response: "<p>Building a website relies on a few core languages! <strong>HTML</strong> (HyperText Markup Language) is the skeleton of the page. It defines the structure using tags, like &lt;h1&gt; for headings and &lt;p&gt; for paragraphs.</p><p><strong>CSS</strong> (Cascading Style Sheets) is the clothing — it handles the colors, fonts, and layout to make the site look good.</p><p><strong>JavaScript</strong> is the brain or muscles — it adds interactivity, like making a button actually do something when clicked. Sweet as!</p>"
            }
        ],
        'accounting': [
            {
                keywords: ["balance sheet", "financial statement"],
                response: "<p>Kia ora! A Balance Sheet (or Statement of Financial Position) shows a business's financial health at a specific point in time.</p><p>It is based on the fundamental accounting equation: <strong>Assets = Liabilities + Equity</strong>.</p><ul><li><strong>Assets:</strong> What the business owns (cash, inventory, property).</li><li><strong>Liabilities:</strong> What the business owes (loans, accounts payable).</li><li><strong>Equity:</strong> The owner's claim on the assets (capital contributed plus retained profit).</li></ul><p>Both sides must always balance! Sweet as.</p>"
            },
            {
                keywords: ["debit", "credit", "double entry"],
                response: "<p>Double-entry bookkeeping is the foundation of accounting. Every transaction affects at least two accounts, keeping the accounting equation balanced.</p><p>The golden rules for Debits (Dr) and Credits (Cr) are:<br>• <strong>Assets and Expenses:</strong> Increase with a Debit, decrease with a Credit.<br>• <strong>Liabilities, Equity, and Income:</strong> Increase with a Credit, decrease with a Debit.</p><p>So, if you buy a computer for cash, your Computer Asset increases (Debit) and your Cash Asset decreases (Credit). Ka pai!</p>"
            }
        ]
    };

    const defaultResponse = "<p>That's a great question! While I don't have a specific pre-written answer for that exact topic right now, in the full version of KoreroAI I'd be able to help you with any question in this subject.</p><p>Here are some things you can try:</p><ul><li>Rephrase your question with more specific keywords</li><li>Try one of the suggested questions above</li><li>Upgrade to Pro for unlimited, detailed answers on any topic</li></ul><p>Ka pai for asking — curiosity is the first step to learning! 🌟</p>";

    // Update UI when Subject/Year changes
    function updateTutorContext() {
        chatSubtitle.textContent = `${currentSubjectName} — ${currentYear}`;
        
        // Update suggestions
        const suggestions = suggestionsDb[currentSubjectId] || suggestionsDb['mathematics'];
        suggestedQuestionsContainer.innerHTML = '';
        suggestions.forEach(question => {
            const btn = document.createElement('button');
            btn.className = 'suggestion-chip';
            btn.textContent = question;
            btn.dataset.question = question;
            btn.addEventListener('click', handleSuggestionClick);
            suggestedQuestionsContainer.appendChild(btn);
        });

        // Reset chat
        chatMessages.innerHTML = `
            <div class="message message-ai">
              <p>Kia ora! 👋 I'm your KoreroAI tutor. I'm here to help you with <strong>${currentSubjectName}</strong> for <strong>${currentYear}</strong>.</p>
              <p>Ask me anything — whether it's specific concepts, homework help, or revision. I'll explain it step by step.</p>
              <div class="suggested-questions" id="suggested-questions-inner">
              </div>
            </div>
        `;
        
        // Re-append suggestions to inner container
        const innerContainer = document.getElementById('suggested-questions-inner');
        suggestions.forEach(question => {
            const btn = document.createElement('button');
            btn.className = 'suggestion-chip';
            btn.textContent = question;
            btn.dataset.question = question;
            btn.addEventListener('click', handleSuggestionClick);
            innerContainer.appendChild(btn);
        });
    }

    // Event Listeners for Sidebar
    yearSelect.addEventListener('change', (e) => {
        currentYear = e.target.options[e.target.selectedIndex].text;
        updateTutorContext();
    });

    subjectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            subjectBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSubjectId = btn.dataset.subject;
            // Extract name from text (remove emoji)
            currentSubjectName = btn.textContent.replace(/[^a-zA-Z\sMāori]/g, '').trim();
            updateTutorContext();
            
            // Auto close sidebar on mobile
            if (window.innerWidth <= 768) {
                tutorSidebar.classList.remove('active');
            }
        });
    });

    // Handle suggestion click
    function handleSuggestionClick(e) {
        const question = e.target.dataset.question;
        chatInput.value = question;
        chatInput.focus();
        handleSendMessage();
    }

    // Setup initial suggestions
    document.querySelectorAll('.suggestion-chip').forEach(btn => {
        btn.addEventListener('click', handleSuggestionClick);
    });

    // Auto-resize textarea
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if(this.scrollHeight > 120) {
            this.style.overflowY = 'auto';
            this.style.height = '120px';
        } else {
            this.style.overflowY = 'hidden';
        }
    });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });

    chatSendBtn.addEventListener('click', handleSendMessage);

    sidebarToggle.addEventListener('click', () => {
        tutorSidebar.classList.toggle('active');
    });

    function getAiResponse(userText) {
        const lowerText = userText.toLowerCase();
        const subjectResponses = responsesDb[currentSubjectId];
        
        if (subjectResponses) {
            for (const item of subjectResponses) {
                if (item.keywords.some(kw => lowerText.includes(kw))) {
                    return item.response;
                }
            }
        }
        return defaultResponse;
    }

    function addMessage(content, isAi = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isAi ? 'message-ai' : 'message-user'}`;
        if (!isAi) {
            msgDiv.textContent = content;
        } else {
            msgDiv.innerHTML = content;
        }
        chatMessages.appendChild(msgDiv);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message message-ai typing-indicator-container';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span><span></span><span></span>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function updateCounter() {
        questionsRemaining--;
        if (questionsRemaining > 0) {
            questionCounter.innerHTML = `Free plan: <strong>${questionsRemaining} of 5</strong> questions remaining today`;
        } else {
            questionCounter.innerHTML = `You've used all your free questions today. <a href="pricing.html" style="color: var(--color-accent); font-weight: bold;">Upgrade to Pro</a> for unlimited access.`;
            chatInput.disabled = true;
            chatSendBtn.disabled = true;
            chatInput.placeholder = "Free question limit reached.";
        }
    }

    function handleSendMessage() {
        const text = chatInput.value.trim();
        if (!text || questionsRemaining <= 0) return;

        // Add user message
        addMessage(text, false);
        
        // Reset input
        chatInput.value = '';
        chatInput.style.height = 'auto';
        chatInput.focus();

        // Show typing
        showTypingIndicator();

        // Simulate AI delay
        setTimeout(() => {
            removeTypingIndicator();
            const response = getAiResponse(text);
            addMessage(response, true);
            updateCounter();
        }, 1500);
    }
});
