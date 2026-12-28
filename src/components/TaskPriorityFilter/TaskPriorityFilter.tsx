import { useId, useMemo, useState } from 'react'
import type { KeyboardEvent } from 'react'
import styles from './TaskPriorityFilter.module.css'

interface TaskItem {
  id: string
  title: string
  status: 'active' | 'completed'
  priority: 'high' | 'medium' | 'low'
}

interface TaskPriorityFilterProps {
  /** Tasks to filter. Falls back to the sample internal data when omitted. */
  tasks?: TaskItem[]
}

const SAMPLE_TASKS: TaskItem[] = [
  { id: '1', title: 'Fix login redirect bug', status: 'active', priority: 'high' },
  { id: '2', title: 'Write release notes', status: 'completed', priority: 'medium' },
  { id: '3', title: 'Review pull request #42', status: 'active', priority: 'high' },
  { id: '4', title: 'Update onboarding docs', status: 'completed', priority: 'low' },
  { id: '5', title: 'Plan sprint backlog', status: 'active', priority: 'medium' },
  { id: '6', title: 'Back up project files', status: 'completed', priority: 'low' },
  { id: '7', title: 'Investigate slow dashboard query', status: 'active', priority: 'high' },
  { id: '8', title: 'Send weekly status update', status: 'completed', priority: 'medium' },
]

const PRIORITY_BADGE_CLASS: Record<TaskItem['priority'], string> = {
  high: styles.priorityHigh,
  medium: styles.priorityMedium,
  low: styles.priorityLow,
}

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
] as const

function TaskPriorityFilter({ tasks = SAMPLE_TASKS }: TaskPriorityFilterProps) {
  const baseId = useId().replace(/:/g, '')
  const headingId = `${baseId}-heading`
  const searchInputId = `${baseId}-task-search`
  const searchHintId = `${baseId}-task-search-hint`
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<(typeof STATUS_FILTERS)[number]['value']>('all');

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesStatus = activeFilter === 'all' || task.status === activeFilter
      const matchesSearch = query === '' || task.title.toLowerCase().includes(query)
      return matchesStatus && matchesSearch
    })
  }, [tasks, activeFilter, searchQuery])

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      setSearchQuery('')
    }
  }

  function handleResetFilters() {
    setSearchQuery('')
    setActiveFilter('all')
  }

  return (
    <section className={styles.widget} aria-labelledby={headingId}>
      <div className={styles.toolbar}>
        <h2 id={headingId} className={styles.heading}>
          <span className={styles.headingPrefix} aria-hidden="true">{'//'}</span> Tasks
        </h2>

        <div className={styles.searchGroup}>
          <label className={styles.label} htmlFor={searchInputId}>
            Search
          </label>
          <input
            id={searchInputId}
            aria-describedby={searchHintId}
            className={styles.searchInput}
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search by task title…"
            autoComplete="off"
          />
          <p id={searchHintId} className={styles.hint}><kbd>Esc</kbd> clears</p>
        </div>

        <div className={styles.pills} role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.value
            return (
              <button
                key={filter.value}
                type="button"
                className={`${styles.pill} ${isSelected ? styles.pillActive : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        <p className={styles.resultCount} aria-live="polite">
          {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} shown
        </p>
      </div>

      {tasks.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No tasks yet.</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No tasks match your search and filter.</p>
          <button type="button" className={styles.resetButton} onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <ul className={styles.taskList}>
          {filteredTasks.map((task) => (
            <li key={task.id} className={styles.taskItem}>
              <span
                className={`${styles.taskTitle} ${task.status === 'completed' ? styles.taskTitleCompleted : ''}`}
              >
                {task.title}
              </span>
              <span className={styles.badges}>
                <span className={`${styles.badge} ${PRIORITY_BADGE_CLASS[task.priority]}`}>
                  {task.priority}
                </span>
                <span
                  className={`${styles.badge} ${task.status === 'completed' ? styles.statusCompleted : styles.statusActive}`}
                >
                  {task.status}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TaskPriorityFilter
