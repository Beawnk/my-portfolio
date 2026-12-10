import { describe, expect, it } from 'vitest'
import { mergeProjects } from '../utils/projects.js'

const projectsData = [
  { id: 1, imageUrl: '/a.jpg', tech: 'Vue.js' },
  { id: 2, imageUrl: '/b.jpg', tech: 'JavaScript' },
  { id: 3, imageUrl: '/c.jpg', tech: 'CSS' },
]

describe('mergeProjects', () => {
  it('joins the shared data with the texts of the same id', () => {
    const texts = [{ id: 2, title: 'Two', description: 'Second' }]
    expect(mergeProjects(projectsData, texts)).toEqual([
      { id: 2, imageUrl: '/b.jpg', tech: 'JavaScript', title: 'Two', description: 'Second' },
    ])
  })

  it('keeps the order of the shared data, not of the texts', () => {
    const texts = [{ id: 3, title: 'Three' }, { id: 1, title: 'One' }]
    expect(mergeProjects(projectsData, texts).map(project => project.id)).toEqual([1, 3])
  })

  it('skips projects without text in the current language', () => {
    const texts = [{ id: 1, title: 'One' }, { id: 2, description: 'no title' }]
    expect(mergeProjects(projectsData, texts).map(project => project.id)).toEqual([1])
  })

  it('returns an empty list while the texts are not loaded', () => {
    expect(mergeProjects(projectsData, null)).toEqual([])
    expect(mergeProjects(projectsData, undefined)).toEqual([])
  })
})
