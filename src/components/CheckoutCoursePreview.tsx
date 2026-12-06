import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Lock, Play, X } from 'lucide-react';
import { Course } from '../types';

export interface PreviewVideoInfo {
  title: string;
  videoUrl: string;
  lessonId?: string;
}

const DEDICATED_COURSE_PREVIEW_VIDEOS: Record<string, string> = {
  'course-english-beginners-a1-a2':
    'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVideo%20Thumbnails%2FVideo%20Thumbnail%201.mp4?alt=media&token=8e5186ec-ba60-4b9e-9883-b87242bd9278',
  'course-english-for-beginners':
    'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVideo%20Thumbnails%2FVideo%20Thumbnail%202.mp4?alt=media&token=515d8769-80bb-45b8-87fd-542d6f1a209e',
  'course-english-advanced-c1-c2':
    'https://firebasestorage.googleapis.com/v0/b/keiyian-farm.firebasestorage.app/o/Courses%2FVideo%20Thumbnails%2FVideo%20Thumbnail%203.mp4?alt=media&token=ecd43953-ce57-4d12-be37-e404a1c17d10',
};

export function getCoursePreviewVideo(course: Course): PreviewVideoInfo | null {
  if (!course) return null;

  const dedicatedUrl = DEDICATED_COURSE_PREVIEW_VIDEOS[course.id];
  if (dedicatedUrl) {
    return {
      title: `${course.title} — Course Preview`,
      videoUrl: dedicatedUrl,
    };
  }

  // Title-based fallback in case a course record has a different Firestore ID
  const lowerTitle = (course.title || '').toLowerCase();
  if (lowerTitle.includes('grammar course for beginners') || (lowerTitle.includes('beginner') && lowerTitle.includes('a1'))) {
    return {
      title: `${course.title} — Course Preview`,
      videoUrl: DEDICATED_COURSE_PREVIEW_VIDEOS['course-english-beginners-a1-a2'],
    };
  }
  if (lowerTitle.includes('vocabularies for beginner') || (lowerTitle.includes('intermediate') && !lowerTitle.includes('advanced'))) {
    return {
      title: `${course.title} — Course Preview`,
      videoUrl: DEDICATED_COURSE_PREVIEW_VIDEOS['course-english-for-beginners'],
    };
  }
  if (lowerTitle.includes('advanced')) {
    return {
      title: `${course.title} — Course Preview`,
      videoUrl: DEDICATED_COURSE_PREVIEW_VIDEOS['course-english-advanced-c1-c2'],
    };
  }

  if (!course.modules?.length) return null;
  for (const mod of course.modules) {
    if (!mod.lessons?.length) continue;
    for (const lesson of mod.lessons) {
      const url = lesson.videoUrl?.trim() || lesson.videoSources?.[0]?.url?.trim();
      if (url) {
        return {
          title: lesson.title,
          videoUrl: url,
          lessonId: lesson.id,
        };
      }
    }
  }
  return null;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
      if (parsed.pathname.startsWith('/embed/')) {
        return `${url}${url.includes('?') ? '&' : '?'}autoplay=1&rel=0`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

interface CheckoutVideoPreviewProps {
  course: Course;
  isPlaying: boolean;
  onPlay: () => void;
  onClose: () => void;
}

export const CheckoutVideoPreview: React.FC<CheckoutVideoPreviewProps> = ({
  course,
  isPlaying,
  onPlay,
  onClose,
}) => {
  const preview = useMemo(() => getCoursePreviewVideo(course), [course]);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [course.id, isPlaying]);

  const youtubeEmbed = preview ? getYouTubeEmbedUrl(preview.videoUrl) : null;

  return (
    <div className="space-y-2">
      <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 relative border border-slate-200/80 dark:border-slate-800 group">
        {isPlaying && preview ? (
          <>
            {youtubeEmbed ? (
              <iframe
                src={youtubeEmbed}
                title={`Preview: ${preview.title}`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : videoError ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-slate-950 text-slate-300 space-y-2">
                <p className="text-xs font-medium">Preview video could not be loaded.</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  Back to thumbnail
                </button>
              </div>
            ) : (
              <video
                key={preview.videoUrl}
                src={preview.videoUrl}
                poster={course.thumbnail}
                controls
                autoPlay
                playsInline
                preload="metadata"
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                onError={() => setVideoError(true)}
                className="w-full h-full object-contain bg-black"
              />
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close course preview video"
              className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </>
        ) : (
          <>
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {preview && (
              <button
                type="button"
                onClick={onPlay}
                aria-label={`Play preview of ${course.title}`}
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/70 via-black/25 to-black/10 group-hover:via-black/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <span className="w-14 h-14 rounded-full bg-white/95 text-slate-900 shadow-xl flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-[#22C55E] group-hover:text-white">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
                <span className="absolute bottom-2.5 left-3 right-3 text-center text-[11px] font-semibold text-white drop-shadow">
                  Preview this course
                </span>
              </button>
            )}
          </>
        )}
      </div>

      {isPlaying && preview && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="truncate">
            <span className="font-semibold text-[#22C55E]">Free preview:</span> {preview.title}
          </span>
        </div>
      )}
    </div>
  );
};

interface CheckoutLockedCurriculumProps {
  course: Course;
  onPlayPreview?: () => void;
  onLockedClick?: (lessonTitle: string) => void;
}

export const CheckoutLockedCurriculum: React.FC<CheckoutLockedCurriculumProps> = ({
  course,
  onPlayPreview,
  onLockedClick,
}) => {
  const modules = course.modules || [];
  const totalLessons = useMemo(
    () => modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || course.totalLessonsCount || 0,
    [modules, course.totalLessonsCount]
  );
  const previewLessonId = useMemo(() => getCoursePreviewVideo(course)?.lessonId, [course]);

  // Keep modules collapsed by default until clicked by the student
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setExpandedModules({});
  }, [course.id]);

  if (modules.length === 0) return null;

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  return (
    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          What's Included
        </span>
        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
          {modules.length} {modules.length === 1 ? 'module' : 'modules'} • {totalLessons} lessons
        </span>
      </div>

      <div className="max-h-60 overflow-y-auto rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 divide-y divide-slate-200/70 dark:divide-slate-800">
        {modules.map((mod, modIndex) => {
          const isOpen = !!expandedModules[mod.id];
          const lessonCount = mod.lessons?.length || 0;
          return (
            <div key={mod.id}>
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-slate-700 dark:text-slate-200' : ''
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {modIndex + 1}. {mod.title}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lessonCount} {lessonCount === 1 ? 'lesson' : 'lessons'}
                    </div>
                  </div>
                </div>
                <Lock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" aria-label="Locked until purchase" />
              </button>

              {isOpen && mod.lessons && mod.lessons.length > 0 && (
                <div className="bg-white/80 dark:bg-slate-900/60 divide-y divide-slate-100 dark:divide-slate-800/70 border-t border-slate-200/60 dark:border-slate-800">
                  {mod.lessons.map((lesson) => {
                    const isPreview = lesson.id === previewLessonId && !!onPlayPreview;
                    if (isPreview) {
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={onPlayPreview}
                          className="w-full px-3 py-2 pl-8 flex items-center justify-between gap-2 text-left hover:bg-emerald-50/70 dark:hover:bg-emerald-950/20 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Play className="w-3 h-3 text-[#22C55E] fill-current flex-shrink-0" />
                            <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                              {lesson.title}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-[#22C55E] flex-shrink-0">
                            Preview
                          </span>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onLockedClick?.(lesson.title)}
                        className="w-full px-3 py-2 pl-8 flex items-center justify-between gap-2 text-left text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-not-allowed"
                        title="Complete purchase to unlock this lesson"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Lock className="w-3 h-3 text-slate-400 flex-shrink-0" />
                          <span className="text-[11px] truncate">{lesson.title}</span>
                        </div>
                        {(lesson.durationSeconds || lesson.durationMinutes > 0) && (
                          <span className="text-[10px] text-slate-400 flex-shrink-0 font-mono">
                            {lesson.durationSeconds && lesson.durationSeconds > 0
                              ? `${Math.floor(lesson.durationSeconds / 60)}:${String(lesson.durationSeconds % 60).padStart(2, '0')}`
                              : `${lesson.durationMinutes}m`}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        <Lock className="w-3 h-3 text-slate-400 flex-shrink-0" />
        <span>All locked lessons unlock immediately after enrollment.</span>
      </div>
    </div>
  );
};
