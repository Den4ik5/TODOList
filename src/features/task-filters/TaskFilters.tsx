import { Autocomplete, Box, MenuItem, Stack, TextField } from '@mui/material'
import { useEffect, useState } from 'react'
import type { TaskFilters as TaskFiltersType, Tag } from '../../types'

interface TaskFiltersProps {
  filters: TaskFiltersType
  tags: Tag[]
  onChange: (patch: Partial<TaskFiltersType>) => void
}

export const TaskFilters = ({ filters, tags, onChange }: TaskFiltersProps) => {
  const [searchDraft, setSearchDraft] = useState(filters.search)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (searchDraft !== filters.search) {
        onChange({ search: searchDraft, page: 1 })
      }
    }, 400)

    return () => window.clearTimeout(timeoutId)
  }, [searchDraft, filters.search, onChange])

  return (
    <Stack direction={{ xs: 'column', md: 'row' }} sx={{ maxWidth: '100vw', display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
      <TextField
        label="Search"
        value={searchDraft}
        onChange={(event) => setSearchDraft(event.target.value)}
        size="small"
      />
      <TextField
        select
        label="Status"
        value={filters.status}
        onChange={(event) => onChange({ status: event.target.value as TaskFiltersType['status'], page: 1 })}
        size="small"
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="todo">To do</MenuItem>
        <MenuItem value="inProgress">In progress</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </TextField>
      <TextField
        select
        label="Priority"
        value={filters.priority}
        onChange={(event) =>
          onChange({ priority: event.target.value as TaskFiltersType['priority'], page: 1 })
        }
        size="small"
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="low">Low</MenuItem>
        <MenuItem value="medium">Medium</MenuItem>
        <MenuItem value="high">High</MenuItem>
      </TextField>
      <Autocomplete
        size="small"
        options={tags}
        getOptionLabel={(option) => option.name}
        value={tags.find((tag) => tag.name === filters.tag) ?? null}
        onChange={(_event, value) => onChange({ tag: value?.name ?? '', page: 1 })}
        renderInput={(params) => <TextField {...params} label="Tag" />}
        sx={{ minWidth: 220 }}
      />
      <TextField
        select
        label="Sort"
        value={`${filters.sortBy}:${filters.sortOrder}`}
        onChange={(event) => {
          const [sortBy, sortOrder] = event.target.value.split(':')
          onChange({
            sortBy: sortBy as TaskFiltersType['sortBy'],
            sortOrder: sortOrder as TaskFiltersType['sortOrder'],
          })
        }}
        size="small"
        sx={{ minWidth: 220 }}
      >
        <MenuItem value="createdAt:desc">Created date (newest)</MenuItem>
        <MenuItem value="createdAt:asc">Created date (oldest)</MenuItem>
        <MenuItem value="deadline:asc">Deadline (closest)</MenuItem>
        <MenuItem value="deadline:desc">Deadline (latest)</MenuItem>
      </TextField>
      <Box>
        <TextField
          label="Per page"
          type="number"
          size="small"
          value={filters.limit}
          onChange={(event) => onChange({ limit: Math.max(1, Number(event.target.value) || 1), page: 1 })}
          sx={{ width: 120 }}
        />
      </Box>
    </Stack>
  )
}
