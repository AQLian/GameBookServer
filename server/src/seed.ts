import { dbRun, dbAll, dbGet } from './db';
import { v4 as uuid } from 'uuid';

export function seedCourses() {
  const count = dbAll('SELECT COUNT(*) as count FROM courses');
  if (count.length > 0 && count[0].count > 0) return;

  const courses = [
    {
      id: uuid(), title: 'Japanese Basics', description: 'Master hiragana, katakana, and basic greetings for everyday conversations.', language: 'ja', level: 'beginner',
      image_url: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800', color: '#ef4444', total_lessons: 6,
      lessons: [
        { title: 'Hiragana - Part 1', description: 'Learn the first set of hiragana characters', type: 'vocabulary', content: 'Master あいうえお and more', order: 1,
          exercises: [
            { q: 'What is the hiragana for "a"?', opts: ['あ', 'い', 'う', 'え'], ans: 'あ', exp: 'あ is the hiragana character for the sound "a"', type: 'multiple_choice' },
            { q: 'What is the hiragana for "i"?', opts: ['あ', 'い', 'う', 'え'], ans: 'い', exp: 'い represents the sound "i"', type: 'multiple_choice' },
            { q: 'Match the sound: か', opts: ['ka', 'ki', 'ku', 'ke'], ans: 'ka', exp: 'か is pronounced "ka"', type: 'multiple_choice' },
          ]
        },
        { title: 'Basic Greetings', description: 'Common Japanese greetings and phrases', type: 'vocabulary', content: 'おはよう、こんにちは、こんばんは', order: 2,
          exercises: [
            { q: 'How do you say "Good morning" in Japanese?', opts: ['おはよう', 'こんにちは', 'こんばんは', 'さようなら'], ans: 'おはよう', exp: 'おはよう (Ohayou) means good morning', type: 'multiple_choice' },
            { q: 'How do you say "Hello" in Japanese?', opts: ['おはよう', 'こんにちは', 'こんばんは', 'おやすみ'], ans: 'こんにちは', exp: 'こんにちは (Konnichiwa) is the standard daytime greeting', type: 'multiple_choice' },
          ]
        },
        { title: 'Grammar: Desu & Masu', description: 'Learn polite sentence endings', type: 'grammar', content: 'です・ます forms', order: 3,
          exercises: [
            { q: 'What does です (desu) mean?', opts: ['is/am/are', 'to do', 'to eat', 'to go'], ans: 'is/am/are', exp: 'です is the polite copula meaning "is/am/are"', type: 'multiple_choice' },
            { q: 'Which is the correct masu-form of たべる (to eat)?', opts: ['たべます', 'たべるます', 'たべました', 'たべない'], ans: 'たべます', exp: 'たべます is the polite form of たべる', type: 'multiple_choice' },
          ]
        },
        { title: 'Listening: Self Introduction', description: 'Practice listening to Japanese self-introductions', type: 'listening', content: 'Audio-based listening comprehension', order: 4,
          exercises: [
            { q: 'What does "はじめまして" mean in a self-introduction?', opts: ['Nice to meet you', 'Goodbye', 'Thank you', 'Excuse me'], ans: 'Nice to meet you', exp: 'はじめまして (Hajimemashite) is used when meeting someone for the first time', type: 'multiple_choice' },
            { q: 'If someone says "わたしは たなか です", what is their name?', opts: ['Tanaka', 'Suzuki', 'Yamada', 'Sato'], ans: 'Tanaka', exp: 'たなか (Tanaka) is the person\'s family name', type: 'multiple_choice' },
          ]
        },
        { title: 'Speaking: Shadowing Practice', description: 'Repeat and shadow basic Japanese phrases', type: 'speaking', content: 'Practice pronunciation with shadowing techniques', order: 5,
          exercises: [
            { q: 'How would you introduce yourself? "I am [name]"', opts: ['わたしは [name] です', 'あなたは [name] です', '[name] はわたしです', 'これが [name] です'], ans: 'わたしは [name] です', exp: 'わたしは [name] です = "I am [name]"', type: 'multiple_choice' },
            { q: 'How do you say "Nice to meet you, please treat me well"?', opts: ['よろしくおねがいします', 'ありがとうございます', 'すみません', 'おやすみなさい'], ans: 'よろしくおねがいします', exp: 'This phrase is used after introductions to express goodwill', type: 'multiple_choice' },
          ]
        },
        { title: 'Review: Japanese Basics', description: 'Comprehensive review of all topics covered', type: 'vocabulary', content: 'Review and practice all learned material', order: 6,
          exercises: [
            { q: 'Which is NOT a Japanese greeting?', opts: ['ニーハオ', 'おはよう', 'こんにちは', 'こんばんは'], ans: 'ニーハオ', exp: 'ニーハオ is Chinese, not Japanese', type: 'multiple_choice' },
            { q: 'What is the correct order of a Japanese self-introduction?', opts: ['Greeting → Name → よろしく', 'Name → Greeting → よろしく', 'よろしく → Name → Greeting', 'Name only'], ans: 'Greeting → Name → よろしく', exp: 'Standard order: はじめまして → わたしは[name]です → よろしくおねがいします', type: 'multiple_choice' },
          ]
        },
      ]
    },
    {
      id: uuid(), title: 'Korean Essentials', description: 'Learn Hangul and essential Korean conversation skills.', language: 'ko', level: 'beginner',
      image_url: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800', color: '#3b82f6', total_lessons: 6,
      lessons: [
        { title: 'Hangul: Vowels', description: 'Learn basic Korean vowels', type: 'vocabulary', content: 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ', order: 1,
          exercises: [{ q: 'What is the sound of ㅏ?', opts: ['a', 'ya', 'eo', 'yeo'], ans: 'a', exp: 'ㅏ is pronounced like "a" in "father"', type: 'multiple_choice' }, { q: 'What is the sound of ㅣ?', opts: ['i', 'e', 'a', 'o'], ans: 'i', exp: 'ㅣ is pronounced like "ee" in "see"', type: 'multiple_choice' }]
        },
        { title: 'Hangul: Consonants', description: 'Learn basic Korean consonants', type: 'vocabulary', content: 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', order: 2,
          exercises: [{ q: 'What is the sound of ㄱ?', opts: ['g/k', 'n', 'd', 'r/l'], ans: 'g/k', exp: 'ㄱ is pronounced like "g" or "k"', type: 'multiple_choice' }, { q: 'What is the sound of ㅁ?', opts: ['m', 'b', 's', 'n'], ans: 'm', exp: 'ㅁ is pronounced like "m"', type: 'multiple_choice' }]
        },
        { title: 'Basic Greetings', description: 'Essential Korean greetings', type: 'grammar', content: '안녕하세요, 감사합니다, etc.', order: 3,
          exercises: [{ q: 'How do you say "Hello" in Korean?', opts: ['안녕하세요', '감사합니다', '죄송합니다', '안녕히 계세요'], ans: '안녕하세요', exp: '안녕하세요 (Annyeonghaseyo) is the standard greeting', type: 'multiple_choice' }, { q: 'How do you say "Thank you" in Korean?', opts: ['감사합니다', '안녕하세요', '미안합니다', '괜찮아요'], ans: '감사합니다', exp: '감사합니다 (Gamsahamnida) means thank you', type: 'multiple_choice' }]
        },
        { title: 'Listening: Common Phrases', description: 'Practice understanding common Korean phrases', type: 'listening', content: 'Audio phrase recognition', order: 4,
          exercises: [{ q: 'What does "괜찮아요" mean?', opts: ["It's okay", 'Thank you', 'Hello', 'Goodbye'], ans: "It's okay", exp: '괜찮아요 (Gwaenchaneayo) means "it\'s okay" or "no problem"', type: 'multiple_choice' }]
        },
        { title: 'Speaking: Shadowing', description: 'Practice Korean pronunciation through shadowing', type: 'speaking', content: 'Repeat after native speakers', order: 5,
          exercises: [{ q: 'How do you say "My name is [name]"?', opts: ['제 이름은 [name]입니다', '내 이름은 [name]', '저는 [name]이에요', '이름이 [name]이에요'], ans: '제 이름은 [name]입니다', exp: '제 이름은 [name]입니다 is the polite way to introduce your name', type: 'multiple_choice' }]
        },
        { title: 'Review: Korean Essentials', description: 'Comprehensive review', type: 'vocabulary', content: 'Review all Korean basics', order: 6,
          exercises: [{ q: 'Which is NOT a Korean greeting?', opts: ['コンニチハ', '안녕하세요', '감사합니다', '안녕히 계세요'], ans: 'コンニチハ', exp: 'コンニチハ is Japanese, not Korean', type: 'multiple_choice' }]
        },
      ]
    },
    {
      id: uuid(), title: 'English Conversation', description: 'Build confidence in everyday English conversations.', language: 'en', level: 'intermediate',
      image_url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', color: '#f59e0b', total_lessons: 6,
      lessons: [
        { title: 'Daily Routines', description: 'Vocabulary for describing your day', type: 'vocabulary', content: 'Wake up, commute, breakfast, etc.', order: 1,
          exercises: [{ q: 'Which phrase means to start your work day?', opts: ['clock in', 'clock out', 'take a break', 'call in sick'], ans: 'clock in', exp: '"Clock in" means to record your arrival at work', type: 'multiple_choice' }, { q: 'What does "commute" mean?', opts: ['Travel to work', 'Eat lunch', 'Sleep', 'Exercise'], ans: 'Travel to work', exp: 'A commute is the journey between home and work', type: 'multiple_choice' }]
        },
        { title: 'Present Tense Grammar', description: 'Master simple present and present continuous', type: 'grammar', content: 'I work vs I am working', order: 2,
          exercises: [{ q: 'Which is correct? "She ___ to school every day."', opts: ['walks', 'walk', 'walking', 'is walk'], ans: 'walks', exp: 'Third person singular requires -s: she walks', type: 'multiple_choice' }, { q: '"I am reading a book" is which tense?', opts: ['Present continuous', 'Simple present', 'Past tense', 'Future tense'], ans: 'Present continuous', exp: '"am reading" indicates an ongoing action = present continuous', type: 'multiple_choice' }]
        },
        { title: 'Listening: Directions', description: 'Understand and give directions', type: 'listening', content: 'Street directions and navigation', order: 3,
          exercises: [{ q: 'If someone says "Go straight ahead, then turn left", what should you do?', opts: ['Go straight, then turn left', 'Go straight, then turn right', 'Turn left immediately', 'Go back'], ans: 'Go straight, then turn left', exp: 'The instruction is clear: go straight first, then turn left', type: 'multiple_choice' }]
        },
        { title: 'Speaking: Small Talk', description: 'Practice casual conversation', type: 'speaking', content: 'Weather, hobbies, weekend plans', order: 4,
          exercises: [{ q: 'What is the best response to "How are you today?"', opts: ["I'm doing great, thanks!", 'Yes.', 'I am a person.', 'Today is Tuesday.'], ans: "I'm doing great, thanks!", exp: 'This is a natural and appropriate response to a greeting', type: 'multiple_choice' }, { q: 'How do you politely ask someone about their weekend?', opts: ['Did you have a good weekend?', 'What weekend?', 'Weekend is over.', 'Tell me your weekend now.'], ans: 'Did you have a good weekend?', exp: 'This is a polite and natural way to ask about someone\'s weekend', type: 'multiple_choice' }]
        },
        { title: 'Phrasal Verbs', description: 'Common phrasal verbs for conversation', type: 'vocabulary', content: 'Give up, look for, run into, etc.', order: 5,
          exercises: [{ q: 'What does "give up" mean?', opts: ['Stop trying', 'Surrender an item', 'Distribute', 'Increase'], ans: 'Stop trying', exp: '"Give up" means to stop making an effort', type: 'multiple_choice' }, { q: 'What does "run into" mean?', opts: ['Meet unexpectedly', 'Collide with', 'Enter quickly', 'Exercise'], ans: 'Meet unexpectedly', exp: '"Run into someone" means to meet them by chance', type: 'multiple_choice' }]
        },
        { title: 'Review: English Conversation', description: 'Comprehensive review', type: 'vocabulary', content: 'Review all topics', order: 6,
          exercises: [{ q: 'Which is the correct question?', opts: ['Where do you live?', 'You live where?', 'Where you live?', 'Do you where live?'], ans: 'Where do you live?', exp: 'English questions use auxiliary "do": Where DO you live?', type: 'multiple_choice' }]
        },
      ]
    },
    {
      id: uuid(), title: 'Japanese Intermediate', description: 'Advance your Japanese with keigo, kanji, and complex grammar.', language: 'ja', level: 'intermediate',
      image_url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800', color: '#ec4899', total_lessons: 5,
      lessons: [
        { title: 'Kanji: Numbers & Days', description: 'Learn kanji for numbers and days of the week', type: 'vocabulary', content: '一二三四五六七八九十日月火水木金土', order: 1,
          exercises: [{ q: 'What does 一 mean?', opts: ['1', '2', '3', '10'], ans: '1', exp: '一 is the kanji for the number one', type: 'multiple_choice' }, { q: 'What does 月 mean?', opts: ['Moon/month', 'Sun/day', 'Fire', 'Water'], ans: 'Moon/month', exp: '月 means moon or month', type: 'multiple_choice' }]
        },
        { title: 'Te-form Grammar', description: 'Master the Japanese te-form', type: 'grammar', content: 'て form conjugation', order: 2,
          exercises: [{ q: 'What is the te-form of たべる (to eat)?', opts: ['たべて', 'たべた', 'たべるて', 'たべないで'], ans: 'たべて', exp: 'For ru-verbs, replace る with て', type: 'multiple_choice' }]
        },
        { title: 'Listening: News', description: 'Practice listening to simple Japanese news', type: 'listening', content: 'News comprehension', order: 3,
          exercises: [{ q: 'If a news report says "地震がありました", what happened?', opts: ['There was an earthquake', 'There was a festival', 'The weather is nice', 'A new store opened'], ans: 'There was an earthquake', exp: '地震 (じしん) means earthquake', type: 'multiple_choice' }]
        },
        { title: 'Speaking: Keigo', description: 'Practice polite and humble Japanese', type: 'speaking', content: '尊敬語・謙譲語 practice', order: 4,
          exercises: [{ q: 'What is the keigo (polite) form of "to go" (いく)?', opts: ['いらっしゃいます', 'いきます', 'おいきになります', 'いかれます'], ans: 'いらっしゃいます', exp: 'いらっしゃいます is the honorific form of いく/くる/いる', type: 'multiple_choice' }]
        },
        { title: 'Review: Intermediate Japanese', description: 'Comprehensive review', type: 'vocabulary', content: 'Review all intermediate topics', order: 5,
          exercises: [{ q: 'What is the te-form of かく (to write)?', opts: ['かいて', 'かきて', 'かくて', 'かいた'], ans: 'かいて', exp: 'For う-verbs ending in く, the te-form is いて', type: 'multiple_choice' }]
        },
      ]
    },
    {
      id: uuid(), title: 'Korean Intermediate', description: 'Deepen your Korean with honorifics and complex sentences.', language: 'ko', level: 'intermediate',
      image_url: 'https://images.unsplash.com/photo-1517154421773-0529f29ea571?w=800', color: '#8b5cf6', total_lessons: 5,
      lessons: [
        { title: 'Korean Honorifics', description: 'Learn formal and informal speech levels', type: 'grammar', content: '존댓말 and 반말', order: 1,
          exercises: [{ q: 'Which is the formal way to ask "How old are you?"', opts: ['연세가 어떻게 되세요?', '몇 살이야?', '나이가 어떻게 돼?', '몇 살이에요?'], ans: '연세가 어떻게 되세요?', exp: '연세 is the honorific word for "age"', type: 'multiple_choice' }]
        },
        { title: 'Compound Vocabulary', description: 'Build complex Korean words', type: 'vocabulary', content: 'Compound word formation', order: 2,
          exercises: [{ q: 'What does "한국어" mean?', opts: ['Korean language', 'Korean person', 'Korean food', 'Korean culture'], ans: 'Korean language', exp: '한국 (Korea) + 어 (language) = 한국어 (Korean language)', type: 'multiple_choice' }]
        },
        { title: 'Listening: Dialogues', description: 'Understand Korean conversations', type: 'listening', content: 'Dialogue comprehension', order: 3,
          exercises: [{ q: 'If someone says "어디 가세요?", what are they asking?', opts: ['Where are you going?', 'What is this?', 'How are you?', 'When is it?'], ans: 'Where are you going?', exp: '어디 = where, 가세요 = going (polite)', type: 'multiple_choice' }]
        },
        { title: 'Speaking: Role Play', description: 'Practice Korean conversation scenarios', type: 'speaking', content: 'Restaurant, shopping, travel', order: 4,
          exercises: [{ q: 'What do you say when ordering food in a restaurant?', opts: ['주문하겠습니다', '여기요', '먹고 싶어요', '주세요'], ans: '주문하겠습니다', exp: '"I would like to order" is the polite way to start ordering', type: 'multiple_choice' }]
        },
        { title: 'Review: Korean Intermediate', description: 'Comprehensive review', type: 'vocabulary', content: 'Review all topics', order: 5,
          exercises: [{ q: 'What is the difference between -습니다 and -어요?', opts: ['Formal vs polite', 'Past vs present', 'Question vs statement', 'Positive vs negative'], ans: 'Formal vs polite', exp: '-습니다 is formal polite, -어요 is informal polite', type: 'multiple_choice' }]
        },
      ]
    },
    {
      id: uuid(), title: 'English Advanced', description: 'Master advanced English idioms, business English, and academic writing.', language: 'en', level: 'advanced',
      image_url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800', color: '#10b981', total_lessons: 5,
      lessons: [
        { title: 'Advanced Idioms', description: 'Learn sophisticated English idioms', type: 'vocabulary', content: 'Hit the nail on the head, etc.', order: 1,
          exercises: [{ q: 'What does "hit the nail on the head" mean?', opts: ['Describe exactly right', 'Hit something hard', 'Work quickly', 'Make a mistake'], ans: 'Describe exactly right', exp: 'This idiom means to describe exactly what is causing a situation', type: 'multiple_choice' }, { q: 'What does "break the ice" mean?', opts: ['Start a conversation', 'Break something frozen', 'End a relationship', 'Create tension'], ans: 'Start a conversation', exp: '"Break the ice" means to initiate conversation in a social setting', type: 'multiple_choice' }]
        },
        { title: 'Business English', description: 'Professional communication skills', type: 'grammar', content: 'Emails, presentations, negotiations', order: 2,
          exercises: [{ q: 'Which is the most professional email opening?', opts: ['Dear Mr. Smith,', 'Hey John,', 'Hiya!', 'Yo Smith,'], ans: 'Dear Mr. Smith,', exp: '"Dear Mr. Smith" is the standard formal email opening', type: 'multiple_choice' }, { q: 'What does "let\'s circle back" mean in a meeting?', opts: ['Discuss later', 'Go in circles', 'End the meeting', 'Start over'], ans: 'Discuss later', exp: '"Circle back" means to return to a topic later', type: 'multiple_choice' }]
        },
        { title: 'Listening: Academic Lectures', description: 'Comprehend advanced academic English', type: 'listening', content: 'Lecture comprehension', order: 3,
          exercises: [{ q: 'What does "hypothesis" mean in academic context?', opts: ['A proposed explanation', 'A proven fact', 'A random guess', 'A conclusion'], ans: 'A proposed explanation', exp: 'A hypothesis is a proposed explanation that requires testing', type: 'multiple_choice' }]
        },
        { title: 'Speaking: Presentations', description: 'Practice academic and business presentations', type: 'speaking', content: 'Presentation techniques', order: 4,
          exercises: [{ q: 'How should you start a presentation?', opts: ['Good morning, today I\'ll discuss...', 'So, yeah...', 'Let me just...', 'Hi everyone, so...'], ans: 'Good morning, today I\'ll discuss...', exp: 'A clear, professional opening sets the tone for a presentation', type: 'multiple_choice' }]
        },
        { title: 'Review: Advanced English', description: 'Comprehensive review', type: 'vocabulary', content: 'Review all advanced topics', order: 5,
          exercises: [{ q: 'Which is the most appropriate phrase for a formal email closing?', opts: ['Sincerely,', 'Cheers,', 'Later!', 'Yours truly,'], ans: 'Sincerely,', exp: '"Sincerely" is the standard formal closing for business correspondence', type: 'multiple_choice' }]
        },
      ]
    },
  ];

  for (const course of courses) {
    dbRun('INSERT INTO courses (id, title, description, language, level, image_url, color, total_lessons) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [course.id, course.title, course.description, course.language, course.level, course.image_url, course.color, course.total_lessons]);
    for (const lesson of course.lessons) {
      const lessonId = uuid();
      dbRun('INSERT INTO lessons (id, course_id, title, description, type, content, order_num) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [lessonId, course.id, lesson.title, lesson.description, lesson.type, lesson.content, lesson.order]);
      for (const ex of lesson.exercises) {
        dbRun('INSERT INTO exercises (id, lesson_id, question, options, correct_answer, explanation, exercise_type) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [uuid(), lessonId, ex.q, JSON.stringify(ex.opts), ex.ans, ex.exp, ex.type]);
      }
    }
  }
  console.log('✅ Courses and lessons seeded successfully');
}