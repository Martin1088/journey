import { code, list, p, steps, why } from './blocks';
import { SiteContent } from './model';
import { COACHING_EN, WORK_EN } from './pages.en';

export const CONTENT_EN: SiteContent = {
  work: WORK_EN,
  coaching: COACHING_EN,
  chapters: [
    // ================================================================
    {
      id: 'quikstep',
      when: '2020 – 2021',
      title: 'Vocational rehabilitation at QuikStep',
      short: 'Learning to work without sight and starting to program in C, Java, Python and HTML.',
      lead:
        'After losing my sight in 2015, I did vocational rehabilitation at QuikStep in Durmersheim from 2020 to 2021. There I built a way of working entirely without visuals and learned the fundamentals of programming – mainly in C, plus Java, Python and HTML. And it is where a thirst for knowledge began that has not let up since: I wanted to understand how software works, not just how to use it. That year it became clear to me: programming is text, and with text I can work at full speed. My recommendation for anyone with the same curiosity: the video series <a href="https://www.youtube.com/playlist?list=PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo">Crash Course Computer Science</a>: 40 episodes with Carrie Anne Philbin, from the history of computers through hardware to the basics of programming and software. It helped me a lot.',
      sections: [
        {
          id: 'arbeitsweise',
          when: '2020',
          title: 'Building a way of working without sight',
          story: [
            'The first part of rehabilitation was not about computer science but about the tools that come before it: screen reader, keyboard shortcuts, audio output and braille. Without that foundation every programming language is just one more obstacle.',
            'With coaching I learned to move through documents and applications by their structure instead of listening to them line by line. My tools were Windows with the NVDA and JAWS screen readers – until I switched to the Mac in my third year.',
            'Everything I learned there I collected in a personal handbook: shortcuts and workflows for Windows, JAWS, Word, Excel, Outlook and Firefox, sorted by application and task. An excerpt is in the tips below.',
          ],
          tipsHeading: 'Practical tips for getting started',
          tips: [
            {
              id: 'tip-screenreader-basics',
              platform: 'windows',
              title: 'NVDA and JAWS: learn structural navigation first',
              body: [
                p('On Windows I work with <strong>NVDA</strong> (free) and <strong>JAWS</strong>. Quick navigation on the web is almost the same in both – master it in one and you are at home in the other right away:'),
                list(
                  '<kbd>H</kbd> next heading, <kbd>F</kbd> next form field, <kbd>T</kbd> next table; landmarks with <kbd>D</kbd> in NVDA and <kbd>R</kbd> in JAWS',
                  'Lists at a glance: NVDA <kbd>NVDA</kbd>+<kbd>F7</kbd> (elements list); JAWS <kbd>Insert</kbd>+<kbd>F6</kbd> headings, <kbd>Insert</kbd>+<kbd>F7</kbd> links, <kbd>Insert</kbd>+<kbd>F5</kbd> form fields',
                  'Browse and focus mode: NVDA switches with <kbd>NVDA</kbd>+<kbd>Space</kbd>, JAWS toggles the virtual cursor with <kbd>Insert</kbd>+<kbd>Z</kbd> – the most common reason “the keys suddenly stopped working”',
                ),
                why('<strong>Why two screen readers:</strong> what one does not read, the other often does – and when testing your own interfaces, comparing both reveals real bugs instead of one program’s quirks.'),
              ],
            },
            {
              id: 'tip-speech-rate',
              platform: 'windows',
              title: 'Raise the speech rate step by step',
              body: [
                list(
                  '<strong>NVDA:</strong> <kbd>NVDA</kbd>+<kbd>Ctrl</kbd>+<kbd>Left/Right arrow</kbd> selects a synth setting (rate, pitch, volume …), and <kbd>NVDA</kbd>+<kbd>Ctrl</kbd>+<kbd>Up/Down arrow</kbd> changes its value.',
                  '<strong>JAWS:</strong> <kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>Page Up/Down</kbd> changes the rate immediately; make it permanent in the Settings Center.',
                ),
                p('Increase the rate in small steps, every week or two, once the current speed feels normal. A high rate saves a lot of time every day when reading code and logs.'),
                why('<strong>Why:</strong> too fast too early means you rewind more than you read.'),
              ],
            },
            {
              id: 'tip-braille',
              platform: 'both',
              title: 'A braille display for code: the characters speech swallows',
              body: [
                p('Speech is fast but imprecise for code: brackets, semicolons and indentation are easy to miss. A braille display with 8-dot computer braille shows every character exactly as it is in the file.'),
                list(
                  'For overview and prose: speech',
                  'For the one line with the syntax error: braille',
                  'Set the punctuation level to “all” for coding, so speech reads brackets too',
                ),
              ],
            },
            {
              id: 'tip-handbook-jaws',
              platform: 'windows',
              title: 'From my handbook: JAWS commands for every day',
              body: [
                p('The JAWS key is <kbd>Insert</kbd>. I use these commands all the time:'),
                list(
                  '<kbd>Insert</kbd>+<kbd>T</kbd> announce the window title, <kbd>Insert</kbd>+<kbd>B</kbd> read the whole window (a dialog, say)',
                  '<kbd>Insert</kbd>+<kbd>F</kbd> announce the formatting at the cursor',
                  '<kbd>Insert</kbd>+<kbd>F12</kbd> time; pressed twice quickly: date',
                  '<kbd>Insert</kbd>+<kbd>J</kbd> JAWS window, <kbd>Insert</kbd>+<kbd>6</kbd> Settings Center, <kbd>Insert</kbd>+<kbd>1</kbd> keyboard help on/off',
                  '<kbd>Num Minus</kbd> JAWS cursor, <kbd>Num Plus</kbd> PC cursor; <kbd>Insert</kbd>+<kbd>Num Minus</kbd> brings the JAWS cursor to the PC cursor',
                  '<kbd>Insert</kbd>+<kbd>Space</kbd>, then <kbd>F11</kbd>: Screen Shade on/off – the screen stays dark',
                  '<kbd>Insert</kbd>+<kbd>Space</kbd>, then <kbd>O</kbd>: text recognition (OCR); then <kbd>?</kbd> lists the OCR commands',
                ),
              ],
            },
            {
              id: 'tip-handbook-word',
              platform: 'windows',
              title: 'From my handbook: Word with structure',
              body: [
                p('In Word I work with headings and styles instead of visible formatting – then I can move through the document with a screen reader too. The shortcuts are for German Word, as in my handbook.'),
                list(
                  '<kbd>Alt</kbd>+<kbd>1</kbd>, <kbd>Alt</kbd>+<kbd>2</kbd>, <kbd>Alt</kbd>+<kbd>3</kbd>: heading level 1 to 3, no need to select first (English Word: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>1</kbd> …)',
                  '<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> back to Normal, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> bold, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> italic',
                  '<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> copy and paste formatting',
                  '<kbd>Shift</kbd>+<kbd>Enter</kbd> line break, <kbd>Ctrl</kbd>+<kbd>Enter</kbd> page break, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Space</kbd> non-breaking space',
                  'Table of contents: <kbd>Alt</kbd>, <kbd>C</kbd>, <kbd>I</kbd> (References tab in German Word); update with <kbd>F9</kbd> inside it',
                  'With JAWS: <kbd>Alt</kbd>+<kbd>Up/Down Arrow</kbd> moves by sentence, <kbd>Ctrl</kbd>+<kbd>Up/Down Arrow</kbd> by paragraph; <kbd>F7</kbd> starts the spell check',
                ),
                why('<strong>Why:</strong> real headings appear in the heading list (<kbd>Insert</kbd>+<kbd>F6</kbd>) and the table of contents – bold text does not.'),
              ],
            },
            {
              id: 'tip-handbook-excel',
              platform: 'windows',
              title: 'From my handbook: Excel without a mouse',
              body: [
                list(
                  '<kbd>Ctrl</kbd>+<kbd>Home</kbd> / <kbd>Ctrl</kbd>+<kbd>End</kbd> to the start / end of the sheet, <kbd>Ctrl</kbd>+<kbd>Arrow</kbd> to the edge of the data',
                  '<kbd>Ctrl</kbd>+<kbd>Page Up/Down</kbd> switches worksheets',
                  '<kbd>Shift</kbd>+<kbd>Space</kbd> whole row, <kbd>Ctrl</kbd>+<kbd>Space</kbd> whole column; <kbd>Ctrl</kbd>+<kbd>G</kbd> jumps to a range such as <code>A1:B10</code>',
                  '<kbd>Ctrl</kbd>+<kbd>1</kbd> format cells, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>4</kbd> currency, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>5</kbd> percent',
                  '<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>0</kbd> AutoSum in German Excel (<kbd>Alt</kbd>+<kbd>=</kbd> in English); <kbd>F4</kbd> makes a reference absolute while typing a formula',
                  'Fill down / right (select first): German Excel <kbd>Ctrl</kbd>+<kbd>U</kbd> / <kbd>Ctrl</kbd>+<kbd>R</kbd>, English <kbd>Ctrl</kbd>+<kbd>D</kbd> / <kbd>Ctrl</kbd>+<kbd>R</kbd>',
                ),
                p('The most important formulas (German Excel with semicolons; in English: SUM, COUNT, AVERAGE, IF):'),
                code(`
=SUMME(A1:D1)
=ANZAHL(A2:A8)
=MITTELWERT(B2:B10)
=MAX(B2:B10)   =MIN(B2:B10)
=WENN(B2>=50;"gut";"nachholen")`),
              ],
            },
            {
              id: 'tip-handbook-outlook',
              platform: 'windows',
              title: 'From my handbook: Outlook and Quick Parts',
              body: [
                list(
                  '<kbd>Ctrl</kbd>+<kbd>1</kbd> mail, <kbd>Ctrl</kbd>+<kbd>2</kbd> calendar; <kbd>Ctrl</kbd>+<kbd>Y</kbd> jumps to a folder',
                  '<kbd>Ctrl</kbd>+<kbd>N</kbd> new item, <kbd>Alt</kbd>+<kbd>S</kbd> send, <kbd>Ctrl</kbd>+<kbd>R</kbd> reply, <kbd>Ctrl</kbd>+<kbd>F</kbd> forward',
                  '<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> move a message to a folder, <kbd>F9</kbd> send and receive',
                  '<kbd>Ctrl</kbd>+<kbd>K</kbd> check names, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> address book, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Q</kbd> new meeting',
                ),
                p('<strong>Quick Parts / AutoText</strong> (also in Word): write and select the text, press <kbd>Alt</kbd>+<kbd>F3</kbd> and give it a short name. Later type the name and press <kbd>F3</kbd>. Word and Outlook store them separately.'),
              ],
            },
            {
              id: 'tip-handbook-firefox',
              platform: 'windows',
              title: 'From my handbook: Firefox with JAWS',
              body: [
                list(
                  '<kbd>Ctrl</kbd>+<kbd>T</kbd> new tab, <kbd>Ctrl</kbd>+<kbd>W</kbd> close tab, <kbd>Ctrl</kbd>+<kbd>1</kbd> to <kbd>Ctrl</kbd>+<kbd>8</kbd> pick a tab, <kbd>Ctrl</kbd>+<kbd>9</kbd> last tab',
                  '<kbd>Ctrl</kbd>+<kbd>L</kbd> address bar, <kbd>Alt</kbd>+<kbd>Left Arrow</kbd> back, <kbd>F5</kbd> reload',
                  '<kbd>Ctrl</kbd>+<kbd>F</kbd> find on page, <kbd>F3</kbd> next match; <kbd>F9</kbd> Reader View (where available)',
                  '<kbd>Ctrl</kbd>+<kbd>D</kbd> bookmark, <kbd>Ctrl</kbd>+<kbd>J</kbd> downloads, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> private window',
                  'JAWS quick keys: <kbd>H</kbd> heading, <kbd>U</kbd> unvisited link, <kbd>V</kbd> visited link, <kbd>E</kbd> edit field',
                ),
                why('<strong>Why:</strong> in search results I jump from hit to hit with <kbd>H</kbd>, because every hit is a heading. Much faster than tabbing.'),
              ],
            },
          ],
        },
        {
          id: 'c-lernen',
          when: '2020 – 2021',
          title: 'Learning to program: C, Java, Python and HTML',
          story: [
            'The second part added the fundamentals of computer science, with C as the main language. C forgives little, and the compiler answers with messages in the terminal – in other words, with text. That is exactly what showed me that software development is a profession I can practise without sight.',
            'Alongside it I tried Java and Python and wrote my first pages in HTML – deliberately only the building blocks: variables, loops and functions, no libraries yet. Recognising the same concepts across several languages is what really sparked my curiosity about computer science.',
          ],
          tipsHeading: 'Practical tips: first programs',
          tips: [
            {
              id: 'tip-first-c',
              platform: 'both',
              title: 'First C programs: only ever read the first error',
              body: [
                p('A single missing semicolon often causes twenty follow-up errors. With a screen reader that is especially tiring. Print only the first lines, fix, compile again.'),
                code('gcc -Wall -Wextra -o hello hello.c 2>&1 | head -n 5'),
                p('The message starts with <code>file:line:column</code>. With the line number you jump straight there in the editor instead of searching.'),
              ],
            },
            {
              id: 'tip-indentation',
              platform: 'windows',
              title: 'Make indentation audible – essential for Python',
              body: [
                p('In Python, indentation is part of the syntax: a line one level too far left ends a loop without a single character missing. So have the indentation announced instead of counting spaces.'),
                list(
                  '<strong>NVDA:</strong> <kbd>NVDA</kbd>+<kbd>Ctrl</kbd>+<kbd>D</kbd> opens document formatting; under “Line indentation reporting” choose “Tones” or “Both speech and tones”. The pitch rises with the depth, so a change stands out immediately.',
                  '<strong>JAWS:</strong> can announce indentation too; search the Settings Center for “indentation”.',
                  'Indent consistently with 4 spaces, never mixed with tabs – otherwise two lines at the same depth sound different.',
                ),
                why('<strong>Helps with C, Java and HTML too:</strong> there indentation is not syntax, but it is the quickest way to hear where a block ends.'),
              ],
            },
          ],
        },
      ],
    },

    // ================================================================
    {
      id: 'training',
      when: '2021 – 2024',
      title: 'Apprenticeship as an IT specialist',
      short: 'Inclusive apprenticeship at the DKFZ: terminal, SQL, Python, Java, web development, Rust.',
      lead:
        'At the German Cancer Research Center (DKFZ) in Heidelberg I completed an inclusive apprenticeship as an IT specialist for application development (Fachinformatiker Anwendungsentwicklung), with the Hubert-Sternberg-Schule in Wiesloch as vocational school. Three years, three focus areas – and in 2024 the final exam before the Chamber of Commerce (IHK).',
      sections: [
        {
          id: 'lehrjahr-1',
          when: '2021 – 2022 · Federated Information Systems',
          title: 'Year 1: terminal, SQL and the fundamentals',
          story: [
            'The first year in the Federated Information Systems department was about the fundamentals: distributed systems, medical informatics, Java, APIs, Docker, Linux configuration, Git, databases and Scrum.',
            'This is where I learned that the terminal is not a workaround for blind developers but the most accessible tool there is – once you bring its output into a readable shape.',
            'Already in the first year I started writing diagrams as text with PlantUML: ERDs for the databases, plus class, activity and sequence diagrams. My examples and a <a href="https://github.com/Martin1088/Plantuml-With-Screenreader/tree/main/Tutorial">tutorial for getting started</a> are in the public repository <a href="https://github.com/Martin1088/Plantuml-With-Screenreader">Plantuml-With-Screenreader</a>.',
            'Alongside this, vocational school brought Python: <code>print</code> and <code>input</code>, conditions, loops, lists and catching invalid input. My exercises from school and self-study are in the repository <a href="https://github.com/Martin1088/Python-With-Screenreader">Python-With-Screenreader</a>, in the folders <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/school">school</a> and <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/begin">begin</a>.',
          ],
          tipsHeading: 'Practical tips: terminal, databases and Python',
          demo: 'sql-output',
          tips: [
            {
              id: 'tip-linux-terminal',
              platform: 'linux',
              title: 'Linux terminal: output in bites, not as a wall',
              body: [
                p('Long output rushes past a screen reader. These patterns keep it readable – in WSL on Windows just as later in the Mac terminal:'),
                code(`
ls -1                      # one file per line
ls -1 | wc -l              # count first, then decide
command | head -n 20       # just the beginning
command | less             # page by page, with /search
command > output.txt 2>&1  # to a file, then read it in the editor
cd -                       # back to the previous directory`),
                why('<strong>Why:</strong> a file in the editor I can read line by line, search, and take my time with – scrolling output I cannot.'),
                list(
                  '<strong>NVDA:</strong> <kbd>NVDA</kbd>+<kbd>5</kbd> turns the automatic reporting of new output off and on. Turn it off for long output, then read it with the review cursor (<kbd>Shift</kbd>+<kbd>Numpad 7</kbd> top line, <kbd>Numpad 7</kbd> / <kbd>Numpad 9</kbd> previous / next line).',
                  '<strong>JAWS:</strong> <kbd>Insert</kbd>+<kbd>S</kbd> switches Screen Echo between “None”, “Highlighted” and “All”. With “Highlighted”, long output no longer rushes past in full; then read it with the JAWS cursor.',
                ),
              ],
            },
            {
              id: 'tip-windows-terminal',
              platform: 'windows',
              title: 'Make Windows Terminal and PowerShell readable',
              body: [
                p('Windows Terminal was my main tool during the apprenticeship, with NVDA and JAWS. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> searches the output, and the NVDA review cursor (numpad <kbd>7</kbd> <kbd>8</kbd> <kbd>9</kbd>) moves back line by line. PowerShell prints wide tables by default – a vertical list is much nicer for speech:'),
                code(String.raw`
Get-ChildItem | Select-Object -ExpandProperty Name
Get-Process code | Format-List Name, Id, CPU
Get-Content .\app.log -Tail 20
Get-ChildItem | Out-File list.txt    # read it as a file
Get-Location | Set-Clipboard         # to the clipboard`),
                p('In the classic command prompt, <code>dir /b</code> prints names only.'),
                list(
                  '<strong>NVDA with the laptop layout:</strong> <kbd>NVDA</kbd>+<kbd>Up Arrow</kbd> / <kbd>NVDA</kbd>+<kbd>Down Arrow</kbd> previous / next line in review, <kbd>NVDA</kbd>+<kbd>Shift</kbd>+<kbd>Period</kbd> current line.',
                  '<strong>JAWS:</strong> <kbd>Insert</kbd>+<kbd>Numpad Minus</kbd> brings the JAWS cursor to the cursor position, then walk through the output with the arrow keys; <kbd>Numpad Plus</kbd> switches back to the PC cursor. On a laptop, Caps Lock replaces the Insert key.',
                ),
              ],
            },
            {
              id: 'tip-psreadline',
              platform: 'windows',
              title: 'PowerShell: turn off suggestions while typing',
              body: [
                p('PSReadLine shows grey suggestions from your history as you type. Depending on the screen reader they get read out, or they confuse you when correcting, because it is unclear what is really on the line. Turn them off and fetch history on demand with <kbd>F8</kbd> (history matching the start of the line):'),
                code('Set-PSReadLineOption -PredictionSource None'),
                p('To make it permanent, put the line in your profile – <code>notepad $PROFILE</code> opens it.'),
                list(
                  '<strong>Check what is really on the line:</strong> NVDA <kbd>NVDA</kbd>+<kbd>Up Arrow</kbd> (laptop: <kbd>NVDA</kbd>+<kbd>L</kbd>), JAWS <kbd>Insert</kbd>+<kbd>Up Arrow</kbd>. Without predictions, this reads exactly the command you typed.',
                ),
              ],
            },
            {
              id: 'tip-wsl',
              platform: 'windows',
              title: 'WSL: Linux tools with your Windows screen reader',
              body: [
                p('With WSL, Bash, psql, the Docker CLI and every other Linux tool run inside Windows Terminal – and NVDA or JAWS read them like any other output. So I never have to switch screen readers for Linux work.'),
                code(String.raw`
wsl --install          # once, in PowerShell as administrator
wsl -l -v              # installed distributions
wsl ls -1              # run a single Linux command from PowerShell
command | clip.exe     # WSL output to the Windows clipboard
explorer.exe .         # open the current WSL folder in Explorer`),
                p('From Windows you reach the Linux files at <code>\\\\wsl$</code>. Keep project code in the Linux file system, not under <code>/mnt/c</code> – it is much faster.'),
                list(
                  '<strong>NVDA:</strong> <kbd>NVDA</kbd>+<kbd>C</kbd> reads the clipboard – handy right after <code>command | clip.exe</code>. The Speech Viewer (NVDA menu <kbd>NVDA</kbd>+<kbd>N</kbd>, Tools) shows everything spoken as text to read again.',
                  '<strong>JAWS:</strong> <kbd>Insert</kbd>+<kbd>Space</kbd>, then <kbd>H</kbd> opens the speech history with the most recent output – to read again and copy.',
                ),
              ],
            },
            {
              id: 'tip-sql-terminal',
              platform: 'both',
              title: 'SQL in the terminal: records stacked, not as a table',
              body: [
                p('A wide result table is read out as “dash dash plus dash …”. All common command-line clients can print records as <em>column = value</em> instead, one below the other:'),
                code(String.raw`
-- SQLite (sqlite3)
.headers on
.mode line
SELECT * FROM application LIMIT 3;

-- PostgreSQL (psql)
\x auto
\pset pager off
SELECT * FROM application LIMIT 3;

-- MySQL / MariaDB: end the query with \G instead of ;
SELECT * FROM application LIMIT 3\G`),
                p('For scripts and quick counts without borders and headers:'),
                code(`psql -d app -A -t -F ';' -c "SELECT status, count(*) FROM application GROUP BY status"`),
                why('<strong>Why:</strong> always start with <code>count(*)</code> or <code>LIMIT</code> – listening to a thousand rows is not data analysis. Try the difference in the demo below.'),
                list(
                  '<strong>Punctuation set to “All”:</strong> otherwise speech swallows <code>*</code>, <code>;</code> or brackets. NVDA: press <kbd>NVDA</kbd>+<kbd>P</kbd> until it says “all”. JAWS: <kbd>Insert</kbd>+<kbd>V</kbd> opens Quick Settings; search for “Punctuation” and choose “All”.',
                  '<strong>Check single characters:</strong> NVDA <kbd>Numpad 2</kbd>, JAWS <kbd>Numpad 5</kbd> says the character at the cursor; pressed twice, it is spelled phonetically – good for <code>l</code> and <code>1</code> in table names.',
                ),
              ],
            },
            {
              id: 'tip-git',
              platform: 'both',
              title: 'Git without a pager and with short output',
              body: [
                p('Git opens logs and diffs in a pager that is often awkward to leave with a screen reader. Short formats help straight away:'),
                code(`
git status -s
git --no-pager log --oneline -n 10
git diff --stat
git diff --word-diff   # shows which word changed, not just the line`),
                p('If you never want the pager: <code>git config --global core.pager cat</code>.'),
                list(
                  '<strong>NVDA and JAWS:</strong> if speech does get stuck in a pager, <kbd>q</kbd> quits it. For <code>--word-diff</code>, set punctuation to “All” – only then are the markers <code>[-old-]</code> and <code>{+new+}</code> read out.',
                ),
              ],
            },
            {
              id: 'tip-docker-format',
              platform: 'both',
              title: 'Trim Docker output to what matters',
              body: [
                p('<code>docker ps</code> prints a very wide table. With <code>--format</code> you get exactly the fields you need:'),
                code(`docker ps --format '{{.Names}}: {{.Status}}'`),
                p('Result, for example: <code>db: Up 2 hours</code> – one line per container, understood instantly.'),
                list(
                  '<strong>NVDA and JAWS:</strong> <kbd>Ctrl</kbd> stops speech immediately – for example when <code>docker pull</code> prints progress lines. With <code>docker pull -q</code> it stays quiet from the start.',
                ),
              ],
            },
            {
              id: 'tip-docker-mysql',
              platform: 'both',
              title: 'MySQL in the terminal: with Docker or in WSL',
              body: [
                p('For database exercises I start MySQL in the terminal – no graphical interface, everything readable with NVDA or JAWS. With Docker, one command is enough:'),
                code(String.raw`
docker run -d --name mysql-test \
  -e MYSQL_ROOT_PASSWORD=secret \
  -e MYSQL_DATABASE=test \
  -p 3306:3306 \
  -v mysql-data:/var/lib/mysql \
  mysql:8.4

docker logs --tail 5 mysql-test               # wait for "ready for connections"
docker exec -it mysql-test mysql -uroot -p test`),
                list(
                  'In PowerShell, write the <code>docker run</code> command on one line without the backslashes.',
                  'On Windows, Docker Desktop runs on top of WSL 2. Alternatively, install Docker Engine directly in WSL: <code>sudo apt install docker.io</code>.',
                  '<code>-v mysql-data:/var/lib/mysql</code> keeps the data in a volume. It survives even when the container is deleted.',
                  '<code>docker stop mysql-test</code> and <code>docker start mysql-test</code> stop the database and start it again.',
                  'Programs in Java, PHP or Python connect via <code>localhost:3306</code>.',
                ),
                p('<strong>Without Docker, directly in WSL:</strong> MariaDB is compatible with MySQL and set up with three commands:'),
                code(`
sudo apt install mariadb-server
sudo service mariadb start
sudo mariadb`),
                p('<strong>With NVDA and JAWS:</strong>'),
                list(
                  'At the password prompt the screen reader says nothing – <code>mysql</code> does not echo the characters. That is normal; just type and press <kbd>Enter</kbd>.',
                  'End queries with <code>\\G</code> instead of <code>;</code>, and NVDA or JAWS reads every record as <em>column: value</em>, one below the other.',
                  '<code>tee session.txt</code> in the mysql client also writes all output to a file, which I then read calmly in the editor.',
                  'Long output: mute it in NVDA with <kbd>NVDA</kbd>+<kbd>5</kbd> and read it with the review cursor; in JAWS switch Screen Echo with <kbd>Insert</kbd>+<kbd>S</kbd>.',
                ),
                why('<strong>Why:</strong> every exercise gets its own clean database, and the commands can be kept in a text file and repeated.'),
              ],
            },
            {
              id: 'tip-plantuml-erd',
              platform: 'both',
              title: 'A first ERD as text: planning databases with PlantUML',
              body: [
                p('An entity-relationship diagram shows tables, keys and relationships. In PlantUML it is a text file I can read line by line and review in a Git diff:'),
                code(String.raw`@startuml
entity Customer {
  * id : int <<PK>>
  --
  name : varchar(100)
}

entity Account {
  * iban : varchar(34) <<PK>>
  --
  * customer_id : int <<FK>>
  balance : decimal(19,2)
}

Customer ||--o{ Account : owns
@enduml`),
                list(
                  '<code>*</code> marks required fields, <code>--</code> separates the key from the other columns.',
                  '<code>||--o{</code> means: exactly one customer, zero to many accounts. One side on the left, the other on the right – easy to remember when it is read aloud, too.',
                  'More ERDs from my apprenticeship – used cars, a company, a courier service – in the <a href="https://github.com/Martin1088/Plantuml-With-Screenreader/tree/main/database">database</a> folder of my repository; class, activity and sequence diagrams in the <a href="https://github.com/Martin1088/Plantuml-With-Screenreader/tree/main/Tutorial">tutorial</a>.',
                ),
                p('Checking without an image: <code>plantuml -tutxt erd.puml</code> renders the diagram as text, <code>plantuml -checkonly erd.puml</code> only checks the syntax.'),
                list(
                  '<strong>NVDA and JAWS:</strong> for sequences like <code>||--o{</code>, set punctuation to “All” (NVDA <kbd>NVDA</kbd>+<kbd>P</kbd>, JAWS Quick Settings <kbd>Insert</kbd>+<kbd>V</kbd>). I read an unclear relationship character by character with NVDA <kbd>Numpad 3</kbd> or JAWS <kbd>Right Arrow</kbd> in the JAWS cursor.',
                ),
              ],
            },
            {
              id: 'tip-python-input-loop',
              platform: 'both',
              title: 'Python: validate input in a loop',
              body: [
                p('The first hurdle in Python is input: <code>input()</code> always returns text, and <code>int()</code> stops with an error on “abc”. This loop from my exercises keeps asking until a real number arrives:'),
                code(`
while True:
    try:
        number = int(input("Enter a whole number: "))
        break
    except ValueError:
        print("That is not a valid whole number.")
print(f"Your number: {number}")`),
                list(
                  'Print the error message on a line of its own – the screen reader reads it straight away, with no searching.',
                  'End the prompt for <code>input()</code> with a colon and a space. Otherwise your own input runs straight into the prompt in speech.',
                  'More exercises – lists, nested lists, factorial, circle area, a guessing game – in the folder <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/begin/Exercise">begin/Exercise</a>.',
                ),
                list(
                  '<strong>NVDA and JAWS:</strong> if the <code>input()</code> prompt is not announced, NVDA <kbd>NVDA</kbd>+<kbd>Up Arrow</kbd> (laptop: <kbd>NVDA</kbd>+<kbd>L</kbd>) or JAWS <kbd>Insert</kbd>+<kbd>Up Arrow</kbd> reads the current line. Reporting of new output must be on (NVDA <kbd>NVDA</kbd>+<kbd>5</kbd>, JAWS Screen Echo <kbd>Insert</kbd>+<kbd>S</kbd>).',
                ),
              ],
            },
            {
              id: 'tip-python-traceback',
              platform: 'both',
              title: 'Read Python error messages from the bottom',
              body: [
                p('A traceback starts at the outermost call and ends with the actual error. Read aloud, that means the most important line comes last. So I read only the end first:'),
                code(`
python3 script.py 2>&1 | tail -n 3                    # Linux and macOS
python script.py 2>&1 | Select-Object -Last 3         # PowerShell`),
                p('The last line names the error type and cause, such as <code>ValueError: invalid literal for int()</code>. The line before it holds the file and line number (<code>File "script.py", line 4</code>) – I use it to jump straight there in the editor.'),
                code('python3 -m py_compile script.py   # check the syntax only, without running the program'),
                list(
                  '<strong>In the editor:</strong> in Visual Studio Code, <kbd>Ctrl</kbd>+<kbd>G</kbd> jumps to the line from the traceback and <kbd>F8</kbd> to the next problem; NVDA and JAWS read the message there. In the editor I have indentation announced (NVDA: document formatting <kbd>NVDA</kbd>+<kbd>Ctrl</kbd>+<kbd>D</kbd>).',
                ),
              ],
            },
            {
              id: 'tip-python-repl',
              platform: 'both',
              title: 'The interactive Python shell as a reference',
              body: [
                p('Instead of browsing the documentation, I ask Python itself. In the interactive shell (<code>python3</code> without a file) these lines return plain text:'),
                code(`
>>> [m for m in dir(str) if not m.startswith("_")]   # string methods, without the underscore names
>>> print(str.split.__doc__)                          # description of a method, without a pager`),
                p('<code>help()</code>, on the other hand, opens a pager like <code>less</code>; press <kbd>q</kbd> to get out. <code>python3 -i script.py</code> runs a script and then stays in the shell – handy for inspecting variables after the run.'),
                list(
                  '<strong>NVDA and JAWS:</strong> with punctuation on “All”, every prompt is read as “greater greater greater”. For long text such as <code>__doc__</code>, switch briefly to “Some” (NVDA <kbd>NVDA</kbd>+<kbd>P</kbd>, JAWS <kbd>Insert</kbd>+<kbd>V</kbd>), and back to “All” for typing code.',
                ),
              ],
            },
          ],
        },
        {
          id: 'lehrjahr-2',
          when: '2022 – 2023 · Cancer Information Service',
          title: 'Year 2: web development',
          story: [
            'In my second year I was at the Cancer Information Service (Krebsinformationsdienst), working with PHP, JavaScript and jQuery on an online counselling platform. It was my first work on interfaces that other people use – and the best school for seeing accessibility from the other side. A course on Udemy gave me a solid grounding in JavaScript.',
            'From the middle to the end of that year I also set up and tested an Ubuntu VM in VirtualBox with the console screen reader Fenrir – my first attempt at using Linux entirely without a Windows screen reader.',
            'At vocational school, Java went deeper: classes, inheritance, interfaces and abstract classes, plus collections such as <code>ArrayList</code> and <code>HashMap</code>. For anyone who wants to start with Java, I turned this into exercises of my own – the <a href="https://github.com/Martin1088/Java-With-Screenreader/tree/main/selfWrittenTutorial">selfWrittenTutorial</a> in the repository <a href="https://github.com/Martin1088/Java-With-Screenreader">Java-With-Screenreader</a>.',
          ],
          tipsHeading: 'Practical tips: Linux VM, web, APIs and Java',
          demo: 'form-errors',
          tips: [
            {
              id: 'tip-fenrir',
              platform: 'linux',
              title: 'Fenrir: a screen reader for the Linux console',
              body: [
                p('<strong>Fenrir</strong> is a screen reader for the text console (TTY), with no graphical desktop at all: lean, fast and independent of the desktop. On Debian and Ubuntu it is available as the package <code>fenrir</code>.'),
                list(
                  'Review mode lets you read lines that were already printed without leaving the prompt.',
                  'It works even when the desktop will not start – a big advantage exactly when something is broken.',
                  'For everyday work on Windows, <abbr title="Windows Subsystem for Linux">WSL</abbr> with NVDA or JAWS is more convenient; Fenrir is worth it when you want to run a real Linux without a desktop.',
                ),
              ],
            },
            {
              id: 'tip-virtualbox',
              platform: 'linux',
              title: 'Try Linux in VirtualBox without losing your Windows screen reader',
              body: [
                p('A VM is the safe way to get to know Linux and Fenrir: Windows with NVDA or JAWS stays as a fallback, and breaking the configuration is no risk.'),
                list(
                  'Once you click or type into the VM window, the VM captures the keyboard – then even your Windows screen reader’s shortcuts only reach the VM. The host key (right <kbd>Ctrl</kbd> by default) releases the keyboard again.',
                  'For Fenrir to speak inside the VM, audio has to be enabled in the VM settings.',
                  'Take a snapshot before every experiment – going back then takes seconds.',
                ),
                code(`
VBoxManage list vms
VBoxManage snapshot "Ubuntu" take before-fenrir-test
VBoxManage snapshot "Ubuntu" restore before-fenrir-test   # with the VM powered off`),
                why('<strong>Why:</strong> when you switch between two screen readers, you always need a way back that is guaranteed to speak.'),
              ],
            },
            {
              id: 'tip-test-own-pages',
              platform: 'both',
              title: 'Test your own pages with a screen reader in three steps',
              body: [
                steps(
                  '<strong>Headings:</strong> jump through them with <kbd>H</kbd>. Does the list alone make a sensible table of contents?',
                  '<strong>Regions:</strong> move through landmarks with <kbd>D</kbd> (NVDA) or <kbd>R</kbd> (JAWS). Are there <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>?',
                  '<strong>Forms:</strong> <kbd>Tab</kbd> through every field. Is a label read for each one, not just “edit text”?',
                ),
                why('<strong>Why:</strong> these three checks find most problems within minutes, long before an audit tool runs.'),
              ],
            },
            {
              id: 'tip-accessible-forms',
              platform: 'both',
              title: 'Forms that actually announce their errors',
              body: [
                p('A red border tells a screen reader nothing. Every error message has to be linked to its field:'),
                code(`
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email"
       aria-invalid="true" aria-describedby="email-error">
<p id="email-error">Please enter a valid email address.</p>`),
                list(
                  'After submitting, move focus to the first invalid field.',
                  'Also announce success or failure through an <code>aria-live</code> region.',
                  'Mark required fields in the label text, not only with an asterisk.',
                ),
                why('<strong>Try it:</strong> in the demo below you can submit both versions and hear what gets announced.'),
              ],
            },
            {
              id: 'tip-keyboard-check',
              platform: 'both',
              title: 'The two-minute keyboard test',
              body: [
                p('Put the mouse away and use your application with the keyboard only:'),
                list(
                  'Does <kbd>Tab</kbd> reach every control in a sensible order?',
                  'Is it always visible and audible where the focus is?',
                  'Do dialogs close with <kbd>Esc</kbd>, and does focus return to the button that opened them?',
                  'Is there anything that only appears on mouse hover?',
                ),
              ],
            },
            {
              id: 'tip-curl-jq',
              platform: 'both',
              title: 'Read APIs with curl and jq instead of in the browser',
              body: [
                p('JSON in the browser is often one long paragraph for a screen reader. In the terminal, <code>jq</code> formats the response and filters out exactly what you need:'),
                code(`
curl -s https://api.example.org/jobs | jq '.'
curl -s https://api.example.org/jobs | jq -r '.items[].title'
curl -s https://api.example.org/jobs | jq '.items | length'`),
                p('On Windows, <code>curl.exe</code> and <code>jq</code> are available too, for example via <code>winget install jqlang.jq</code>.'),
              ],
            },
            {
              id: 'tip-devtools-console',
              platform: 'both',
              title: 'The browser console instead of visual dev tools',
              body: [
                p('The visual parts of developer tools are hard to use, but the console is text. Open it: Chrome <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd>, Firefox <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>.'),
                code(`
document.activeElement          // where is the focus right now?
document.querySelectorAll('img:not([alt])').length   // images without alt text
[...document.querySelectorAll('h1,h2,h3')].map(h => h.tagName + ' ' + h.textContent.trim())`),
              ],
            },
            {
              id: 'tip-jquery-ajax',
              platform: 'both',
              title: "Example: submitting a form with jQuery and Ajax",
              body: [
                p('From my exercises at the time (project <code>liqui-planner</code>), slightly shortened.'),
                code(String.raw`$(document).ready(function () {
    load();
    balanceAll();
    $("form").submit(function (e) {
        e.preventDefault();
        $.ajax({
            type: "POST",
            url: 'planner.php',
            data: {
                target: "write_entry",
                title: $('#titel').val(),
                typ: $('input[name=typ]:checked').val(),
                amount: $('#betrag').val(),
                date: $('#datum').val(),
                submit: $('#submit').val(),
            },
            dataType: "json",
            success: function (data) {
                console.log(data);
                location.reload();
            },
            error: function (jqXHR, textStatus) {
                console.log(textStatus);
                console.log(jqXHR.responseJSON);
            }
        });
    });
});`),
                list(
                  '<code>e.preventDefault()</code> stops the page from reloading; the data goes to <code>planner.php</code> via Ajax as JSON.',
                  '<code>console.log</code> was my most important tool: the console is text and therefore fully accessible (see the browser console tip).',
                  'Today you can do this without a library using <code>fetch()</code> and <code>new FormData(form)</code> – the principle is the same.',
                ),
              ],
            },
            {
              id: 'tip-php-pdo',
              platform: 'both',
              title: "Example: database access in PHP with PDO and prepared statements",
              body: [
                p('From my exercises at the time (project <code>liqui-planner</code>), slightly shortened.'),
                code(String.raw`class Database {
    public function __construct(private string $host,
                                private string $ports,
                                private string $name,
                                private string $user,
                                private string $password) {}

    public function getConnection(): PDO {
        $dsn = "mysql:host={$this->host};port={$this->ports};dbname={$this->name};charset=utf8";
        return new PDO($dsn, $this->user, $this->password, [
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_STRINGIFY_FETCHES => false
        ]);
    }
}

// Model::write_entry()
$sql = 'INSERT INTO entry(title, titletyp, amount, titledate)
        VALUES(:title, :titletyp, :amount, :titledate)';
$stmt = $this->conn->prepare($sql);
$stmt->execute($data);`),
                why('<strong>Why prepared statements:</strong> the placeholders <code>:title</code> etc. keep SQL and data apart. Whatever someone types into the form cannot change the query (SQL injection).'),
                p('What I do differently today: credentials do not belong in the code but in environment variables – otherwise they end up in the Git repository.'),
                code(String.raw`$database = new Database("localhost", "3306", "book",
                         getenv("DB_USER"), getenv("DB_PASSWORD"));`),
              ],
            },
            {
              id: 'tip-jquery-text',
              platform: 'both',
              title: "Insert data with .text(), not .append()",
              body: [
                p('Something I noticed going through my old code: two almost identical branches, one important difference.'),
                code(String.raw`// One branch of my code did this – HTML in the title gets executed:
$('<span>').addClass("titel").append(data.title)

// The other branch did this – the title always stays text:
$('<span>').addClass("titel").text(data.title)`),
                why('<strong>Why:</strong> <code>.append()</code> treats a string as HTML. An entry titled <code>&lt;img src=x onerror=alert(1)&gt;</code> would run code (cross-site scripting). <code>.text()</code> always inserts plain text – and the screen reader reads out exactly what was stored.'),
              ],
            },
            {
              id: 'tip-java-single-file',
              platform: 'both',
              title: 'Java without an IDE: compile and run in the terminal',
              body: [
                p('Small exercises need no project and no IDE. Since Java 11, <code>java</code> runs a single source file directly; for several files, <code>javac</code> with <code>-Xlint</code> shows additional warnings:'),
                code(`
java ShoppingList.java                               # one file: compile and run in one step
javac -Xlint:all -d out *.java 2>&1 | head -n 5      # several files, only the first messages
java -cp out Main`),
                p('As with C: fix the first error first, then compile again. Every message starts with <code>File.java:line: error:</code>.'),
              ],
            },
            {
              id: 'tip-java-interface',
              platform: 'both',
              title: 'Interfaces and inheritance: @Override as a safety net',
              body: [
                p('From my inheritance exercise (identifiers in German): an interface defines what every vehicle (<code>Fahrzeug</code>) must be able to do, and each class implements it in its own way.'),
                code(`
public interface Fahrzeug {
    void setKennzeichen(String kennzeichen);
    String getKennzeichen();
}

public class Flugzeug implements Fahrzeug {
    protected String kennzeichen;

    @Override
    public void setKennzeichen(String kennzeichen) {
        this.kennzeichen = kennzeichen;
    }

    @Override
    public String getKennzeichen() {
        return kennzeichen;
    }
}`),
                list(
                  '<code>@Override</code> makes the compiler check that the method really comes from the interface. A typo in the name becomes an error instead of a silent new method – read aloud, <code>setKennzeichen</code> and <code>setKenzeichen</code> sound almost the same.',
                  'Check upper and lower case in parameters: if the parameter is called <code>AnzahlSitze</code>, <code>this.anzahlSitze = anzahlSitze</code> assigns the field to itself – with no error message at all. A braille display or character-by-character reading helps here.',
                  'The whole exercise with interface, abstract class and subclasses is in the folder <a href="https://github.com/Martin1088/Java-With-Screenreader/tree/main/school/Vererbung">school/Vererbung</a>.',
                ),
              ],
            },
            {
              id: 'tip-java-tutorial-levels',
              platform: 'both',
              title: 'Java exercises in levels: from an array to your own class',
              body: [
                p('My tutorial builds every task in levels. Each level is a small console program with short output that is easy to listen to:'),
                steps(
                  '<a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task01.md">Shopping list</a>: a String array, <code>ArrayList</code>, <code>HashMap</code> and finally a class of your own, <code>ShoppingItem</code>.',
                  '<a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task02.md">Bill manager</a>: a menu with <code>Scanner</code> and <code>while</code>, each menu choice as its own method.',
                  '<a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task03.md">Contact manager</a>: read a CSV file, detect broken lines, move helper methods into a class of their own.',
                  '<a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task04.md">Password generator</a>: the first letters of a sentence, alternating upper and lower case – with your own tests.',
                ),
                why('<strong>Why the console first:</strong> a menu in the terminal works with any screen reader straight away. A user interface comes once the logic is in place.'),
              ],
            },
          ],
        },
        {
          id: 'lehrjahr-3',
          when: '2023 – 2024 · Federated Information Systems',
          title: 'Year 3: Rust and the final project',
          story: [
            'In my final year I taught myself Rust in depth and got into the department’s Samply.beam component, which handles communication in strictly regulated clinical networks.',
            'I got started with Rust through the exercises of a Udemy course: about 30 small tasks, from functions and ownership through <code>match</code>, <code>Option</code> and <code>Result</code> to traits, custom error types and tests. My solutions are in the folder <a href="https://github.com/Martin1088/Rust-With-Screenreader/tree/main/Exercise">Exercise</a> of the repository <a href="https://github.com/Martin1088/Rust-With-Screenreader">Rust-With-Screenreader</a>.',
            'At vocational school it was time to prepare for the exams in Java: past exam tasks such as a bank account, a photovoltaic system or a packing machine, and design patterns such as Singleton and Factory. With my tutorial I went on to Spring Boot: the contact manager as a REST API, and then in a Docker container with MySQL.',
            'I deepened Python in self-study: web applications with Flask and SQLAlchemy, and first steps in data analysis with pandas. Both are in the repository Python-With-Screenreader, in the folders <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/FlaskTutorial">FlaskTutorial</a> and <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/data_science">data_science</a>.',
            'In the middle of my third year I switched to a Mac with VoiceOver, and it has been my main machine since. That meant relearning once more: different key logic, a different terminal – and the experience that the principles from Windows carry over.',
            'My final project was a room booking application with a REST API, ORM mapper, Docker and a dynamic frontend, communicating via Samply.beam. I qualified in 2024.',
            'For the frontend I learned Svelte with TypeScript; the backend ran in Rust. That was a deliberate choice: plain JavaScript reports many errors only in the browser, where I have to hunt for them with a screen reader. TypeScript and Rust report them beforehand as a short line in the terminal. Add to that the principle of <strong>less code</strong>: Svelte needs little boilerplate – fewer lines to listen to, fewer places for bugs.',
          ],
          tipsHeading: 'Practical tips: Rust, Svelte and TypeScript, Java, Python, Mac, containers, documentation',
          tips: [
            {
              id: 'tip-voiceover',
              platform: 'mac',
              title: 'From NVDA/JAWS to VoiceOver: what changes',
              body: [
                p('VoiceOver is built into every Mac, but it works differently from the Windows screen readers. The main adjustments:'),
                list(
                  '<kbd>Cmd</kbd>+<kbd>F5</kbd> turns VoiceOver on and off.',
                  'The VoiceOver key (<abbr title="VoiceOver key">VO</abbr>) is <kbd>Ctrl</kbd>+<kbd>Option</kbd> – roughly the counterpart of the NVDA or Insert key.',
                  '<kbd>VO</kbd>+<kbd>U</kbd> opens the rotor: lists of headings, links, form fields and landmarks, like the NVDA elements list.',
                  'On the web, <kbd>VO</kbd>+<kbd>Cmd</kbd>+<kbd>H</kbd> jumps to the next heading. If you prefer pressing just <kbd>H</kbd> as in NVDA and JAWS, enable single-key Quick Nav in VoiceOver Utility.',
                  'Entering and leaving groups: <kbd>VO</kbd>+<kbd>Shift</kbd>+<kbd>Down/Up arrow</kbd> – there is nothing quite like it on Windows, and it is the biggest adjustment at first.',
                  'Set speech rate and verbosity permanently in VoiceOver Utility (<kbd>VO</kbd>+<kbd>F8</kbd>).',
                ),
              ],
            },
            {
              id: 'tip-jetbrains-mac',
              platform: 'mac',
              title: 'IntelliJ and RustRover on the Mac: work fast with cursor routing',
              body: [
                p('For Java I use IntelliJ IDEA, for Rust RustRover – both from JetBrains, with the same shortcuts. With VoiceOver and a braille display they become fast once you set up two things: screen reader support and cursor routing.'),
                steps(
                  'Turn on screen reader support: <kbd>Cmd</kbd>+<kbd>,</kbd> opens the settings; under “Appearance &amp; Behavior” › “Appearance”, tick “Support screen readers” and restart the IDE.',
                  'Connect the braille display in VoiceOver (VoiceOver Utility, <kbd>VO</kbd>+<kbd>F8</kbd>, “Braille” category). The routing keys above each braille cell then work in the IDE’s editor too.',
                ),
                p('<strong>Cursor routing</strong> means: a routing key above a character puts the text cursor exactly there. Instead of walking to an error character by character with the arrow keys, I find the spot on the braille display and press once – the cursor is there, and I can start typing.'),
                list(
                  '<kbd>F2</kbd> / <kbd>Shift</kbd>+<kbd>F2</kbd> jumps to the next / previous error, <kbd>Cmd</kbd>+<kbd>F1</kbd> reads the error message. I then find the exact position in the line with cursor routing.',
                  '<kbd>Option</kbd>+<kbd>Enter</kbd> shows quick fixes as a list, such as a missing import.',
                  '<kbd>Cmd</kbd>+<kbd>L</kbd> jumps to the line and column from a compiler message, <kbd>Cmd</kbd>+<kbd>E</kbd> lists recently opened files.',
                  '<kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> (“Find Action”) finds any command by its name – no searching through menus.',
                  '<kbd>Ctrl</kbd>+<kbd>R</kbd> runs the last selected run configuration, <kbd>Cmd</kbd>+<kbd>6</kbd> opens the list of all problems in the project.',
                ),
                why('<strong>Why cursor routing:</strong> speech tells me <em>what</em> is wrong, the braille display shows me <em>where</em>. One key press takes me there – that saves many arrow keys on every error.'),
              ],
            },
            {
              id: 'tip-mac-terminal',
              platform: 'mac',
              title: 'Terminal on the Mac: clipboard and tools',
              body: [
                p('The patterns from the Linux terminal apply on the Mac just the same. Two Mac specifics help on top:'),
                code(`
command | pbcopy       # output to the clipboard, then read it at leisure
pbpaste | wc -l        # count what is on the clipboard
brew install jq postgresql   # tools via Homebrew`),
              ],
            },
            {
              id: 'tip-done-sound',
              platform: 'both',
              title: 'An audible signal when a long command finishes',
              body: [
                p('With builds that take minutes, I do not want to keep checking whether they are done. Instead the computer tells me:'),
                code(String.raw`
cargo build; say "Build done"                   # macOS
cargo build; spd-say "Build done"               # Linux (speech-dispatcher)
cargo build; [console]::beep(800, 300)          # PowerShell`),
                p('With <code>&amp;&amp;</code> instead of <code>;</code> the signal only comes on success (in PowerShell from version 7) – the sound tells me whether I can carry on.'),
              ],
            },
            {
              id: 'tip-cargo-short',
              platform: 'both',
              title: 'Keep Rust compiler messages short',
              body: [
                p('Rust’s error messages are excellent, but long and full of ASCII arrows. For a quick pass there is a short format with one line per error:'),
                code(`
cargo check --message-format short
cargo clippy --message-format short`),
                p('Only read the full message when an error is unclear – and then into a file: <code>cargo check 2&gt; errors.txt</code>.'),
              ],
            },
            {
              id: 'tip-svelte-typescript',
              platform: 'both',
              title: 'Svelte with TypeScript instead of plain JavaScript',
              body: [
                p('Plain JavaScript is a trap for blind developers: a typo in a field name only shows when the page misbehaves in the browser – and then I have to hunt for the cause in the developer tools console. With TypeScript and Rust the compiler tells me beforehand where the problem is. My rules:'),
                list(
                  '<strong>Errors early, from the compiler:</strong> type errors come at build time as one line with file, line and column – not at runtime in the browser.',
                  '<strong>Less code:</strong> Svelte needs hardly any boilerplate. A component is one file with script, markup and style. Fewer lines means less to listen to and fewer places for bugs.',
                  '<strong>Same types in Rust and TypeScript:</strong> every REST API response has an <code>interface</code> in the frontend that matches the <code>struct</code> in the backend. When a field changes, the compiler reports every place affected.',
                ),
                code(`
// Rust (backend)
struct Booking { room: String, from: String, to: String }

// TypeScript (frontend)
interface Booking { room: string; from: string; to: string }`),
                p('Everything is checked in the terminal – <code>svelte-check</code> reports type errors and accessibility warnings (such as an image without <code>alt</code>) in short form:'),
                code(`
npx svelte-check --output machine        # one line per message
npx svelte-check --threshold error       # errors only, no warnings
cargo check --message-format short       # the same for the Rust backend`),
                why('<strong>Why type safety:</strong> whatever the compiler finds, I don’t have to hunt for in the browser. For a screen reader user, type safety saves the most expensive kind of debugging.'),
              ],
            },
            {
              id: 'tip-compose-logs',
              platform: 'both',
              title: 'Follow the logs of a single container',
              body: [
                p('The mixed logs of every service are impossible to listen to. Always pick one service and a limited number of lines:'),
                code('docker compose logs --tail 20 -f api'),
                p('<code>--tail 20</code> shows only the last 20 lines, <code>-f</code> follows new lines live.'),
              ],
            },
            {
              id: 'tip-plantuml',
              platform: 'both',
              title: 'Write the project’s diagrams as text',
              body: [
                p('Project documentation needs diagrams. PlantUML describes them as text – I can write them, review them in a Git diff, and sighted examiners still get a picture. More in my repository <a href="https://github.com/Martin1088/Plantuml-With-Screenreader">Plantuml-With-Screenreader</a>.'),
                code(`
@startuml
actor User
User -> Frontend : book room
Frontend -> API : POST /bookings
API -> Database : INSERT
API --> Frontend : 201 Created
@enduml`),
                p('To check without an image: validate the syntax, or render the diagram as text and read it.'),
                code(`
plantuml -checkonly flow.puml
plantuml -tutxt flow.puml   # creates flow.utxt`),
              ],
            },
            {
              id: 'tip-rust-exercise-bins',
              platform: 'both',
              title: 'Many small Rust exercises in one project',
              body: [
                p('Instead of creating a project per exercise, the course project keeps every task as its own file in <code>src/bin</code>. Cargo turns each into a separate program:'),
                code(`
cargo run --bin a15         # build and run exercise a15 only
cargo run -q --bin a15      # -q: no compiler messages, only the program output
cargo test --bin a22        # only the tests in a22`),
                list(
                  'Every file starts with a comment block: topic, requirements, notes. I read it first with <code>head -n 25 src/bin/a15.rs</code> before opening the editor.',
                  'All tasks and my solutions: <a href="https://github.com/Martin1088/Rust-With-Screenreader/tree/main/Exercise">Exercise</a>.',
                ),
              ],
            },
            {
              id: 'tip-rust-enum-match',
              platform: 'both',
              title: 'Rust: enums with data and match',
              body: [
                p('One of my favourite exercises: event tickets carrying different data depending on their kind. An enum holds the variants, <code>match</code> handles each one:'),
                code(`
enum Ticket {
    Backstage(f64, String),
    Vip(f64, String),
    Standard(f64),
}

fn main() {
    let tickets = vec![
        Ticket::Backstage(100.0, "Sam".to_owned()),
        Ticket::Vip(88.8, "Helli".to_owned()),
        Ticket::Standard(20.0),
    ];
    for ticket in tickets {
        match ticket {
            Ticket::Backstage(price, name) => println!("Backstage: {}, {:.2} euros", name, price),
            Ticket::Vip(price, name) => println!("VIP: {}, {:.2} euros", name, price),
            Ticket::Standard(price) => println!("Standard: {:.2} euros", price),
        }
    }
}`),
                p('The compiler checks that every case is handled. If one is missing, the message names it: <code>non-exhaustive patterns: `Ticket::Standard(_)` not covered</code>. With a screen reader, that is quicker to find than a forgotten <code>else</code> branch.'),
              ],
            },
            {
              id: 'tip-java-singleton',
              platform: 'both',
              title: 'A design pattern for the exam: Singleton in Java',
              body: [
                p('A pattern that keeps coming up in exam tasks: a class should have exactly one object, for example for the database connection.'),
                code(`
public class Singleton {
    private static Singleton instance = null;

    private Singleton() { }

    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`),
                list(
                  'The private constructor prevents <code>new Singleton()</code> from outside; the only object comes from <code>getInstance()</code>.',
                  'This simple form is enough for the exam. In programs with several threads it is not thread-safe.',
                  'More patterns such as Factory and a database singleton in the folder <a href="https://github.com/Martin1088/Java-With-Screenreader/tree/main/school/Rule">school/Rule</a>, past exam tasks in <a href="https://github.com/Martin1088/Java-With-Screenreader/tree/main/school/Examen">school/Examen</a>.',
                ),
              ],
            },
            {
              id: 'tip-spring-curl',
              platform: 'both',
              title: 'Test your own Spring Boot API in the terminal',
              body: [
                p('In the tutorial, the console contact manager becomes a REST API: every menu choice becomes an endpoint. I tested it without a browser, for example like this:'),
                code(String.raw`
./mvnw spring-boot:run              # with Gradle: ./gradlew bootRun
curl -s localhost:9000/seeAllContacts | jq .
curl -s -X POST localhost:9000/addContact \
  -H 'Content-Type: application/json' \
  -d '{"name": "Ada", "email": "ada@example.org"}'`),
                p('The tasks: <a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task10.md">API with endpoints</a> and <a href="https://github.com/Martin1088/Java-With-Screenreader/blob/main/selfWrittenTutorial/task11.md">Spring Boot with MySQL in Docker</a>.'),
              ],
            },
            {
              id: 'tip-flask-venv',
              platform: 'both',
              title: 'Flask: virtual environment and starting from the terminal',
              body: [
                p('Every Flask project gets its own virtual environment. That keeps the packages separate, and the install output stays short:'),
                code(String.raw`
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -q Flask               # -q: no page-long install output
flask --app app run --debug`),
                list(
                  'At the start of the prompt, <code>(.venv)</code> tells you the environment is active.',
                  '<code>--debug</code> reloads after every change. Errors appear as a traceback in the terminal – as usual in Python, read it from the bottom.',
                  'My Flask projects are in <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/FlaskTutorial">FlaskTutorial</a>; an exercise for a member API with validation and status codes in <a href="https://github.com/Martin1088/Python-With-Screenreader/blob/main/tutorial/task01.md">tutorial/task01.md</a>.',
                ),
              ],
            },
            {
              id: 'tip-pandas-text',
              platform: 'both',
              title: 'Read pandas tables as text',
              body: [
                p('A DataFrame prints as a wide table with truncated columns. These commands bring the data into a shape that can be read aloud:'),
                code(`
print(df.shape)                  # (rows, columns) – the size first
df.info()                        # one line per column: name, count of values, type
print(df.head(3).T)              # the first 3 records, columns listed vertically
print(df.iloc[0].to_string())    # one record, one field per line`),
                p('It is the same idea as <code>\\G</code> in MySQL: records one below the other instead of side by side. My exercises with pandas and decision trees are in the folder <a href="https://github.com/Martin1088/Python-With-Screenreader/tree/main/data_science/jupyter">data_science/jupyter</a>.'),
              ],
            },
          ],
        },
      ],
    },

    // ================================================================
    {
      id: 'dkfz',
      when: '2024 – today',
      title: 'Working at the DKFZ',
      short: 'Developer and technical lead in the FIS department, since November 2026 Research Data Infrastructure Engineer at GHGA.',
      lead:
        'After the apprenticeship I stayed in the Federated Information Systems (FIS) department until July 2026: first as developer and administrator, then as technical lead for two data platforms in cancer research. After a focus time for a project of my own (a chapter of its own), I have been back at the DKFZ since mid-November 2026 – newly hired as Research Data Infrastructure Engineer at GHGA.',
      sections: [
        {
          id: 'entwickler',
          when: '2024 – 2025 · Federated Information Systems',
          title: 'Developer and administrator',
          story: [
            'I worked on <a href="https://github.com/samply/secret-sync">secret-sync</a>, a Rust component that automates application and user management through Authentik and Keycloak, and secured the Mainzelliste pseudonymisation service with OAuth.',
            'I was also responsible for server administration and internal services (Confluence, GitLab, Authentik) and for group management for our research partners. On top of that: a Java generator for synthetic FHIR test data, API documentation with Swagger UI, and a cross-platform version of the room booking software built with Tauri.',
          ],
          tipsHeading: 'Practical tips: servers and operations',
          tips: [
            {
              id: 'tip-journalctl',
              platform: 'linux',
              title: 'Read system logs selectively, not in full',
              body: [
                code(`
journalctl -u nginx -n 20 --no-pager   # last 20 lines of one service
journalctl -p err -b --no-pager        # only errors since the last boot
grep -i -c error app.log               # how many errors are there at all?`),
                why('<strong>Why:</strong> <code>--no-pager</code> stops me getting stuck in a pager; limiting by service, priority and line count turns a thousand lines into twenty relevant ones.'),
              ],
            },
            {
              id: 'tip-ssh-config',
              platform: 'both',
              title: 'SSH aliases instead of long addresses',
              body: [
                p(String.raw`Less typing means fewer typos you have to listen back to. In <code>~/.ssh/config</code> (on Windows <code>%USERPROFILE%\.ssh\config</code>):`),
                code(`
Host gitlab-server
    HostName gitlab.internal.example.org
    User admin
    IdentityFile ~/.ssh/id_ed25519`),
                p('After that, <code>ssh gitlab-server</code> is enough.'),
              ],
            },
            {
              id: 'tip-openapi',
              platform: 'both',
              title: 'API docs as a list instead of the Swagger interface',
              body: [
                p('Swagger UI is made for sighted users. The OpenAPI file behind it is JSON and can be searched in seconds:'),
                code(`curl -s http://localhost:8080/v3/api-docs | jq -r '.paths | keys[]'`),
                p('That gives you every endpoint as a list – one line per path.'),
              ],
            },
          ],
        },
        {
          id: 'leitung',
          when: '2025 – July 2026 · Federated Information Systems',
          title: 'Technical lead',
          story: [
            'I took over as technical lead for two data platforms: the <a href="https://github.com/samply/itcc-federated-data-hub">ITCC Federated Data Hub</a> for the international integration of paediatric cancer data across clinical sites, with federated ingestion of FHIR and genetic data, pseudonymised storage in S3 and Apache Iceberg, and deployment on Kubernetes. And <strong>LeMeDart</strong>, a data hub with partners across Germany: central data intake from REDCap, pseudonymisation and storage.',
            'I was responsible for architecture, backend services, data processing and deployment, and secured the Java-based Samply Exporter with multiple Spring Security filter chains and group-based authorisation via OIDC.',
          ],
          tipsHeading: 'Practical tips: Kubernetes, architecture',
          tips: [
            {
              id: 'tip-kubectl',
              platform: 'both',
              title: 'kubectl: only the columns you actually need',
              body: [
                p('kubectl’s default tables are wide and full of columns you rarely need. Better:'),
                code(`
kubectl get pods -o name
kubectl get pods --no-headers -o custom-columns=NAME:.metadata.name,STATUS:.status.phase
kubectl logs deploy/api --tail=20
kubectl get events --sort-by=.lastTimestamp | tail -n 10`),
                p('The same goes for <code>kubectl describe</code> as for logs: into a file or through <code>less</code>, then search for <code>Events</code> or <code>Error</code>.'),
              ],
            },
            {
              id: 'tip-architecture-text',
              platform: 'both',
              title: 'Document architecture so the whole team can read it',
              body: [
                p('As technical lead I have to explain architecture, not just build it. I keep every diagram as PlantUML in the repository, right next to the code, and write two or three sentences of prose for each.'),
                list(
                  'Diagrams are versioned in Git and reviewed in the merge request.',
                  'The prose is the alternative for everyone who cannot see the image – and helps sighted readers get started too.',
                  'One file per view: components, data flow, deployment.',
                ),
              ],
            },
            {
              id: 'tip-ai-terminal',
              platform: 'both',
              title: 'An AI assistant in the terminal: text in, text out',
              body: [
                p('I work with Claude Code in the terminal. For me that is ideal, because everything is text: no sidebars, no pop-ups. What helps me most:'),
                list(
                  'Ask for summaries: “Summarise this diff in three sentences” instead of listening to a hundred lines.',
                  'Have output reshaped, for example a wide table into a list.',
                  'Still read and test generated code myself – the responsibility stays with me.',
                ),
              ],
            },
          ],
        },
        {
          id: 'ghga',
          when: 'since November 2026 · German Human Genome-Phenome Archive',
          title: 'Research Data Infrastructure Engineer at GHGA',
          story: [
            'GHGA in brief: the <a href="https://www.ghga.de">German Human Genome-Phenome Archive</a> is the national infrastructure for the secure exchange of genome data. The DKFZ has run it since 2020 together with other institutions in the national programme for research data infrastructures (NFDI). GHGA is the German node in the European Genome-Phenome Archive and the European Genomic Data Infrastructure (GDI); since 2025 the GHGA data hubs have also served as genome data centres in the national sequencing programme genomDE.',
            'Since mid-November 2026 I have been newly hired there as Research Data Infrastructure Engineer. My area is the cloud infrastructure: deployments on Kubernetes clusters in internal and commercial clouds, infrastructure as code with Pulumi, Helm charts and FastAPI microservices.',
            'On top of that come the standards of the Global Alliance for Genomics and Health (GA4GH): DRS (Data Repository Service), Beacon, Crypt4GH for encrypted genome files and LS AAI for federated login. With OIDC and Kubernetes I build directly on my work in FIS.',
          ],
          tipsHeading: 'Practical tips: Pulumi, Helm',
          tips: [
            {
              id: 'tip-pulumi-preview',
              platform: 'both',
              title: 'Pulumi preview as a list instead of a tree',
              body: [
                p('<code>pulumi preview</code> shows a tree with symbols and colours. With a screen reader I would rather hear one line per resource:'),
                code(String.raw`
pulumi preview --json | jq -r '.steps[] | "\(.op) \(.urn)"'   # action and resource
pulumi preview --diff --suppress-outputs --color never        # changes only
pulumi stack output --json                                    # outputs as JSON`),
                why('<strong>Why:</strong> every resource starts with its action – <code>create</code>, <code>update</code>, <code>delete</code>. I hear an unwanted <code>delete</code> at once, before I run <code>pulumi up</code>.'),
              ],
            },
            {
              id: 'tip-helm-template',
              platform: 'both',
              title: 'Check a Helm chart before it reaches the cluster',
              body: [
                p('What a chart really produces only shows once it is rendered. That works without a cluster and gives plain text:'),
                code(`
helm lint ./chart
helm template api ./chart -f values.yaml > rendered.yaml   # read it all at your own pace
grep -n "image:" rendered.yaml                             # which images?`),
                p('In <code>rendered.yaml</code> I jump from resource to resource by searching for <code>kind:</code>.'),
              ],
            },
          ],
        },
      ],
    },

    // ================================================================
    {
      id: 'focus',
      when: 'August – November 2026',
      title: 'Focus time: Accessible Job Manager',
      short: 'A full-stack project of my own: an accessible job application management platform with Spring Boot and Angular.',
      lead:
        'Between my time in the FIS department and starting at GHGA, I deliberately took time from August to November 2026 for a project of my own: designing and building an accessible full-stack web application as a job application management platform.',
      sections: [
        {
          id: 'ajm',
          when: 'August – November 2026',
          title: 'Accessible Job Manager',
          story: [
            'I built the <a href="https://github.com/Martin1088/accessible-job-manager">Accessible Job Manager</a> with Spring Boot (Java) in the backend and Angular in the frontend. Login runs over OIDC with roles. Cover letters are generated automatically: I started with Word templates and docx4j; today they come from one central HTML template that Gotenberg renders as a professional business letter to the German DIN 5008 standard. A local language model (LLM) reads a job ad and turns it into structured fields.',
            'On top of that: a multilingual interface, connection to cloud storage (S3 and Azure) and a consistent focus on WCAG-compliant accessibility.',
          ],
          tipsHeading: 'Practical tip: business letter to DIN 5008',
          tips: [
            {
              id: 'tip-html-template',
              platform: 'both',
              title: 'A professional business letter to DIN 5008 – without checking the layout',
              body: [
                p('A cover letter has to look like a proper business letter: the address in the envelope window, consistent margins, clean spacing. With Word templates and docx4j I could hardly check that with a screen reader. Today the page geometry of the German standard DIN 5008 (form B) lives once in the CSS of one central HTML template:'),
                code(`
@page {
  size: A4;
  margin: 0;
}
.address {
  position: absolute;
  top: 45mm;
  left: 20mm;
  width: 85mm;
  height: 45mm;
}
.body-text {
  margin: 0 20mm 0 25mm;
}`),
                list(
                  'I only write the text. Gotenberg renders the template to PDF with Chromium – the server guarantees the geometry, nobody aligns an address block by hand.',
                  'Every cover letter looks equally professional, because the layout is made in exactly one place.',
                  'I check the content as text: <code>pdftotext letter.pdf - | less</code>',
                ),
                why('<strong>Why:</strong> I don’t need to check whether the layout is right. The standard lives in the template – built correctly once, it holds for every letter.'),
              ],
            },
          ],
        },
      ],
    },
  ],
};
