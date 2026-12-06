import { Course, CohortStudentProgress, StudentProfile } from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-english-beginners-a1-a2',
    title: 'English Grammar Course for Beginners',
    subtitle: 'Master Core Beginner English Grammar, Everyday Expressions & Sentence Structure (A1)',
    description: 'A complete foundational English grammar course designed for beginners (A1). Features 82 structured video lessons covering the English alphabet, demonstratives, pronouns, numbers, everyday descriptions, questions, negatives, modal verbs, and present & past tenses, accompanied by official course notes and study guides.',
    category: 'English for Beginners',
    level: 'Beginner',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e',
    estimatedHours: 9,
    updatedAt: '2026-12-06',
    tags: ['English Grammar Course for Beginners', 'Grammar A1', 'Beginner English', 'A1', 'Grammar', 'Tenses', 'Pronouns', 'Numbers', 'Speaking', 'ESL'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 82,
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
        id: 'mod-grammar-a1-core',
        title: 'Grammar A1',
        description: 'Complete 82-lesson beginner English grammar series covering the alphabet, demonstratives, pronouns, numbers, everyday expressions, modal verbs, and present and past tenses.',
        lessons: [
          {
            id: 'beg-gram-lesson-1',
            moduleId: 'mod-grammar-a1-core',
            title: "English Primary One",
            description: "Beginner English grammar video lesson covering English Primary One.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 449,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FENGLISH%20PRIMARY%20ONE%20%20%20%20%20%20%20%20%20%20%20%20LESSON%201.mp4?alt=media&token=9eaf0a00-a9b0-403c-b131-e2e5bfb3b09f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FENGLISH%20PRIMARY%20ONE%20%20%20%20%20%20%20%20%20%20%20%20LESSON%201.mp4?alt=media&token=9eaf0a00-a9b0-403c-b131-e2e5bfb3b09f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-2',
            moduleId: 'mod-grammar-a1-core',
            title: "English Alphabet A–Z",
            description: "Beginner English grammar video lesson covering English Alphabet A–Z.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 558,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2000%20%20%20%20%20%20%20ENGLISH%20ALPHABET%20%20%20%20A-%20Z.mp4?alt=media&token=f9b3d414-4974-4f45-bbef-44214ee2268c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2000%20%20%20%20%20%20%20ENGLISH%20ALPHABET%20%20%20%20A-%20Z.mp4?alt=media&token=f9b3d414-4974-4f45-bbef-44214ee2268c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-3',
            moduleId: 'mod-grammar-a1-core',
            title: "This Is Not",
            description: "Beginner English grammar video lesson covering This Is Not.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 321,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2002%20THIS%20NOT.mp4?alt=media&token=ded26e9b-91c5-436d-9c12-a3fa588c0822",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2002%20THIS%20NOT.mp4?alt=media&token=ded26e9b-91c5-436d-9c12-a3fa588c0822", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-4',
            moduleId: 'mod-grammar-a1-core',
            title: "Is This?",
            description: "Beginner English grammar video lesson covering Is This?.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 386,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2003%20IS%20THIS.mp4?alt=media&token=212fe68f-981c-426d-a273-6ac650fca59b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2003%20IS%20THIS.mp4?alt=media&token=212fe68f-981c-426d-a273-6ac650fca59b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-5',
            moduleId: 'mod-grammar-a1-core',
            title: "That Is Not",
            description: "Beginner English grammar video lesson covering That Is Not.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 318,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2004%20THAT%20IS%20NOT.mp4?alt=media&token=9d6f8ede-7f2f-475d-b924-3011284c4745",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2004%20THAT%20IS%20NOT.mp4?alt=media&token=9d6f8ede-7f2f-475d-b924-3011284c4745", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-6',
            moduleId: 'mod-grammar-a1-core',
            title: "Is That?",
            description: "Beginner English grammar video lesson covering Is That?.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 252,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2005%20IS%20THAT.mp4?alt=media&token=1fa51735-1672-4f02-a0d2-3c5edf0f2712",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2005%20IS%20THAT.mp4?alt=media&token=1fa51735-1672-4f02-a0d2-3c5edf0f2712", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-7',
            moduleId: 'mod-grammar-a1-core',
            title: "These",
            description: "Beginner English grammar video lesson covering These.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 431,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2006%20%20%20%20%20THESE.mp4?alt=media&token=4c21a200-955f-4809-89a7-850ae83429b2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2006%20%20%20%20%20THESE.mp4?alt=media&token=4c21a200-955f-4809-89a7-850ae83429b2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-8',
            moduleId: 'mod-grammar-a1-core',
            title: "These Are Not",
            description: "Beginner English grammar video lesson covering These Are Not.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 337,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2007%20THESE%20ARE%20NOT.mp4?alt=media&token=10094bcc-ab08-442e-977f-2c86c9666440",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2007%20THESE%20ARE%20NOT.mp4?alt=media&token=10094bcc-ab08-442e-977f-2c86c9666440", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-9',
            moduleId: 'mod-grammar-a1-core',
            title: "Are These?",
            description: "Beginner English grammar video lesson covering Are These?.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 261,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2008%20%20%20%20%20ARE%20THESE.mp4?alt=media&token=15e89bbf-f997-4c8b-ba03-76a13c75447e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2008%20%20%20%20%20ARE%20THESE.mp4?alt=media&token=15e89bbf-f997-4c8b-ba03-76a13c75447e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-10',
            moduleId: 'mod-grammar-a1-core',
            title: "This, That, These and Those",
            description: "Beginner English grammar video lesson covering This, That, These and Those.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 408,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2009%20%20%20%20%20%20THIS%2C%20THAT%2C%20THESE%20AND%20THOSE.mp4?alt=media&token=dd70fb9c-01fc-4ddc-bce9-01ced76e85f2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2009%20%20%20%20%20%20THIS%2C%20THAT%2C%20THESE%20AND%20THOSE.mp4?alt=media&token=dd70fb9c-01fc-4ddc-bce9-01ced76e85f2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-11',
            moduleId: 'mod-grammar-a1-core',
            title: "Those Are Not",
            description: "Beginner English grammar video lesson covering Those Are Not.",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 126,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2010%20THOSE%20ARE%20NOT.mp4?alt=media&token=db9545d0-13fb-4a47-925b-e9fae0357583",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2010%20THOSE%20ARE%20NOT.mp4?alt=media&token=db9545d0-13fb-4a47-925b-e9fae0357583", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-12',
            moduleId: 'mod-grammar-a1-core',
            title: "Family Branch",
            description: "Beginner English grammar video lesson covering Family Branch.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 452,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2011%20FAMILY%20BRANCH.mp4?alt=media&token=ac9d0e82-7d99-44a4-bf3e-8e36b598647f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2011%20FAMILY%20BRANCH.mp4?alt=media&token=ac9d0e82-7d99-44a4-bf3e-8e36b598647f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-13',
            moduleId: 'mod-grammar-a1-core',
            title: "Mom & Daughter",
            description: "Beginner English grammar video lesson covering Mom & Daughter.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 273,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20%20%20%20MOM%20%26%20DAUGHTER.mp4?alt=media&token=1a54e2bb-024e-4b82-a4db-271fff7810b9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20%20%20%20MOM%20%26%20DAUGHTER.mp4?alt=media&token=1a54e2bb-024e-4b82-a4db-271fff7810b9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-14',
            moduleId: 'mod-grammar-a1-core',
            title: "I Can – To Show Ability",
            description: "Beginner English grammar video lesson covering I Can – To Show Ability.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 232,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20I%20CAN%20-%20TO%20SHOW%20ABILITY.mp4?alt=media&token=bc1238de-f264-4175-a09a-2ab9364bfbca",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2012%20I%20CAN%20-%20TO%20SHOW%20ABILITY.mp4?alt=media&token=bc1238de-f264-4175-a09a-2ab9364bfbca", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-15',
            moduleId: 'mod-grammar-a1-core',
            title: "My Street – Signs",
            description: "Beginner English grammar video lesson covering My Street – Signs.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 324,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20%20%20%20%20%20%20%20MY%20STREET%20-%20SIGNS.mp4?alt=media&token=54faa604-ec3b-48bb-a37e-f49d99b00014",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20%20%20%20%20%20%20%20MY%20STREET%20-%20SIGNS.mp4?alt=media&token=54faa604-ec3b-48bb-a37e-f49d99b00014", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-16',
            moduleId: 'mod-grammar-a1-core',
            title: "Have & Has – Possession",
            description: "Beginner English grammar video lesson covering Have & Has – Possession.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 256,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20HAVE%20%26%20HAS%20-%20POSSESSION.mp4?alt=media&token=ecf311be-5430-41a6-af0d-e6df84bfd3e6",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2013%20HAVE%20%26%20HAS%20-%20POSSESSION.mp4?alt=media&token=ecf311be-5430-41a6-af0d-e6df84bfd3e6", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-17',
            moduleId: 'mod-grammar-a1-core',
            title: "Up and Down",
            description: "Beginner English grammar video lesson covering Up and Down.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 320,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20%20%20%20UP%20AND%20DOWN.mp4?alt=media&token=b334be5b-1347-45d0-b407-6e157462e9bc",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20%20%20%20UP%20AND%20DOWN.mp4?alt=media&token=b334be5b-1347-45d0-b407-6e157462e9bc", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-18',
            moduleId: 'mod-grammar-a1-core',
            title: "How Many – Quantity",
            description: "Beginner English grammar video lesson covering How Many – Quantity.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 523,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20HOW%20MANY%20-%20QUANTITY.mp4?alt=media&token=b8fe4e44-699e-49a7-80c0-c1f0830bcdd1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2014%20HOW%20MANY%20-%20QUANTITY.mp4?alt=media&token=b8fe4e44-699e-49a7-80c0-c1f0830bcdd1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-19',
            moduleId: 'mod-grammar-a1-core',
            title: "What Time Is It?",
            description: "Beginner English grammar video lesson covering What Time Is It?.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 284,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20%20WHAT%20TIME%20IS%20IT.mp4?alt=media&token=c78cf372-0dae-4508-8801-67fb7aba0efb",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20%20WHAT%20TIME%20IS%20IT.mp4?alt=media&token=c78cf372-0dae-4508-8801-67fb7aba0efb", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-20',
            moduleId: 'mod-grammar-a1-core',
            title: "How Much?",
            description: "Beginner English grammar video lesson covering How Much?.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 351,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20HOW%20MUCH.mp4?alt=media&token=7d42a8ed-3818-497c-8b83-0874712bbd12",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2015%20%20%20%20%20HOW%20MUCH.mp4?alt=media&token=7d42a8ed-3818-497c-8b83-0874712bbd12", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-21',
            moduleId: 'mod-grammar-a1-core',
            title: "Essential Body Parts",
            description: "Beginner English grammar video lesson covering Essential Body Parts.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 332,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20ESSENTIAL%20BODY%20PARTS.mp4?alt=media&token=4ad9e5e2-48a0-47a5-b8b3-b0e3ec194dbd",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20ESSENTIAL%20BODY%20PARTS.mp4?alt=media&token=4ad9e5e2-48a0-47a5-b8b3-b0e3ec194dbd", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-22',
            moduleId: 'mod-grammar-a1-core',
            title: "My, His, Her & Others",
            description: "Beginner English grammar video lesson covering My, His, Her & Others.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 388,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20MY%20-%20HIS%20-%20HER%20%26%20OTHERS.mp4?alt=media&token=0b10cc5e-993a-41f0-940a-5e4f94256a64",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2016%20%20%20%20%20MY%20-%20HIS%20-%20HER%20%26%20OTHERS.mp4?alt=media&token=0b10cc5e-993a-41f0-940a-5e4f94256a64", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-23',
            moduleId: 'mod-grammar-a1-core',
            title: "Describing Classroom Objects",
            description: "Beginner English grammar video lesson covering Describing Classroom Objects.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 471,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2017%20%20%20%20%20%20DESCRIBING%20CLASSROOM%20OBJECTS.mp4?alt=media&token=57bb12f1-5e89-4c4d-a7e4-ff92f8a7bd15",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2017%20%20%20%20%20%20DESCRIBING%20CLASSROOM%20OBJECTS.mp4?alt=media&token=57bb12f1-5e89-4c4d-a7e4-ff92f8a7bd15", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-24',
            moduleId: 'mod-grammar-a1-core',
            title: "Describing Colours",
            description: "Beginner English grammar video lesson covering Describing Colours.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 318,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2018%20%20%20%20%20%20DESCRIBING%20COLOURS.mp4?alt=media&token=d29af3ed-724b-41d9-8a0a-f97bf5733991",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2018%20%20%20%20%20%20DESCRIBING%20COLOURS.mp4?alt=media&token=d29af3ed-724b-41d9-8a0a-f97bf5733991", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-25',
            moduleId: 'mod-grammar-a1-core',
            title: "Describing Clothes",
            description: "Beginner English grammar video lesson covering Describing Clothes.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 305,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2019%20DESCRIBING%20CLOTHES.mp4?alt=media&token=e34a0b6a-4628-4809-80f9-d49c63c70dff",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2019%20DESCRIBING%20CLOTHES.mp4?alt=media&token=e34a0b6a-4628-4809-80f9-d49c63c70dff", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-26',
            moduleId: 'mod-grammar-a1-core',
            title: "Describing Food",
            description: "Beginner English grammar video lesson covering Describing Food.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 193,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2020%20%20%20%20%20%20DESCRIBING%20FOOD.mp4?alt=media&token=0d73de4c-4946-409a-b47e-8b1b1d73535e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2020%20%20%20%20%20%20DESCRIBING%20FOOD.mp4?alt=media&token=0d73de4c-4946-409a-b47e-8b1b1d73535e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-27',
            moduleId: 'mod-grammar-a1-core',
            title: "Describing Positions",
            description: "Beginner English grammar video lesson covering Describing Positions.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 262,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2021%20%20%20%20%20%20DESCRIBING%20POSITIONS.mp4?alt=media&token=9d43cf90-5184-4d3c-8a87-1635c2bf3391",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2021%20%20%20%20%20%20DESCRIBING%20POSITIONS.mp4?alt=media&token=9d43cf90-5184-4d3c-8a87-1635c2bf3391", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-28',
            moduleId: 'mod-grammar-a1-core',
            title: "At School – Required Items",
            description: "Beginner English grammar video lesson covering At School – Required Items.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 348,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20%20%20AT%20SCHOOL%20REQUIRE%20ITEMS.mp4?alt=media&token=a7f870ec-f64d-4b0f-998c-6bdfc6d578ab",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20%20%20AT%20SCHOOL%20REQUIRE%20ITEMS.mp4?alt=media&token=a7f870ec-f64d-4b0f-998c-6bdfc6d578ab", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-29',
            moduleId: 'mod-grammar-a1-core',
            title: "Single Digit Numbers 1–9",
            description: "Beginner English grammar video lesson covering Single Digit Numbers 1–9.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 271,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20SINGLE%20DIGIT%20NUMBER%201%20-%209.mp4?alt=media&token=70e65501-5ec5-4848-acc4-8f685746fef0",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2022%20%20%20%20SINGLE%20DIGIT%20NUMBER%201%20-%209.mp4?alt=media&token=70e65501-5ec5-4848-acc4-8f685746fef0", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-30',
            moduleId: 'mod-grammar-a1-core',
            title: "Two Digit Numbers 20–49",
            description: "Beginner English grammar video lesson covering Two Digit Numbers 20–49.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 442,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20%20%20%20%20%20TWO%20DIGIT%20NUMBER%2020%20-%2049.mp4?alt=media&token=61fb1804-87fa-4443-90b5-8b9a9caaf069",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20%20%20%20%20%20TWO%20DIGIT%20NUMBER%2020%20-%2049.mp4?alt=media&token=61fb1804-87fa-4443-90b5-8b9a9caaf069", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-31',
            moduleId: 'mod-grammar-a1-core',
            title: "Don't Need To",
            description: "Beginner English grammar video lesson covering Don't Need To.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 267,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20Don%60t%20Need%20To.mp4?alt=media&token=6a2f1757-de2d-4150-8fe4-9cf598856337",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2023%20%20Don%60t%20Need%20To.mp4?alt=media&token=6a2f1757-de2d-4150-8fe4-9cf598856337", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-32',
            moduleId: 'mod-grammar-a1-core',
            title: "Do This vs Don't Do That vs Let Us Do",
            description: "Beginner English grammar video lesson covering Do This vs Don't Do That vs Let Us Do.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 410,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2024%20%20%20Do%20this%20vs%20Don%60t%20do%20that%20vs%20Let%20us%20do.mp4?alt=media&token=8092ae29-5121-465d-8a80-8801f2279fdf",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2024%20%20%20Do%20this%20vs%20Don%60t%20do%20that%20vs%20Let%20us%20do.mp4?alt=media&token=8092ae29-5121-465d-8a80-8801f2279fdf", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-33',
            moduleId: 'mod-grammar-a1-core',
            title: "Can & Could – The Basics",
            description: "Beginner English grammar video lesson covering Can & Could – The Basics.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 369,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20CAN%20%26%20COULD%20THE%20BASICS.mp4?alt=media&token=f03831e0-53cd-4e6f-9072-ad9daebc5bf2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20CAN%20%26%20COULD%20THE%20BASICS.mp4?alt=media&token=f03831e0-53cd-4e6f-9072-ad9daebc5bf2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-34',
            moduleId: 'mod-grammar-a1-core',
            title: "Daily Useful Expressions",
            description: "Beginner English grammar video lesson covering Daily Useful Expressions.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 344,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20DAILY%20USEFUL%20EXPRESSION.mp4?alt=media&token=647aae62-07a3-4e82-9c99-e4222f1ef54a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2025%20%20%20DAILY%20USEFUL%20EXPRESSION.mp4?alt=media&token=647aae62-07a3-4e82-9c99-e4222f1ef54a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-35',
            moduleId: 'mod-grammar-a1-core',
            title: "Can & Could – Beyond the Basics",
            description: "Beginner English grammar video lesson covering Can & Could – Beyond the Basics.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 413,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2026%20%20%20CAN%20%26%20COULD%20BEYOND%20THE%20BASICS.mp4?alt=media&token=dfcb583c-b5fc-41da-a984-fb511f56d976",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2026%20%20%20CAN%20%26%20COULD%20BEYOND%20THE%20BASICS.mp4?alt=media&token=dfcb583c-b5fc-41da-a984-fb511f56d976", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-36',
            moduleId: 'mod-grammar-a1-core',
            title: "Conversation",
            description: "Beginner English grammar video lesson covering Conversation.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 369,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2027%20%20%20CONVERSATION.mp4?alt=media&token=4c994398-ca22-41f1-92ec-e228fb84ea84",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2027%20%20%20CONVERSATION.mp4?alt=media&token=4c994398-ca22-41f1-92ec-e228fb84ea84", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-37',
            moduleId: 'mod-grammar-a1-core',
            title: "Are You Trying To?",
            description: "Beginner English grammar video lesson covering Are You Trying To?.",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 617,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2028%20%20%20%20ARE%20YOU%20TRYING%20TO.mp4?alt=media&token=e86ece8f-5afd-4ffd-9684-860790a78fe8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2028%20%20%20%20ARE%20YOU%20TRYING%20TO.mp4?alt=media&token=e86ece8f-5afd-4ffd-9684-860790a78fe8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-38',
            moduleId: 'mod-grammar-a1-core',
            title: "For vs Since",
            description: "Beginner English grammar video lesson covering For vs Since.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 439,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2029%20%20%20%20FOR%20vs%20SINCE.mp4?alt=media&token=8a375fd7-0b4b-49c9-a978-4e465f9a1350",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2029%20%20%20%20FOR%20vs%20SINCE.mp4?alt=media&token=8a375fd7-0b4b-49c9-a978-4e465f9a1350", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-39',
            moduleId: 'mod-grammar-a1-core',
            title: "Favourite Foods",
            description: "Beginner English grammar video lesson covering Favourite Foods.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 266,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2030%20%20%20FAVOURITE%20FOOD%20S.mp4?alt=media&token=96f7be0a-4fab-4887-af14-af599ae76cce",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2030%20%20%20FAVOURITE%20FOOD%20S.mp4?alt=media&token=96f7be0a-4fab-4887-af14-af599ae76cce", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-40',
            moduleId: 'mod-grammar-a1-core',
            title: "At the Beach",
            description: "Beginner English grammar video lesson covering At the Beach.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 282,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031%20%20AT%20THE%20BEACH.mp4?alt=media&token=6bcd5191-99ff-4afa-936a-7256b33e4199",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031%20%20AT%20THE%20BEACH.mp4?alt=media&token=6bcd5191-99ff-4afa-936a-7256b33e4199", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-41',
            moduleId: 'mod-grammar-a1-core',
            title: "I Don't Have Time To",
            description: "Beginner English grammar video lesson covering I Don't Have Time To.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 522,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031I%20DON%60T%20HAVE%20TIME%20TO.mp4?alt=media&token=13c4c495-0ba4-4283-8f59-d45ea1a9153e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2031I%20DON%60T%20HAVE%20TIME%20TO.mp4?alt=media&token=13c4c495-0ba4-4283-8f59-d45ea1a9153e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-42',
            moduleId: 'mod-grammar-a1-core',
            title: "I Have + Noun",
            description: "Beginner English grammar video lesson covering I Have + Noun.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 500,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2032%20%20I%20HAVE%20%2B%20NOUN.mp4?alt=media&token=a4917719-9f17-4ca4-b4a5-a82d707984f2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2032%20%20I%20HAVE%20%2B%20NOUN.mp4?alt=media&token=a4917719-9f17-4ca4-b4a5-a82d707984f2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-43',
            moduleId: 'mod-grammar-a1-core',
            title: "Have Done",
            description: "Beginner English grammar video lesson covering Have Done.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 433,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2033%20HAVE%20DONE.mp4?alt=media&token=2f7c51be-aae3-4778-8ca6-038df687add5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2033%20HAVE%20DONE.mp4?alt=media&token=2f7c51be-aae3-4778-8ca6-038df687add5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-44',
            moduleId: 'mod-grammar-a1-core',
            title: "I Have Just vs I Have Already",
            description: "Beginner English grammar video lesson covering I Have Just vs I Have Already.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 332,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2034%20%20I%20HAVE%20JUST%20vs%20I%20HAVE%20ALREADY.mp4?alt=media&token=e3e9fa7c-0037-4e77-a929-e66d211ba64c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2034%20%20I%20HAVE%20JUST%20vs%20I%20HAVE%20ALREADY.mp4?alt=media&token=e3e9fa7c-0037-4e77-a929-e66d211ba64c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-45',
            moduleId: 'mod-grammar-a1-core',
            title: "Have You Ever?",
            description: "Beginner English grammar video lesson covering Have You Ever?.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 351,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2035%20%20%20%20HAVE%20YOU%20EVER.mp4?alt=media&token=eb452a65-02fe-42d6-be7f-dcf8188f9b89",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2035%20%20%20%20HAVE%20YOU%20EVER.mp4?alt=media&token=eb452a65-02fe-42d6-be7f-dcf8188f9b89", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-46',
            moduleId: 'mod-grammar-a1-core',
            title: "I Didn't vs Did You – Past Simple Negative and Questions",
            description: "Beginner English grammar video lesson covering I Didn't vs Did You – Past Simple Negative and Questions.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 468,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2036%20%20I%20didn%60t%20vs%20Did%20you%20-%20Past%20simple%20negative%20and%20questions.mp4?alt=media&token=5b6b701b-aad8-43c1-8ae9-50522ceda99e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2036%20%20I%20didn%60t%20vs%20Did%20you%20-%20Past%20simple%20negative%20and%20questions.mp4?alt=media&token=5b6b701b-aad8-43c1-8ae9-50522ceda99e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-47',
            moduleId: 'mod-grammar-a1-core',
            title: "Do, Does, Did + Infinitive",
            description: "Beginner English grammar video lesson covering Do, Does, Did + Infinitive.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 468,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2037%20%20%20%20%20DO%2C%20DOES%2C%20DID%20%2B%20INFINITIVE.mp4?alt=media&token=a61f6344-10a8-4e02-9d40-ad88552e228d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2037%20%20%20%20%20DO%2C%20DOES%2C%20DID%20%2B%20INFINITIVE.mp4?alt=media&token=a61f6344-10a8-4e02-9d40-ad88552e228d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-48',
            moduleId: 'mod-grammar-a1-core',
            title: "How Long Have You Been?",
            description: "Beginner English grammar video lesson covering How Long Have You Been?.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 326,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2038%20%20%20%20%20HOW%20LONG%20HAVE%20YOU%20BEEN.mp4?alt=media&token=96e8ce0e-bc50-4683-870d-b069aee0a363",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2038%20%20%20%20%20HOW%20LONG%20HAVE%20YOU%20BEEN.mp4?alt=media&token=96e8ce0e-bc50-4683-870d-b069aee0a363", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-49',
            moduleId: 'mod-grammar-a1-core',
            title: "Days of the Week",
            description: "Beginner English grammar video lesson covering Days of the Week.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 432,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2039%20DAYS%20OF%20THE%20WEEK.mp4?alt=media&token=a30725f5-14c3-4f3c-b67d-43ca034c0951",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2039%20DAYS%20OF%20THE%20WEEK.mp4?alt=media&token=a30725f5-14c3-4f3c-b67d-43ca034c0951", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-50',
            moduleId: 'mod-grammar-a1-core',
            title: "Now & Yesterday",
            description: "Beginner English grammar video lesson covering Now & Yesterday.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 242,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2040%20%20%20%20%20%20NOW%20%26%20YESTERDAY.mp4?alt=media&token=508b502b-0646-441c-ab78-994407ea8750",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2040%20%20%20%20%20%20NOW%20%26%20YESTERDAY.mp4?alt=media&token=508b502b-0646-441c-ab78-994407ea8750", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-51',
            moduleId: 'mod-grammar-a1-core',
            title: "I Used To + Verb",
            description: "Beginner English grammar video lesson covering I Used To + Verb.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 296,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2041%20I%20%20USED%20TO%20VERB.mp4?alt=media&token=a4e67b0a-3e29-4a9c-a356-5027de72526e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2041%20I%20%20USED%20TO%20VERB.mp4?alt=media&token=a4e67b0a-3e29-4a9c-a356-5027de72526e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-52',
            moduleId: 'mod-grammar-a1-core',
            title: "I Am Good At",
            description: "Beginner English grammar video lesson covering I Am Good At.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 534,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2043%20I%20AM%20GOOD%20AT.mp4?alt=media&token=a2a92026-bacc-4100-aa34-a07a2e2c3b11",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2043%20I%20AM%20GOOD%20AT.mp4?alt=media&token=a2a92026-bacc-4100-aa34-a07a2e2c3b11", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-53',
            moduleId: 'mod-grammar-a1-core',
            title: "I Plan To + Verb",
            description: "Beginner English grammar video lesson covering I Plan To + Verb.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 369,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2044%20I%20PLAN%20TO%20%2B%20VERB.mp4?alt=media&token=02c55f52-3464-4d87-99d3-ef6b306e9e45",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2044%20I%20PLAN%20TO%20%2B%20VERB.mp4?alt=media&token=02c55f52-3464-4d87-99d3-ef6b306e9e45", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-54',
            moduleId: 'mod-grammar-a1-core',
            title: "I Was Busy",
            description: "Beginner English grammar video lesson covering I Was Busy.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 464,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2045%20%20I%20WAS%20BUSY.mp4?alt=media&token=17dc9d1c-1c7f-49dd-82cf-8d82a0084295",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2045%20%20I%20WAS%20BUSY.mp4?alt=media&token=17dc9d1c-1c7f-49dd-82cf-8d82a0084295", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-55',
            moduleId: 'mod-grammar-a1-core',
            title: "I Am + Verb",
            description: "Beginner English grammar video lesson covering I Am + Verb.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 435,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2046%20%20I%20AM%20%2B%20VERB.mp4?alt=media&token=1cb8864c-6cb0-494f-8351-b94113569806",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2046%20%20I%20AM%20%2B%20VERB.mp4?alt=media&token=1cb8864c-6cb0-494f-8351-b94113569806", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-56',
            moduleId: 'mod-grammar-a1-core',
            title: "Should",
            description: "Beginner English grammar video lesson covering Should.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 326,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2047%20SHOULD.mp4?alt=media&token=65ee21a1-5d9e-46a3-84ef-aeee3db2a298",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2047%20SHOULD.mp4?alt=media&token=65ee21a1-5d9e-46a3-84ef-aeee3db2a298", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-57',
            moduleId: 'mod-grammar-a1-core',
            title: "I Used To",
            description: "Beginner English grammar video lesson covering I Used To.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 383,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2048%20I%20%20USED%20TO.mp4?alt=media&token=a648a970-6df3-485b-9873-fdd0c2dcec0e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2048%20I%20%20USED%20TO.mp4?alt=media&token=a648a970-6df3-485b-9873-fdd0c2dcec0e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-58',
            moduleId: 'mod-grammar-a1-core',
            title: "Possessive Adjectives",
            description: "Beginner English grammar video lesson covering Possessive Adjectives.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 441,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20%20%20%20%20POSSESSIVE%20ADJECTIVE.mp4?alt=media&token=33309c40-14eb-41a7-b028-bb3a64667679",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20%20%20%20%20POSSESSIVE%20ADJECTIVE.mp4?alt=media&token=33309c40-14eb-41a7-b028-bb3a64667679", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-59',
            moduleId: 'mod-grammar-a1-core',
            title: "Was vs Were – Basics",
            description: "Beginner English grammar video lesson covering Was vs Were – Basics.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 519,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20WAS%20VS%20WERE%20BASICS.mp4?alt=media&token=6c519851-6c81-45e4-95fd-aa4d1a6e20dd",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2049%20%20WAS%20VS%20WERE%20BASICS.mp4?alt=media&token=6c519851-6c81-45e4-95fd-aa4d1a6e20dd", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-60',
            moduleId: 'mod-grammar-a1-core',
            title: "Was vs Were + -ing",
            description: "Beginner English grammar video lesson covering Was vs Were + -ing.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 506,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2050%20%20%20%20%20%20%20WAS%20vs%20WERE%20%2B%20ING.mp4?alt=media&token=9f4fa7d7-1978-4307-8121-d0f39fb20ea2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2050%20%20%20%20%20%20%20WAS%20vs%20WERE%20%2B%20ING.mp4?alt=media&token=9f4fa7d7-1978-4307-8121-d0f39fb20ea2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-61',
            moduleId: 'mod-grammar-a1-core',
            title: "Will vs Shall",
            description: "Beginner English grammar video lesson covering Will vs Shall.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 321,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2051%20%20%20%20Will%20vs%20Shall.mp4?alt=media&token=83238e40-e03f-48ea-a87a-9dd1c4186737",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2051%20%20%20%20Will%20vs%20Shall.mp4?alt=media&token=83238e40-e03f-48ea-a87a-9dd1c4186737", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-62',
            moduleId: 'mod-grammar-a1-core',
            title: "Would You Like?",
            description: "Beginner English grammar video lesson covering Would You Like?.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 313,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2052%20Would%20You%20Like.mp4?alt=media&token=f475fa0f-5a12-4eca-9cc0-556fa0310f2c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2052%20Would%20You%20Like.mp4?alt=media&token=f475fa0f-5a12-4eca-9cc0-556fa0310f2c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-63',
            moduleId: 'mod-grammar-a1-core',
            title: "Would You Like & Do You Like",
            description: "Beginner English grammar video lesson covering Would You Like & Do You Like.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 378,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2053%20Would%20You%20Like%20%26%20Do%20You%20Like.mp4?alt=media&token=865ea950-0e53-4d70-a05a-ccc0ab206607",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2053%20Would%20You%20Like%20%26%20Do%20You%20Like.mp4?alt=media&token=865ea950-0e53-4d70-a05a-ccc0ab206607", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-64',
            moduleId: 'mod-grammar-a1-core',
            title: "What Are You Doing Right Now?",
            description: "Beginner English grammar video lesson covering What Are You Doing Right Now?.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 374,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2054%20%20%20%20WHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW.mp4?alt=media&token=f07582cd-32a1-4e03-9e80-8a1d4a2a607e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2054%20%20%20%20WHAT%20ARE%20YOU%20DOING%20RIGHT%20NOW.mp4?alt=media&token=f07582cd-32a1-4e03-9e80-8a1d4a2a607e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-65',
            moduleId: 'mod-grammar-a1-core',
            title: "What Are You Doing Tomorrow?",
            description: "Beginner English grammar video lesson covering What Are You Doing Tomorrow?.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 392,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2055%20%20%20%20WHAT%20ARE%20YOU%20DOING%20TOMORROW.mp4?alt=media&token=d705b839-a087-4a7e-9fab-8b12df1b4e77",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2055%20%20%20%20WHAT%20ARE%20YOU%20DOING%20TOMORROW.mp4?alt=media&token=d705b839-a087-4a7e-9fab-8b12df1b4e77", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-66',
            moduleId: 'mod-grammar-a1-core',
            title: "Some & Any",
            description: "Beginner English grammar video lesson covering Some & Any.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 304,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2056%20%20SOME%20%26%20ANY.mp4?alt=media&token=db214d18-eb55-44f1-b38a-b1114eae698b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2056%20%20SOME%20%26%20ANY.mp4?alt=media&token=db214d18-eb55-44f1-b38a-b1114eae698b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-67',
            moduleId: 'mod-grammar-a1-core',
            title: "Must & Had To",
            description: "Beginner English grammar video lesson covering Must & Had To.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 392,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2057%20%20Must%20%26%20Had%20to.mp4?alt=media&token=033829ef-7b38-4d26-ab87-a6e6497d2377",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2057%20%20Must%20%26%20Had%20to.mp4?alt=media&token=033829ef-7b38-4d26-ab87-a6e6497d2377", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-68',
            moduleId: 'mod-grammar-a1-core',
            title: "Might",
            description: "Beginner English grammar video lesson covering Might.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 338,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2058%20%20%20%20%20%20Might.mp4?alt=media&token=f80273bb-9674-44f9-9802-364b86581c4a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2058%20%20%20%20%20%20Might.mp4?alt=media&token=f80273bb-9674-44f9-9802-364b86581c4a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-69',
            moduleId: 'mod-grammar-a1-core',
            title: "Don't... (Present Simple Negative)",
            description: "Beginner English grammar video lesson covering Don't... (Present Simple Negative).",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 720,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2059%20%20%20%20%20%20don't...%20(present%20simple%20negative).mp4?alt=media&token=607d5227-48ae-47ea-85b2-331f542cde41",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2059%20%20%20%20%20%20don't...%20(present%20simple%20negative).mp4?alt=media&token=607d5227-48ae-47ea-85b2-331f542cde41", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-70',
            moduleId: 'mod-grammar-a1-core',
            title: "Do You...? (Present Simple Questions)",
            description: "Beginner English grammar video lesson covering Do You...? (Present Simple Questions).",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 501,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2060%20Do%20you%20...%20%20(present%20simple%20questions).mp4?alt=media&token=57efbfe4-a26e-48f7-b93a-7f61f8fb072d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2060%20Do%20you%20...%20%20(present%20simple%20questions).mp4?alt=media&token=57efbfe4-a26e-48f7-b93a-7f61f8fb072d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-71',
            moduleId: 'mod-grammar-a1-core',
            title: "Present Tense vs Present Continuous",
            description: "Beginner English grammar video lesson covering Present Tense vs Present Continuous.",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 574,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2061%20PRESENT%20TENSE%20VS%20PRESENT%20CONTINUOUS.mp4?alt=media&token=38f128c3-a037-478d-b72c-5b7744a9264c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2061%20PRESENT%20TENSE%20VS%20PRESENT%20CONTINUOUS.mp4?alt=media&token=38f128c3-a037-478d-b72c-5b7744a9264c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-72',
            moduleId: 'mod-grammar-a1-core',
            title: "Irregular Verbs",
            description: "Beginner English grammar video lesson covering Irregular Verbs.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 466,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2062%20%20%20%20%20IRREGULAR%20VERBS.mp4?alt=media&token=c6b9158e-0db9-4bbc-a175-4c67d4e923e0",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2062%20%20%20%20%20IRREGULAR%20VERBS.mp4?alt=media&token=c6b9158e-0db9-4bbc-a175-4c67d4e923e0", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-73',
            moduleId: 'mod-grammar-a1-core',
            title: "It Is Time To",
            description: "Beginner English grammar video lesson covering It Is Time To.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 438,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2063%20%20%20%20%20%20%20IT%20IS%20TIME%20TO.mp4?alt=media&token=8e7fe139-a46d-4e6e-aa6b-a1a932cd6b4c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2063%20%20%20%20%20%20%20IT%20IS%20TIME%20TO.mp4?alt=media&token=8e7fe139-a46d-4e6e-aa6b-a1a932cd6b4c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-74',
            moduleId: 'mod-grammar-a1-core',
            title: "Pronouns – Memorize Them All",
            description: "Beginner English grammar video lesson covering Pronouns – Memorize Them All.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 510,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2064%20%20%20%20PRONOUNS%20-%20MEMORIZE%20THEM%20ALL.mp4?alt=media&token=a3158b81-5b68-4c20-8363-08c8d2fa2f1d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2064%20%20%20%20PRONOUNS%20-%20MEMORIZE%20THEM%20ALL.mp4?alt=media&token=a3158b81-5b68-4c20-8363-08c8d2fa2f1d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-75',
            moduleId: 'mod-grammar-a1-core',
            title: "Household Objects",
            description: "Beginner English grammar video lesson covering Household Objects.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 217,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2065%20%20%20%20HOUSEHOLD%20OBJECTS.mp4?alt=media&token=81bac333-9fa3-487b-b295-f69bccc87aa4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2065%20%20%20%20HOUSEHOLD%20OBJECTS.mp4?alt=media&token=81bac333-9fa3-487b-b295-f69bccc87aa4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-76',
            moduleId: 'mod-grammar-a1-core',
            title: "Identity: Nationality, Occupation, Preference & More",
            description: "Beginner English grammar video lesson covering Identity: Nationality, Occupation, Preference & More.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 477,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2066%20%20%20%20%20IDENTITY%20Such%20as%20Nationality%2C%20occupation%2C%20preference%20and%20many%20more.mp4?alt=media&token=b736c773-8577-43e7-9834-e106759bed96",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2066%20%20%20%20%20IDENTITY%20Such%20as%20Nationality%2C%20occupation%2C%20preference%20and%20many%20more.mp4?alt=media&token=b736c773-8577-43e7-9834-e106759bed96", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-77',
            moduleId: 'mod-grammar-a1-core',
            title: "Liz and a Pot",
            description: "Beginner English grammar video lesson covering Liz and a Pot.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 316,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2067%20%20LIZ%20AND%20A%20POT.mp4?alt=media&token=daceec64-cdc8-467c-b27d-d9264f5604ba",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2067%20%20LIZ%20AND%20A%20POT.mp4?alt=media&token=daceec64-cdc8-467c-b27d-d9264f5604ba", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-78',
            moduleId: 'mod-grammar-a1-core',
            title: "I Am & I Don't",
            description: "Beginner English grammar video lesson covering I Am & I Don't.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 349,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2068%20%20i%20am%20%26%20i%20don%60t.mp4?alt=media&token=0f7130f9-77d0-423a-bc73-4aff3eb2aa0d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2068%20%20i%20am%20%26%20i%20don%60t.mp4?alt=media&token=0f7130f9-77d0-423a-bc73-4aff3eb2aa0d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-79',
            moduleId: 'mod-grammar-a1-core',
            title: "We Use Did for the Past",
            description: "Beginner English grammar video lesson covering We Use Did for the Past.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 358,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2069%20%20%20We%20use%20Did%20for%20the%20Past.mp4?alt=media&token=c262babb-1cbf-4aeb-9dcf-8dd859e1d31f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FGrammar%20A1%20-%2069%20%20%20We%20use%20Did%20for%20the%20Past.mp4?alt=media&token=c262babb-1cbf-4aeb-9dcf-8dd859e1d31f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-80',
            moduleId: 'mod-grammar-a1-core',
            title: "Three-Digit Numbers",
            description: "Beginner English grammar video lesson covering Three-Digit Numbers.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 380,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=6f46b9d6-dbcc-4e37-b5f9-2a5dfe196072",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2F3%20DIGIT%20NUMBER%20-%20LESSON%2047.mp4?alt=media&token=6f46b9d6-dbcc-4e37-b5f9-2a5dfe196072", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-81',
            moduleId: 'mod-grammar-a1-core',
            title: "Be, Have and Do in Present and Past Tense",
            description: "Beginner English grammar video lesson covering Be, Have and Do in Present and Past Tense.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 381,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FBe%2C%20have%20and%20in%20Present%20and%20Past%20tense.mp4?alt=media&token=d683c06d-e394-4dde-b834-85680cc1a0ec",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FBe%2C%20have%20and%20in%20Present%20and%20Past%20tense.mp4?alt=media&token=d683c06d-e394-4dde-b834-85680cc1a0ec", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          },
          {
            id: 'beg-gram-lesson-82',
            moduleId: 'mod-grammar-a1-core',
            title: "Digit Number Words 20+ by Tens",
            description: "Beginner English grammar video lesson covering Digit Number Words 20+ by Tens.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 380,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=95afa3d8-9a57-4b42-81b6-68cd278cef95",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FGrammar%20A1%2FDIGIT%20NUMBER%20WORDS%2020%2B%20BY%20TENS%20-%20LESSON%2046.mp4?alt=media&token=95afa3d8-9a57-4b42-81b6-68cd278cef95", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FEnglish%20Grammar%20Thumbnail.png?alt=media&token=7b616263-d453-436a-87d7-155dcd658a9e'
          }
        ]
      }
    ]
  },
  {
    id: 'course-english-for-beginners',
    title: 'Vocabularies for Beginner Level',
    subtitle: 'Master Everyday English Vocabulary, Essential Topics & Natural Daily Expressions',
    description: 'A comprehensive 70-lesson beginner English vocabulary course covering family, body parts, clothes, health, feelings, food, home, school, work, travel, core verbs, phrasal verbs, prepositions, prefixes, and high-frequency everyday words.',
    category: 'English for Beginners',
    level: 'Beginner',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849',
    estimatedHours: 5,
    updatedAt: '2026-12-06',
    tags: ['Vocabularies for Beginner Level', 'English Vocabulary Series', 'Beginner English', 'Vocabulary', 'Everyday Words', 'Phrasal Verbs', 'Prepositions', 'Speaking', 'ESL'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 70,
    modules: [
      {
        id: 'mod-beginner-vocab-series',
        title: 'English Vocabulary Series',
        description: 'Complete 70-lesson beginner English vocabulary series covering family, daily life, home, work, travel, core verbs, prepositions, prefixes, and everyday words.',
        lessons: [
          {
            id: 'bvs-lesson-1',
            moduleId: 'mod-beginner-vocab-series',
            title: "The Family",
            description: "Beginner English vocabulary video lesson covering The Family.",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 694,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20001.%20The%20Family.mp4?alt=media&token=4f8a02a4-51b3-48a3-aa51-bfa59b437193",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20001.%20The%20Family.mp4?alt=media&token=4f8a02a4-51b3-48a3-aa51-bfa59b437193", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-2',
            moduleId: 'mod-beginner-vocab-series',
            title: "Parts of the Body",
            description: "Beginner English vocabulary video lesson covering Parts of the Body.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 304,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20002.%20%20Parts%20of%20the%20body.mp4?alt=media&token=0e5b601b-3533-4836-be5c-ce82d05851e7",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20002.%20%20Parts%20of%20the%20body.mp4?alt=media&token=0e5b601b-3533-4836-be5c-ce82d05851e7", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-3',
            moduleId: 'mod-beginner-vocab-series',
            title: "Clothes",
            description: "Beginner English vocabulary video lesson covering Clothes.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 314,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20003.%20%20Clothes.mp4?alt=media&token=d5cd76ba-b67e-4e5a-82a3-07835944b9f8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20003.%20%20Clothes.mp4?alt=media&token=d5cd76ba-b67e-4e5a-82a3-07835944b9f8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-4',
            moduleId: 'mod-beginner-vocab-series',
            title: "Describing People",
            description: "Beginner English vocabulary video lesson covering Describing People.",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 521,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20004.%20Describing%20people.mp4?alt=media&token=f663fc2d-7d8c-400a-8e79-d59aaba7acc3",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20004.%20Describing%20people.mp4?alt=media&token=f663fc2d-7d8c-400a-8e79-d59aaba7acc3", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-5',
            moduleId: 'mod-beginner-vocab-series',
            title: "Health and Illness",
            description: "Beginner English vocabulary video lesson covering Health and Illness.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 345,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20005.%20Health%20and%20Illness.mp4?alt=media&token=167ab0e2-2082-401f-9c29-abcce4f80759",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20005.%20Health%20and%20Illness.mp4?alt=media&token=167ab0e2-2082-401f-9c29-abcce4f80759", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-6',
            moduleId: 'mod-beginner-vocab-series',
            title: "Feelings",
            description: "Beginner English vocabulary video lesson covering Feelings.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 360,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20006.%20%20Feelings.mp4?alt=media&token=24d5029f-727e-41d8-9616-4215d6eb4e52",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20006.%20%20Feelings.mp4?alt=media&token=24d5029f-727e-41d8-9616-4215d6eb4e52", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-7',
            moduleId: 'mod-beginner-vocab-series',
            title: "Greeting & Wishes",
            description: "Beginner English vocabulary video lesson covering Greeting & Wishes.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 336,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20007.%20Greeting%20%26%20Wishes.mp4?alt=media&token=e0ac3049-275a-4ca7-a9a7-0a334baed2a5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20007.%20Greeting%20%26%20Wishes.mp4?alt=media&token=e0ac3049-275a-4ca7-a9a7-0a334baed2a5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-8',
            moduleId: 'mod-beginner-vocab-series',
            title: "Useful Words and Expressions",
            description: "Beginner English vocabulary video lesson covering Useful Words and Expressions.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 200,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20008.%20Useful%20words%20and%20Expressions.mp4?alt=media&token=7e958f69-bb60-4922-8691-1528748a0477",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20008.%20Useful%20words%20and%20Expressions.mp4?alt=media&token=7e958f69-bb60-4922-8691-1528748a0477", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-9',
            moduleId: 'mod-beginner-vocab-series',
            title: "Food and Drink",
            description: "Beginner English vocabulary video lesson covering Food and Drink.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 424,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20009.%20Food%20and%20Drink.mp4?alt=media&token=a0e3c058-a64a-49ff-abc6-8782e8e2c75a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20009.%20Food%20and%20Drink.mp4?alt=media&token=a0e3c058-a64a-49ff-abc6-8782e8e2c75a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-10',
            moduleId: 'mod-beginner-vocab-series',
            title: "In the Countryside (Part 1)",
            description: "Beginner English vocabulary video lesson covering In the Countryside (Part 1).",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 311,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20010.%20%20In%20the%20Countryside.mp4?alt=media&token=de54a81b-392e-4ac9-afd5-2ed35f3eccb1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20010.%20%20In%20the%20Countryside.mp4?alt=media&token=de54a81b-392e-4ac9-afd5-2ed35f3eccb1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-11',
            moduleId: 'mod-beginner-vocab-series',
            title: "In the Countryside (Part 2)",
            description: "Beginner English vocabulary video lesson covering In the Countryside (Part 2).",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 282,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20011.%20%20In%20the%20Countryside.mp4?alt=media&token=1eb4df56-fe43-460f-abb4-dba278bd65c9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20011.%20%20In%20the%20Countryside.mp4?alt=media&token=1eb4df56-fe43-460f-abb4-dba278bd65c9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-12',
            moduleId: 'mod-beginner-vocab-series',
            title: "In the Bedroom and Bathroom",
            description: "Beginner English vocabulary video lesson covering In the Bedroom and Bathroom.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 319,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20012.%20%20%20In%20the%20Bedroom%20and%20Bathroom.mp4?alt=media&token=1805b9d7-a841-4608-9c2a-d3565d7e259e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20012.%20%20%20In%20the%20Bedroom%20and%20Bathroom.mp4?alt=media&token=1805b9d7-a841-4608-9c2a-d3565d7e259e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-13',
            moduleId: 'mod-beginner-vocab-series',
            title: "In the Living Room",
            description: "Beginner English vocabulary video lesson covering In the Living Room.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 291,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20013.%20%20%20In%20the%20living%20room.mp4?alt=media&token=ccf9d1ff-d87c-486b-a97c-e656a93b6cfc",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20013.%20%20%20In%20the%20living%20room.mp4?alt=media&token=ccf9d1ff-d87c-486b-a97c-e656a93b6cfc", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-14',
            moduleId: 'mod-beginner-vocab-series',
            title: "Jobs",
            description: "Beginner English vocabulary video lesson covering Jobs.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 309,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20014.%20Jobs.mp4?alt=media&token=7ac0aaa6-264f-4d98-8db4-592218b05e4a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20014.%20Jobs.mp4?alt=media&token=7ac0aaa6-264f-4d98-8db4-592218b05e4a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-15',
            moduleId: 'mod-beginner-vocab-series',
            title: "At School and University",
            description: "Beginner English vocabulary video lesson covering At School and University.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 332,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20015.%20%20%20%20At%20school%20and%20University.mp4?alt=media&token=f9ec7425-48e9-40cc-802c-b9c2ce3c3dd2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20015.%20%20%20%20At%20school%20and%20University.mp4?alt=media&token=f9ec7425-48e9-40cc-802c-b9c2ce3c3dd2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-16',
            moduleId: 'mod-beginner-vocab-series',
            title: "Communications",
            description: "Beginner English vocabulary video lesson covering Communications.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 366,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20016.%20%20%20Communications.mp4?alt=media&token=3e3104d5-565b-4142-af47-3638840ce66e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20016.%20%20%20Communications.mp4?alt=media&token=3e3104d5-565b-4142-af47-3638840ce66e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-17',
            moduleId: 'mod-beginner-vocab-series',
            title: "Your Phones",
            description: "Beginner English vocabulary video lesson covering Your Phones.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 335,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20017.%20%20%20%20Your%20phones.mp4?alt=media&token=cda078ec-d8b2-4e53-a930-d910e1391190",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20017.%20%20%20%20Your%20phones.mp4?alt=media&token=cda078ec-d8b2-4e53-a930-d910e1391190", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-18',
            moduleId: 'mod-beginner-vocab-series',
            title: "Holidays",
            description: "Beginner English vocabulary video lesson covering Holidays.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 373,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20018.%20%20%20Holidays.mp4?alt=media&token=7b6b60e7-1447-460f-a4d1-96aabc0b6d5d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20018.%20%20%20Holidays.mp4?alt=media&token=7b6b60e7-1447-460f-a4d1-96aabc0b6d5d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-19',
            moduleId: 'mod-beginner-vocab-series',
            title: "Shops and Shopping",
            description: "Beginner English vocabulary video lesson covering Shops and Shopping.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 443,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20019.%20%20%20%20Shops%20and%20Shopping.mp4?alt=media&token=bd2b52b7-29f8-472e-bfba-a946d7b08bbf",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20019.%20%20%20%20Shops%20and%20Shopping.mp4?alt=media&token=bd2b52b7-29f8-472e-bfba-a946d7b08bbf", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-20',
            moduleId: 'mod-beginner-vocab-series',
            title: "In a Hotel",
            description: "Beginner English vocabulary video lesson covering In a Hotel.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 458,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20020.%20%20%20%20In%20a%20hotel.mp4?alt=media&token=ae6113b5-77f8-49e7-b460-7c802c0be86e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20020.%20%20%20%20In%20a%20hotel.mp4?alt=media&token=ae6113b5-77f8-49e7-b460-7c802c0be86e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-21',
            moduleId: 'mod-beginner-vocab-series',
            title: "Eating Out",
            description: "Beginner English vocabulary video lesson covering Eating Out.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 347,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20021.%20%20%20Eating%20out.mp4?alt=media&token=620493f6-8f5d-470f-9f79-df9e5339c807",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20021.%20%20%20Eating%20out.mp4?alt=media&token=620493f6-8f5d-470f-9f79-df9e5339c807", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-22',
            moduleId: 'mod-beginner-vocab-series',
            title: "Sports",
            description: "Beginner English vocabulary video lesson covering Sports.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 310,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20022.Sports.mp4?alt=media&token=22e9497c-8340-43e3-9f78-fe0978ad992e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20022.Sports.mp4?alt=media&token=22e9497c-8340-43e3-9f78-fe0978ad992e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-23',
            moduleId: 'mod-beginner-vocab-series',
            title: "Free Time at Home",
            description: "Beginner English vocabulary video lesson covering Free Time at Home.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 458,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20023.%20Free%20time%20at%20Home.mp4?alt=media&token=fcf5f899-14fd-4b66-ace8-e70c73f1ab6d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20023.%20Free%20time%20at%20Home.mp4?alt=media&token=fcf5f899-14fd-4b66-ace8-e70c73f1ab6d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-24',
            moduleId: 'mod-beginner-vocab-series',
            title: "Countries and Nationalities",
            description: "Beginner English vocabulary video lesson covering Countries and Nationalities.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 353,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20024.%20Countries%20and%20Nationalities.mp4?alt=media&token=2a29491d-f5ac-4d7f-9ac6-f21142378950",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20024.%20Countries%20and%20Nationalities.mp4?alt=media&token=2a29491d-f5ac-4d7f-9ac6-f21142378950", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-25',
            moduleId: 'mod-beginner-vocab-series',
            title: "Weather",
            description: "Beginner English vocabulary video lesson covering Weather.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 318,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20025.%20Weather.mp4?alt=media&token=5afa20c1-e41d-4efe-8e33-e37d7690341e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20025.%20Weather.mp4?alt=media&token=5afa20c1-e41d-4efe-8e33-e37d7690341e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-26',
            moduleId: 'mod-beginner-vocab-series',
            title: "In the Town",
            description: "Beginner English vocabulary video lesson covering In the Town.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 389,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20026.%20%20In%20the%20town.mp4?alt=media&token=6d463a4f-b3a6-47d4-8dff-8406b037c2ad",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20026.%20%20In%20the%20town.mp4?alt=media&token=6d463a4f-b3a6-47d4-8dff-8406b037c2ad", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-27',
            moduleId: 'mod-beginner-vocab-series',
            title: "Animals",
            description: "Beginner English vocabulary video lesson covering Animals.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 241,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20027%20Animals.mp4?alt=media&token=5a2e521a-238a-44db-b4dd-4be10ff31f6e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20027%20Animals.mp4?alt=media&token=5a2e521a-238a-44db-b4dd-4be10ff31f6e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-28',
            moduleId: 'mod-beginner-vocab-series',
            title: "Travelling",
            description: "Beginner English vocabulary video lesson covering Travelling.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 319,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20028.%20Travelling.mp4?alt=media&token=0fcfa761-d3a9-4b1c-a220-08ec2f78ee13",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20028.%20Travelling.mp4?alt=media&token=0fcfa761-d3a9-4b1c-a220-08ec2f78ee13", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-29',
            moduleId: 'mod-beginner-vocab-series',
            title: "Crime",
            description: "Beginner English vocabulary video lesson covering Crime.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 318,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20029.%20Crime.mp4?alt=media&token=b019e780-e867-4528-8328-20a221a5941f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20029.%20Crime.mp4?alt=media&token=b019e780-e867-4528-8328-20a221a5941f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-30',
            moduleId: 'mod-beginner-vocab-series',
            title: "Problems at Home and Work",
            description: "Beginner English vocabulary video lesson covering Problems at Home and Work.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 368,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20030.%20Problems%20at%20home%20and%20work.mp4?alt=media&token=9b7e9118-b143-45f1-81d1-2af0270092d6",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20030.%20Problems%20at%20home%20and%20work.mp4?alt=media&token=9b7e9118-b143-45f1-81d1-2af0270092d6", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-31',
            moduleId: 'mod-beginner-vocab-series',
            title: "Have and Had",
            description: "Beginner English vocabulary video lesson covering Have and Had.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 382,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20031.%20%20Have%20and%20Had.mp4?alt=media&token=6c73e1b1-10cf-427a-aee7-b0cb480713da",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20031.%20%20Have%20and%20Had.mp4?alt=media&token=6c73e1b1-10cf-427a-aee7-b0cb480713da", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-32',
            moduleId: 'mod-beginner-vocab-series',
            title: "Go, Went and Gone",
            description: "Beginner English vocabulary video lesson covering Go, Went and Gone.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 290,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20032.%20%20Go%20and%20Went%20and%20Gone.mp4?alt=media&token=89d25e18-dc1e-4da7-b2f6-d73747532fe6",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20032.%20%20Go%20and%20Went%20and%20Gone.mp4?alt=media&token=89d25e18-dc1e-4da7-b2f6-d73747532fe6", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-33',
            moduleId: 'mod-beginner-vocab-series',
            title: "Do and Did",
            description: "Beginner English vocabulary video lesson covering Do and Did.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 321,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20033.%20Do%20and%20Did.mp4?alt=media&token=872cc327-3d2f-48d2-b6cd-83b294d5720a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20033.%20Do%20and%20Did.mp4?alt=media&token=872cc327-3d2f-48d2-b6cd-83b294d5720a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-34',
            moduleId: 'mod-beginner-vocab-series',
            title: "Come and Came",
            description: "Beginner English vocabulary video lesson covering Come and Came.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 257,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20034.%20%20Come%20and%20Came.mp4?alt=media&token=90cf9401-cf0a-42b1-9a24-0cc3415d8c10",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20034.%20%20Come%20and%20Came.mp4?alt=media&token=90cf9401-cf0a-42b1-9a24-0cc3415d8c10", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-35',
            moduleId: 'mod-beginner-vocab-series',
            title: "Take and Took",
            description: "Beginner English vocabulary video lesson covering Take and Took.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 213,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20035.%20Take%20and%20Took.mp4?alt=media&token=84169718-8fc4-4c5d-9ed5-eaf3c718ec88",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20035.%20Take%20and%20Took.mp4?alt=media&token=84169718-8fc4-4c5d-9ed5-eaf3c718ec88", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-36',
            moduleId: 'mod-beginner-vocab-series',
            title: "Bring and Brought",
            description: "Beginner English vocabulary video lesson covering Bring and Brought.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 209,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20036.%20Bring%20and%20Brought.mp4?alt=media&token=fa1066ae-6261-4f1d-860d-1e7394bdc4f4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20036.%20Bring%20and%20Brought.mp4?alt=media&token=fa1066ae-6261-4f1d-860d-1e7394bdc4f4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-37',
            moduleId: 'mod-beginner-vocab-series',
            title: "Phrasal Verbs",
            description: "Beginner English vocabulary video lesson covering Phrasal Verbs.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 330,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20037.%20%20Phrasal%20verbs.mp4?alt=media&token=2d9b7650-2dcc-4a19-9c81-63f10a6ca977",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20037.%20%20Phrasal%20verbs.mp4?alt=media&token=2d9b7650-2dcc-4a19-9c81-63f10a6ca977", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-38',
            moduleId: 'mod-beginner-vocab-series',
            title: "Everyday Things",
            description: "Beginner English vocabulary video lesson covering Everyday Things.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 152,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20038.%20Everday%20things.mp4?alt=media&token=524a563a-a4a4-47ce-a3c3-4a6211ce9cfb",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20038.%20Everday%20things.mp4?alt=media&token=524a563a-a4a4-47ce-a3c3-4a6211ce9cfb", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-39',
            moduleId: 'mod-beginner-vocab-series',
            title: "Moving",
            description: "Beginner English vocabulary video lesson covering Moving.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 206,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20039.%20%20Moving.mp4?alt=media&token=c3d63e25-9b64-44c6-9238-1c7993d0173f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20039.%20%20Moving.mp4?alt=media&token=c3d63e25-9b64-44c6-9238-1c7993d0173f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-40',
            moduleId: 'mod-beginner-vocab-series',
            title: "Conjunctions and Connecting Words",
            description: "Beginner English vocabulary video lesson covering Conjunctions and Connecting Words.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 362,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20040.%20Conjucntions%20and%20connecting%20words.mp4?alt=media&token=08bafc2c-c312-493d-8f3a-5e8a3eb36d4f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20040.%20Conjucntions%20and%20connecting%20words.mp4?alt=media&token=08bafc2c-c312-493d-8f3a-5e8a3eb36d4f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-41',
            moduleId: 'mod-beginner-vocab-series',
            title: "Days, Months, Seasons",
            description: "Beginner English vocabulary video lesson covering Days, Months, Seasons.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 286,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20041.%20Days%2C%20Months%2C%20Seasons.mp4?alt=media&token=97cede23-229f-4021-a249-650507e6ff04",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20041.%20Days%2C%20Months%2C%20Seasons.mp4?alt=media&token=97cede23-229f-4021-a249-650507e6ff04", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-42',
            moduleId: 'mod-beginner-vocab-series',
            title: "Time Words",
            description: "Beginner English vocabulary video lesson covering Time Words.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 339,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20042.%20Time%20Words.mp4?alt=media&token=d9d83748-f003-481c-ba1d-deb97d820ac5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20042.%20Time%20Words.mp4?alt=media&token=d9d83748-f003-481c-ba1d-deb97d820ac5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-43',
            moduleId: 'mod-beginner-vocab-series',
            title: "Places",
            description: "Beginner English vocabulary video lesson covering Places.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 255,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20043.%20%20Places.mp4?alt=media&token=30a78545-ee95-4228-bd4d-518642bf40e3",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20043.%20%20Places.mp4?alt=media&token=30a78545-ee95-4228-bd4d-518642bf40e3", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-44',
            moduleId: 'mod-beginner-vocab-series',
            title: "Manner",
            description: "Beginner English vocabulary video lesson covering Manner.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 266,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20044.%20%20Manner.mp4?alt=media&token=437e28a7-c6ed-402a-ba71-a8fb1b06081e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20044.%20%20Manner.mp4?alt=media&token=437e28a7-c6ed-402a-ba71-a8fb1b06081e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-45',
            moduleId: 'mod-beginner-vocab-series',
            title: "Common Uncountable Nouns",
            description: "Beginner English vocabulary video lesson covering Common Uncountable Nouns.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 329,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20045.%20%20Common%20uncountable%20Nouns.mp4?alt=media&token=18926454-6619-4892-9865-ec1b77619e09",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20045.%20%20Common%20uncountable%20Nouns.mp4?alt=media&token=18926454-6619-4892-9865-ec1b77619e09", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-46',
            moduleId: 'mod-beginner-vocab-series',
            title: "Words and Prepositions",
            description: "Beginner English vocabulary video lesson covering Words and Prepositions.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 428,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20046.%20%20Words%20and%20Prepositions.mp4?alt=media&token=22714102-4fee-44fe-a2b6-76e2e74e7d3b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20046.%20%20Words%20and%20Prepositions.mp4?alt=media&token=22714102-4fee-44fe-a2b6-76e2e74e7d3b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-47',
            moduleId: 'mod-beginner-vocab-series',
            title: "Prefixes",
            description: "Beginner English vocabulary video lesson covering Prefixes.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 437,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20047.%20Prefixes.mp4?alt=media&token=ac1a31ad-38e8-4845-b849-49df15f8a04f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20047.%20Prefixes.mp4?alt=media&token=ac1a31ad-38e8-4845-b849-49df15f8a04f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-48',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 1)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 1).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 181,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20048%20-%20Normal%20Words.mp4?alt=media&token=cded77b6-dfc8-4845-8643-a3cb4be2b0ee",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20048%20-%20Normal%20Words.mp4?alt=media&token=cded77b6-dfc8-4845-8643-a3cb4be2b0ee", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-49',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 2)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 2).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 114,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20049%20-%20Normal%20Words.mp4?alt=media&token=7d46376d-054b-472e-9b1c-c070b2de10f6",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20049%20-%20Normal%20Words.mp4?alt=media&token=7d46376d-054b-472e-9b1c-c070b2de10f6", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-50',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 3)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 3).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 119,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20050%20-%20Normal%20Words.mp4?alt=media&token=ea8ad488-439c-4b52-90bf-006ed92bd6f5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20050%20-%20Normal%20Words.mp4?alt=media&token=ea8ad488-439c-4b52-90bf-006ed92bd6f5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-51',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 4)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 4).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 159,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20051%20-%20Normal%20Words.mp4?alt=media&token=4c64af92-69f4-4e7f-9e3e-d5f23e9686c4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20051%20-%20Normal%20Words.mp4?alt=media&token=4c64af92-69f4-4e7f-9e3e-d5f23e9686c4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-52',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 5)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 5).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 159,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20052%20-%20Normal%20Words.mp4?alt=media&token=500c87a2-a5e3-4f34-96a1-ebb5ab0ce7de",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20052%20-%20Normal%20Words.mp4?alt=media&token=500c87a2-a5e3-4f34-96a1-ebb5ab0ce7de", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-53',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 6)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 6).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 152,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20053%20-%20Normal%20Words.mp4?alt=media&token=3ec67924-c0c1-419a-b3f6-09bfb9c0bf8a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20053%20-%20Normal%20Words.mp4?alt=media&token=3ec67924-c0c1-419a-b3f6-09bfb9c0bf8a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-54',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 7)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 7).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 131,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20054%20-%20Normal%20Words.mp4?alt=media&token=ab7a5211-e063-4808-85fb-2bb6e12c85bd",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20054%20-%20Normal%20Words.mp4?alt=media&token=ab7a5211-e063-4808-85fb-2bb6e12c85bd", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-55',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 8)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 8).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 168,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20055%20-%20Normal%20Words.mp4?alt=media&token=adf1065e-e464-49fd-98c6-dc0cecfafd65",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20055%20-%20Normal%20Words.mp4?alt=media&token=adf1065e-e464-49fd-98c6-dc0cecfafd65", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-56',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 9)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 9).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 161,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20056%20-%20Normal%20Words.mp4?alt=media&token=eb7ac45f-2433-4ca6-8a87-90ed5ae55771",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20056%20-%20Normal%20Words.mp4?alt=media&token=eb7ac45f-2433-4ca6-8a87-90ed5ae55771", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-57',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 10)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 10).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 127,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20057%20-%20Normal%20Words.mp4?alt=media&token=754b97a0-6423-4269-8b2d-796497942025",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20057%20-%20Normal%20Words.mp4?alt=media&token=754b97a0-6423-4269-8b2d-796497942025", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-58',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 11)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 11).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 107,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20058%20-%20Normal%20Words.mp4?alt=media&token=528953b8-06c9-49ea-bf6d-b827a4197e6b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20058%20-%20Normal%20Words.mp4?alt=media&token=528953b8-06c9-49ea-bf6d-b827a4197e6b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-59',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 12)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 12).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 136,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20059%20-%20Normal%20Words.mp4?alt=media&token=e438c066-a1a3-42a9-8cee-46885bcd0e13",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20059%20-%20Normal%20Words.mp4?alt=media&token=e438c066-a1a3-42a9-8cee-46885bcd0e13", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-60',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 13)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 13).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 130,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20060%20-%20Normal%20Words.mp4?alt=media&token=94f57eab-932b-455e-a00b-4d2db48781c5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20060%20-%20Normal%20Words.mp4?alt=media&token=94f57eab-932b-455e-a00b-4d2db48781c5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-61',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 14)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 14).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 184,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20061%20-%20Normal%20Words.mp4?alt=media&token=c077bea0-a793-48bd-b683-86f73f159df1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20061%20-%20Normal%20Words.mp4?alt=media&token=c077bea0-a793-48bd-b683-86f73f159df1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-62',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 15)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 15).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 179,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20062%20-%20Normal%20Words.mp4?alt=media&token=a9101264-20ff-420b-9a45-41112d707463",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20062%20-%20Normal%20Words.mp4?alt=media&token=a9101264-20ff-420b-9a45-41112d707463", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-63',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 16)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 16).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 120,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20063%20-%20Normal%20Words.mp4?alt=media&token=1bb6b379-69e5-404e-a470-efb403681062",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20063%20-%20Normal%20Words.mp4?alt=media&token=1bb6b379-69e5-404e-a470-efb403681062", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-64',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 17)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 17).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 120,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20064%20-%20Normal%20Words.mp4?alt=media&token=8ff7f875-89d5-421d-8910-239cf6ed0ec9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20064%20-%20Normal%20Words.mp4?alt=media&token=8ff7f875-89d5-421d-8910-239cf6ed0ec9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-65',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 18)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 18).",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 239,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20065%20-%20Normal%20Words.mp4?alt=media&token=ed75e9c0-a498-4f7b-8767-8cb3c3d1ba06",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20065%20-%20Normal%20Words.mp4?alt=media&token=ed75e9c0-a498-4f7b-8767-8cb3c3d1ba06", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-66',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 19)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 19).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 153,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20066%20-%20Normal%20Words.mp4?alt=media&token=f36bf6fa-0864-411d-8bd3-3fdfc52c5963",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20066%20-%20Normal%20Words.mp4?alt=media&token=f36bf6fa-0864-411d-8bd3-3fdfc52c5963", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-67',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 20)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 20).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 172,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20067%20-%20Normal%20Words.mp4?alt=media&token=9696949c-9063-4ee5-bd03-88025256ef67",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20067%20-%20Normal%20Words.mp4?alt=media&token=9696949c-9063-4ee5-bd03-88025256ef67", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-68',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 21)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 21).",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 193,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20068%20-%20Normal%20Words.mp4?alt=media&token=30d691e0-b58c-4c50-9029-40022e90a63b",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20068%20-%20Normal%20Words.mp4?alt=media&token=30d691e0-b58c-4c50-9029-40022e90a63b", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-69',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 22)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 22).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 145,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20069%20-%20Normal%20Words.mp4?alt=media&token=668ed6ed-cc43-4003-b487-bb7a2c8e70e1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20069%20-%20Normal%20Words.mp4?alt=media&token=668ed6ed-cc43-4003-b487-bb7a2c8e70e1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          },
          {
            id: 'bvs-lesson-70',
            moduleId: 'mod-beginner-vocab-series',
            title: "Normal Words (Part 23)",
            description: "Beginner English vocabulary video lesson covering Normal Words (Part 23).",
            type: 'video',
            durationMinutes: 2,
            durationSeconds: 108,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20070%20-%20Normal%20Words.mp4?alt=media&token=32109707-1f68-43b7-b274-1c0136e5fdb4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%2FEnglish%20Vocabulary%20Series%20%20070%20-%20Normal%20Words.mp4?alt=media&token=32109707-1f68-43b7-b274-1c0136e5fdb4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Beginners%20Thumbnail.png?alt=media&token=0bfde93c-495b-4f44-95d5-b50cc4b04849'
          }
        ]
      }
    ]
  },
  {
    id: 'course-english-advanced-c1-c2',
    title: 'Vocabularies for Intermediate and Advanced Level',
    subtitle: 'Master Intermediate & Advanced English Vocabulary, Nuanced Expression & Fluent Usage',
    description: 'A comprehensive 77-lesson intermediate and advanced English vocabulary course combining 27 Essential English Vocabulary lessons and 50 English Vocabulary in Use topic lessons covering society, work, business, travel, media, technology, politics, and everyday life, accompanied by official downloadable Learning Notes.',
    category: 'Advanced English',
    level: 'Advanced',
    instructor: {
      name: 'Abdifatah Jama',
      role: 'Lead English Language Educator',
      avatar: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Thumbnails%2FYellow%20Black%20Modern%20Course%20YouTube%20Thumbnail.png?alt=media&token=58075f8e-7a43-420b-8ceb-62aaed33c422',
      bio: 'Experienced English language educator specializing in practical vocabulary, pronunciation, conversational fluency, and ESL instruction.'
    },
    thumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969',
    estimatedHours: 10,
    updatedAt: '2026-12-06',
    tags: ['Vocabularies for Intermediate and Advanced Level', 'Essential English Vocabulary', 'English Vocabulary in Use', 'Intermediate English', 'Advanced English', 'Vocabulary', 'Business English', 'Speaking & Pronunciation', 'ESL'],
    price: 10,
    originalPrice: 20,
    discountPercent: 50,
    totalLessonsCount: 77,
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
        id: 'mod-inter-adv-vocab-core',
        title: 'Essential & In-Use English Vocabularies',
        description: 'Complete 77-lesson intermediate and advanced vocabulary series combining 27 Essential English Vocabulary lessons and 50 English Vocabulary in Use topic lessons.',
        lessons: [
          {
            id: 'iav-lesson-1',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 1)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 1).",
            type: 'video',
            durationMinutes: 14,
            durationSeconds: 828,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2001.mp4?alt=media&token=9bf3a825-3cc2-480c-b699-127321de88c5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2001.mp4?alt=media&token=9bf3a825-3cc2-480c-b699-127321de88c5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-2',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 2)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 2).",
            type: 'video',
            durationMinutes: 18,
            durationSeconds: 1066,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2002.mp4?alt=media&token=1fb0fd4e-64a2-4b65-a65b-66b41ec9049d",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2002.mp4?alt=media&token=1fb0fd4e-64a2-4b65-a65b-66b41ec9049d", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-3',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 3)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 3).",
            type: 'video',
            durationMinutes: 15,
            durationSeconds: 905,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2003.mp4?alt=media&token=930eeab1-4e61-474b-a5be-03c7bd1c3f18",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2003.mp4?alt=media&token=930eeab1-4e61-474b-a5be-03c7bd1c3f18", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-4',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 4)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 4).",
            type: 'video',
            durationMinutes: 16,
            durationSeconds: 970,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2004.mp4?alt=media&token=06c306b5-68b4-4c96-a70d-40ed30a9308a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2004.mp4?alt=media&token=06c306b5-68b4-4c96-a70d-40ed30a9308a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-5',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 5)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 5).",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 722,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2005.mp4?alt=media&token=de042a5c-076f-4d0d-bb41-938e30a848e2",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2005.mp4?alt=media&token=de042a5c-076f-4d0d-bb41-938e30a848e2", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-6',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 6)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 6).",
            type: 'video',
            durationMinutes: 13,
            durationSeconds: 782,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2006.mp4?alt=media&token=a820b2da-02e8-496c-a271-35fe655371f4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2006.mp4?alt=media&token=a820b2da-02e8-496c-a271-35fe655371f4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-7',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 7)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 7).",
            type: 'video',
            durationMinutes: 14,
            durationSeconds: 862,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2007.mp4?alt=media&token=8d234c61-1aa6-46a1-af72-c9f99224d70c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2007.mp4?alt=media&token=8d234c61-1aa6-46a1-af72-c9f99224d70c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-8',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 8)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 8).",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 610,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2008.mp4?alt=media&token=420fd350-8e2d-4f69-9a54-79f72052e31f",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2008.mp4?alt=media&token=420fd350-8e2d-4f69-9a54-79f72052e31f", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-9',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 9)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 9).",
            type: 'video',
            durationMinutes: 11,
            durationSeconds: 650,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2009.mp4?alt=media&token=ead3c023-d0df-4cfd-8411-b4113431fb6c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2009.mp4?alt=media&token=ead3c023-d0df-4cfd-8411-b4113431fb6c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-10',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 10)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 10).",
            type: 'video',
            durationMinutes: 14,
            durationSeconds: 848,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2010.mp4?alt=media&token=74de6bd4-d062-4c4f-b79f-67f46cbbcaba",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2010.mp4?alt=media&token=74de6bd4-d062-4c4f-b79f-67f46cbbcaba", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-11',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 11)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 11).",
            type: 'video',
            durationMinutes: 12,
            durationSeconds: 733,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2011.mp4?alt=media&token=a8bdbcd8-a068-48de-8a53-7dbf2507b68c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2011.mp4?alt=media&token=a8bdbcd8-a068-48de-8a53-7dbf2507b68c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-12',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 12)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 12).",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 613,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2012.mp4?alt=media&token=cd7cd66b-39e6-4a5a-afec-9f9a9ed320d9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2012.mp4?alt=media&token=cd7cd66b-39e6-4a5a-afec-9f9a9ed320d9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-13',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 13)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 13).",
            type: 'video',
            durationMinutes: 13,
            durationSeconds: 763,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2013.mp4?alt=media&token=73cf968c-8d32-498c-b0d5-7a8c06decdb4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2013.mp4?alt=media&token=73cf968c-8d32-498c-b0d5-7a8c06decdb4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-14',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 14)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 14).",
            type: 'video',
            durationMinutes: 11,
            durationSeconds: 643,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2014.mp4?alt=media&token=3604f9f7-4145-43c7-b432-443815f59f35",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2014.mp4?alt=media&token=3604f9f7-4145-43c7-b432-443815f59f35", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-15',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 15)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 15).",
            type: 'video',
            durationMinutes: 11,
            durationSeconds: 630,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2015.mp4?alt=media&token=2c4b6168-7fe0-4a54-af42-f12823122bf9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2015.mp4?alt=media&token=2c4b6168-7fe0-4a54-af42-f12823122bf9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-16',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 16)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 16).",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 577,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2016.mp4?alt=media&token=80e209e4-275f-4679-a438-3c782a5f9137",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2016.mp4?alt=media&token=80e209e4-275f-4679-a438-3c782a5f9137", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-17',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 17)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 17).",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 503,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2017.mp4?alt=media&token=c9385ab8-2d80-4523-aed2-7493529a9f34",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2017.mp4?alt=media&token=c9385ab8-2d80-4523-aed2-7493529a9f34", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-18',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 18)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 18).",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 606,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2018.mp4?alt=media&token=e8b78bc4-647c-44cb-a890-366c2a46afee",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2018.mp4?alt=media&token=e8b78bc4-647c-44cb-a890-366c2a46afee", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-19',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 19)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 19).",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 556,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2019.mp4?alt=media&token=ac2a8342-1a26-40ea-a49d-0ca34882ae56",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2019.mp4?alt=media&token=ac2a8342-1a26-40ea-a49d-0ca34882ae56", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-20',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 20)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 20).",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 543,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2020.mp4?alt=media&token=b51a5e38-1546-4c9f-a30f-9d396629bd95",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2020.mp4?alt=media&token=b51a5e38-1546-4c9f-a30f-9d396629bd95", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-21',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 21)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 21).",
            type: 'video',
            durationMinutes: 10,
            durationSeconds: 605,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2021.mp4?alt=media&token=71e1b38b-1243-4188-9353-b697750cf56c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2021.mp4?alt=media&token=71e1b38b-1243-4188-9353-b697750cf56c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-22',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 22)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 22).",
            type: 'video',
            durationMinutes: 9,
            durationSeconds: 516,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2022.mp4?alt=media&token=1292b7a6-66dc-48a4-a970-bdafc6175f95",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2022.mp4?alt=media&token=1292b7a6-66dc-48a4-a970-bdafc6175f95", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-23',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 23)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 23).",
            type: 'video',
            durationMinutes: 16,
            durationSeconds: 941,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2023.mp4?alt=media&token=bef6e658-0ce5-4ba3-89ab-0f54b173acf1",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2023.mp4?alt=media&token=bef6e658-0ce5-4ba3-89ab-0f54b173acf1", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-24',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 24)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 24).",
            type: 'video',
            durationMinutes: 11,
            durationSeconds: 657,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2024.mp4?alt=media&token=50d40844-e224-4f18-9548-07b83274f8ce",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2024.mp4?alt=media&token=50d40844-e224-4f18-9548-07b83274f8ce", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-25',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 25)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 25).",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 484,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2025.mp4?alt=media&token=4e79fe06-3bf3-4582-b5ad-503ec7ff4ab5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2025.mp4?alt=media&token=4e79fe06-3bf3-4582-b5ad-503ec7ff4ab5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-26',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 26)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 26).",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 440,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2026.mp4?alt=media&token=fd65b44c-7999-4e99-b1cb-6e9a6292e51a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2026.mp4?alt=media&token=fd65b44c-7999-4e99-b1cb-6e9a6292e51a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-27',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Essential English Vocabulary (Part 27)",
            description: "Intermediate and advanced English vocabulary video lesson covering Essential English Vocabulary (Part 27).",
            type: 'video',
            durationMinutes: 15,
            durationSeconds: 918,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2027.mp4?alt=media&token=3c5102dd-6d8b-4796-a19c-6fec1dfe0995",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEssential%20English%20Vocabulary%2FEssential%20English%20Vocabulary%2027.mp4?alt=media&token=3c5102dd-6d8b-4796-a19c-6fec1dfe0995", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-28',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Country, Nationality and Language",
            description: "Intermediate and advanced English vocabulary video lesson covering Country, Nationality and Language.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 287,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%201%20-%20Country%2C%20Nationality%20and%20Language.mp4?alt=media&token=32807f02-2bbe-4d1b-88fe-7612c24bf14a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%201%20-%20Country%2C%20Nationality%20and%20Language.mp4?alt=media&token=32807f02-2bbe-4d1b-88fe-7612c24bf14a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-29',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "The Physical World",
            description: "Intermediate and advanced English vocabulary video lesson covering The Physical World.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 403,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%202%20-%20The%20physical%20World.mp4?alt=media&token=d1c3532b-0a3d-4eb7-970a-4c71a4ca08ee",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%202%20-%20The%20physical%20World.mp4?alt=media&token=d1c3532b-0a3d-4eb7-970a-4c71a4ca08ee", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-30',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Animals and Insects",
            description: "Intermediate and advanced English vocabulary video lesson covering Animals and Insects.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 250,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%203%20-%20Animals%20and%20Insects.mp4?alt=media&token=5cb856f5-6c47-4c37-9019-ab09cbaf380c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%203%20-%20Animals%20and%20Insects.mp4?alt=media&token=5cb856f5-6c47-4c37-9019-ab09cbaf380c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-31',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "The Body and Movement",
            description: "Intermediate and advanced English vocabulary video lesson covering The Body and Movement.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 268,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%204%20-The%20Body%20and%20Movement.mp4?alt=media&token=feb015bb-1bb9-4fbb-8c40-604a6d818812",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%204%20-The%20Body%20and%20Movement.mp4?alt=media&token=feb015bb-1bb9-4fbb-8c40-604a6d818812", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-32',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Describing Appearance",
            description: "Intermediate and advanced English vocabulary video lesson covering Describing Appearance.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 383,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%205%20-Describing%20appearance.mp4?alt=media&token=b31ba4ad-7520-456a-a0db-1192fd1c4649",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%205%20-Describing%20appearance.mp4?alt=media&token=b31ba4ad-7520-456a-a0db-1192fd1c4649", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-33',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Describing Character",
            description: "Intermediate and advanced English vocabulary video lesson covering Describing Character.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 348,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%206%20-Describing%20Character.mp4?alt=media&token=570aed4d-6572-4cc5-920a-6c637a127630",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%206%20-Describing%20Character.mp4?alt=media&token=570aed4d-6572-4cc5-920a-6c637a127630", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-34',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Feelings",
            description: "Intermediate and advanced English vocabulary video lesson covering Feelings.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 343,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%207%20-%20Feelings.mp4?alt=media&token=84598c5e-a63c-4f60-92fe-50cef58961e7",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%207%20-%20Feelings.mp4?alt=media&token=84598c5e-a63c-4f60-92fe-50cef58961e7", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-35',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Family and Friends",
            description: "Intermediate and advanced English vocabulary video lesson covering Family and Friends.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 349,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%208%20-.%20Family%20and%20Friends.mp4?alt=media&token=c4b2f862-cda7-4fcb-8c18-61f393fc8445",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%208%20-.%20Family%20and%20Friends.mp4?alt=media&token=c4b2f862-cda7-4fcb-8c18-61f393fc8445", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-36',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Growing Up",
            description: "Intermediate and advanced English vocabulary video lesson covering Growing Up.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 341,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%209%20-%20Growing%20up.mp4?alt=media&token=b7af22e0-15fa-471b-9648-ca5d3d4c1d60",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%209%20-%20Growing%20up.mp4?alt=media&token=b7af22e0-15fa-471b-9648-ca5d3d4c1d60", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-37',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Romance, Marriage and Divorce",
            description: "Intermediate and advanced English vocabulary video lesson covering Romance, Marriage and Divorce.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 350,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2010%20-Roman%2C%20Marriage%20and%20Divorce.mp4?alt=media&token=8f0888c6-bc60-416d-a89b-a28def474945",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2010%20-Roman%2C%20Marriage%20and%20Divorce.mp4?alt=media&token=8f0888c6-bc60-416d-a89b-a28def474945", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-38',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Daily Routine",
            description: "Intermediate and advanced English vocabulary video lesson covering Daily Routine.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 278,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2011%20-Daily%20routine.mp4?alt=media&token=5bdcd286-157c-43d4-9331-a86a855bb89e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2011%20-Daily%20routine.mp4?alt=media&token=5bdcd286-157c-43d4-9331-a86a855bb89e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-39',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "The Place Where You Live",
            description: "Intermediate and advanced English vocabulary video lesson covering The Place Where You Live.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 274,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2012%20-The%20place%20where%20you%20live.mp4?alt=media&token=3fb5c454-dc0a-45c2-85ce-c09a0fa8f65c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2012%20-The%20place%20where%20you%20live.mp4?alt=media&token=3fb5c454-dc0a-45c2-85ce-c09a0fa8f65c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-40',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Around the Home",
            description: "Intermediate and advanced English vocabulary video lesson covering Around the Home.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 264,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2013%20-%20Around%20the%20home.mp4?alt=media&token=3faf7bef-76f4-4ae8-8af3-223697183323",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2013%20-%20Around%20the%20home.mp4?alt=media&token=3faf7bef-76f4-4ae8-8af3-223697183323", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-41',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Money",
            description: "Intermediate and advanced English vocabulary video lesson covering Money.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 289,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2014%20-%20Money.mp4?alt=media&token=7c585e9e-54a7-473a-bb27-cec5753c78f8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2014%20-%20Money.mp4?alt=media&token=7c585e9e-54a7-473a-bb27-cec5753c78f8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-42',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Health",
            description: "Intermediate and advanced English vocabulary video lesson covering Health.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 338,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2015%20-Health.mp4?alt=media&token=14d5bf58-3374-4a3f-b735-c4942d97a217",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2015%20-Health.mp4?alt=media&token=14d5bf58-3374-4a3f-b735-c4942d97a217", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-43',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Clothes",
            description: "Intermediate and advanced English vocabulary video lesson covering Clothes.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 309,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2016%20-%20Clothes.mp4?alt=media&token=d6fed44d-b945-4342-9d61-551ad51e416e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2016%20-%20Clothes.mp4?alt=media&token=d6fed44d-b945-4342-9d61-551ad51e416e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-44',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Fashion and Buying Clothes",
            description: "Intermediate and advanced English vocabulary video lesson covering Fashion and Buying Clothes.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 345,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2017%20-Fashion%20and%20buying%20clothes.mp4?alt=media&token=9ae076aa-db7e-41ac-8eaf-1572115fe9c7",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2017%20-Fashion%20and%20buying%20clothes.mp4?alt=media&token=9ae076aa-db7e-41ac-8eaf-1572115fe9c7", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-45',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Shopping",
            description: "Intermediate and advanced English vocabulary video lesson covering Shopping.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 353,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2018%20-Shopping.mp4?alt=media&token=ac954d78-5fad-40d8-80af-c6fa0d6b5566",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2018%20-Shopping.mp4?alt=media&token=ac954d78-5fad-40d8-80af-c6fa0d6b5566", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-46',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Cooking",
            description: "Intermediate and advanced English vocabulary video lesson covering Cooking.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 347,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2019%20-Cooking.mp4?alt=media&token=285822b7-4ad7-41a9-a82b-1e5d510c955e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-47',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "City Life",
            description: "Intermediate and advanced English vocabulary video lesson covering City Life.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 368,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2020%20-City%20Life.mp4?alt=media&token=659992bd-5717-46b4-b374-3a04048fe9ac",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2020%20-City%20Life.mp4?alt=media&token=659992bd-5717-46b4-b374-3a04048fe9ac", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-48',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Life in the Country",
            description: "Intermediate and advanced English vocabulary video lesson covering Life in the Country.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 254,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2021%20-Life%20in%20the%20Country.mp4?alt=media&token=03fd7919-5113-4fee-91b7-47de4c967e2e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2021%20-Life%20in%20the%20Country.mp4?alt=media&token=03fd7919-5113-4fee-91b7-47de4c967e2e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-49',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Transport",
            description: "Intermediate and advanced English vocabulary video lesson covering Transport.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 423,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2022%20-Transport.mp4?alt=media&token=e6f8eb05-87c1-4283-9a15-ccbe1d32cb40",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2022%20-Transport.mp4?alt=media&token=e6f8eb05-87c1-4283-9a15-ccbe1d32cb40", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-50',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "On the Road",
            description: "Intermediate and advanced English vocabulary video lesson covering On the Road.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 245,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2023%20-%20On%20the%20road.mp4?alt=media&token=6a5ce3b1-f80a-4b06-9300-4b1c0477639e",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2023%20-%20On%20the%20road.mp4?alt=media&token=6a5ce3b1-f80a-4b06-9300-4b1c0477639e", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-51',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Notices and Warnings",
            description: "Intermediate and advanced English vocabulary video lesson covering Notices and Warnings.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 278,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2024%20-Notices%20and%20Warnings.mp4?alt=media&token=ccafe3a9-b4d5-43de-b17f-89563815e900",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2024%20-Notices%20and%20Warnings.mp4?alt=media&token=ccafe3a9-b4d5-43de-b17f-89563815e900", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-52',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Classroom Language",
            description: "Intermediate and advanced English vocabulary video lesson covering Classroom Language.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 262,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2025%20-Classroom%20Language.mp4?alt=media&token=9e678e09-9ed6-41df-8059-f31ddf80a39a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2025%20-Classroom%20Language.mp4?alt=media&token=9e678e09-9ed6-41df-8059-f31ddf80a39a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-53',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "School Education",
            description: "Intermediate and advanced English vocabulary video lesson covering School Education.",
            type: 'video',
            durationMinutes: 7,
            durationSeconds: 404,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2026%20-School%20education.mp4?alt=media&token=b07ec65e-8ec1-4ee0-9efa-9862f44e5669",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2026%20-School%20education.mp4?alt=media&token=b07ec65e-8ec1-4ee0-9efa-9862f44e5669", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-54',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Studying English and Taking Exams",
            description: "Intermediate and advanced English vocabulary video lesson covering Studying English and Taking Exams.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 378,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2027%20-%20Studying%20English%20and%20taking%20exams.mp4?alt=media&token=2c4f1b3c-b2fe-48c3-a9d9-9229b3655bc4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2027%20-%20Studying%20English%20and%20taking%20exams.mp4?alt=media&token=2c4f1b3c-b2fe-48c3-a9d9-9229b3655bc4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-55',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "University Education",
            description: "Intermediate and advanced English vocabulary video lesson covering University Education.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 499,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2028%20-University%20Education.mp4?alt=media&token=9bbd6eff-ed49-4bf0-a707-95c09a231ea0",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2028%20-University%20Education.mp4?alt=media&token=9bbd6eff-ed49-4bf0-a707-95c09a231ea0", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-56',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Jobs",
            description: "Intermediate and advanced English vocabulary video lesson covering Jobs.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 335,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2029%20-Jobs.mp4?alt=media&token=4bb3aa97-8b23-4d1d-96e2-bd630a79b482",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2029%20-Jobs.mp4?alt=media&token=4bb3aa97-8b23-4d1d-96e2-bd630a79b482", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-57',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Talking About Your Work",
            description: "Intermediate and advanced English vocabulary video lesson covering Talking About Your Work.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 389,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2030%20-.%20Talking%20about%20your%20Work.mp4?alt=media&token=f4526da7-f050-4eed-9bec-f3a83ac79cab",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2030%20-.%20Talking%20about%20your%20Work.mp4?alt=media&token=f4526da7-f050-4eed-9bec-f3a83ac79cab", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-58',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Making a Career",
            description: "Intermediate and advanced English vocabulary video lesson covering Making a Career.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 264,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2031%20-Making%20a%20career.mp4?alt=media&token=17cca107-a1a8-408c-8bcf-4adbb4f3b2aa",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2031%20-Making%20a%20career.mp4?alt=media&token=17cca107-a1a8-408c-8bcf-4adbb4f3b2aa", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-59',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Working in an Office",
            description: "Intermediate and advanced English vocabulary video lesson covering Working in an Office.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 245,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2032%20-Working%20in%20an%20office.mp4?alt=media&token=9cd26bb0-a64c-44e8-a13a-e36e64945b22",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2032%20-Working%20in%20an%20office.mp4?alt=media&token=9cd26bb0-a64c-44e8-a13a-e36e64945b22", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-60',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Running a Company",
            description: "Intermediate and advanced English vocabulary video lesson covering Running a Company.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 217,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2033%20-Running%20a%20company.mp4?alt=media&token=355432d9-88e7-4fbc-a594-663cbc1ab0bb",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2033%20-Running%20a%20company.mp4?alt=media&token=355432d9-88e7-4fbc-a594-663cbc1ab0bb", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-61',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Business and Finance",
            description: "Intermediate and advanced English vocabulary video lesson covering Business and Finance.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 349,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2034%20-Business%20and%20finance.mp4?alt=media&token=37be9513-37b4-46e2-97fd-2a859c339c55",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2034%20-Business%20and%20finance.mp4?alt=media&token=37be9513-37b4-46e2-97fd-2a859c339c55", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-62',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Competitive Sport",
            description: "Intermediate and advanced English vocabulary video lesson covering Competitive Sport.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 303,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2035%20-Competitive%20Sport.mp4?alt=media&token=6f5d5c48-9836-42f1-ab38-17dd09200cf9",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2035%20-Competitive%20Sport.mp4?alt=media&token=6f5d5c48-9836-42f1-ab38-17dd09200cf9", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-63',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Books and Films",
            description: "Intermediate and advanced English vocabulary video lesson covering Books and Films.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 329,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2036%20-Books%20and%20Films.mp4?alt=media&token=729f18fa-5a9d-4f90-90ba-fea2082f18ef",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2036%20-Books%20and%20Films.mp4?alt=media&token=729f18fa-5a9d-4f90-90ba-fea2082f18ef", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-64',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Special Events",
            description: "Intermediate and advanced English vocabulary video lesson covering Special Events.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 304,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2037%20-Special%20events.mp4?alt=media&token=236589f6-effa-417e-afff-f3eedff55d0a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2037%20-Special%20events.mp4?alt=media&token=236589f6-effa-417e-afff-f3eedff55d0a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-65',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Travel Bookings",
            description: "Intermediate and advanced English vocabulary video lesson covering Travel Bookings.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 200,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2038%20-Travel%20bookings.mp4?alt=media&token=4fc794f5-e32b-47e6-8c20-38192ed1a60c",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2038%20-Travel%20bookings.mp4?alt=media&token=4fc794f5-e32b-47e6-8c20-38192ed1a60c", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-66',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Air Travel",
            description: "Intermediate and advanced English vocabulary video lesson covering Air Travel.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 355,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2039%20-Air%20travel.mp4?alt=media&token=6476e551-51b8-45e5-adbc-ee868011d6ae",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2039%20-Air%20travel.mp4?alt=media&token=6476e551-51b8-45e5-adbc-ee868011d6ae", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-67',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Hotels and Restaurants",
            description: "Intermediate and advanced English vocabulary video lesson covering Hotels and Restaurants.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 245,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2040%20-%20Hotels%20and%20restaurants.mp4?alt=media&token=58942318-ed47-4bbe-bddb-bb302616b762",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2040%20-%20Hotels%20and%20restaurants.mp4?alt=media&token=58942318-ed47-4bbe-bddb-bb302616b762", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-68',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Sightseeing Holidays",
            description: "Intermediate and advanced English vocabulary video lesson covering Sightseeing Holidays.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 382,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2041%20-%20Sightseeing%20Holidays.mp4?alt=media&token=968c89a9-ba91-4b44-9bab-e039795bd6c8",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2041%20-%20Sightseeing%20Holidays.mp4?alt=media&token=968c89a9-ba91-4b44-9bab-e039795bd6c8", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-69',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Holidays by the Sea",
            description: "Intermediate and advanced English vocabulary video lesson covering Holidays by the Sea.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 258,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2042%20-%20Holidays%20by%20the%20sea.mp4?alt=media&token=a6f65270-7072-46d8-961f-80b233de2b54",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2042%20-%20Holidays%20by%20the%20sea.mp4?alt=media&token=a6f65270-7072-46d8-961f-80b233de2b54", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-70',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Newspapers and Television",
            description: "Intermediate and advanced English vocabulary video lesson covering Newspapers and Television.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 301,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2043%20-Newspapers%20and%20Television.mp4?alt=media&token=59d3d545-27b5-4337-8b8e-50cdcaf478a5",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2043%20-Newspapers%20and%20Television.mp4?alt=media&token=59d3d545-27b5-4337-8b8e-50cdcaf478a5", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-71',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Phoning and Texting",
            description: "Intermediate and advanced English vocabulary video lesson covering Phoning and Texting.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 263,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2044%20-Phoning%20and%20texting.mp4?alt=media&token=beb8cc15-d9e0-4bca-aa04-66b4e3a9353a",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2044%20-Phoning%20and%20texting.mp4?alt=media&token=beb8cc15-d9e0-4bca-aa04-66b4e3a9353a", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-72',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Computers",
            description: "Intermediate and advanced English vocabulary video lesson covering Computers.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 379,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2045%20-Computers.mp4?alt=media&token=da42190b-c588-4abe-95dd-ede029ae8d25",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2045%20-Computers.mp4?alt=media&token=da42190b-c588-4abe-95dd-ede029ae8d25", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-73',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Email and Internet",
            description: "Intermediate and advanced English vocabulary video lesson covering Email and Internet.",
            type: 'video',
            durationMinutes: 8,
            durationSeconds: 461,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2046%20-Email%20and%20Internet.mp4?alt=media&token=f1254e56-b043-4198-9460-07961262d7ab",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2046%20-Email%20and%20Internet.mp4?alt=media&token=f1254e56-b043-4198-9460-07961262d7ab", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-74',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Crime",
            description: "Intermediate and advanced English vocabulary video lesson covering Crime.",
            type: 'video',
            durationMinutes: 5,
            durationSeconds: 289,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2047%20-%20Crime.mp4?alt=media&token=169f3509-71d9-4a70-ba5c-90d91d179341",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2047%20-%20Crime.mp4?alt=media&token=169f3509-71d9-4a70-ba5c-90d91d179341", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-75',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Politics",
            description: "Intermediate and advanced English vocabulary video lesson covering Politics.",
            type: 'video',
            durationMinutes: 4,
            durationSeconds: 253,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2048%20-Politics.mp4?alt=media&token=ab280623-8ce2-421e-80bc-3057a80aec37",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2048%20-Politics.mp4?alt=media&token=ab280623-8ce2-421e-80bc-3057a80aec37", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-76',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "War and Violence",
            description: "Intermediate and advanced English vocabulary video lesson covering War and Violence.",
            type: 'video',
            durationMinutes: 3,
            durationSeconds: 181,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2049%20-%20War%20and%20Violence.mp4?alt=media&token=1902fc88-56ef-4720-9b46-a39587dff4fc",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2049%20-%20War%20and%20Violence.mp4?alt=media&token=1902fc88-56ef-4720-9b46-a39587dff4fc", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
          },
          {
            id: 'iav-lesson-77',
            moduleId: 'mod-inter-adv-vocab-core',
            title: "Time",
            description: "Intermediate and advanced English vocabulary video lesson covering Time.",
            type: 'video',
            durationMinutes: 6,
            durationSeconds: 386,
            videoUrl: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2050%20-Time.mp4?alt=media&token=2a9ef0b4-e90b-427a-bc9f-3e3b22977eb4",
            videoSources: [
              { label: 'Full HD 1080p', url: "https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FEnglish%20Vocabulary%20in%20Use%2FEnglish%20Vocabulary%20in%20use%2050%20-Time.mp4?alt=media&token=2a9ef0b4-e90b-427a-bc9f-3e3b22977eb4", resolution: '1080p' }
            ],
            videoThumbnail: 'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FThumbnails%2FVocabularies%20for%20Intermediate%20Thumbnail.png?alt=media&token=c0426398-c71a-49c4-a647-8ec8f9c26969'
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
