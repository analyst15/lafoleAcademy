import { Course, CohortStudentProgress, StudentProfile } from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-english-beginners-a1-a2',
    title: 'English Grammar Course for Beginners',
    subtitle: 'Master Everyday English Fundamentals, Core Vocabulary & Conversational Fluency',
    description: 'A comprehensive foundational English course specifically designed for beginner language learners (A1-A2). Features 6 complete modules: English Primary One, Numbers, Administrative, Demonstrative, Basic Grammar & Essential Words, and English Vocabulary Series (70 topic-based video lessons), covering school, daily life, numerical fluency, demonstratives, negatives, core grammar, and up to 4,000 essential English words, accompanied by official course notes and study guides.',
    category: 'English for Beginners',
    level: 'Beginner',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
    estimatedHours: 29,
    updatedAt: '2026-12-02',
    tags: ['English Grammar Course for Beginners', 'Beginner English', 'A1-A2', 'English Primary One', 'Numbers', 'Administrative', 'Demonstrative', 'Basic Grammar', 'Essential Words', 'English Vocabulary Series', 'Vocabulary', 'Grammar', 'Speaking', 'ESL'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 129,
    resources: [
      {
            "id": "res-beg-note-1",
            "title": "Beginner Words Reference Notes (PDF)",
            "url": "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5",
            "type": "pdf",
            "size": "2.4 MB"
      },
      {
            "id": "res-beg-note-2",
            "title": "ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)",
            "url": "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e",
            "type": "pdf",
            "size": "4.8 MB"
      },
      {
            "id": "res-beg-numbers-pdf",
            "title": "Numbers Reference Notes & Study Guide (PDF)",
            "url": "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9",
            "type": "pdf",
            "size": "1.8 MB"
      }
    ],
    modules: [
      {
        id: 'mod-primary-one',
        title: 'English Primary One',
        description: 'Comprehensive 37-lesson foundation series covering beginner daily expressions, school, home, food, time, sentence structures, and official study materials, followed by a final mastery check.',
        lessons: [
          {
            id: 'beg-lesson-1',
            moduleId: 'mod-primary-one',
            title: "Lesson 1: Introduction to Beginner English (A1-A2 Overview)",
            description: "Welcome to English Primary One. Discover foundational English principles, study techniques, and daily conversational targets.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBEGINNER%20LEVEL.mp4?alt=media&token=6ebfeb9e-a951-4ca0-8257-c15ce8919c85",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBEGINNER%20LEVEL.mp4?alt=media&token=6ebfeb9e-a951-4ca0-8257-c15ce8919c85", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-2',
            moduleId: 'mod-primary-one',
            title: "Lesson 2: At School - Essential Vocabulary & Phrases",
            description: "Vocabulary for school items, teachers, classrooms, routine activities, and everyday student expressions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAT%20SCHOOL%20-%20LESSON%2021.mp4?alt=media&token=b541cee5-53f1-4f43-b9c5-6cc25363863f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAT%20SCHOOL%20-%20LESSON%2021.mp4?alt=media&token=b541cee5-53f1-4f43-b9c5-6cc25363863f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-3',
            moduleId: 'mod-primary-one',
            title: "Lesson 3: At the Beach - Vacation & Leisure Vocabulary",
            description: "Words for seaside activities, water sports, summer weather, and holiday leisure vocabulary.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAT%20THE%20BEACH%20-%20LESSON%2022.mp4?alt=media&token=88849314-9ec6-4531-856b-5c78d50dcd22",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAT%20THE%20BEACH%20-%20LESSON%2022.mp4?alt=media&token=88849314-9ec6-4531-856b-5c78d50dcd22", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-4',
            moduleId: 'mod-primary-one',
            title: "Lesson 4: Body Parts & Physical Vocabulary",
            description: "Learn the English names for parts of the body, head to toe, with clear pronunciation and usage.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBODY%20PARTS%20-%20LESSON%2017.mp4?alt=media&token=d67eaf91-fa75-4105-a699-d320920f1ca8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBODY%20PARTS%20-%20LESSON%2017.mp4?alt=media&token=d67eaf91-fa75-4105-a699-d320920f1ca8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-5',
            moduleId: 'mod-primary-one',
            title: "Lesson 5: Conversation - Easy Daily Dialogues",
            description: "Simple conversational patterns, asking friendly questions, responding politely, and basic social chat.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FCONVERSATION%20-%20LESSON%2018.mp4?alt=media&token=eec2fc38-8b03-43d8-b3e8-ba3412e6cc3d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FCONVERSATION%20-%20LESSON%2018.mp4?alt=media&token=eec2fc38-8b03-43d8-b3e8-ba3412e6cc3d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-6',
            moduleId: 'mod-primary-one',
            title: "Lesson 6: Daily Expressions & Common English Phrases",
            description: "High-frequency everyday idioms, casual phrases, and polite expressions for daily interaction.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDAILY%20EXPRESSION%20-%20%20%20LESSON%2020.mp4?alt=media&token=6aee73a2-c1f2-4a94-b07b-39f7f75beec0",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDAILY%20EXPRESSION%20-%20%20%20LESSON%2020.mp4?alt=media&token=6aee73a2-c1f2-4a94-b07b-39f7f75beec0", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-7',
            moduleId: 'mod-primary-one',
            title: "Lesson 7: Days of the Week & Calendar Words",
            description: "Learn Monday through Sunday, weekdays vs weekends, and prepositions of time with days.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDAYS%20OF%20THE%20WEEK%20-%20%20%20%20%20%20LESSON%2019.mp4?alt=media&token=ca3dfe4f-ee0a-41af-9b91-3ce0072fe269",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDAYS%20OF%20THE%20WEEK%20-%20%20%20%20%20%20LESSON%2019.mp4?alt=media&token=ca3dfe4f-ee0a-41af-9b91-3ce0072fe269", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-8',
            moduleId: 'mod-primary-one',
            title: "Lesson 8: Describing Classroom Objects",
            description: "Describe common school and office items: desks, pens, notebooks, erasers, and boards.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20CLASSROOM%20OBJECTS%20-%20LESSON%2028.mp4?alt=media&token=ec7eaaec-eb83-4619-9ba0-addecea84a3b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20CLASSROOM%20OBJECTS%20-%20LESSON%2028.mp4?alt=media&token=ec7eaaec-eb83-4619-9ba0-addecea84a3b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-9',
            moduleId: 'mod-primary-one',
            title: "Lesson 9: Describing Clothes & What People Wear",
            description: "Clothing vocabulary: shirts, pants, jackets, shoes, colors, and using the verb wearing.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20CLOTHES%20-%20%20%20%20%20LESSON%209.mp4?alt=media&token=4eb0a939-4263-4873-aa54-dd62ef9cf734",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20CLOTHES%20-%20%20%20%20%20LESSON%209.mp4?alt=media&token=4eb0a939-4263-4873-aa54-dd62ef9cf734", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-10',
            moduleId: 'mod-primary-one',
            title: "Lesson 10: Describing Colours & Visual Appearance",
            description: "Colors, shades, patterns, and combining adjectives with nouns to describe things visually.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20COLOURS%20-%20%20%20%20%20LESSON%2010.mp4?alt=media&token=07348ee1-3d4f-4194-b8df-bc9c77f45ad2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20COLOURS%20-%20%20%20%20%20LESSON%2010.mp4?alt=media&token=07348ee1-3d4f-4194-b8df-bc9c77f45ad2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-11',
            moduleId: 'mod-primary-one',
            title: "Lesson 11: Describing Food & Flavors",
            description: "Words for everyday foods, meals, fruits, vegetables, and taste adjectives (sweet, salty, savory).",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20FOOD%20%20-%20%20%20%20%20%20%20LESSON%2011.mp4?alt=media&token=1d6e9f51-b8c4-4e14-abe2-6b2c8e4e1410",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20FOOD%20%20-%20%20%20%20%20%20%20LESSON%2011.mp4?alt=media&token=1d6e9f51-b8c4-4e14-abe2-6b2c8e4e1410", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-12',
            moduleId: 'mod-primary-one',
            title: "Lesson 12: Describing Position & Prepositions of Place",
            description: "Spatial prepositions: in, on, under, behind, next to, in front of, and between.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20POSITION%20-%20%20%20%20LESSON%2012.mp4?alt=media&token=f6d29ed7-8535-496c-bcb0-315aa61593b8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDESCRIBING%20POSITION%20-%20%20%20%20LESSON%2012.mp4?alt=media&token=f6d29ed7-8535-496c-bcb0-315aa61593b8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-13',
            moduleId: 'mod-primary-one',
            title: "Lesson 13: Family Members & Relationships",
            description: "Vocabulary for immediate and extended family members, relations, and introducing family.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FFAMILY%20-%20LESSON%2049.mp4?alt=media&token=a601397b-a622-4fd3-9d3a-2bb20403bca8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FFAMILY%20-%20LESSON%2049.mp4?alt=media&token=a601397b-a622-4fd3-9d3a-2bb20403bca8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-14',
            moduleId: 'mod-primary-one',
            title: "Lesson 14: Favourite Food & Likes and Dislikes",
            description: "Expressing your favorite foods, ordering at a table, and answering What is your favorite food?.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FFAVOURITE%20FOOD%20-%20LESSON%2050.mp4?alt=media&token=7083f510-f8b3-47fa-a250-08406c6af5a3",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FFAVOURITE%20FOOD%20-%20LESSON%2050.mp4?alt=media&token=7083f510-f8b3-47fa-a250-08406c6af5a3", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-15',
            moduleId: 'mod-primary-one',
            title: "Lesson 15: The Home - Rooms & Household Objects",
            description: "Rooms in the house, living room furniture, kitchen items, bedrooms, and home routines.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOME%20%20%20%20%20%20%20%20%20%20%20%20LESSON%2010.mp4?alt=media&token=66b0dd28-8e82-4860-a1e2-78f98c6604d8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOME%20%20%20%20%20%20%20%20%20%20%20%20LESSON%2010.mp4?alt=media&token=66b0dd28-8e82-4860-a1e2-78f98c6604d8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-16',
            moduleId: 'mod-primary-one',
            title: "Lesson 16: Asking \"How Many?\" & Plural Nouns",
            description: "Form questions asking about quantity, regular and irregular plurals, and counting items.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOW%20MANY%20-%20LESSON%2023.mp4?alt=media&token=a26653ab-7963-4ca4-ba7e-462e217d3d0f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOW%20MANY%20-%20LESSON%2023.mp4?alt=media&token=a26653ab-7963-4ca4-ba7e-462e217d3d0f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-17',
            moduleId: 'mod-primary-one',
            title: "Lesson 17: How to Greet Someone - Hello, Goodbye & Polite English",
            description: "Morning, afternoon, evening greetings, polite introductions, and saying goodbye warmly.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOW%20TO%20GREET%20SOMEONE.mp4?alt=media&token=7cf59f34-5bfe-48b1-854d-cb6ed6111c1f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FHOW%20TO%20GREET%20SOMEONE.mp4?alt=media&token=7cf59f34-5bfe-48b1-854d-cb6ed6111c1f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-18',
            moduleId: 'mod-primary-one',
            title: "Lesson 18: Sentence Building: \"I am + Verb-ing\"",
            description: "Describe actions happening right now with present continuous sentences (I am learning, I am eating).",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20AM%20%2B%20VERB%20-%20LESSON%2035.mp4?alt=media&token=5a458feb-a407-43c7-b4c6-b80b22a0c2c5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20AM%20%2B%20VERB%20-%20LESSON%2035.mp4?alt=media&token=5a458feb-a407-43c7-b4c6-b80b22a0c2c5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-19',
            moduleId: 'mod-primary-one',
            title: "Lesson 19: Sentence Pattern: \"I am good at...\"",
            description: "Express your talents, hobbies, and strengths with the pattern I am good at [action/skill].",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20AM%20GOOD%20AT%20-%20LESSON%2036.mp4?alt=media&token=8807234f-7094-407f-82f7-8e9836bf1d34",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20AM%20GOOD%20AT%20-%20LESSON%2036.mp4?alt=media&token=8807234f-7094-407f-82f7-8e9836bf1d34", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-20',
            moduleId: 'mod-primary-one',
            title: "Lesson 20: Expressing Abilities with \"I Can...\"",
            description: "Using modal verb can to describe skills, physical abilities, and what you are able to do.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20CAN%20-%20LESSON%2037.mp4?alt=media&token=600fb5cb-db1e-4cc0-9216-faad6b74bf75",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20CAN%20-%20LESSON%2037.mp4?alt=media&token=600fb5cb-db1e-4cc0-9216-faad6b74bf75", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-21',
            moduleId: 'mod-primary-one',
            title: "Lesson 21: Useful Expression: \"I don't have time to...\"",
            description: "Politely express a busy schedule, prioritize tasks, and decline requests courteously.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20DON%60T%20HAVE%20TIME%20TO%20-%20LESSON%2043.mp4?alt=media&token=cc1bbaa4-51b7-4397-a9e9-ecca540196d1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20DON%60T%20HAVE%20TIME%20TO%20-%20LESSON%2043.mp4?alt=media&token=cc1bbaa4-51b7-4397-a9e9-ecca540196d1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-22',
            moduleId: 'mod-primary-one',
            title: "Lesson 22: Expressing Possession: \"I have + Noun\"",
            description: "Talk about what you have, bring, or own with simple, clear sentences using have and has.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20HAVE%20%2B%20NOUN%20-%20LESSON%2042.mp4?alt=media&token=dfeb3c0c-984b-4588-9889-5ca932b8077f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20HAVE%20%2B%20NOUN%20-%20LESSON%2042.mp4?alt=media&token=dfeb3c0c-984b-4588-9889-5ca932b8077f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-23',
            moduleId: 'mod-primary-one',
            title: "Lesson 23: Expressing Future Intentions: \"I plan to + Verb\"",
            description: "Talk about future plans, goals, upcoming activities, and weekend routines using I plan to.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20PLAN%20TO%20%2B%20VERB%20-%20LESSON%2041.mp4?alt=media&token=e65887fc-5c47-4e5e-9722-45c8cce4d1ef",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20PLAN%20TO%20%2B%20VERB%20-%20LESSON%2041.mp4?alt=media&token=e65887fc-5c47-4e5e-9722-45c8cce4d1ef", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-24',
            moduleId: 'mod-primary-one',
            title: "Lesson 24: Simple Past Expression: \"I was busy...\"",
            description: "Explain past activities, reasons for delays, and practice basic past tense expressions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20WAS%20BUSY%20-%20LESSON%2040.mp4?alt=media&token=848307cf-1d90-43ce-97b9-321040037aee",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FI%20WAS%20BUSY%20-%20LESSON%2040.mp4?alt=media&token=848307cf-1d90-43ce-97b9-321040037aee", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-25',
            moduleId: 'mod-primary-one',
            title: "Lesson 25: Identity - Self-Introduction & Personal Information",
            description: "Introduce yourself: name, nationality, age, occupation, and hometown with confidence.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FIDENTITY%20-%20LESSON%2026.mp4?alt=media&token=70e96a9d-d6c1-4ae9-b5f7-f45703809a9f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FIDENTITY%20-%20LESSON%2026.mp4?alt=media&token=70e96a9d-d6c1-4ae9-b5f7-f45703809a9f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-26',
            moduleId: 'mod-primary-one',
            title: "Lesson 26: Useful Phrasing: \"It is time to...\"",
            description: "Indicate departure, starting meetings, eating meals, or beginning an activity smoothly.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FIT%20IS%20TIME%20TO%20-%20LESSON%2039.mp4?alt=media&token=75e7f957-5262-49e8-aa24-b4cd36ec250b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FIT%20IS%20TIME%20TO%20-%20LESSON%2039.mp4?alt=media&token=75e7f957-5262-49e8-aa24-b4cd36ec250b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-27',
            moduleId: 'mod-primary-one',
            title: "Lesson 27: Short Story & Reading Practice: \"Liz and a Pot\"",
            description: "Beginner reading practice with phonics, comprehension questions, and narrative vocabulary.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FLIZ%20AND%20A%20POT%20%20%20%20%20LESSON%2013.mp4?alt=media&token=ed602122-bc81-4fca-82ff-0fd6ce7ac1ae",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FLIZ%20AND%20A%20POT%20%20%20%20%20LESSON%2013.mp4?alt=media&token=ed602122-bc81-4fca-82ff-0fd6ce7ac1ae", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-28',
            moduleId: 'mod-primary-one',
            title: "Lesson 28: Possessive Pronouns: My, His, Her",
            description: "Practice using my, his, and her correctly to denote possession and describe people.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20-%20HIS%20-%20HER%20-%20LESSON%2033.mp4?alt=media&token=f8738489-4d57-4f70-9955-a56b7c35b9e2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20-%20HIS%20-%20HER%20-%20LESSON%2033.mp4?alt=media&token=f8738489-4d57-4f70-9955-a56b7c35b9e2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-29',
            moduleId: 'mod-primary-one',
            title: "Lesson 29: My Body - Deep Dive & Action Verbs",
            description: "Connect body parts to physical senses: seeing with eyes, hearing with ears, and walking.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20BODY%20-%20LESSON%2034.mp4?alt=media&token=013d72c8-8a9b-4a43-90fd-f86ad274e1d4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20BODY%20-%20LESSON%2034.mp4?alt=media&token=013d72c8-8a9b-4a43-90fd-f86ad274e1d4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-30',
            moduleId: 'mod-primary-one',
            title: "Lesson 30: My Family - Conversation & Descriptions",
            description: "Conversational roleplay describing family backgrounds, favorite relatives, and home life.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20FAMILY%20%20-LESSON%2038.mp4?alt=media&token=df7f41de-f2a2-4c40-ad3f-c8c0a7086620",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20FAMILY%20%20-LESSON%2038.mp4?alt=media&token=df7f41de-f2a2-4c40-ad3f-c8c0a7086620", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-31',
            moduleId: 'mod-primary-one',
            title: "Lesson 31: My Street - Neighborhood & Places in Town",
            description: "Describe your street, local market, roads, houses, neighbors, and directions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20STREET%20-%20LESSON%2032.mp4?alt=media&token=1a808016-8664-4ec9-afbd-9e2e78d19b16",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FMY%20STREET%20-%20LESSON%2032.mp4?alt=media&token=1a808016-8664-4ec9-afbd-9e2e78d19b16", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-32',
            moduleId: 'mod-primary-one',
            title: "Lesson 32: Possessive Adjectives: Our, Their, Your, Its",
            description: "Complete possessive adjectives covering plural and third person forms with practical examples.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FPOSSESSIVE%20ADJECTIVE%20-%20LESSON%2031.mp4?alt=media&token=2ba1b1fa-cf1d-4642-93a6-4d29b97bae68",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FPOSSESSIVE%20ADJECTIVE%20-%20LESSON%2031.mp4?alt=media&token=2ba1b1fa-cf1d-4642-93a6-4d29b97bae68", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-33',
            moduleId: 'mod-primary-one',
            title: "Lesson 33: The Clothes Shop - Shopping & Asking Prices",
            description: "Shopping dialogues, asking for sizes, inquiring about price, and completing simple transactions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FTHE%20CLOTHES%20SHOP%20-%20LESSON%2048.mp4?alt=media&token=3f3001e0-5167-416d-bd5a-b7dfe2e0afe2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FTHE%20CLOTHES%20SHOP%20-%20LESSON%2048.mp4?alt=media&token=3f3001e0-5167-416d-bd5a-b7dfe2e0afe2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-34',
            moduleId: 'mod-primary-one',
            title: "Lesson 34: The Home - Daily Domestic Routines",
            description: "Detailed look at domestic life: cleaning, cooking, resting, and common household chores.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FTHE%20HOME%20-%20LESSON%2027.mp4?alt=media&token=bba783cb-0dc4-46c4-ab33-2390e6941a5e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FTHE%20HOME%20-%20LESSON%2027.mp4?alt=media&token=bba783cb-0dc4-46c4-ab33-2390e6941a5e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-35',
            moduleId: 'mod-primary-one',
            title: "Lesson 35: Opposites & Directional Verbs: \"Up and Down\"",
            description: "Master antonyms and directions: up and down, high and low, near and far, open and shut.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FUP%20AND%20DOWN%20%20%20%20%20LESSON%2012%20-%20LESSON%2029.mp4?alt=media&token=11e599ed-397c-49bf-9ff1-476ea852b696",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FUP%20AND%20DOWN%20%20%20%20%20LESSON%2012%20-%20LESSON%2029.mp4?alt=media&token=11e599ed-397c-49bf-9ff1-476ea852b696", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-36',
            moduleId: 'mod-primary-one',
            title: "Lesson 36: Asking Questions: \"What are you doing right now?\"",
            description: "Form questions in the present continuous and have lively beginner conversations.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FWHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW%20-%20LESSON%2030.mp4?alt=media&token=a2b61e33-176f-4590-8a57-eea511554685",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FWHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW%20-%20LESSON%2030.mp4?alt=media&token=a2b61e33-176f-4590-8a57-eea511554685", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-37',
            moduleId: 'mod-primary-one',
            title: "Lesson 37: Telling Time: \"What time is it?\"",
            description: "Ask the time, understand clock expressions (o'clock, half past), and speak about schedules.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FWHAT%20TIME%20IS%20IT%20%20%20%20LESSON%2011.mp4?alt=media&token=0d4d0e0d-a9bf-487a-a074-22f4e4d84480",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FWHAT%20TIME%20IS%20IT%20%20%20%20LESSON%2011.mp4?alt=media&token=0d4d0e0d-a9bf-487a-a074-22f4e4d84480", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc',
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          },
          {
            id: 'beg-lesson-quiz',
            moduleId: 'mod-primary-one',
            title: 'Knowledge Check: English Primary One Foundation Exam',
            description: 'Demonstrate your mastery of beginner English expressions, vocabulary, greetings, possessive adjectives, and daily time concepts.',
            type: 'quiz',
            durationMinutes: 15,
            quiz: {
              id: 'quiz-primary-one',
              title: 'English Primary One Mastery Exam',
              description: 'Assess foundational English (A1-A2) comprehension across all 37 lessons.',
              passingScorePercent: 75,
              questions: [
                {
                  id: 'bq1',
                  question: 'Which of the following is a polite morning greeting in English?',
                  options: [
                    'Good morning, how are you?',
                    'Good night, see you tomorrow',
                    'Good afternoon, go away',
                    'Goodbye forever'
                  ],
                  correctIndex: 0,
                  explanation: '"Good morning, how are you?" is the standard polite greeting when seeing someone in the morning.'
                },
                {
                  id: 'bq2',
                  question: 'Complete the sentence correctly: "Look! The cat is sleeping ______ the table."',
                  options: [
                    'under',
                    'between into',
                    'during',
                    'of'
                  ],
                  correctIndex: 0,
                  explanation: '"Under the table" is a correct preposition of place describing spatial position.'
                },
                {
                  id: 'bq3',
                  question: 'Which pronoun correctly completes this sentence: "This is Sarah. ______ favorite subject is English."',
                  options: [
                    'Her',
                    'His',
                    'Their',
                    'Its'
                  ],
                  correctIndex: 0,
                  explanation: 'We use the possessive adjective "Her" for a female singular person.'
                },
                {
                  id: 'bq4',
                  question: 'What is the correct English phrase to ask the current time?',
                  options: [
                    'What time is it?',
                    'How many clock is now?',
                    'When is the hour?',
                    'Which clock time do you have?'
                  ],
                  correctIndex: 0,
                  explanation: 'The natural question to ask for the time in English is "What time is it?".'
                },
                {
                  id: 'bq5',
                  question: 'Which sentence correctly expresses an ability using the modal verb "can"?',
                  options: [
                    'I can speak English fluently.',
                    'I can to speaking English.',
                    'I canning speak English.',
                    'I can speaks English.'
                  ],
                  correctIndex: 0,
                  explanation: '"Can" is followed by the bare infinitive verb: "I can speak English fluently."'
                }
              ]
            },
            resources: [{"id":"res-beg-note-1","title":"Beginner Words Reference Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FBeginner%20Words.pdf?alt=media&token=4a0f11f9-c5a6-47fd-94eb-260f943c9fe5","type":"pdf","size":"2.4 MB"},{"id":"res-beg-note-2","title":"ENGLISH PRIMARY 1 Course Textbook & Notes (PDF)","url":"https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FENGLISH%20PRIMARY%201.pdf?alt=media&token=6fd3f9f3-db07-41d6-96aa-a17c7318e60e","type":"pdf","size":"4.8 MB"}]
          }
        ]
      },
      {
        id: 'mod-numbers',
        title: 'Numbers',
        description: 'Comprehensive lessons covering single-digit, two-digit, and three-digit numbers, counting by tens, number words, and practical conversational usage, accompanied by official PDF notes.',
        lessons: [
          {
            id: 'beg-num-1',
            moduleId: 'mod-numbers',
            title: 'Lesson 1: Three-Digit Numbers (Lesson 47)',
            description: 'Master reading, writing, and pronouncing three-digit numbers in English with clear pronunciation and usage rules.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=e09a6f0b-ba76-463f-a281-131c0820d3f1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=e09a6f0b-ba76-463f-a281-131c0820d3f1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
            resources: [
              {
                id: 'res-beg-numbers-pdf',
                title: 'Numbers Reference Notes & Study Guide (PDF)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9',
                type: 'pdf',
                size: '1.8 MB'
              }
            ]
          },
          {
            id: 'beg-num-2',
            moduleId: 'mod-numbers',
            title: 'Lesson 2: Digit Number Words 20+ by Tens (Lesson 46)',
            description: 'Learn English counting by tens: twenty, thirty, forty, fifty, up to one hundred, with proper word stress and spelling patterns.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=e35807c6-0d33-4a17-9942-50a3610df4fe',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=e35807c6-0d33-4a17-9942-50a3610df4fe', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
            resources: [
              {
                id: 'res-beg-numbers-pdf',
                title: 'Numbers Reference Notes & Study Guide (PDF)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9',
                type: 'pdf',
                size: '1.8 MB'
              }
            ]
          },
          {
            id: 'beg-num-3',
            moduleId: 'mod-numbers',
            title: 'Lesson 3: Numbers 1 - 20 (Lesson 5)',
            description: 'Foundation numbers from one to twenty, cardinal numbers pronunciation, and common counting exercises in everyday conversation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS%201%20-%2020%20%20%20%20%20LESSON%205.mp4?alt=media&token=1be5446f-54da-41ec-8b65-0c7d051505a3',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS%201%20-%2020%20%20%20%20%20LESSON%205.mp4?alt=media&token=1be5446f-54da-41ec-8b65-0c7d051505a3', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
            resources: [
              {
                id: 'res-beg-numbers-pdf',
                title: 'Numbers Reference Notes & Study Guide (PDF)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9',
                type: 'pdf',
                size: '1.8 MB'
              }
            ]
          },
          {
            id: 'beg-num-4',
            moduleId: 'mod-numbers',
            title: 'Lesson 4: Single Digit Numbers 1 - 9 (Lesson 44)',
            description: 'Clear pronunciation, spelling, and spoken drills for single-digit numbers 1 through 9 with practical exercises.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FSINGLE%20DIGIT%20NUMBER%201%20-%209%20-%20LESSON%2044.mp4?alt=media&token=00d88190-e3c0-4b06-bc26-c996d0d2a23a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FSINGLE%20DIGIT%20NUMBER%201%20-%209%20-%20LESSON%2044.mp4?alt=media&token=00d88190-e3c0-4b06-bc26-c996d0d2a23a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
            resources: [
              {
                id: 'res-beg-numbers-pdf',
                title: 'Numbers Reference Notes & Study Guide (PDF)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9',
                type: 'pdf',
                size: '1.8 MB'
              }
            ]
          },
          {
            id: 'beg-num-5',
            moduleId: 'mod-numbers',
            title: 'Lesson 5: Two Digit Numbers 20 - 49 (Lesson 45)',
            description: 'Learn to formulate and vocalize two-digit compound numbers between 20 and 49 with confidence and accurate pronunciation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FTWO%20DIGIT%20NUMBER%2020%20-%2049%20-%20LESSON%2045.mp4?alt=media&token=93f442da-68f4-4847-b223-7f675d62f9fb',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FTWO%20DIGIT%20NUMBER%2020%20-%2049%20-%20LESSON%2045.mp4?alt=media&token=93f442da-68f4-4847-b223-7f675d62f9fb', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
            resources: [
              {
                id: 'res-beg-numbers-pdf',
                title: 'Numbers Reference Notes & Study Guide (PDF)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FNumbers%2FNUMBERS.pdf?alt=media&token=21b2c7c1-82a9-4515-84ed-95cd0ed763c9',
                type: 'pdf',
                size: '1.8 MB'
              }
            ]
          }
        ]
      },
      {
        id: 'mod-administrative',
        title: 'Administrative',
        description: 'Core administrative and conversational negative constructions and interrogatives: Is This?, Are These?, Those Are Not, That Is Not, and This Is Not.',
        lessons: [
          {
            id: 'beg-admin-1',
            moduleId: 'mod-administrative',
            title: 'Lesson 1: Administrative - Those Are Not (Lesson 8)',
            description: 'Learn to form negative sentences with plural distant objects using "Those are not" with clear sentence structures.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20%20%20%20THOSE%20ARE%20NOT%20%20%20%20%20%20%20%20%20%20LESSON%208.mp4?alt=media&token=7950114d-a491-4924-a1ec-680badc90a6e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20%20%20%20THOSE%20ARE%20NOT%20%20%20%20%20%20%20%20%20%20LESSON%208.mp4?alt=media&token=7950114d-a491-4924-a1ec-680badc90a6e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-2',
            moduleId: 'mod-administrative',
            title: 'Lesson 2: Administrative - Are These? (Lesson 13)',
            description: 'Asking plural questions with proximate items: "Are these your books?", with affirmative and negative responses.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20ARE%20THESE%20%20%20%20%20%20LESSON%2013.mp4?alt=media&token=17cb2d7d-9fe7-46fb-af7b-cf3c64e8a12a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20ARE%20THESE%20%20%20%20%20%20LESSON%2013.mp4?alt=media&token=17cb2d7d-9fe7-46fb-af7b-cf3c64e8a12a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-3',
            moduleId: 'mod-administrative',
            title: 'Lesson 3: Administrative - Is That? (Lesson 16)',
            description: 'Asking singular questions pointing to distant objects using "Is that...?" with natural short and complete answers.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20IS%20THAT%20-%20LESSON%2016.mp4?alt=media&token=d519515d-83d0-4178-8805-a3b3e01ca217',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20IS%20THAT%20-%20LESSON%2016.mp4?alt=media&token=d519515d-83d0-4178-8805-a3b3e01ca217', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-4',
            moduleId: 'mod-administrative',
            title: 'Lesson 4: Administrative - Is This? (Lesson 24)',
            description: 'Formulating polite questions for nearby singular items with "Is this...?", master intonation patterns and replies.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20IS%20THIS%20-%20%20%20LESSON%2024.mp4?alt=media&token=559da459-2d64-4847-b803-5b66a23641c5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20IS%20THIS%20-%20%20%20LESSON%2024.mp4?alt=media&token=559da459-2d64-4847-b803-5b66a23641c5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-5',
            moduleId: 'mod-administrative',
            title: 'Lesson 5: Administrative - That Is Not (Lesson 14)',
            description: 'Expressing singular negative identification of distant objects: "That is not mine", contractions and common usage.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THAT%20IS%20NOT%20-%20LESSON%2014.mp4?alt=media&token=5bbfd362-6dde-4b2e-9683-5ddbf7449e1c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THAT%20IS%20NOT%20-%20LESSON%2014.mp4?alt=media&token=5bbfd362-6dde-4b2e-9683-5ddbf7449e1c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-6',
            moduleId: 'mod-administrative',
            title: 'Lesson 6: Administrative - These Are Not (Lesson 25)',
            description: 'Constructing plural negative statements with proximate objects using "These are not" with everyday objects.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THESE%20ARE%20NOT%20-%20LESSON%2025.mp4?alt=media&token=80945e7e-2cb7-4060-9c15-404173d46632',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THESE%20ARE%20NOT%20-%20LESSON%2025.mp4?alt=media&token=80945e7e-2cb7-4060-9c15-404173d46632', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'beg-admin-7',
            moduleId: 'mod-administrative',
            title: 'Lesson 7: Administrative - This Is Not (Lesson 15)',
            description: 'Forming singular negative statements with nearby items using "This is not" with common noun collocations.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THIS%20IS%20NOT%20-%20LESSON%2015.mp4?alt=media&token=24e179ba-1a39-48d8-9626-6d852c7794d5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FAdministrative%2FADMINISTRATIVE%20-%20THIS%20IS%20NOT%20-%20LESSON%2015.mp4?alt=media&token=24e179ba-1a39-48d8-9626-6d852c7794d5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'mod-demonstrative',
        title: 'Demonstrative',
        description: 'Master English demonstrative pronouns and determiners (This, That, These, Those) in positive statements, questions, and negative forms.',
        lessons: [
          {
            id: 'beg-dem-1',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 1: Demonstrative - These (Lesson 3)',
            description: 'Using the plural demonstrative "These" to identify, describe, and introduce people and multiple objects close by.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDEMONSTRATIVE%20THESE%20-%20%20%20%20%20%20%20%20%20%20%20%20LESSON%203.mp4?alt=media&token=e22baf23-6bf8-44c8-8ccf-4fb73f380f39',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDEMONSTRATIVE%20THESE%20-%20%20%20%20%20%20%20%20%20%20%20%20LESSON%203.mp4?alt=media&token=e22baf23-6bf8-44c8-8ccf-4fb73f380f39', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'beg-dem-2',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 2: Demonstrative - This (Lesson 2)',
            description: 'Using the singular demonstrative "This" for nearby singular items, introducing oneself, and pointing to direct references.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDEMONSTRATIVE%20THIS%20-%20%20%20%20%20%20%20%20LESSON%202.mp4?alt=media&token=0fccbaa0-336e-413b-b039-d10776272f55',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDEMONSTRATIVE%20THIS%20-%20%20%20%20%20%20%20%20LESSON%202.mp4?alt=media&token=0fccbaa0-336e-413b-b039-d10776272f55', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'beg-dem-3',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 3: Demonstrative - Is This? (Lesson 6)',
            description: 'Practice asking "Is this...?" with rising intonation, clarifying ownership, and confirming identities.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20%20-%20Is%20this%20%20%20%20%20%20%20%20%20%20%20LESSON%206.mp4?alt=media&token=5de55947-20de-4879-842a-c3a0cc94ea59',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20%20-%20Is%20this%20%20%20%20%20%20%20%20%20%20%20LESSON%206.mp4?alt=media&token=5de55947-20de-4879-842a-c3a0cc94ea59', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'beg-dem-4',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 4: Demonstrative - Is That? (Lesson 7)',
            description: 'Practice asking "Is that...?" when referring to distant objects, locations, and distant situations.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20Is%20that%20%20%20%20%20%20%20%20%20%20%20%20LESSON%207.mp4?alt=media&token=3b66ce86-a939-48c9-97ac-9c317f4e5d27',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20Is%20that%20%20%20%20%20%20%20%20%20%20%20%20LESSON%207.mp4?alt=media&token=3b66ce86-a939-48c9-97ac-9c317f4e5d27', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'beg-dem-5',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 5: Demonstrative - That Is Not (Lesson 5)',
            description: 'Clear instruction on stating negative assertions with distant objects using "That is not" in conversation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20That%20is%20not%20%20%20%20%20%20%20%20%20LESSON%205.mp4?alt=media&token=0f1b3baa-1b8a-452f-bb1e-b9bcbb71a28e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20That%20is%20not%20%20%20%20%20%20%20%20%20LESSON%205.mp4?alt=media&token=0f1b3baa-1b8a-452f-bb1e-b9bcbb71a28e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'beg-dem-6',
            moduleId: 'mod-demonstrative',
            title: 'Lesson 6: Demonstrative - This Is Not (Lesson 4)',
            description: 'Master expressing negative assertions for objects at hand using "This is not" with proper cadence and rhythm.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20This%20is%20not%20-%20%20%20%20%20%20%20%20LESSON%204.mp4?alt=media&token=cbedecbb-fd01-459d-a5ae-0d9ae20d79c0',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FDemonstrative%2FDemonstrative%20-%20This%20is%20not%20-%20%20%20%20%20%20%20%20LESSON%204.mp4?alt=media&token=cbedecbb-fd01-459d-a5ae-0d9ae20d79c0', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          }
        ]
      },
      {
        id: 'mod-grammar-essential-words',
        title: 'Basic Grammar & Essential Words',
        description: 'Foundational English grammar rules alongside 2,500 basic words and 4,000 essential English words to accelerate your everyday fluency.',
        lessons: [
          {
            id: 'beg-gram-1',
            moduleId: 'mod-grammar-essential-words',
            title: 'Lesson 1: Basic Grammar',
            description: 'Core foundational English grammar structures, sentence patterns, and everyday usage rules for beginners.',
            type: 'video',
            durationMinutes: 15,
            durationSeconds: 900,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBasic%20Grammar.mp4?alt=media&token=3bd51fa4-d64b-4a52-b9b9-b23553988d0f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBasic%20Grammar.mp4?alt=media&token=3bd51fa4-d64b-4a52-b9b9-b23553988d0f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'beg-gram-2',
            moduleId: 'mod-grammar-essential-words',
            title: 'Lesson 2: Learn 2500 Basic Words',
            description: 'Build a strong beginner vocabulary foundation by mastering 2,500 high-frequency basic English words used in daily conversation.',
            type: 'video',
            durationMinutes: 15,
            durationSeconds: 900,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FLearn%202500%20Basic%20Words.mp4?alt=media&token=53a9e143-886e-402f-bc10-d4823209f73a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FLearn%202500%20Basic%20Words.mp4?alt=media&token=53a9e143-886e-402f-bc10-d4823209f73a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'beg-gram-3',
            moduleId: 'mod-grammar-essential-words',
            title: 'Lesson 3: Master 4000 Essential English Words',
            description: 'Expand your spoken and reading fluency with 4,000 essential English words explained clearly with practical context.',
            type: 'video',
            durationMinutes: 15,
            durationSeconds: 900,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FMaster%204000%20Essential%20English%20Words.mp4?alt=media&token=f159b0f4-e12c-4a12-b8da-762535826fca',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FMaster%204000%20Essential%20English%20Words.mp4?alt=media&token=f159b0f4-e12c-4a12-b8da-762535826fca', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          }
        ]
      },
      {
        id: 'mod-english-vocabulary-series',
        title: 'English Vocabulary Series',
        description: 'Comprehensive 70-part English Vocabulary Series covering family, daily life, travel, workplace communication, core verbs, prepositions, prefixes, and essential everyday words.',
        lessons: [
          {
            id: 'evs-lesson-1',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 1: The Family',
            description: 'Essential English vocabulary for describing family members, relatives, and household relationships.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20001.%20The%20Family.mp4?alt=media&token=4f8a02a4-51b3-48a3-aa51-bfa59b437193',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20001.%20The%20Family.mp4?alt=media&token=4f8a02a4-51b3-48a3-aa51-bfa59b437193', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-2',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 2: Parts of the Body',
            description: 'Learn everyday vocabulary for parts of the body with clear pronunciation and context.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20002.%20%20Parts%20of%20the%20body.mp4?alt=media&token=0e5b601b-3533-4836-be5c-ce82d05851e7',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20002.%20%20Parts%20of%20the%20body.mp4?alt=media&token=0e5b601b-3533-4836-be5c-ce82d05851e7', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-3',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 3: Clothes',
            description: 'Essential English vocabulary for clothing, accessories, and dressing expressions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20003.%20%20Clothes.mp4?alt=media&token=d5cd76ba-b67e-4e5a-82a3-07835944b9f8',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20003.%20%20Clothes.mp4?alt=media&token=d5cd76ba-b67e-4e5a-82a3-07835944b9f8', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-4',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 4: Describing People',
            description: 'Vocabulary and adjectives for describing appearance, height, build, and personality.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20004.%20Describing%20people.mp4?alt=media&token=f663fc2d-7d8c-400a-8e79-d59aaba7acc3',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20004.%20Describing%20people.mp4?alt=media&token=f663fc2d-7d8c-400a-8e79-d59aaba7acc3', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-5',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 5: Health and Illness',
            description: 'Common words and phrases for talking about health, symptoms, and common illnesses.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20005.%20Health%20and%20Illness.mp4?alt=media&token=167ab0e2-2082-401f-9c29-abcce4f80759',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20005.%20Health%20and%20Illness.mp4?alt=media&token=167ab0e2-2082-401f-9c29-abcce4f80759', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-6',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 6: Feelings',
            description: 'Express emotions, moods, and reactions accurately in everyday English.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20006.%20%20Feelings.mp4?alt=media&token=24d5029f-727e-41d8-9616-4215d6eb4e52',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20006.%20%20Feelings.mp4?alt=media&token=24d5029f-727e-41d8-9616-4215d6eb4e52', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-7',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 7: Greeting & Wishes',
            description: 'Polite greetings, farewells, and special occasion wishes in natural English.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20007.%20Greeting%20%26%20Wishes.mp4?alt=media&token=e0ac3049-275a-4ca7-a9a7-0a334baed2a5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20007.%20Greeting%20%26%20Wishes.mp4?alt=media&token=e0ac3049-275a-4ca7-a9a7-0a334baed2a5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-8',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 8: Useful Words and Expressions',
            description: 'High-frequency everyday words and practical conversational expressions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20008.%20Useful%20words%20and%20Expressions.mp4?alt=media&token=7e958f69-bb60-4922-8691-1528748a4077',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20008.%20Useful%20words%20and%20Expressions.mp4?alt=media&token=7e958f69-bb60-4922-8691-1528748a4077', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-9',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 9: Food and Drink',
            description: 'Essential vocabulary for meals, ingredients, beverages, and dining.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20009.%20Food%20and%20Drink.mp4?alt=media&token=a0e3c058-a64a-49ff-abc6-8782e8e2c75a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20009.%20Food%20and%20Drink.mp4?alt=media&token=a0e3c058-a64a-49ff-abc6-8782e8e2c75a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-10',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 10: In the Countryside',
            description: 'Vocabulary for nature, farms, rural landscapes, and outdoor scenery.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20010.%20%20In%20the%20Countryside.mp4?alt=media&token=de54a81b-392e-4ac9-afd5-2ed35f3eccb1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20010.%20%20In%20the%20Countryside.mp4?alt=media&token=de54a81b-392e-4ac9-afd5-2ed35f3eccb1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-11',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 11: In the Countryside (Part 2)',
            description: 'Continued vocabulary for countryside life, plants, paths, and rural environments.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20011.%20%20In%20the%20Countryside.mp4?alt=media&token=1eb4df56-fe43-460f-abb4-dba278bd65c9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20011.%20%20In%20the%20Countryside.mp4?alt=media&token=1eb4df56-fe43-460f-abb4-dba278bd65c9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-12',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 12: In the Bedroom and Bathroom',
            description: 'Household vocabulary for bedroom furniture, bedding, and bathroom essentials.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20012.%20%20%20In%20the%20Bedroom%20and%20Bathroom.mp4?alt=media&token=1805b9d7-a841-4608-9c2a-d3565d7e259e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20012.%20%20%20In%20the%20Bedroom%20and%20Bathroom.mp4?alt=media&token=1805b9d7-a841-4608-9c2a-d3565d7e259e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-13',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 13: In the Living Room',
            description: 'Learn English vocabulary for living room furniture, appliances, and home relaxation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20013.%20%20%20In%20the%20living%20room.mp4?alt=media&token=ccf9d1ff-d87c-486b-a97c-e656a93b6cfc',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20013.%20%20%20In%20the%20living%20room.mp4?alt=media&token=ccf9d1ff-d87c-486b-a97c-e656a93b6cfc', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-14',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 14: Jobs',
            description: 'Vocabulary for professions, careers, workplaces, and describing what people do.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20014.%20Jobs.mp4?alt=media&token=7ac0aaa6-264f-4d98-8db4-592218b05e4a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20014.%20Jobs.mp4?alt=media&token=7ac0aaa6-264f-4d98-8db4-592218b05e4a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-15',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 15: At School and University',
            description: 'Academic vocabulary for classrooms, subjects, campus life, and university study.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20015.%20%20%20%20At%20school%20and%20University.mp4?alt=media&token=f9ec7425-48e9-40cc-802c-b9c2ce3c3dd2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20015.%20%20%20%20At%20school%20and%20University.mp4?alt=media&token=f9ec7425-48e9-40cc-802c-b9c2ce3c3dd2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-16',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 16: Communications',
            description: 'Vocabulary for messages, letters, email, calls, and modern communication channels.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20016.%20%20%20Communications.mp4?alt=media&token=3e3104d5-565b-4142-af47-3638840ce66e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20016.%20%20%20Communications.mp4?alt=media&token=3e3104d5-565b-4142-af47-3638840ce66e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-17',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 17: Your Phones',
            description: 'Everyday words and phrases for using mobile phones, calls, texting, and apps.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20017.%20%20%20%20Your%20phones.mp4?alt=media&token=cda078ec-d8b2-4e53-a930-d910e1391190',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20017.%20%20%20%20Your%20phones.mp4?alt=media&token=cda078ec-d8b2-4e53-a930-d910e1391190', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-18',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 18: Holidays',
            description: 'Vocabulary for vacations, trips, sightseeing, and holiday activities.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20018.%20%20%20Holidays.mp4?alt=media&token=7b6b60e7-1447-460f-a4d1-96aabc0b6d5d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20018.%20%20%20Holidays.mp4?alt=media&token=7b6b60e7-1447-460f-a4d1-96aabc0b6d5d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-19',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 19: Shops and Shopping',
            description: 'Learn vocabulary for stores, buying items, prices, receipts, and shopping.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20019.%20%20%20%20Shops%20and%20Shopping.mp4?alt=media&token=bd2b52b7-29f8-472e-bfba-a946d7b08bbf',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20019.%20%20%20%20Shops%20and%20Shopping.mp4?alt=media&token=bd2b52b7-29f8-472e-bfba-a946d7b08bbf', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-20',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 20: In a Hotel',
            description: 'Practical English for checking in, booking rooms, and hotel hospitality requests.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20020.%20%20%20%20In%20a%20hotel.mp4?alt=media&token=ae6113b5-77f8-49e7-b460-7c802c0be86e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20020.%20%20%20%20In%20a%20hotel.mp4?alt=media&token=ae6113b5-77f8-49e7-b460-7c802c0be86e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-21',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 21: Eating Out',
            description: 'Restaurant vocabulary for menus, ordering meals, paying the bill, and dining out.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20021.%20%20%20Eating%20out.mp4?alt=media&token=620493f6-8f5d-470f-9f79-df9e5339c807',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20021.%20%20%20Eating%20out.mp4?alt=media&token=620493f6-8f5d-470f-9f79-df9e5339c807', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-22',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 22: Sports',
            description: 'Vocabulary for popular sports, games, equipment, and athletic activities.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20022.Sports.mp4?alt=media&token=22e9497c-8340-43e3-9f78-fe0978ad992e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20022.Sports.mp4?alt=media&token=22e9497c-8340-43e3-9f78-fe0978ad992e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-23',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 23: Free Time at Home',
            description: 'Words and expressions for hobbies, reading, music, TV, and relaxing at home.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20023.%20Free%20time%20at%20Home.mp4?alt=media&token=fcf5f899-14fd-4b66-ace8-e70c73f1ab6d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20023.%20Free%20time%20at%20Home.mp4?alt=media&token=fcf5f899-14fd-4b66-ace8-e70c73f1ab6d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-24',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 24: Countries and Nationalities',
            description: 'Learn country names, nationalities, and languages in English.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20024.%20Countries%20and%20Nationalities.mp4?alt=media&token=2a29491d-f5ac-4d7f-9ac6-f21142378950',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20024.%20Countries%20and%20Nationalities.mp4?alt=media&token=2a29491d-f5ac-4d7f-9ac6-f21142378950', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-25',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 25: Weather',
            description: 'Essential weather words, temperatures, seasons, and forecasting phrases.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20025.%20Weather.mp4?alt=media&token=5afa20c1-e41d-4efe-8e33-e37d7690341e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20025.%20Weather.mp4?alt=media&token=5afa20c1-e41d-4efe-8e33-e37d7690341e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-26',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 26: In the Town',
            description: 'Vocabulary for city streets, public buildings, landmarks, and getting around town.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20026.%20%20In%20the%20town.mp4?alt=media&token=6d463a4f-b3a6-47d4-8dff-8406b037c2ad',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20026.%20%20In%20the%20town.mp4?alt=media&token=6d463a4f-b3a6-47d4-8dff-8406b037c2ad', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-27',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 27: Animals',
            description: 'Learn English names for pets, farm animals, wild animals, and habitats.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20027%20Animals.mp4?alt=media&token=5a2e521a-238a-44db-b4dd-4be10ff31f6e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20027%20Animals.mp4?alt=media&token=5a2e521a-238a-44db-b4dd-4be10ff31f6e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-28',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 28: Travelling',
            description: 'Vocabulary for transport, tickets, airports, trains, and travel routines.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20028.%20Travelling.mp4?alt=media&token=0fcfa761-d3a9-4b1c-a220-08ec2f78ee13',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20028.%20Travelling.mp4?alt=media&token=0fcfa761-d3a9-4b1c-a220-08ec2f78ee13', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-29',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 29: Crime',
            description: 'Understand intermediate English vocabulary for law, safety, and crime reporting.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20029.%20Crime.mp4?alt=media&token=b019e780-e867-4528-8328-20a221a5941f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20029.%20Crime.mp4?alt=media&token=b019e780-e867-4528-8328-20a221a5941f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-30',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 30: Problems at Home and Work',
            description: 'Vocabulary for describing everyday household repairs and workplace issues.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20030.%20Problems%20at%20home%20and%20work.mp4?alt=media&token=9b7e9118-b143-45f1-81d1-2af0270092d6',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20030.%20Problems%20at%20home%20and%20work.mp4?alt=media&token=9b7e9118-b143-45f1-81d1-2af0270092d6', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-31',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 31: Have and Had',
            description: 'Master common collocations and expressions using "have" and "had".',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20031.%20%20Have%20and%20Had.mp4?alt=media&token=6c73e1b1-10cf-427a-aee7-b0cb480713da',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20031.%20%20Have%20and%20Had.mp4?alt=media&token=6c73e1b1-10cf-427a-aee7-b0cb480713da', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-32',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 32: Go, Went, and Gone',
            description: 'Learn everyday phrases and expressions with "go", "went", and "gone".',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20032.%20%20Go%20and%20Went%20and%20Gone.mp4?alt=media&token=89d25e18-dc1e-4da7-b2f6-d73747532fe6',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20032.%20%20Go%20and%20Went%20and%20Gone.mp4?alt=media&token=89d25e18-dc1e-4da7-b2f6-d73747532fe6', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-33',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 33: Do and Did',
            description: 'Practical usage and natural collocations with "do" and "did".',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20033.%20Do%20and%20Did.mp4?alt=media&token=872cc327-3d2f-48d2-b6cd-83b294d5720a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20033.%20Do%20and%20Did.mp4?alt=media&token=872cc327-3d2f-48d2-b6cd-83b294d5720a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-34',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 34: Come and Came',
            description: 'Common English phrases and spoken patterns using "come" and "came".',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20034.%20%20Come%20and%20Came.mp4?alt=media&token=90cf9401-cf0a-42b1-9a24-0cc3415d8c10',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20034.%20%20Come%20and%20Came.mp4?alt=media&token=90cf9401-cf0a-42b1-9a24-0cc3415d8c10', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-35',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 35: Take and Took',
            description: 'High-frequency verb pairings and expressions using "take" and "took".',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20035.%20Take%20and%20Took.mp4?alt=media&token=84169718-8fc4-4c5d-9ed5-eaf3c718ec88',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20035.%20Take%20and%20Took.mp4?alt=media&token=84169718-8fc4-4c5d-9ed5-eaf3c718ec88', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-36',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 36: Bring and Brought',
            description: 'Distinguish and use "bring" and "brought" naturally in daily speech.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20036.%20Bring%20and%20Brought.mp4?alt=media&token=fa1066ae-6261-4f1d-860d-1e7394bdc4f4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20036.%20Bring%20and%20Brought.mp4?alt=media&token=fa1066ae-6261-4f1d-860d-1e7394bdc4f4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-37',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 37: Phrasal Verbs',
            description: 'Essential everyday phrasal verbs explained clearly with spoken examples.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20037.%20%20Phrasal%20verbs.mp4?alt=media&token=2d9b7650-2dcc-4a19-9c81-63f10a6ca977',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20037.%20%20Phrasal%20verbs.mp4?alt=media&token=2d9b7650-2dcc-4a19-9c81-63f10a6ca977', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-38',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 38: Everyday Things',
            description: 'Vocabulary for common objects, tools, and items used every day.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20038.%20Everday%20things.mp4?alt=media&token=524a563a-a4a4-47ce-a3c3-4a6211ce9cfb',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20038.%20Everday%20things.mp4?alt=media&token=524a563a-a4a4-47ce-a3c3-4a6211ce9cfb', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-39',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 39: Moving',
            description: 'Action verbs and vocabulary describing physical movement and motion.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20039.%20%20Moving.mp4?alt=media&token=c3d63e25-9b64-44c6-9238-1c7993d0173f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20039.%20%20Moving.mp4?alt=media&token=c3d63e25-9b64-44c6-9238-1c7993d0173f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-40',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 40: Conjunctions and Connecting Words',
            description: 'Link ideas smoothly using essential conjunctions and connecting words.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20040.%20Conjucntions%20and%20connecting%20words.mp4?alt=media&token=08bafc2c-c312-493d-8f3a-5e8a3eb36d4f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20040.%20Conjucntions%20and%20connecting%20words.mp4?alt=media&token=08bafc2c-c312-493d-8f3a-5e8a3eb36d4f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-41',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 41: Days, Months, Seasons',
            description: 'Calendar vocabulary covering days of the week, months, and seasons.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20041.%20Days%2C%20Months%2C%20Seasons.mp4?alt=media&token=97cede23-229f-4021-a249-650507e6ff04',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20041.%20Days%2C%20Months%2C%20Seasons.mp4?alt=media&token=97cede23-229f-4021-a249-650507e6ff04', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-42',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 42: Time Words',
            description: 'Vocabulary for expressing duration, frequency, past, present, and future time.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20042.%20Time%20Words.mp4?alt=media&token=d9d83748-f003-481c-ba1d-deb97d820ac5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20042.%20Time%20Words.mp4?alt=media&token=d9d83748-f003-481c-ba1d-deb97d820ac5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-43',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 43: Places',
            description: 'Words and prepositions for talking about locations, positions, and places.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20043.%20%20Places.mp4?alt=media&token=30a78545-ee95-4228-bd4d-518642bf40e3',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20043.%20%20Places.mp4?alt=media&token=30a78545-ee95-4228-bd4d-518642bf40e3', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-44',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 44: Manner',
            description: 'Adverbs of manner and vocabulary describing how actions are performed.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20044.%20%20Manner.mp4?alt=media&token=437e28a7-c6ed-402a-ba71-a8fb1b06081e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20044.%20%20Manner.mp4?alt=media&token=437e28a7-c6ed-402a-ba71-a8fb1b06081e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-45',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 45: Common Uncountable Nouns',
            description: 'Understand and accurately use common uncountable nouns in English.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20045.%20%20Common%20uncountable%20Nouns.mp4?alt=media&token=18926454-6619-4892-9865-ec1b77619e09',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20045.%20%20Common%20uncountable%20Nouns.mp4?alt=media&token=18926454-6619-4892-9865-ec1b77619e09', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-46',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 46: Words and Prepositions',
            description: 'Common adjective, verb, and noun combinations with the right prepositions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20046.%20%20Words%20and%20Prepositions.mp4?alt=media&token=22714102-4fee-44fe-a2b6-76e2e74e7d3b',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20046.%20%20Words%20and%20Prepositions.mp4?alt=media&token=22714102-4fee-44fe-a2b6-76e2e74e7d3b', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-47',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 47: Prefixes',
            description: 'Expand your vocabulary by mastering common English prefixes and word roots.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20047.%20Prefixes.mp4?alt=media&token=ac1a31ad-38e8-4845-b849-49df15f8a04f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20047.%20Prefixes.mp4?alt=media&token=ac1a31ad-38e8-4845-b849-49df15f8a04f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-48',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 48: Normal Words (Part 1)',
            description: 'Everyday essential English words and natural usage examples (Part 1).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20048%20-%20Normal%20Words.mp4?alt=media&token=cded77b6-dfc8-4845-8643-a3cb4be2b0ee',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20048%20-%20Normal%20Words.mp4?alt=media&token=cded77b6-dfc8-4845-8643-a3cb4be2b0ee', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-49',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 49: Normal Words (Part 2)',
            description: 'Everyday essential English words and natural usage examples (Part 2).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20049%20-%20Normal%20Words.mp4?alt=media&token=7d46376d-054b-472e-9b1c-c070b2de10f6',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20049%20-%20Normal%20Words.mp4?alt=media&token=7d46376d-054b-472e-9b1c-c070b2de10f6', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-50',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 50: Normal Words (Part 3)',
            description: 'Everyday essential English words and natural usage examples (Part 3).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20050%20-%20Normal%20Words.mp4?alt=media&token=ea8ad488-439c-4b52-90bf-006ed92bd6f5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20050%20-%20Normal%20Words.mp4?alt=media&token=ea8ad488-439c-4b52-90bf-006ed92bd6f5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-51',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 51: Normal Words (Part 4)',
            description: 'Everyday essential English words and natural usage examples (Part 4).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20051%20-%20Normal%20Words.mp4?alt=media&token=4c64af92-69f4-4e7f-9e3e-d5f23e9686c4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20051%20-%20Normal%20Words.mp4?alt=media&token=4c64af92-69f4-4e7f-9e3e-d5f23e9686c4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-52',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 52: Normal Words (Part 5)',
            description: 'Everyday essential English words and natural usage examples (Part 5).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20052%20-%20Normal%20Words.mp4?alt=media&token=500c87a2-a5e3-4f34-96a1-ebb5ab0ce7de',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20052%20-%20Normal%20Words.mp4?alt=media&token=500c87a2-a5e3-4f34-96a1-ebb5ab0ce7de', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-53',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 53: Normal Words (Part 6)',
            description: 'Everyday essential English words and natural usage examples (Part 6).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20053%20-%20Normal%20Words.mp4?alt=media&token=3ec67924-c0c1-419a-b3f6-09bfb9c0bf8a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20053%20-%20Normal%20Words.mp4?alt=media&token=3ec67924-c0c1-419a-b3f6-09bfb9c0bf8a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-54',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 54: Normal Words (Part 7)',
            description: 'Everyday essential English words and natural usage examples (Part 7).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20054%20-%20Normal%20Words.mp4?alt=media&token=ab7a5211-e063-4808-85fb-2bb6e12c85bd',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20054%20-%20Normal%20Words.mp4?alt=media&token=ab7a5211-e063-4808-85fb-2bb6e12c85bd', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-55',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 55: Normal Words (Part 8)',
            description: 'Everyday essential English words and natural usage examples (Part 8).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20055%20-%20Normal%20Words.mp4?alt=media&token=adf1065e-e464-49fd-98c6-dc0cecfafd65',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20055%20-%20Normal%20Words.mp4?alt=media&token=adf1065e-e464-49fd-98c6-dc0cecfafd65', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-56',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 56: Normal Words (Part 9)',
            description: 'Everyday essential English words and natural usage examples (Part 9).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20056%20-%20Normal%20Words.mp4?alt=media&token=eb7ac45f-2433-4ca6-8a87-90ed5ae55771',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20056%20-%20Normal%20Words.mp4?alt=media&token=eb7ac45f-2433-4ca6-8a87-90ed5ae55771', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-57',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 57: Normal Words (Part 10)',
            description: 'Everyday essential English words and natural usage examples (Part 10).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20057%20-%20Normal%20Words.mp4?alt=media&token=754b97a0-6423-4269-8b2d-796497942025',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20057%20-%20Normal%20Words.mp4?alt=media&token=754b97a0-6423-4269-8b2d-796497942025', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-58',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 58: Normal Words (Part 11)',
            description: 'Everyday essential English words and natural usage examples (Part 11).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20058%20-%20Normal%20Words.mp4?alt=media&token=528953b8-06c9-49ea-bf6d-b827a4197e6b',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20058%20-%20Normal%20Words.mp4?alt=media&token=528953b8-06c9-49ea-bf6d-b827a4197e6b', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-59',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 59: Normal Words (Part 12)',
            description: 'Everyday essential English words and natural usage examples (Part 12).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20059%20-%20Normal%20Words.mp4?alt=media&token=e438c066-a1a3-42a9-8cee-46885bcd0e13',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20059%20-%20Normal%20Words.mp4?alt=media&token=e438c066-a1a3-42a9-8cee-46885bcd0e13', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-60',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 60: Normal Words (Part 13)',
            description: 'Everyday essential English words and natural usage examples (Part 13).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20060%20-%20Normal%20Words.mp4?alt=media&token=94f57eab-932b-455e-a00b-4d2db48781c5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20060%20-%20Normal%20Words.mp4?alt=media&token=94f57eab-932b-455e-a00b-4d2db48781c5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-61',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 61: Normal Words (Part 14)',
            description: 'Everyday essential English words and natural usage examples (Part 14).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20061%20-%20Normal%20Words.mp4?alt=media&token=c077bea0-a793-48bd-b683-86f73f159df1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20061%20-%20Normal%20Words.mp4?alt=media&token=c077bea0-a793-48bd-b683-86f73f159df1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-62',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 62: Normal Words (Part 15)',
            description: 'Everyday essential English words and natural usage examples (Part 15).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20062%20-%20Normal%20Words.mp4?alt=media&token=a9101264-20ff-420b-9a45-41112d707463',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20062%20-%20Normal%20Words.mp4?alt=media&token=a9101264-20ff-420b-9a45-41112d707463', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-63',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 63: Normal Words (Part 16)',
            description: 'Everyday essential English words and natural usage examples (Part 16).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20063%20-%20Normal%20Words.mp4?alt=media&token=1bb6b379-69e5-404e-a470-efb403681062',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20063%20-%20Normal%20Words.mp4?alt=media&token=1bb6b379-69e5-404e-a470-efb403681062', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-64',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 64: Normal Words (Part 17)',
            description: 'Everyday essential English words and natural usage examples (Part 17).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20064%20-%20Normal%20Words.mp4?alt=media&token=8ff7f875-89d5-421d-8910-239cf6ed0ec9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20064%20-%20Normal%20Words.mp4?alt=media&token=8ff7f875-89d5-421d-8910-239cf6ed0ec9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-65',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 65: Normal Words (Part 18)',
            description: 'Everyday essential English words and natural usage examples (Part 18).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20065%20-%20Normal%20Words.mp4?alt=media&token=ed75e9c0-a498-4f7b-8767-8cb3c3d1ba06',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20065%20-%20Normal%20Words.mp4?alt=media&token=ed75e9c0-a498-4f7b-8767-8cb3c3d1ba06', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-66',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 66: Normal Words (Part 19)',
            description: 'Everyday essential English words and natural usage examples (Part 19).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20066%20-%20Normal%20Words.mp4?alt=media&token=f36bf6fa-0864-411d-8bd3-3fdfc52c5963',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20066%20-%20Normal%20Words.mp4?alt=media&token=f36bf6fa-0864-411d-8bd3-3fdfc52c5963', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-67',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 67: Normal Words (Part 20)',
            description: 'Everyday essential English words and natural usage examples (Part 20).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20067%20-%20Normal%20Words.mp4?alt=media&token=9696949c-9063-4ee5-bd03-88025256ef67',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20067%20-%20Normal%20Words.mp4?alt=media&token=9696949c-9063-4ee5-bd03-88025256ef67', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-68',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 68: Normal Words (Part 21)',
            description: 'Everyday essential English words and natural usage examples (Part 21).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20068%20-%20Normal%20Words.mp4?alt=media&token=30d691e0-b58c-4c50-9029-40022e90a63b',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20068%20-%20Normal%20Words.mp4?alt=media&token=30d691e0-b58c-4c50-9029-40022e90a63b', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-69',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 69: Normal Words (Part 22)',
            description: 'Everyday essential English words and natural usage examples (Part 22).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20069%20-%20Normal%20Words.mp4?alt=media&token=668ed6ed-cc43-4003-b487-bb7a2c8e70e1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20069%20-%20Normal%20Words.mp4?alt=media&token=668ed6ed-cc43-4003-b487-bb7a2c8e70e1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          },
          {
            id: 'evs-lesson-70',
            moduleId: 'mod-english-vocabulary-series',
            title: 'Lesson 70: Normal Words (Part 23)',
            description: 'Everyday essential English words and natural usage examples (Part 23).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20070%20-%20Normal%20Words.mp4?alt=media&token=32109707-1f68-43b7-b274-1c0136e5fdb4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20070%20-%20Normal%20Words.mp4?alt=media&token=32109707-1f68-43b7-b274-1c0136e5fdb4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F1.png?alt=media&token=66f78e8f-faee-4d9a-acff-11bbf52273fc'
          }
        ]
      }
    ]
  },
  {
    id: 'course-english-for-beginners',
    title: 'Vocabularies for Beginner Level',
    subtitle: 'Master Intermediate English, Expansive Vocabularies & Conversational Fluency (B1 - B2)',
    description: 'A comprehensive B1–B2 intermediate English course designed to elevate your fluency and linguistic precision. Features 2 complete modules: "Vocabularies" (27 lessons & quiz) and "Sentence Daily Use" (23 practical video lessons) covering conversational words, collocations, pronunciation, and real-life everyday sentence structures.',
    category: 'Intermediate English',
    level: 'Intermediate',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c',
    estimatedHours: 14,
    updatedAt: '2026-12-02',
    tags: ['Vocabularies for Beginner Level', 'Intermediate English', 'B1-B2', 'Vocabularies', 'Sentence Daily Use', 'Vocabulary', 'Pronunciation', 'Speaking', 'ESL', 'Conversation'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 51,
    modules: [
      {
        id: 'mod-vocab-1',
        title: 'Vocabularies (Lessons 1–27)',
        description: 'Complete 27-part video lesson series mastering essential English vocabularies, high-frequency conversational words, collocations, and pronunciation drills, followed by a comprehensive knowledge check.',
        lessons: [
          {
            id: 'vocab-lesson-1',
            moduleId: 'mod-vocab-1',
            title: "Lesson 1: Essential English Vocabulary & Everyday Words",
            description: "Build a solid foundation with high-frequency everyday English vocabulary, accurate pronunciation models, and practical real-life usage examples.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%201.mp4?alt=media&token=5ab2bd4f-8f01-44d7-b146-63d86e9d6e6f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%201.mp4?alt=media&token=5ab2bd4f-8f01-44d7-b146-63d86e9d6e6f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v1', title: 'Lesson 1 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-2',
            moduleId: 'mod-vocab-1',
            title: "Lesson 2: Daily Conversation & Contextual Words",
            description: "Learn dynamic vocabulary words and phrases for conversational social interactions, daily routines, and casual dialogue.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%202.mp4?alt=media&token=5c196e45-f776-43ef-be6a-75843c13de1e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%202.mp4?alt=media&token=5c196e45-f776-43ef-be6a-75843c13de1e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v2', title: 'Lesson 2 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-3',
            moduleId: 'mod-vocab-1',
            title: "Lesson 3: Practical Vocabulary in Sentences",
            description: "Put new words into practice with real sentence examples, learning natural syntax, tone, and appropriate register.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%203.mp4?alt=media&token=f46c8117-8e95-47a1-8917-7d24dac6b71b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%203.mp4?alt=media&token=f46c8117-8e95-47a1-8917-7d24dac6b71b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v3', title: 'Lesson 3 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-4',
            moduleId: 'mod-vocab-1',
            title: "Lesson 4: Expanding Core Vocabulary & Descriptive Expressions",
            description: "Broaden your descriptive capability with adjectives, descriptive adverbs, and emotive vocabulary for richer expression.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%204.mp4?alt=media&token=3aa36125-c099-480f-9564-9628abf7847f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%204.mp4?alt=media&token=3aa36125-c099-480f-9564-9628abf7847f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v4', title: 'Lesson 4 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-5',
            moduleId: 'mod-vocab-1',
            title: "Lesson 5: Collocations & Common Natural Phrasing",
            description: "Learn native-like collocations and high-frequency word pairings to make your spoken English sound effortless and authentic.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%205.mp4?alt=media&token=05d8e087-bbdf-406f-bf71-7d89279a3be6",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%205.mp4?alt=media&token=05d8e087-bbdf-406f-bf71-7d89279a3be6", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v5', title: 'Lesson 5 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-6',
            moduleId: 'mod-vocab-1',
            title: "Lesson 6: Advanced Word Usage & Fluency Practice",
            description: "Refine your vocabulary with subtle nuances, precise synonyms, antonyms, and fluency enhancement strategies.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%206.mp4?alt=media&token=915d208f-3de1-48da-b4bd-4309ef62cb1f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%206.mp4?alt=media&token=915d208f-3de1-48da-b4bd-4309ef62cb1f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v6', title: 'Lesson 6 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-7',
            moduleId: 'mod-vocab-1',
            title: "Lesson 7: Mastery, Review & Real-World Application",
            description: "Synthesize everything learned across the course with speaking prompts, vocabulary consolidation, and real-world conversational drills.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%207.mp4?alt=media&token=6f2ec880-48ce-4905-a3b0-5a7f57556990",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%207.mp4?alt=media&token=6f2ec880-48ce-4905-a3b0-5a7f57556990", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v7', title: 'Lesson 7 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-8',
            moduleId: 'mod-vocab-1',
            title: "Lesson 8: Everyday Travel & Directions Vocabulary",
            description: "Essential English terms, questions, and polite phrases for navigating airports, asking directions, hotels, and transit.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%208.mp4?alt=media&token=fa919bea-8c55-4bab-ad64-eca6817d318a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%208.mp4?alt=media&token=fa919bea-8c55-4bab-ad64-eca6817d318a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v8', title: 'Lesson 8 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-9',
            moduleId: 'mod-vocab-1',
            title: "Lesson 9: Workplace & Professional Communication Vocabulary",
            description: "Professional vocabulary for meetings, email communication, workplace collaboration, and confident presentations.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%209.mp4?alt=media&token=e3fb8c4f-ba14-412b-9cf0-835fd17d9112",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%209.mp4?alt=media&token=e3fb8c4f-ba14-412b-9cf0-835fd17d9112", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v9', title: 'Lesson 9 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-10',
            moduleId: 'mod-vocab-1',
            title: "Lesson 10: Social Interactions & Networking Phrasing",
            description: "Master small talk, building rapport, introductions, active listening responses, and conversational icebreakers.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2010.mp4?alt=media&token=53f5e5d2-6b2b-43de-8a6f-7c2e23fd8c75",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2010.mp4?alt=media&token=53f5e5d2-6b2b-43de-8a6f-7c2e23fd8c75", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v10', title: 'Lesson 10 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-11',
            moduleId: 'mod-vocab-1',
            title: "Lesson 11: Food, Dining & Hospitality Vocabulary",
            description: "Vocabulary for restaurants, ordering food, dietary preferences, cooking verbs, flavors, and dining etiquette.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2011.mp4?alt=media&token=33b1fc90-da68-4603-b2d0-d0cee0f466a2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2011.mp4?alt=media&token=33b1fc90-da68-4603-b2d0-d0cee0f466a2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v11', title: 'Lesson 11 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-12',
            moduleId: 'mod-vocab-1',
            title: "Lesson 12: Health, Wellness & Medical Expressions",
            description: "Communicate symptoms, speak with doctors, describe health states, medications, and general physical wellbeing.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2012.mp4?alt=media&token=def2c11d-3413-41cb-98f2-a6c296d71174",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2012.mp4?alt=media&token=def2c11d-3413-41cb-98f2-a6c296d71174", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v12', title: 'Lesson 12 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-13',
            moduleId: 'mod-vocab-1',
            title: "Lesson 13: Shopping, Money & Commerce Vocabulary",
            description: "Vocabulary for prices, discounts, payments, bargaining, customer service inquiries, and e-commerce phrases.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2013.mp4?alt=media&token=332d2802-f1e6-4185-8472-5861910b6484",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2013.mp4?alt=media&token=332d2802-f1e6-4185-8472-5861910b6484", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v13', title: 'Lesson 13 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-14',
            moduleId: 'mod-vocab-1',
            title: "Lesson 14: Emotions, Feelings & Psychological Terms",
            description: "Accurately articulate emotional states, mood variations, empathy, reactions, and psychological expressions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2014.mp4?alt=media&token=8942f1f5-25b2-43ef-8178-f6f0960987df",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2014.mp4?alt=media&token=8942f1f5-25b2-43ef-8178-f6f0960987df", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v14', title: 'Lesson 14 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-15',
            moduleId: 'mod-vocab-1',
            title: "Lesson 15: Time, Scheduling & Calendar Idioms",
            description: "Time management vocabulary, deadlines, frequency adverbs, appointments, and common English idioms relating to time.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2015.mp4?alt=media&token=906fa465-26bf-4117-b691-56c8833f0bcd",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2015.mp4?alt=media&token=906fa465-26bf-4117-b691-56c8833f0bcd", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v15', title: 'Lesson 15 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-16',
            moduleId: 'mod-vocab-1',
            title: "Lesson 16: Family, Relationships & Social Bonds",
            description: "Describe family trees, relationship dynamics, friendship idioms, personality traits, and social ties.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2016.mp4?alt=media&token=4f77deac-d34b-4569-8cc9-07b90581adf5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2016.mp4?alt=media&token=4f77deac-d34b-4569-8cc9-07b90581adf5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v16', title: 'Lesson 16 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-17',
            moduleId: 'mod-vocab-1',
            title: "Lesson 17: Education, Studies & Academic Terms",
            description: "Vocabulary for school, university, research, assignments, exams, graduation, and formal academic discussions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2017.mp4?alt=media&token=d6de83b7-8684-49ce-aecc-c5ddfb005aab",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2017.mp4?alt=media&token=d6de83b7-8684-49ce-aecc-c5ddfb005aab", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v17', title: 'Lesson 17 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-18',
            moduleId: 'mod-vocab-1',
            title: "Lesson 18: Technology, Media & Digital Terms",
            description: "Modern vocabulary for smartphones, applications, software, internet culture, social media, and digital trends.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2018.mp4?alt=media&token=e184bb19-b288-4268-8db5-58cf09d33f18",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2018.mp4?alt=media&token=e184bb19-b288-4268-8db5-58cf09d33f18", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v18', title: 'Lesson 18 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-19',
            moduleId: 'mod-vocab-1',
            title: "Lesson 19: Weather, Nature & Environment Words",
            description: "Discuss forecasts, climate patterns, geographical landmarks, natural phenomena, and environmental preservation.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2019.mp4?alt=media&token=99409548-ef2f-4e5d-9a70-3afd9f175094",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2019.mp4?alt=media&token=99409548-ef2f-4e5d-9a70-3afd9f175094", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v19', title: 'Lesson 19 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-20',
            moduleId: 'mod-vocab-1',
            title: "Lesson 20: Hobbies, Sports & Leisure Vocabulary",
            description: "Express your passions, leisure activities, sports rules, creative arts, and entertainment preferences.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2020.mp4?alt=media&token=008db74c-d3db-4d9f-8011-613be8fe2ae5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2020.mp4?alt=media&token=008db74c-d3db-4d9f-8011-613be8fe2ae5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v20', title: 'Lesson 20 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-21',
            moduleId: 'mod-vocab-1',
            title: "Lesson 21: Idiomatic Expressions & Common Slang",
            description: "Unlock colorful figures of speech, colloquial idioms, and everyday slang to understand native speakers with ease.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2021.mp4?alt=media&token=738729aa-220e-45a5-b672-180d3bd6d6de",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2021.mp4?alt=media&token=738729aa-220e-45a5-b672-180d3bd6d6de", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v21', title: 'Lesson 21 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-22',
            moduleId: 'mod-vocab-1',
            title: "Lesson 22: Phrasal Verbs & Action Collocations",
            description: "High-frequency phrasal verbs with multiple meanings (take off, get along, bring up, look into) demystified with examples.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2022.mp4?alt=media&token=30845a0c-d62f-49db-863c-30346a174297",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2022.mp4?alt=media&token=30845a0c-d62f-49db-863c-30346a174297", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v22', title: 'Lesson 22 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-23',
            moduleId: 'mod-vocab-1',
            title: "Lesson 23: Formal vs. Informal Language Shifts",
            description: "Learn how to transition seamlessly between casual conversation and professional, courteous formal English.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2023.mp4?alt=media&token=f6977dcf-135c-4cbd-98ac-a2e4232c2453",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2023.mp4?alt=media&token=f6977dcf-135c-4cbd-98ac-a2e4232c2453", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v23', title: 'Lesson 23 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-24',
            moduleId: 'mod-vocab-1',
            title: "Lesson 24: Debating, Agreeing & Disagreeing Naturally",
            description: "Persuasive vocabulary, respectful counter-arguments, hedging language, and polite disagreement expressions.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2024.mp4?alt=media&token=9647f4fb-d776-4594-a735-d0089e51c871",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2024.mp4?alt=media&token=9647f4fb-d776-4594-a735-d0089e51c871", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v24', title: 'Lesson 24 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-25',
            moduleId: 'mod-vocab-1',
            title: "Lesson 25: Storytelling, Narrative & Sequencing Connectors",
            description: "Link your ideas logically with discourse markers, transition words, narrative hooks, and captivating storytelling vocabulary.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2025.mp4?alt=media&token=c8012c12-a11c-46f5-bee5-d471c4dc05e9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2025.mp4?alt=media&token=c8012c12-a11c-46f5-bee5-d471c4dc05e9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v25', title: 'Lesson 25 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-26',
            moduleId: 'mod-vocab-1',
            title: "Lesson 26: Complex Nuances & Precision Word Choice",
            description: "Distinguish between near-synonyms, eliminate repetitive word usage, and express subtle differences in thought.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2026.mp4?alt=media&token=c6f7a16b-ed65-4689-8559-fabf689778d1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2026.mp4?alt=media&token=c6f7a16b-ed65-4689-8559-fabf689778d1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v26', title: 'Lesson 26 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-27',
            moduleId: 'mod-vocab-1',
            title: "Lesson 27: Final Comprehensive Vocabulary Capstone",
            description: "The complete course capstone: active recall drills, real-world speaking prompts, and fluency evaluation.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2027.mp4?alt=media&token=fcf60874-7e58-492d-9c04-3d0dd4d36763",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVOCABULARIES%20-%20LESSON%2027.mp4?alt=media&token=fcf60874-7e58-492d-9c04-3d0dd4d36763", resolution: '1080p' }
            ],
            videoThumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
            resources: [
              { id: 'res-v27', title: 'Lesson 27 Vocabulary Reference Sheet (PDF)', url: '#', type: 'pdf', size: '1.2 MB' }
            ]
          },
          {
            id: 'vocab-lesson-quiz',
            moduleId: 'mod-vocab-1',
            title: 'Knowledge Check: Vocabularies Retention & Mastery Exam',
            description: 'Assess your comprehension of key vocabulary words, definitions, collocations, and contextual usage covered across all 27 lessons.',
            type: 'quiz',
            durationMinutes: 15,
            quiz: {
              id: 'quiz-vocab-1',
              title: 'Vocabularies Mastery Exam',
              description: 'Demonstrate your understanding of core English vocabulary, collocations, and natural usage.',
              passingScorePercent: 75,
              questions: [
                {
                  id: 'vq1',
                  question: 'What is a "collocation" in the English language?',
                  options: [
                    'A type of punctuation mark used in formal writing',
                    'Two or more words that naturally and frequently occur together',
                    'A word that has contradictory definitions',
                    'A verb form used only in past tense'
                  ],
                  correctIndex: 1,
                  explanation: 'Collocations are habitual word combinations that sound natural to native speakers (e.g., "make a decision", "heavy traffic", "pay attention").'
                },
                {
                  id: 'vq2',
                  question: 'Which of the following is the most natural, correct collocation with "decision"?',
                  options: [
                    'Do a decision',
                    'Make a decision',
                    'Create a decision',
                    'Build a decision'
                  ],
                  correctIndex: 1,
                  explanation: 'In natural English, native speakers say "make a decision", never "do a decision".'
                },
                {
                  id: 'vq3',
                  question: 'Which word is the closest synonym to "crucial"?',
                  options: [
                    'Essential',
                    'Optional',
                    'Delayed',
                    'Trivial'
                  ],
                  correctIndex: 0,
                  explanation: '"Crucial" means extremely important or essential.'
                },
                {
                  id: 'vq4',
                  question: 'Why is learning new vocabulary in complete sentences and context more effective than studying isolated word lists?',
                  options: [
                    'Because individual words are always incorrect',
                    'Because context shows how the word interacts with prepositions, collocations, and natural grammatical structure',
                    'Because sentence lists are always shorter',
                    'Because dictionaries do not contain isolated words'
                  ],
                  correctIndex: 1,
                  explanation: 'Contextual learning teaches you how to actively produce the word with correct prepositions, tone, and grammar.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'mod-sentence-daily-use',
        title: 'Sentence Daily Use',
        description: 'Comprehensive 23-part video lesson series mastering essential English sentences for everyday conversations, practical routines, questions, and natural conversational dialogue.',
        lessons: [
          {
            id: 'sdu-lesson-1',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 1: Introduction to Daily English Sentences & Common Phrases',
            description: 'Foundational expressions and everyday sentence patterns for beginning and intermediate daily conversation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2Flv_0_20240701073652.mp4?alt=media&token=440ecfa6-c7b2-4899-819d-35a9f6081926',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2Flv_0_20240701073652.mp4?alt=media&token=440ecfa6-c7b2-4899-819d-35a9f6081926', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-2',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 2: Sentence Daily Use - Part 1',
            description: 'Essential daily sentence structures and high-frequency expressions for practical conversational situations.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%201.mp4?alt=media&token=fbd91d4c-4800-401e-a943-c30a542add22',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%201.mp4?alt=media&token=fbd91d4c-4800-401e-a943-c30a542add22', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-3',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 3: Sentence Daily Use - Part 2',
            description: 'Everyday communication phrases, natural responses, and conversational questions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%202.mp4?alt=media&token=947dc6a3-15cc-4b1d-b33c-0a1bfbe00738',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%202.mp4?alt=media&token=947dc6a3-15cc-4b1d-b33c-0a1bfbe00738', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-4',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 4: Sentence Daily Use - Part 3',
            description: 'Practical sentence patterns for home, routines, and daily activities.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%203.mp4?alt=media&token=814393a0-a96a-4cc0-8727-b2c137fc8237',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%203.mp4?alt=media&token=814393a0-a96a-4cc0-8727-b2c137fc8237', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-5',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 5: Sentence Daily Use - Part 4',
            description: 'Fluent sentence construction for asking questions, making requests, and giving directions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%204.mp4?alt=media&token=11e2d92a-59e5-4a89-a706-b2e953f52775',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%204.mp4?alt=media&token=11e2d92a-59e5-4a89-a706-b2e953f52775', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-6',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 6: Sentence Daily Use - Part 5',
            description: 'Natural expressions for social greetings, sharing opinions, and everyday interactions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%205.mp4?alt=media&token=733cff72-78ba-490f-8fc5-998930cf3958',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%205.mp4?alt=media&token=733cff72-78ba-490f-8fc5-998930cf3958', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-7',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 7: Sentence Daily Use - Part 6',
            description: 'Expressing feelings, plans, and daily schedules with clarity and confidence.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%206.mp4?alt=media&token=40e5902b-a05c-4ebd-a9bd-2c8f1648bdd2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%206.mp4?alt=media&token=40e5902b-a05c-4ebd-a9bd-2c8f1648bdd2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-8',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 8: Sentence Daily Use - Part 7',
            description: 'Real-world dialogue phrases for shopping, dining, and navigating city environments.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%207.mp4?alt=media&token=d8a1d71e-8374-4bb0-86e9-46cd50268110',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%207.mp4?alt=media&token=d8a1d71e-8374-4bb0-86e9-46cd50268110', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-9',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 9: Sentence Daily Use - Part 8',
            description: 'Everyday workplace and study sentences for collaborative communication.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%208.mp4?alt=media&token=13f92102-28bb-4fe4-9b17-4f582febbca1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%208.mp4?alt=media&token=13f92102-28bb-4fe4-9b17-4f582febbca1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-10',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 10: Sentence Daily Use - Part 9',
            description: 'Forming polite questions, clarifications, and active listening phrases.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%209.mp4?alt=media&token=458a0f49-097a-4c8b-ac7f-1673598c8529',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%209.mp4?alt=media&token=458a0f49-097a-4c8b-ac7f-1673598c8529', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-11',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 11: Sentence Daily Use - Part 10',
            description: 'Connecting sentences naturally with conjunctions and conversational transitions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2010.mp4?alt=media&token=c9fcfbdb-7f28-4293-a597-f196efc99c9e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2010.mp4?alt=media&token=c9fcfbdb-7f28-4293-a597-f196efc99c9e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-12',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 12: Sentence Daily Use - Part 11',
            description: 'Practical sentence drills for describing problems, solutions, and daily events.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2011.mp4?alt=media&token=b7cc21e0-dff1-4c0f-b806-042ebee8f212',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2011.mp4?alt=media&token=b7cc21e0-dff1-4c0f-b806-042ebee8f212', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-13',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 13: Sentence Daily Use - Part 12',
            description: 'Sentence patterns for giving suggestions, advice, and recommendations politely.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2012.mp4?alt=media&token=b0f48ce0-1d88-40d2-b73b-ab73da6ca9c9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2012.mp4?alt=media&token=b0f48ce0-1d88-40d2-b73b-ab73da6ca9c9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-14',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 14: Sentence Daily Use - Part 13',
            description: 'Telephone conversations, appointment booking, and message delivery sentences.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2013.mp4?alt=media&token=3410e4ee-1d19-4e96-8dba-df0f94ec2cee',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2013.mp4?alt=media&token=3410e4ee-1d19-4e96-8dba-df0f94ec2cee', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-15',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 15: Sentence Daily Use - Part 14',
            description: 'Describing past events, personal experiences, and recent occurrences smoothly.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2014.mp4?alt=media&token=b8bd6da6-0be5-4041-a70c-da08af0c6074',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2014.mp4?alt=media&token=b8bd6da6-0be5-4041-a70c-da08af0c6074', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-16',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 16: Sentence Daily Use - Part 15',
            description: 'Expressing certainty, possibility, and future intentions with modal verbs in sentences.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2015.mp4?alt=media&token=cd4ba44f-5eab-4d3e-802a-d8c3956baf71',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2015.mp4?alt=media&token=cd4ba44f-5eab-4d3e-802a-d8c3956baf71', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-17',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 17: Sentence Daily Use - Part 16',
            description: 'Everyday idioms and colloquial sentences commonly used by native English speakers.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2016.mp4?alt=media&token=12b57e61-f048-45c8-9373-ba0be3ebb09e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2016.mp4?alt=media&token=12b57e61-f048-45c8-9373-ba0be3ebb09e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-18',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 18: Sentence Daily Use - Part 18',
            description: 'Nuanced conversational sentences for agreeing, disagreeing, and adding thoughts constructively.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2018.mp4?alt=media&token=3ac2e4ad-1f47-46dd-8479-29b974c47a3c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2018.mp4?alt=media&token=3ac2e4ad-1f47-46dd-8479-29b974c47a3c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-19',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 19: Sentence Daily Use - Part 19',
            description: 'Social gathering sentences, welcoming guests, and small talk fluency drills.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2019.mp4?alt=media&token=3ddf0998-03bb-4b99-9ee3-9e39715d4f91',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2019.mp4?alt=media&token=3ddf0998-03bb-4b99-9ee3-9e39715d4f91', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-20',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 20: Sentence Daily Use - Part 20',
            description: 'Everyday health, wellness, and medical visit sentence expressions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2020.mp4?alt=media&token=080cebc5-c721-4913-81fc-11d68ac36ba1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2020.mp4?alt=media&token=080cebc5-c721-4913-81fc-11d68ac36ba1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-21',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 21: Sentence Daily Use - Part 21',
            description: 'Travel, transportation, and navigation sentences for commuting and trips.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2021.mp4?alt=media&token=23c46665-17b6-4ee5-8534-537ee8ad2fb8',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2021.mp4?alt=media&token=23c46665-17b6-4ee5-8534-537ee8ad2fb8', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-22',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 22: Sentence Daily Use - Part 22',
            description: 'Polite problem-solving, returning items, and handling customer service inquiries.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2022.mp4?alt=media&token=b7eef984-4e5a-403b-ab3b-c1a1a2175a5a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2022.mp4?alt=media&token=b7eef984-4e5a-403b-ab3b-c1a1a2175a5a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          },
          {
            id: 'sdu-lesson-23',
            moduleId: 'mod-sentence-daily-use',
            title: 'Lesson 23: Sentence Daily Use - Part 23',
            description: 'Comprehensive review of practical daily sentences, rapid speech drills, and conversational mastery.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2023.mp4?alt=media&token=6b445c4f-ba52-4a34-a022-99f142a2e32d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FBeginner%2FSentence%20Daily%20Use%2FSENTENCE%20DAILY%20USE%20-%2023.mp4?alt=media&token=6b445c4f-ba52-4a34-a022-99f142a2e32d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F2.png?alt=media&token=71e51679-92f7-4bed-beb3-5fe7f6daa51c'
          }
        ]
      }
    ]
  },
  {
    id: 'course-english-advanced-c1-c2',
    title: 'Vocabularies for Intermediate and Advanced Level',
    subtitle: 'Master Advanced English Vocabulary, Nuanced Expression & Native-Level Fluency (C1 - C2)',
    description: 'A comprehensive C1–C2 advanced English course designed to elevate your vocabulary, grammar accuracy, academic discourse, and professional fluency to mastery level. Features 3 complete modules: "English Vocabularies in Use" (50 topic-based video lessons), "Essential English Vocabularies" (27 video lessons), and "Grammar A1" (82 structured grammar video lessons), accompanied by official downloadable Learning Notes.',
    category: 'Advanced English',
    level: 'Advanced',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
    estimatedHours: 32,
    updatedAt: '2026-12-04',
    tags: ['Vocabularies for Intermediate and Advanced Level', 'Advanced English', 'C1-C2', 'English Vocabularies in Use', 'Essential English Vocabularies', 'Grammar A1', 'Grammar', 'Vocabulary', 'Speaking & Pronunciation', 'Conversational English', 'Business English', 'ESL'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 159,
    resources: [
      {
        id: 'res-adv-learning-notes',
        title: 'Essential English Vocabularies Learning Notes (DOCX)',
        url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
        type: 'link',
        size: 'DOCX'
      }
    ],
    modules: [
      {
        id: 'mod-english-vocab-in-use',
        title: 'English Vocabularies in Use',
        description: 'Comprehensive 50-lesson series mastering nuanced vocabulary across global affairs, society, appearance, character, work, business, travel, technology, media, and everyday life.',
        lessons: [
          {
            id: 'adv-viu-1',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 1: Country, Nationality and Language',
            description: 'Advanced English vocabulary and nuanced contextual usage on Country, Nationality and Language.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%201%20-%20Country%2C%20Nationality%20and%20Language.mp4?alt=media&token=32807f02-2bbe-4d1b-88fe-7612c24bf14a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%201%20-%20Country%2C%20Nationality%20and%20Language.mp4?alt=media&token=32807f02-2bbe-4d1b-88fe-7612c24bf14a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-2',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 2: The Physical World',
            description: 'Advanced English vocabulary and nuanced contextual usage on The Physical World.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%202%20-%20The%20physical%20World.mp4?alt=media&token=d1c3532b-0a3d-4eb7-970a-4c71a4ca08ee',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%202%20-%20The%20physical%20World.mp4?alt=media&token=d1c3532b-0a3d-4eb7-970a-4c71a4ca08ee', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-3',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 3: Animals and Insects',
            description: 'Advanced English vocabulary and nuanced contextual usage on Animals and Insects.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%203%20-%20Animals%20and%20Insects.mp4?alt=media&token=5cb856f5-6c47-4c37-9019-ab09cbaf380c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%203%20-%20Animals%20and%20Insects.mp4?alt=media&token=5cb856f5-6c47-4c37-9019-ab09cbaf380c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-4',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 4: The Body and Movement',
            description: 'Advanced English vocabulary and nuanced contextual usage on The Body and Movement.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%204%20-The%20Body%20and%20Movement.mp4?alt=media&token=feb015bb-1bb9-4fbb-8c40-604a6d818812',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%204%20-The%20Body%20and%20Movement.mp4?alt=media&token=feb015bb-1bb9-4fbb-8c40-604a6d818812', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-5',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 5: Describing Appearance',
            description: 'Advanced English vocabulary and nuanced contextual usage on Describing Appearance.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%205%20-Describing%20appearance.mp4?alt=media&token=b31ba4ad-7520-456a-a0db-1192fd1c4649',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%205%20-Describing%20appearance.mp4?alt=media&token=b31ba4ad-7520-456a-a0db-1192fd1c4649', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-6',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 6: Describing Character',
            description: 'Advanced English vocabulary and nuanced contextual usage on Describing Character.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%206%20-Describing%20Character.mp4?alt=media&token=570aed4d-6572-4cc5-920a-6c637a127630',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%206%20-Describing%20Character.mp4?alt=media&token=570aed4d-6572-4cc5-920a-6c637a127630', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-7',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 7: Feelings',
            description: 'Advanced English vocabulary and nuanced contextual usage on Feelings.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%207%20-%20Feelings.mp4?alt=media&token=84598c5e-a63c-4f60-92fe-50cef58961e7',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%207%20-%20Feelings.mp4?alt=media&token=84598c5e-a63c-4f60-92fe-50cef58961e7', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-8',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 8: Family and Friends',
            description: 'Advanced English vocabulary and nuanced contextual usage on Family and Friends.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%208%20-.%20Family%20and%20Friends.mp4?alt=media&token=c4b2f862-cda7-4fcb-8c18-61f393fc8445',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%208%20-.%20Family%20and%20Friends.mp4?alt=media&token=c4b2f862-cda7-4fcb-8c18-61f393fc8445', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-9',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 9: Growing Up',
            description: 'Advanced English vocabulary and nuanced contextual usage on Growing Up.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%209%20-%20Growing%20up.mp4?alt=media&token=b7af22e0-15fa-471b-9648-ca5d3d4c1d60',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%209%20-%20Growing%20up.mp4?alt=media&token=b7af22e0-15fa-471b-9648-ca5d3d4c1d60', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-10',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 10: Romance, Marriage and Divorce',
            description: 'Advanced English vocabulary and nuanced contextual usage on Romance, Marriage and Divorce.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2010%20-Roman%2C%20Marriage%20and%20Divorce.mp4?alt=media&token=8f0888c6-bc60-416d-a89b-a28def474945',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2010%20-Roman%2C%20Marriage%20and%20Divorce.mp4?alt=media&token=8f0888c6-bc60-416d-a89b-a28def474945', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-11',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 11: Daily Routine',
            description: 'Advanced English vocabulary and nuanced contextual usage on Daily Routine.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2011%20-Daily%20routine.mp4?alt=media&token=5bdcd286-157c-43d4-9331-a86a855bb89e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2011%20-Daily%20routine.mp4?alt=media&token=5bdcd286-157c-43d4-9331-a86a855bb89e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-12',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 12: The Place Where You Live',
            description: 'Advanced English vocabulary and nuanced contextual usage on The Place Where You Live.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2012%20-The%20place%20where%20you%20live.mp4?alt=media&token=3fb5c454-dc0a-45c2-85ce-c09a0fa8f65c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2012%20-The%20place%20where%20you%20live.mp4?alt=media&token=3fb5c454-dc0a-45c2-85ce-c09a0fa8f65c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-13',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 13: Around the Home',
            description: 'Advanced English vocabulary and nuanced contextual usage on Around the Home.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2013%20-%20Around%20the%20home.mp4?alt=media&token=3faf7bef-76f4-4ae8-8af3-223697183323',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2013%20-%20Around%20the%20home.mp4?alt=media&token=3faf7bef-76f4-4ae8-8af3-223697183323', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-14',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 14: Money',
            description: 'Advanced English vocabulary and nuanced contextual usage on Money.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2014%20-%20Money.mp4?alt=media&token=7c585e9e-54a7-473a-bb27-cec5753c78f8',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2014%20-%20Money.mp4?alt=media&token=7c585e9e-54a7-473a-bb27-cec5753c78f8', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-15',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 15: Health',
            description: 'Advanced English vocabulary and nuanced contextual usage on Health.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2015%20-Health.mp4?alt=media&token=14d5bf58-3374-4a3f-b735-c4942d97a217',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2015%20-Health.mp4?alt=media&token=14d5bf58-3374-4a3f-b735-c4942d97a217', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-16',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 16: Clothes',
            description: 'Advanced English vocabulary and nuanced contextual usage on Clothes.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2016%20-%20Clothes.mp4?alt=media&token=d6fed44d-b945-4342-9d61-551ad51e416e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2016%20-%20Clothes.mp4?alt=media&token=d6fed44d-b945-4342-9d61-551ad51e416e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-17',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 17: Fashion and Buying Clothes',
            description: 'Advanced English vocabulary and nuanced contextual usage on Fashion and Buying Clothes.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2017%20-Fashion%20and%20buying%20clothes.mp4?alt=media&token=9ae076aa-db7e-41ac-8eaf-1572115fe9c7',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2017%20-Fashion%20and%20buying%20clothes.mp4?alt=media&token=9ae076aa-db7e-41ac-8eaf-1572115fe9c7', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-18',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 18: Cooking (Part 1)',
            description: 'Advanced English vocabulary and nuanced contextual usage on Cooking (Part 1).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-19',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 19: Cooking (Part 2)',
            description: 'Advanced English vocabulary and nuanced contextual usage on Cooking (Part 2).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-20',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 20: City Life',
            description: 'Advanced English vocabulary and nuanced contextual usage on City Life.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2020%20-City%20Life.mp4?alt=media&token=659992bd-5717-46b4-b374-3a04048fe9ac',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2020%20-City%20Life.mp4?alt=media&token=659992bd-5717-46b4-b374-3a04048fe9ac', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-21',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 21: Life in the Country',
            description: 'Advanced English vocabulary and nuanced contextual usage on Life in the Country.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2021%20-Life%20in%20the%20Country.mp4?alt=media&token=03fd7919-5113-4fee-91b7-47de4c967e2e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2021%20-Life%20in%20the%20Country.mp4?alt=media&token=03fd7919-5113-4fee-91b7-47de4c967e2e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-22',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 22: Transport',
            description: 'Advanced English vocabulary and nuanced contextual usage on Transport.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2022%20-Transport.mp4?alt=media&token=e6f8eb05-87c1-4283-9a15-ccbe1d32cb40',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2022%20-Transport.mp4?alt=media&token=e6f8eb05-87c1-4283-9a15-ccbe1d32cb40', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-23',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 23: On the Road',
            description: 'Advanced English vocabulary and nuanced contextual usage on On the Road.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2023%20-%20On%20the%20road.mp4?alt=media&token=6a5ce3b1-f80a-4b06-9300-4b1c0477639e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2023%20-%20On%20the%20road.mp4?alt=media&token=6a5ce3b1-f80a-4b06-9300-4b1c0477639e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-24',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 24: Notices and Warnings',
            description: 'Advanced English vocabulary and nuanced contextual usage on Notices and Warnings.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2024%20-Notices%20and%20Warnings.mp4?alt=media&token=ccafe3a9-b4d5-43de-b17f-89563815e900',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2024%20-Notices%20and%20Warnings.mp4?alt=media&token=ccafe3a9-b4d5-43de-b17f-89563815e900', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-25',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 25: Classroom Language',
            description: 'Advanced English vocabulary and nuanced contextual usage on Classroom Language.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2025%20-Classroom%20Language.mp4?alt=media&token=9e678e09-9ed6-41df-8059-f31ddf80a39a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2025%20-Classroom%20Language.mp4?alt=media&token=9e678e09-9ed6-41df-8059-f31ddf80a39a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-26',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 26: School Education',
            description: 'Advanced English vocabulary and nuanced contextual usage on School Education.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2026%20-School%20education.mp4?alt=media&token=b07ec65e-8ec1-4ee0-9efa-9862f44e5669',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2026%20-School%20education.mp4?alt=media&token=b07ec65e-8ec1-4ee0-9efa-9862f44e5669', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-27',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 27: Studying English and Taking Exams',
            description: 'Advanced English vocabulary and nuanced contextual usage on Studying English and Taking Exams.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2027%20-%20Studying%20English%20and%20taking%20exams.mp4?alt=media&token=2c4f1b3c-b2fe-48c3-a9d9-9229b3655bc4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2027%20-%20Studying%20English%20and%20taking%20exams.mp4?alt=media&token=2c4f1b3c-b2fe-48c3-a9d9-9229b3655bc4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-28',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 28: University Education',
            description: 'Advanced English vocabulary and nuanced contextual usage on University Education.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2028%20-University%20Education.mp4?alt=media&token=9bbd6eff-ed49-4bf0-a707-95c09a231ea0',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2028%20-University%20Education.mp4?alt=media&token=9bbd6eff-ed49-4bf0-a707-95c09a231ea0', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-29',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 29: Jobs',
            description: 'Advanced English vocabulary and nuanced contextual usage on Jobs.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2029%20-Jobs.mp4?alt=media&token=4bb3aa97-8b23-4d1d-96e2-bd630a79b482',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2029%20-Jobs.mp4?alt=media&token=4bb3aa97-8b23-4d1d-96e2-bd630a79b482', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-30',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 30: Talking About Your Work',
            description: 'Advanced English vocabulary and nuanced contextual usage on Talking About Your Work.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2030%20-.%20Talking%20about%20your%20Work.mp4?alt=media&token=f4526da7-f050-4eed-9bec-f3a83ac79cab',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2030%20-.%20Talking%20about%20your%20Work.mp4?alt=media&token=f4526da7-f050-4eed-9bec-f3a83ac79cab', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-31',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 31: Making a Career',
            description: 'Advanced English vocabulary and nuanced contextual usage on Making a Career.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2031%20-Making%20a%20career.mp4?alt=media&token=17cca107-a1a8-408c-8bcf-4adbb4f3b2aa',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2031%20-Making%20a%20career.mp4?alt=media&token=17cca107-a1a8-408c-8bcf-4adbb4f3b2aa', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-32',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 32: Working in an Office',
            description: 'Advanced English vocabulary and nuanced contextual usage on Working in an Office.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2032%20-Working%20in%20an%20office.mp4?alt=media&token=9cd26bb0-a64c-44e8-a13a-e36e64945b22',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2032%20-Working%20in%20an%20office.mp4?alt=media&token=9cd26bb0-a64c-44e8-a13a-e36e64945b22', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-33',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 33: Running a Company',
            description: 'Advanced English vocabulary and nuanced contextual usage on Running a Company.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2033%20-Running%20a%20company.mp4?alt=media&token=355432d9-88e7-4fbc-a594-663cbc1ab0bb',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2033%20-Running%20a%20company.mp4?alt=media&token=355432d9-88e7-4fbc-a594-663cbc1ab0bb', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-34',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 34: Business and Finance',
            description: 'Advanced English vocabulary and nuanced contextual usage on Business and Finance.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2034%20-Business%20and%20finance.mp4?alt=media&token=37be9513-37b4-46e2-97fd-2a859c339c55',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2034%20-Business%20and%20finance.mp4?alt=media&token=37be9513-37b4-46e2-97fd-2a859c339c55', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-35',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 35: Competitive Sport',
            description: 'Advanced English vocabulary and nuanced contextual usage on Competitive Sport.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2035%20-Competitive%20Sport.mp4?alt=media&token=6f5d5c48-9836-42f1-ab38-17dd09200cf9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2035%20-Competitive%20Sport.mp4?alt=media&token=6f5d5c48-9836-42f1-ab38-17dd09200cf9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-36',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 36: Books and Films',
            description: 'Advanced English vocabulary and nuanced contextual usage on Books and Films.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2036%20-Books%20and%20Films.mp4?alt=media&token=729f18fa-5a9d-4f90-90ba-fea2082f18ef',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2036%20-Books%20and%20Films.mp4?alt=media&token=729f18fa-5a9d-4f90-90ba-fea2082f18ef', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-37',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 37: Special Events',
            description: 'Advanced English vocabulary and nuanced contextual usage on Special Events.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2037%20-Special%20events.mp4?alt=media&token=236589f6-effa-417e-afff-f3eedff55d0a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2037%20-Special%20events.mp4?alt=media&token=236589f6-effa-417e-afff-f3eedff55d0a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-38',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 38: Travel Bookings',
            description: 'Advanced English vocabulary and nuanced contextual usage on Travel Bookings.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2038%20-Travel%20bookings.mp4?alt=media&token=4fc794f5-e32b-47e6-8c20-38192ed1a60c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2038%20-Travel%20bookings.mp4?alt=media&token=4fc794f5-e32b-47e6-8c20-38192ed1a60c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-39',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 39: Air Travel',
            description: 'Advanced English vocabulary and nuanced contextual usage on Air Travel.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2039%20-Air%20travel.mp4?alt=media&token=6476e551-51b8-45e5-adbc-ee868011d6ae',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2039%20-Air%20travel.mp4?alt=media&token=6476e551-51b8-45e5-adbc-ee868011d6ae', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-40',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 40: Hotels and Restaurants',
            description: 'Advanced English vocabulary and nuanced contextual usage on Hotels and Restaurants.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2040%20-%20Hotels%20and%20restaurants.mp4?alt=media&token=58942318-ed47-4bbe-bddb-bb302616b762',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2040%20-%20Hotels%20and%20restaurants.mp4?alt=media&token=58942318-ed47-4bbe-bddb-bb302616b762', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-41',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 41: Sightseeing Holidays',
            description: 'Advanced English vocabulary and nuanced contextual usage on Sightseeing Holidays.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2041%20-%20Sightseeing%20Holidays.mp4?alt=media&token=968c89a9-ba91-4b44-9bab-e039795bd6c8',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2041%20-%20Sightseeing%20Holidays.mp4?alt=media&token=968c89a9-ba91-4b44-9bab-e039795bd6c8', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-42',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 42: Holidays by the Sea',
            description: 'Advanced English vocabulary and nuanced contextual usage on Holidays by the Sea.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2042%20-%20Holidays%20by%20the%20sea.mp4?alt=media&token=a6f65270-7072-46d8-961f-80b233de2b54',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2042%20-%20Holidays%20by%20the%20sea.mp4?alt=media&token=a6f65270-7072-46d8-961f-80b233de2b54', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-43',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 43: Newspapers and Television',
            description: 'Advanced English vocabulary and nuanced contextual usage on Newspapers and Television.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2043%20-Newspapers%20and%20Television.mp4?alt=media&token=59d3d545-27b5-4337-8b8e-50cdcaf478a5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2043%20-Newspapers%20and%20Television.mp4?alt=media&token=59d3d545-27b5-4337-8b8e-50cdcaf478a5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-44',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 44: Phoning and Texting',
            description: 'Advanced English vocabulary and nuanced contextual usage on Phoning and Texting.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2044%20-Phoning%20and%20texting.mp4?alt=media&token=beb8cc15-d9e0-4bca-aa04-66b4e3a9353a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2044%20-Phoning%20and%20texting.mp4?alt=media&token=beb8cc15-d9e0-4bca-aa04-66b4e3a9353a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-45',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 45: Computers',
            description: 'Advanced English vocabulary and nuanced contextual usage on Computers.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2045%20-Computers.mp4?alt=media&token=da42190b-c588-4abe-95dd-ede029ae8d25',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2045%20-Computers.mp4?alt=media&token=da42190b-c588-4abe-95dd-ede029ae8d25', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-46',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 46: Email and Internet',
            description: 'Advanced English vocabulary and nuanced contextual usage on Email and Internet.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2046%20-Email%20and%20Internet.mp4?alt=media&token=f1254e56-b043-4198-9460-07961262d7ab',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2046%20-Email%20and%20Internet.mp4?alt=media&token=f1254e56-b043-4198-9460-07961262d7ab', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-47',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 47: Crime',
            description: 'Advanced English vocabulary and nuanced contextual usage on Crime.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2047%20-%20Crime.mp4?alt=media&token=169f3509-71d9-4a70-ba5c-90d91d179341',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2047%20-%20Crime.mp4?alt=media&token=169f3509-71d9-4a70-ba5c-90d91d179341', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-48',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 48: Politics',
            description: 'Advanced English vocabulary and nuanced contextual usage on Politics.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2048%20-Politics.mp4?alt=media&token=ab280623-8ce2-421e-80bc-3057a80aec37',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2048%20-Politics.mp4?alt=media&token=ab280623-8ce2-421e-80bc-3057a80aec37', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-49',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 49: War and Violence',
            description: 'Advanced English vocabulary and nuanced contextual usage on War and Violence.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2049%20-%20War%20and%20Violence.mp4?alt=media&token=1902fc88-56ef-4720-9b46-a39587dff4fc',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2049%20-%20War%20and%20Violence.mp4?alt=media&token=1902fc88-56ef-4720-9b46-a39587dff4fc', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-viu-50',
            moduleId: 'mod-english-vocab-in-use',
            title: 'Lesson 50: Time',
            description: 'Advanced English vocabulary and nuanced contextual usage on Time.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2050%20-Time.mp4?alt=media&token=2a9ef0b4-e90b-427a-bc9f-3e3b22977eb4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2050%20-Time.mp4?alt=media&token=2a9ef0b4-e90b-427a-bc9f-3e3b22977eb4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          }
        ]
      },
      {
        id: 'mod-essential-english-vocabularies',
        title: 'Essential English Vocabularies',
        description: '27-part Essential English Vocabularies video series accompanied by official downloadable Learning Notes for C1–C2 fluency and mastery.',
        lessons: [
          {
            id: 'adv-eev-1',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 1: Essential English Vocabulary - Part 1',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 1).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2001.mp4?alt=media&token=9bf3a825-3cc2-480c-b699-127321de88c5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2001.mp4?alt=media&token=9bf3a825-3cc2-480c-b699-127321de88c5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-2',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 2: Essential English Vocabulary - Part 2',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 2).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2002.mp4?alt=media&token=1fb0fd4e-64a2-4b65-a65b-66b41ec9049d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2002.mp4?alt=media&token=1fb0fd4e-64a2-4b65-a65b-66b41ec9049d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-3',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 3: Essential English Vocabulary - Part 3',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 3).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2003.mp4?alt=media&token=930eeab1-4e61-474b-a5be-03c7bd1c3f18',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2003.mp4?alt=media&token=930eeab1-4e61-474b-a5be-03c7bd1c3f18', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-4',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 4: Essential English Vocabulary - Part 4',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 4).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2004.mp4?alt=media&token=06c306b5-68b4-4c96-a70d-40ed30a9308a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2004.mp4?alt=media&token=06c306b5-68b4-4c96-a70d-40ed30a9308a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-5',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 5: Essential English Vocabulary - Part 5',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 5).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2005.mp4?alt=media&token=de042a5c-076f-4d0d-bb41-938e30a848e2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2005.mp4?alt=media&token=de042a5c-076f-4d0d-bb41-938e30a848e2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-6',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 6: Essential English Vocabulary - Part 6',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 6).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2006.mp4?alt=media&token=a820b2da-02e8-496c-a271-35fe655371f4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2006.mp4?alt=media&token=a820b2da-02e8-496c-a271-35fe655371f4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-7',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 7: Essential English Vocabulary - Part 7',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 7).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2007.mp4?alt=media&token=8d234c61-1aa6-46a1-af72-c9f99224d70c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2007.mp4?alt=media&token=8d234c61-1aa6-46a1-af72-c9f99224d70c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-8',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 8: Essential English Vocabulary - Part 8',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 8).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2008.mp4?alt=media&token=420fd350-8e2d-4f69-9a54-79f72052e31f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2008.mp4?alt=media&token=420fd350-8e2d-4f69-9a54-79f72052e31f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-9',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 9: Essential English Vocabulary - Part 9',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 9).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2009.mp4?alt=media&token=ead3c023-d0df-4cfd-8411-b4113431fb6c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2009.mp4?alt=media&token=ead3c023-d0df-4cfd-8411-b4113431fb6c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-10',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 10: Essential English Vocabulary - Part 10',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 10).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2010.mp4?alt=media&token=74de6bd4-d062-4c4f-b79f-67f46cbbcaba',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2010.mp4?alt=media&token=74de6bd4-d062-4c4f-b79f-67f46cbbcaba', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-11',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 11: Essential English Vocabulary - Part 11',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 11).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2011.mp4?alt=media&token=a8bdbcd8-a068-48de-8a53-7dbf2507b68c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2011.mp4?alt=media&token=a8bdbcd8-a068-48de-8a53-7dbf2507b68c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-12',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 12: Essential English Vocabulary - Part 12',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 12).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2012.mp4?alt=media&token=cd7cd66b-39e6-4a5a-afec-9f9a9ed320d9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2012.mp4?alt=media&token=cd7cd66b-39e6-4a5a-afec-9f9a9ed320d9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-13',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 13: Essential English Vocabulary - Part 13',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 13).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2013.mp4?alt=media&token=73cf968c-8d32-498c-b0d5-7a8c06decdb4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2013.mp4?alt=media&token=73cf968c-8d32-498c-b0d5-7a8c06decdb4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-14',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 14: Essential English Vocabulary - Part 14',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 14).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2014.mp4?alt=media&token=3604f9f7-4145-43c7-b432-443815f59f35',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2014.mp4?alt=media&token=3604f9f7-4145-43c7-b432-443815f59f35', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-15',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 15: Essential English Vocabulary - Part 15',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 15).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2015.mp4?alt=media&token=2c4b6168-7fe0-4a54-af42-f12823122bf9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2015.mp4?alt=media&token=2c4b6168-7fe0-4a54-af42-f12823122bf9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-16',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 16: Essential English Vocabulary - Part 16',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 16).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2016.mp4?alt=media&token=80e209e4-275f-4679-a438-3c782a5f9137',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2016.mp4?alt=media&token=80e209e4-275f-4679-a438-3c782a5f9137', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-17',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 17: Essential English Vocabulary - Part 17',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 17).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2017.mp4?alt=media&token=c9385ab8-2d80-4523-aed2-7493529a9f34',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2017.mp4?alt=media&token=c9385ab8-2d80-4523-aed2-7493529a9f34', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-18',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 18: Essential English Vocabulary - Part 18',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 18).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2018.mp4?alt=media&token=e8b78bc4-647c-44cb-a890-366c2a46afee',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2018.mp4?alt=media&token=e8b78bc4-647c-44cb-a890-366c2a46afee', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-19',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 19: Essential English Vocabulary - Part 19',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 19).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2019.mp4?alt=media&token=ac2a8342-1a26-40ea-a49d-0ca34882ae56',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2019.mp4?alt=media&token=ac2a8342-1a26-40ea-a49d-0ca34882ae56', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-20',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 20: Essential English Vocabulary - Part 20',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 20).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2020.mp4?alt=media&token=b51a5e38-1546-4c9f-a30f-9d396629bd95',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2020.mp4?alt=media&token=b51a5e38-1546-4c9f-a30f-9d396629bd95', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-21',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 21: Essential English Vocabulary - Part 21',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 21).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2021.mp4?alt=media&token=71e1b38b-1243-4188-9353-b697750cf56c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2021.mp4?alt=media&token=71e1b38b-1243-4188-9353-b697750cf56c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-22',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 22: Essential English Vocabulary - Part 22',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 22).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2022.mp4?alt=media&token=1292b7a6-66dc-48a4-a970-bdafc6175f95',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2022.mp4?alt=media&token=1292b7a6-66dc-48a4-a970-bdafc6175f95', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-23',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 23: Essential English Vocabulary - Part 23',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 23).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2023.mp4?alt=media&token=bef6e658-0ce5-4ba3-89ab-0f54b173acf1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2023.mp4?alt=media&token=bef6e658-0ce5-4ba3-89ab-0f54b173acf1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-24',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 24: Essential English Vocabulary - Part 24',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 24).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2024.mp4?alt=media&token=50d40844-e224-4f18-9548-07b83274f8ce',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2024.mp4?alt=media&token=50d40844-e224-4f18-9548-07b83274f8ce', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-25',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 25: Essential English Vocabulary - Part 25',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 25).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2025.mp4?alt=media&token=4e79fe06-3bf3-4582-b5ad-503ec7ff4ab5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2025.mp4?alt=media&token=4e79fe06-3bf3-4582-b5ad-503ec7ff4ab5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-26',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 26: Essential English Vocabulary - Part 26',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 26).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2026.mp4?alt=media&token=fd65b44c-7999-4e99-b1cb-6e9a6292e51a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2026.mp4?alt=media&token=fd65b44c-7999-4e99-b1cb-6e9a6292e51a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          },
          {
            id: 'adv-eev-27',
            moduleId: 'mod-essential-english-vocabularies',
            title: 'Lesson 27: Essential English Vocabulary - Part 27',
            description: 'High-impact essential English vocabulary, collocations, and expressive precision (Part 27).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2027.mp4?alt=media&token=3c5102dd-6d8b-4796-a19c-6fec1dfe0995',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2027.mp4?alt=media&token=3c5102dd-6d8b-4796-a19c-6fec1dfe0995', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac',
            resources: [
              {
                id: 'res-adv-learning-notes',
                title: 'Essential English Vocabularies Learning Notes (DOCX)',
                url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FINTERMEDIATE%20VOCABULARIES.docx?alt=media&token=120dbcd3-aad0-4f37-b769-454a4e122a34',
                type: 'link',
                size: 'DOCX'
              }
            ]
          }
        ]
      },
      {
        id: 'mod-grammar-a1',
        title: 'Grammar A1',
        description: 'Comprehensive 82-lesson Grammar A1 mastery module covering demonstratives, core tenses, modal verbs, questions, negatives, pronouns, numbers, and essential sentence structures.',
        lessons: [
          {
            id: 'adv-ga1-1',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 1: This',
            description: 'Structured English grammar review and practical usage on This.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2001%20THIS.mp4?alt=media&token=4d78c002-7842-4606-83f1-24be50610a59',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2001%20THIS.mp4?alt=media&token=4d78c002-7842-4606-83f1-24be50610a59', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-2',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 2: This Is Not',
            description: 'Structured English grammar review and practical usage on This Is Not.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2002%20THIS%20NOT.mp4?alt=media&token=ded26e9b-91c5-436d-9c12-a3fa588c0822',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2002%20THIS%20NOT.mp4?alt=media&token=ded26e9b-91c5-436d-9c12-a3fa588c0822', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-3',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 3: Is This?',
            description: 'Structured English grammar review and practical usage on Is This?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2003%20IS%20THIS.mp4?alt=media&token=212fe68f-981c-426d-a273-6ac650fca59b',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2003%20IS%20THIS.mp4?alt=media&token=212fe68f-981c-426d-a273-6ac650fca59b', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-4',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 4: That Is Not',
            description: 'Structured English grammar review and practical usage on That Is Not.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2004%20THAT%20IS%20NOT.mp4?alt=media&token=9d6f8ede-7f2f-475d-b924-3011284c4745',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2004%20THAT%20IS%20NOT.mp4?alt=media&token=9d6f8ede-7f2f-475d-b924-3011284c4745', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-5',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 5: Is That?',
            description: 'Structured English grammar review and practical usage on Is That?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2005%20IS%20THAT.mp4?alt=media&token=1fa51735-1672-4f02-a0d2-3c5edf0f2712',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2005%20IS%20THAT.mp4?alt=media&token=1fa51735-1672-4f02-a0d2-3c5edf0f2712', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-6',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 6: These',
            description: 'Structured English grammar review and practical usage on These.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2006%20%20%20%20%20THESE.mp4?alt=media&token=4c21a200-955f-4809-89a7-850ae83429b2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2006%20%20%20%20%20THESE.mp4?alt=media&token=4c21a200-955f-4809-89a7-850ae83429b2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-7',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 7: These Are Not',
            description: 'Structured English grammar review and practical usage on These Are Not.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2007%20THESE%20ARE%20NOT.mp4?alt=media&token=10094bcc-ab08-442e-977f-2c86c9666440',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2007%20THESE%20ARE%20NOT.mp4?alt=media&token=10094bcc-ab08-442e-977f-2c86c9666440', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-8',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 8: Are These?',
            description: 'Structured English grammar review and practical usage on Are These?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2008%20%20%20%20%20ARE%20THESE.mp4?alt=media&token=15e89bbf-f997-4c8b-ba03-76a13c75447e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2008%20%20%20%20%20ARE%20THESE.mp4?alt=media&token=15e89bbf-f997-4c8b-ba03-76a13c75447e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-9',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 9: This, That, These and Those',
            description: 'Structured English grammar review and practical usage on This, That, These and Those.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2009%20%20%20%20%20%20THIS%2C%20THAT%2C%20THESE%20AND%20THOSE.mp4?alt=media&token=dd70fb9c-01fc-4ddc-bce9-01ced76e85f2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2009%20%20%20%20%20%20THIS%2C%20THAT%2C%20THESE%20AND%20THOSE.mp4?alt=media&token=dd70fb9c-01fc-4ddc-bce9-01ced76e85f2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-10',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 10: Those Are Not',
            description: 'Structured English grammar review and practical usage on Those Are Not.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2010%20THOSE%20ARE%20NOT.mp4?alt=media&token=db9545d0-13fb-4a47-925b-e9fae0357583',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2010%20THOSE%20ARE%20NOT.mp4?alt=media&token=db9545d0-13fb-4a47-925b-e9fae0357583', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-11',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 11: Family Branch',
            description: 'Structured English grammar review and practical usage on Family Branch.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2011%20FAMILY%20BRANCH.mp4?alt=media&token=ac9d0e82-7d99-44a4-bf3e-8e36b598647f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2011%20FAMILY%20BRANCH.mp4?alt=media&token=ac9d0e82-7d99-44a4-bf3e-8e36b598647f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-12',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 12: Mom & Daughter',
            description: 'Structured English grammar review and practical usage on Mom & Daughter.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20%20%20%20MOM%20%26%20DAUGHTER.mp4?alt=media&token=1a54e2bb-024e-4b82-a4db-271fff7810b9',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20%20%20%20MOM%20%26%20DAUGHTER.mp4?alt=media&token=1a54e2bb-024e-4b82-a4db-271fff7810b9', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-13',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 13: I Can - To Show Ability',
            description: 'Structured English grammar review and practical usage on I Can - To Show Ability.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20I%20CAN%20-%20TO%20SHOW%20ABILITY.mp4?alt=media&token=bc1238de-f264-4175-a09a-2ab9364bfbca',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20I%20CAN%20-%20TO%20SHOW%20ABILITY.mp4?alt=media&token=bc1238de-f264-4175-a09a-2ab9364bfbca', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-14',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 14: My Street - Signs',
            description: 'Structured English grammar review and practical usage on My Street - Signs.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20%20%20%20%20%20%20%20MY%20STREET%20-%20SIGNS.mp4?alt=media&token=54faa604-ec3b-48bb-a37e-f49d99b00014',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20%20%20%20%20%20%20%20MY%20STREET%20-%20SIGNS.mp4?alt=media&token=54faa604-ec3b-48bb-a37e-f49d99b00014', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-15',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 15: Have & Has - Possession',
            description: 'Structured English grammar review and practical usage on Have & Has - Possession.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20HAVE%20%26%20HAS%20-%20POSSESSION.mp4?alt=media&token=ecf311be-5430-41a6-af0d-e6df84bfd3e6',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20HAVE%20%26%20HAS%20-%20POSSESSION.mp4?alt=media&token=ecf311be-5430-41a6-af0d-e6df84bfd3e6', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-16',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 16: Up and Down',
            description: 'Structured English grammar review and practical usage on Up and Down.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20%20%20%20UP%20AND%20DOWN.mp4?alt=media&token=b334be5b-1347-45d0-b407-6e157462e9bc',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20%20%20%20UP%20AND%20DOWN.mp4?alt=media&token=b334be5b-1347-45d0-b407-6e157462e9bc', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-17',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 17: How Many - Quantity',
            description: 'Structured English grammar review and practical usage on How Many - Quantity.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20HOW%20MANY%20-%20QUANTITY.mp4?alt=media&token=b8fe4e44-699e-49a7-80c0-c1f0830bcdd1',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20HOW%20MANY%20-%20QUANTITY.mp4?alt=media&token=b8fe4e44-699e-49a7-80c0-c1f0830bcdd1', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-18',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 18: What Time Is It?',
            description: 'Structured English grammar review and practical usage on What Time Is It?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20%20WHAT%20TIME%20IS%20IT.mp4?alt=media&token=c78cf372-0dae-4508-8801-67fb7aba0efb',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20%20WHAT%20TIME%20IS%20IT.mp4?alt=media&token=c78cf372-0dae-4508-8801-67fb7aba0efb', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-19',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 19: How Much',
            description: 'Structured English grammar review and practical usage on How Much.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20HOW%20MUCH.mp4?alt=media&token=7d42a8ed-3818-497c-8b83-0874712bbd12',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20HOW%20MUCH.mp4?alt=media&token=7d42a8ed-3818-497c-8b83-0874712bbd12', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-20',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 20: Essential Body Parts',
            description: 'Structured English grammar review and practical usage on Essential Body Parts.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20ESSENTIAL%20BODY%20PARTS.mp4?alt=media&token=4ad9e5e2-48a0-47a5-b8b3-b0e3ec194dbd',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20ESSENTIAL%20BODY%20PARTS.mp4?alt=media&token=4ad9e5e2-48a0-47a5-b8b3-b0e3ec194dbd', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-21',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 21: My - His - Her & Others',
            description: 'Structured English grammar review and practical usage on My - His - Her & Others.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20MY%20-%20HIS%20-%20HER%20%26%20OTHERS.mp4?alt=media&token=0b10cc5e-993a-41f0-940a-5e4f94256a64',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20MY%20-%20HIS%20-%20HER%20%26%20OTHERS.mp4?alt=media&token=0b10cc5e-993a-41f0-940a-5e4f94256a64', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-22',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 22: Describing Classroom Objects',
            description: 'Structured English grammar review and practical usage on Describing Classroom Objects.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2017%20%20%20%20%20%20DESCRIBING%20CLASSROOM%20OBJECTS.mp4?alt=media&token=57bb12f1-5e89-4c4d-a7e4-ff92f8a7bd15',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2017%20%20%20%20%20%20DESCRIBING%20CLASSROOM%20OBJECTS.mp4?alt=media&token=57bb12f1-5e89-4c4d-a7e4-ff92f8a7bd15', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-23',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 23: Describing Colours',
            description: 'Structured English grammar review and practical usage on Describing Colours.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2018%20%20%20%20%20%20DESCRIBING%20COLOURS.mp4?alt=media&token=d29af3ed-724b-41d9-8a0a-f97bf5733991',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2018%20%20%20%20%20%20DESCRIBING%20COLOURS.mp4?alt=media&token=d29af3ed-724b-41d9-8a0a-f97bf5733991', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-24',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 24: Describing Clothes',
            description: 'Structured English grammar review and practical usage on Describing Clothes.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2019%20DESCRIBING%20CLOTHES.mp4?alt=media&token=e34a0b6a-4628-4809-80f9-d49c63c70dff',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2019%20DESCRIBING%20CLOTHES.mp4?alt=media&token=e34a0b6a-4628-4809-80f9-d49c63c70dff', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-25',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 25: Describing Food',
            description: 'Structured English grammar review and practical usage on Describing Food.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2020%20%20%20%20%20%20DESCRIBING%20FOOD.mp4?alt=media&token=0d73de4c-4946-409a-b47e-8b1b1d73535e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2020%20%20%20%20%20%20DESCRIBING%20FOOD.mp4?alt=media&token=0d73de4c-4946-409a-b47e-8b1b1d73535e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-26',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 26: Describing Positions',
            description: 'Structured English grammar review and practical usage on Describing Positions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2021%20%20%20%20%20%20DESCRIBING%20POSITIONS.mp4?alt=media&token=9d43cf90-5184-4d3c-8a87-1635c2bf3391',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2021%20%20%20%20%20%20DESCRIBING%20POSITIONS.mp4?alt=media&token=9d43cf90-5184-4d3c-8a87-1635c2bf3391', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-27',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 27: At School Required Items',
            description: 'Structured English grammar review and practical usage on At School Required Items.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20%20%20AT%20SCHOOL%20REQUIRE%20ITEMS.mp4?alt=media&token=a7f870ec-f64d-4b0f-998c-6bdfc6d578ab',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20%20%20AT%20SCHOOL%20REQUIRE%20ITEMS.mp4?alt=media&token=a7f870ec-f64d-4b0f-998c-6bdfc6d578ab', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-28',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 28: Single Digit Numbers 1 - 9',
            description: 'Structured English grammar review and practical usage on Single Digit Numbers 1 - 9.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20SINGLE%20DIGIT%20NUMBER%201%20-%209.mp4?alt=media&token=70e65501-5ec5-4848-acc4-8f685746fef0',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20SINGLE%20DIGIT%20NUMBER%201%20-%209.mp4?alt=media&token=70e65501-5ec5-4848-acc4-8f685746fef0', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-29',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 29: Two Digit Numbers 20 - 49',
            description: 'Structured English grammar review and practical usage on Two Digit Numbers 20 - 49.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20%20%20%20%20%20TWO%20DIGIT%20NUMBER%2020%20-%2049.mp4?alt=media&token=61fb1804-87fa-4443-90b5-8b9a9caaf069',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20%20%20%20%20%20TWO%20DIGIT%20NUMBER%2020%20-%2049.mp4?alt=media&token=61fb1804-87fa-4443-90b5-8b9a9caaf069', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-30',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 30: Don\'t Need To',
            description: 'Structured English grammar review and practical usage on Don\'t Need To.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20Don%60t%20Need%20To.mp4?alt=media&token=6a2f1757-de2d-4150-8fe4-9cf598856337',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20Don%60t%20Need%20To.mp4?alt=media&token=6a2f1757-de2d-4150-8fe4-9cf598856337', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-31',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 31: Do This vs Don\'t Do That vs Let Us Do',
            description: 'Structured English grammar review and practical usage on Do This vs Don\'t Do That vs Let Us Do.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2024%20%20%20Do%20this%20vs%20Don%60t%20do%20that%20vs%20Let%20us%20do.mp4?alt=media&token=8092ae29-5121-465d-8a80-8801f2279fdf',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2024%20%20%20Do%20this%20vs%20Don%60t%20do%20that%20vs%20Let%20us%20do.mp4?alt=media&token=8092ae29-5121-465d-8a80-8801f2279fdf', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-32',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 32: Can & Could - The Basics',
            description: 'Structured English grammar review and practical usage on Can & Could - The Basics.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20CAN%20%26%20COULD%20THE%20BASICS.mp4?alt=media&token=f03831e0-53cd-4e6f-9072-ad9daebc5bf2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20CAN%20%26%20COULD%20THE%20BASICS.mp4?alt=media&token=f03831e0-53cd-4e6f-9072-ad9daebc5bf2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-33',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 33: Daily Useful Expressions',
            description: 'Structured English grammar review and practical usage on Daily Useful Expressions.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20DAILY%20USEFUL%20EXPRESSION.mp4?alt=media&token=647aae62-07a3-4e82-9c99-e4222f1ef54a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20DAILY%20USEFUL%20EXPRESSION.mp4?alt=media&token=647aae62-07a3-4e82-9c99-e4222f1ef54a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-34',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 34: Can & Could - Beyond the Basics',
            description: 'Structured English grammar review and practical usage on Can & Could - Beyond the Basics.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2026%20%20%20CAN%20%26%20COULD%20BEYOND%20THE%20BASICS.mp4?alt=media&token=dfcb583c-b5fc-41da-a984-fb511f56d976',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2026%20%20%20CAN%20%26%20COULD%20BEYOND%20THE%20BASICS.mp4?alt=media&token=dfcb583c-b5fc-41da-a984-fb511f56d976', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-35',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 35: Conversation',
            description: 'Structured English grammar review and practical usage on Conversation.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2027%20%20%20CONVERSATION.mp4?alt=media&token=4c994398-ca22-41f1-92ec-e228fb84ea84',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2027%20%20%20CONVERSATION.mp4?alt=media&token=4c994398-ca22-41f1-92ec-e228fb84ea84', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-36',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 36: Are You Trying To?',
            description: 'Structured English grammar review and practical usage on Are You Trying To?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2028%20%20%20%20ARE%20YOU%20TRYING%20TO.mp4?alt=media&token=e86ece8f-5afd-4ffd-9684-860790a78fe8',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2028%20%20%20%20ARE%20YOU%20TRYING%20TO.mp4?alt=media&token=e86ece8f-5afd-4ffd-9684-860790a78fe8', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-37',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 37: For vs Since',
            description: 'Structured English grammar review and practical usage on For vs Since.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2029%20%20%20%20FOR%20vs%20SINCE.mp4?alt=media&token=8a375fd7-0b4b-49c9-a978-4e465f9a1350',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2029%20%20%20%20FOR%20vs%20SINCE.mp4?alt=media&token=8a375fd7-0b4b-49c9-a978-4e465f9a1350', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-38',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 38: Favourite Foods',
            description: 'Structured English grammar review and practical usage on Favourite Foods.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2030%20%20%20FAVOURITE%20FOOD%20S.mp4?alt=media&token=96f7be0a-4fab-4887-af14-af599ae76cce',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2030%20%20%20FAVOURITE%20FOOD%20S.mp4?alt=media&token=96f7be0a-4fab-4887-af14-af599ae76cce', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-39',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 39: At the Beach',
            description: 'Structured English grammar review and practical usage on At the Beach.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031%20%20AT%20THE%20BEACH.mp4?alt=media&token=6bcd5191-99ff-4afa-936a-7256b33e4199',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031%20%20AT%20THE%20BEACH.mp4?alt=media&token=6bcd5191-99ff-4afa-936a-7256b33e4199', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-40',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 40: I Don\'t Have Time To',
            description: 'Structured English grammar review and practical usage on I Don\'t Have Time To.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031I%20DON%60T%20HAVE%20TIME%20TO.mp4?alt=media&token=13c4c495-0ba4-4283-8f59-d45ea1a9153e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031I%20DON%60T%20HAVE%20TIME%20TO.mp4?alt=media&token=13c4c495-0ba4-4283-8f59-d45ea1a9153e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-41',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 41: I Have + Noun',
            description: 'Structured English grammar review and practical usage on I Have + Noun.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2032%20%20I%20HAVE%20%2B%20NOUN.mp4?alt=media&token=a4917719-9f17-4ca4-b4a5-a82d707984f2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2032%20%20I%20HAVE%20%2B%20NOUN.mp4?alt=media&token=a4917719-9f17-4ca4-b4a5-a82d707984f2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-42',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 42: Have Done',
            description: 'Structured English grammar review and practical usage on Have Done.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2033%20HAVE%20DONE.mp4?alt=media&token=2f7c51be-aae3-4778-8ca6-038df687add5',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2033%20HAVE%20DONE.mp4?alt=media&token=2f7c51be-aae3-4778-8ca6-038df687add5', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-43',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 43: I Have Just vs I Have Already',
            description: 'Structured English grammar review and practical usage on I Have Just vs I Have Already.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2034%20%20I%20HAVE%20JUST%20vs%20I%20HAVE%20ALREADY.mp4?alt=media&token=e3e9fa7c-0037-4e77-a929-e66d211ba64c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2034%20%20I%20HAVE%20JUST%20vs%20I%20HAVE%20ALREADY.mp4?alt=media&token=e3e9fa7c-0037-4e77-a929-e66d211ba64c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-44',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 44: I Didn\'t vs Did You (Past Simple Negative & Questions)',
            description: 'Structured English grammar review and practical usage on I Didn\'t vs Did You (Past Simple Negative & Questions).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2036%20%20I%20didn%60t%20vs%20Did%20you%20-%20Past%20simple%20negative%20and%20questions.mp4?alt=media&token=5b6b701b-aad8-43c1-8ae9-50522ceda99e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2036%20%20I%20didn%60t%20vs%20Did%20you%20-%20Past%20simple%20negative%20and%20questions.mp4?alt=media&token=5b6b701b-aad8-43c1-8ae9-50522ceda99e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-45',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 45: Do, Does, Did + Infinitive',
            description: 'Structured English grammar review and practical usage on Do, Does, Did + Infinitive.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2037%20%20%20%20%20DO%2C%20DOES%2C%20DID%20%2B%20INFINITIVE.mp4?alt=media&token=a61f6344-10a8-4e02-9d40-ad88552e228d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2037%20%20%20%20%20DO%2C%20DOES%2C%20DID%20%2B%20INFINITIVE.mp4?alt=media&token=a61f6344-10a8-4e02-9d40-ad88552e228d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-46',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 46: How Long Have You Been?',
            description: 'Structured English grammar review and practical usage on How Long Have You Been?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2038%20%20%20%20%20HOW%20LONG%20HAVE%20YOU%20BEEN.mp4?alt=media&token=96e8ce0e-bc50-4683-870d-b069aee0a363',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2038%20%20%20%20%20HOW%20LONG%20HAVE%20YOU%20BEEN.mp4?alt=media&token=96e8ce0e-bc50-4683-870d-b069aee0a363', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-47',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 47: Days of the Week',
            description: 'Structured English grammar review and practical usage on Days of the Week.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2039%20DAYS%20OF%20THE%20WEEK.mp4?alt=media&token=a30725f5-14c3-4f3c-b67d-43ca034c0951',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2039%20DAYS%20OF%20THE%20WEEK.mp4?alt=media&token=a30725f5-14c3-4f3c-b67d-43ca034c0951', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-48',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 48: Now & Yesterday',
            description: 'Structured English grammar review and practical usage on Now & Yesterday.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2040%20%20%20%20%20%20NOW%20%26%20YESTERDAY.mp4?alt=media&token=508b502b-0646-441c-ab78-994407ea8750',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2040%20%20%20%20%20%20NOW%20%26%20YESTERDAY.mp4?alt=media&token=508b502b-0646-441c-ab78-994407ea8750', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-49',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 49: I Used To + Verb',
            description: 'Structured English grammar review and practical usage on I Used To + Verb.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2041%20I%20%20USED%20TO%20VERB.mp4?alt=media&token=a4e67b0a-3e29-4a9c-a356-5027de72526e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2041%20I%20%20USED%20TO%20VERB.mp4?alt=media&token=a4e67b0a-3e29-4a9c-a356-5027de72526e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-50',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 50: I Am Good At',
            description: 'Structured English grammar review and practical usage on I Am Good At.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2043%20I%20AM%20GOOD%20AT.mp4?alt=media&token=a2a92026-bacc-4100-aa34-a07a2e2c3b11',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2043%20I%20AM%20GOOD%20AT.mp4?alt=media&token=a2a92026-bacc-4100-aa34-a07a2e2c3b11', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-51',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 51: I Plan To + Verb',
            description: 'Structured English grammar review and practical usage on I Plan To + Verb.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2044%20I%20PLAN%20TO%20%2B%20VERB.mp4?alt=media&token=02c55f52-3464-4d87-99d3-ef6b306e9e45',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2044%20I%20PLAN%20TO%20%2B%20VERB.mp4?alt=media&token=02c55f52-3464-4d87-99d3-ef6b306e9e45', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-52',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 52: I Was Busy',
            description: 'Structured English grammar review and practical usage on I Was Busy.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2045%20%20I%20WAS%20BUSY.mp4?alt=media&token=17dc9d1c-1c7f-49dd-82cf-8d82a0084295',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2045%20%20I%20WAS%20BUSY.mp4?alt=media&token=17dc9d1c-1c7f-49dd-82cf-8d82a0084295', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-53',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 53: I Am + Verb',
            description: 'Structured English grammar review and practical usage on I Am + Verb.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2046%20%20I%20AM%20%2B%20VERB.mp4?alt=media&token=1cb8864c-6cb0-494f-8351-b94113569806',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2046%20%20I%20AM%20%2B%20VERB.mp4?alt=media&token=1cb8864c-6cb0-494f-8351-b94113569806', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-54',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 54: Should',
            description: 'Structured English grammar review and practical usage on Should.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2047%20SHOULD.mp4?alt=media&token=65ee21a1-5d9e-46a3-84ef-aeee3db2a298',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2047%20SHOULD.mp4?alt=media&token=65ee21a1-5d9e-46a3-84ef-aeee3db2a298', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-55',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 55: I Used To',
            description: 'Structured English grammar review and practical usage on I Used To.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2048%20I%20%20USED%20TO.mp4?alt=media&token=a648a970-6df3-485b-9873-fdd0c2dcec0e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2048%20I%20%20USED%20TO.mp4?alt=media&token=a648a970-6df3-485b-9873-fdd0c2dcec0e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-56',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 56: Possessive Adjectives',
            description: 'Structured English grammar review and practical usage on Possessive Adjectives.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20%20%20%20%20POSSESSIVE%20ADJECTIVE.mp4?alt=media&token=33309c40-14eb-41a7-b028-bb3a64667679',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20%20%20%20%20POSSESSIVE%20ADJECTIVE.mp4?alt=media&token=33309c40-14eb-41a7-b028-bb3a64667679', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-57',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 57: Was vs Were - Basics',
            description: 'Structured English grammar review and practical usage on Was vs Were - Basics.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20WAS%20VS%20WERE%20BASICS.mp4?alt=media&token=6c519851-6c81-45e4-95fd-aa4d1a6e20dd',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20WAS%20VS%20WERE%20BASICS.mp4?alt=media&token=6c519851-6c81-45e4-95fd-aa4d1a6e20dd', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-58',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 58: Was vs Were + -ing',
            description: 'Structured English grammar review and practical usage on Was vs Were + -ing.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2050%20%20%20%20%20%20%20WAS%20vs%20WERE%20%2B%20ING.mp4?alt=media&token=9f4fa7d7-1978-4307-8121-d0f39fb20ea2',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2050%20%20%20%20%20%20%20WAS%20vs%20WERE%20%2B%20ING.mp4?alt=media&token=9f4fa7d7-1978-4307-8121-d0f39fb20ea2', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-59',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 59: Will vs Shall',
            description: 'Structured English grammar review and practical usage on Will vs Shall.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2051%20%20%20%20Will%20vs%20Shall.mp4?alt=media&token=83238e40-e03f-48ea-a87a-9dd1c4186737',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2051%20%20%20%20Will%20vs%20Shall.mp4?alt=media&token=83238e40-e03f-48ea-a87a-9dd1c4186737', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-60',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 60: Would You Like?',
            description: 'Structured English grammar review and practical usage on Would You Like?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2052%20Would%20You%20Like.mp4?alt=media&token=f475fa0f-5a12-4eca-9cc0-556fa0310f2c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2052%20Would%20You%20Like.mp4?alt=media&token=f475fa0f-5a12-4eca-9cc0-556fa0310f2c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-61',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 61: Would You Like & Do You Like',
            description: 'Structured English grammar review and practical usage on Would You Like & Do You Like.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2053%20Would%20You%20Like%20%26%20Do%20You%20Like.mp4?alt=media&token=865ea950-0e53-4d70-a05a-ccc0ab206607',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2053%20Would%20You%20Like%20%26%20Do%20You%20Like.mp4?alt=media&token=865ea950-0e53-4d70-a05a-ccc0ab206607', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-62',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 62: What Are You Doing Right Now?',
            description: 'Structured English grammar review and practical usage on What Are You Doing Right Now?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2054%20%20%20%20WHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW.mp4?alt=media&token=f07582cd-32a1-4e03-9e80-8a1d4a2a607e',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2054%20%20%20%20WHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW.mp4?alt=media&token=f07582cd-32a1-4e03-9e80-8a1d4a2a607e', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-63',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 63: What Are You Doing Tomorrow?',
            description: 'Structured English grammar review and practical usage on What Are You Doing Tomorrow?.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2055%20%20%20%20WHAT%20ARE%20YOU%20DOING%20TOMORROW.mp4?alt=media&token=d705b839-a087-4a7e-9fab-8b12df1b4e77',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2055%20%20%20%20WHAT%20ARE%20YOU%20DOING%20TOMORROW.mp4?alt=media&token=d705b839-a087-4a7e-9fab-8b12df1b4e77', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-64',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 64: Some & Any',
            description: 'Structured English grammar review and practical usage on Some & Any.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2056%20%20SOME%20%26%20ANY.mp4?alt=media&token=db214d18-eb55-44f1-b38a-b1114eae698b',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2056%20%20SOME%20%26%20ANY.mp4?alt=media&token=db214d18-eb55-44f1-b38a-b1114eae698b', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-65',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 65: Must & Had To',
            description: 'Structured English grammar review and practical usage on Must & Had To.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2057%20%20Must%20%26%20Had%20to.mp4?alt=media&token=033829ef-7b38-4d26-ab87-a6e6497d2377',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2057%20%20Must%20%26%20Had%20to.mp4?alt=media&token=033829ef-7b38-4d26-ab87-a6e6497d2377', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-66',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 66: Might',
            description: 'Structured English grammar review and practical usage on Might.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2058%20%20%20%20%20%20Might.mp4?alt=media&token=f80273bb-9674-44f9-9802-364b86581c4a',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2058%20%20%20%20%20%20Might.mp4?alt=media&token=f80273bb-9674-44f9-9802-364b86581c4a', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-67',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 67: Don\'t... (Present Simple Negative)',
            description: 'Structured English grammar review and practical usage on Don\'t... (Present Simple Negative).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2059%20%20%20%20%20%20don\'t...%20(present%20simple%20negative).mp4?alt=media&token=607d5227-48ae-47ea-85b2-331f542cde41',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2059%20%20%20%20%20%20don\'t...%20(present%20simple%20negative).mp4?alt=media&token=607d5227-48ae-47ea-85b2-331f542cde41', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-68',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 68: Do You... (Present Simple Questions)',
            description: 'Structured English grammar review and practical usage on Do You... (Present Simple Questions).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2060%20Do%20you%20...%20%20(present%20simple%20questions).mp4?alt=media&token=57efbfe4-a26e-48f7-b93a-7f61f8fb072d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2060%20Do%20you%20...%20%20(present%20simple%20questions).mp4?alt=media&token=57efbfe4-a26e-48f7-b93a-7f61f8fb072d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-69',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 69: Present Tense vs Present Continuous',
            description: 'Structured English grammar review and practical usage on Present Tense vs Present Continuous.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2061%20PRESENT%20TENSE%20VS%20PRESENT%20CONTINUOUS.mp4?alt=media&token=38f128c3-a037-478d-b72c-5b7744a9264c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2061%20PRESENT%20TENSE%20VS%20PRESENT%20CONTINUOUS.mp4?alt=media&token=38f128c3-a037-478d-b72c-5b7744a9264c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-70',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 70: Irregular Verbs',
            description: 'Structured English grammar review and practical usage on Irregular Verbs.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2062%20%20%20%20%20IRREGULAR%20VERBS.mp4?alt=media&token=c6b9158e-0db9-4bbc-a175-4c67d4e923e0',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2062%20%20%20%20%20IRREGULAR%20VERBS.mp4?alt=media&token=c6b9158e-0db9-4bbc-a175-4c67d4e923e0', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-71',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 71: It Is Time To',
            description: 'Structured English grammar review and practical usage on It Is Time To.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2063%20%20%20%20%20%20%20IT%20IS%20TIME%20TO.mp4?alt=media&token=8e7fe139-a46d-4e6e-aa6b-a1a932cd6b4c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2063%20%20%20%20%20%20%20IT%20IS%20TIME%20TO.mp4?alt=media&token=8e7fe139-a46d-4e6e-aa6b-a1a932cd6b4c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-72',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 72: Pronouns - Memorize Them All',
            description: 'Structured English grammar review and practical usage on Pronouns - Memorize Them All.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2064%20%20%20%20PRONOUNS%20-%20MEMORIZE%20THEM%20ALL.mp4?alt=media&token=a3158b81-5b68-4c20-8363-08c8d2fa2f1d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2064%20%20%20%20PRONOUNS%20-%20MEMORIZE%20THEM%20ALL.mp4?alt=media&token=a3158b81-5b68-4c20-8363-08c8d2fa2f1d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-73',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 73: Household Objects',
            description: 'Structured English grammar review and practical usage on Household Objects.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2065%20%20%20%20HOUSEHOLD%20OBJECTS.mp4?alt=media&token=81bac333-9fa3-487b-b295-f69bccc87aa4',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2065%20%20%20%20HOUSEHOLD%20OBJECTS.mp4?alt=media&token=81bac333-9fa3-487b-b295-f69bccc87aa4', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-74',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 74: Identity (Nationality, Occupation, Preferences & More)',
            description: 'Structured English grammar review and practical usage on Identity (Nationality, Occupation, Preferences & More).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2066%20%20%20%20%20IDENTITY%20Such%20as%20Nationality%2C%20occupation%2C%20preference%20and%20many%20more.mp4?alt=media&token=b736c773-8577-43e7-9834-e106759bed96',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2066%20%20%20%20%20IDENTITY%20Such%20as%20Nationality%2C%20occupation%2C%20preference%20and%20many%20more.mp4?alt=media&token=b736c773-8577-43e7-9834-e106759bed96', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-75',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 75: Liz and a Pot',
            description: 'Structured English grammar review and practical usage on Liz and a Pot.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2067%20%20LIZ%20AND%20A%20POT.mp4?alt=media&token=daceec64-cdc8-467c-b27d-d9264f5604ba',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2067%20%20LIZ%20AND%20A%20POT.mp4?alt=media&token=daceec64-cdc8-467c-b27d-d9264f5604ba', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-76',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 76: I Am & I Don\'t',
            description: 'Structured English grammar review and practical usage on I Am & I Don\'t.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2068%20%20i%20am%20%26%20i%20don%60t.mp4?alt=media&token=0f7130f9-77d0-423a-bc73-4aff3eb2aa0d',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2068%20%20i%20am%20%26%20i%20don%60t.mp4?alt=media&token=0f7130f9-77d0-423a-bc73-4aff3eb2aa0d', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-77',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 77: We Use Did for the Past',
            description: 'Structured English grammar review and practical usage on We Use Did for the Past.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2069%20%20%20We%20use%20Did%20for%20the%20Past.mp4?alt=media&token=c262babb-1cbf-4aeb-9dcf-8dd859e1d31f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2069%20%20%20We%20use%20Did%20for%20the%20Past.mp4?alt=media&token=c262babb-1cbf-4aeb-9dcf-8dd859e1d31f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-78',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 78: 3-Digit Numbers (Lesson 47)',
            description: 'Structured English grammar review and practical usage on 3-Digit Numbers (Lesson 47).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=6f46b9d6-dbcc-4e37-b5f9-2a5dfe196072',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=6f46b9d6-dbcc-4e37-b5f9-2a5dfe196072', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-79',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 79: Be, Have and Do in Present and Past Tense',
            description: 'Structured English grammar review and practical usage on Be, Have and Do in Present and Past Tense.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FBe%2C%20have%20and%20in%20Present%20and%20Past%20tense.mp4?alt=media&token=d683c06d-e394-4dde-b834-85680cc1a0ec',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FBe%2C%20have%20and%20in%20Present%20and%20Past%20tense.mp4?alt=media&token=d683c06d-e394-4dde-b834-85680cc1a0ec', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-80',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 80: Digit Number Words 20+ by Tens (Lesson 46)',
            description: 'Structured English grammar review and practical usage on Digit Number Words 20+ by Tens (Lesson 46).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=95afa3d8-9a57-4b42-81b6-68cd278cef95',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=95afa3d8-9a57-4b42-81b6-68cd278cef95', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-81',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 81: English Primary One (Lesson 1)',
            description: 'Structured English grammar review and practical usage on English Primary One (Lesson 1).',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FENGLISH%20PRIMARY%20ONE%20%20%20%20%20%20%20%20%20%20%20%20LESSON%201.mp4?alt=media&token=9eaf0a00-a9b0-403c-b131-e2e5bfb3b09f',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FENGLISH%20PRIMARY%20ONE%20%20%20%20%20%20%20%20%20%20%20%20LESSON%201.mp4?alt=media&token=9eaf0a00-a9b0-403c-b131-e2e5bfb3b09f', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          },
          {
            id: 'adv-ga1-82',
            moduleId: 'mod-grammar-a1',
            title: 'Lesson 82: English Alphabet A - Z',
            description: 'Structured English grammar review and practical usage on English Alphabet A - Z.',
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2000%20%20%20%20%20%20%20ENGLISH%20ALPHABET%20%20%20%20A-%20Z.mp4?alt=media&token=f9b3d414-4974-4f45-bbef-44214ee2268c',
            videoSources: [
              { label: 'Full HD 1080p', url: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2000%20%20%20%20%20%20%20ENGLISH%20ALPHABET%20%20%20%20A-%20Z.mp4?alt=media&token=f9b3d414-4974-4f45-bbef-44214ee2268c', resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2F3.png?alt=media&token=2e1b2667-d6c5-4c94-8830-09ee5efc9dac'
          }
        ]
      }
    ]
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'student-english-learner',
  name: 'Alex Chen',
  email: 'alex.chen@lafole.net',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  enrolledDate: '2026-09-01',
  learningStreakDays: 5,
  badges: [
    {
      id: 'badge-first-lesson',
      title: 'First Step Master',
      description: 'Completed your first automated video lesson tracking milestone.',
      iconName: 'PlayCircle',
      unlockedAt: '2026-09-02'
    },
    {
      id: 'badge-quiz-ace',
      title: 'Vocabulary Ace',
      description: 'Passed the Vocabularies course knowledge check with an 80%+ score.',
      iconName: 'Award',
      unlockedAt: '2026-09-04'
    },
    {
      id: 'badge-momentum',
      title: 'Consistent Learner',
      description: 'Maintained a 5-day consecutive active learning streak.',
      iconName: 'Zap',
      unlockedAt: '2026-09-06'
    }
  ]
};

export const INITIAL_COHORT_DATA: CohortStudentProgress[] = [
  {
    id: 's-1',
    name: 'Alex Chen (You)',
    email: 'alex.chen@lafole.net',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-english-beginners-a1-a2',
    progressPercent: 42,
    completedLessons: 24,
    totalLessons: 56,
    timeSpentHours: 6.5,
    averageQuizScore: 92,
    lastActive: '12 minutes ago',
    status: 'active'
  },
  {
    id: 's-2',
    name: 'Sophia Rodriguez',
    email: 'sophia.r@lafole.net',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-english-beginners-a1-a2',
    progressPercent: 100,
    completedLessons: 56,
    totalLessons: 56,
    timeSpentHours: 13.8,
    averageQuizScore: 96,
    lastActive: '1 hour ago',
    status: 'completed'
  },
  {
    id: 's-3',
    name: 'Kavita Patel',
    email: 'kavita.p@lafole.net',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-english-beginners-a1-a2',
    progressPercent: 84,
    completedLessons: 47,
    totalLessons: 56,
    timeSpentHours: 11.4,
    averageQuizScore: 88,
    lastActive: '3 hours ago',
    status: 'active'
  },
  {
    id: 's-4',
    name: 'Marcus Brody',
    email: 'm.brody@lafole.net',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-english-for-beginners',
    progressPercent: 39,
    completedLessons: 20,
    totalLessons: 51,
    timeSpentHours: 5.5,
    averageQuizScore: 75,
    lastActive: '2 days ago',
    status: 'behind'
  },
  {
    id: 's-5',
    name: 'Devon Zhao',
    email: 'dzhao@lafole.net',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    courseId: 'course-english-for-beginners',
    progressPercent: 100,
    completedLessons: 51,
    totalLessons: 51,
    timeSpentHours: 8.5,
    averageQuizScore: 100,
    lastActive: 'Yesterday',
    status: 'completed'
  }
];
