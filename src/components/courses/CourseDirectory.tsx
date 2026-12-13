import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { courses, filterOptions, type CourseCategory, type CourseLevel } from '@/data/courses'
import { CourseCard } from './CourseCard'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function CourseDirectory() {
  const { lang, t, isHi } = useLanguage()
  const [filter, setFilter] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState<'all' | CourseLevel>('all')

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesFilter =
        filter === 'all' || course.categories.includes(filter as CourseCategory) || course.category === filter
      const hay = `${course.titleEn} ${course.titleHi} ${course.shortEn} ${course.shortHi}`.toLowerCase()
      const matchesQuery = !query.trim() || hay.includes(query.trim().toLowerCase())
      const matchesLevel = level === 'all' || course.level === level || course.level === 'all-levels'
      return matchesFilter && matchesQuery && matchesLevel
    })
  }, [filter, query, level])

  return (
    <div>
      <div className="flex flex-col gap-5 mb-10">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-cosmic/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchCourses}
            className="w-full rounded-sm border border-sand bg-ivory pl-10 pr-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={cn(
                'rounded-sm px-3 py-1.5 text-xs tracking-[0.12em] uppercase border transition-colors',
                filter === opt.id
                  ? 'bg-midnight text-ivory border-midnight'
                  : 'bg-transparent text-cosmic/70 border-sand hover:border-gold/50',
                isHi && 'tracking-normal normal-case font-hindi',
              )}
            >
              {lang === 'hi' ? opt.labelHi : opt.labelEn}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold mr-1">{t.common.level}</span>
          {(['all', 'beginner', 'intermediate', 'advanced', 'all-levels'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevel(lv)}
              className={cn(
                'rounded-sm px-3 py-1 text-xs border transition-colors',
                level === lv ? 'border-gold text-midnight bg-champagne/40' : 'border-sand text-cosmic/60',
              )}
            >
              {lv === 'all'
                ? lang === 'hi'
                  ? 'सभी'
                  : 'All'
                : lv === 'beginner'
                  ? t.common.beginner
                  : lv === 'intermediate'
                    ? t.common.intermediate
                    : lv === 'advanced'
                      ? t.common.advanced
                      : t.common.allLevels}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className={`text-cosmic/60 ${isHi ? 'font-hindi' : ''}`}>{t.common.noCourses}</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1.334rem)]"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
