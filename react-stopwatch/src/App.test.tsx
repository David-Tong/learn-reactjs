import { StrictMode } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

function advanceTime(milliseconds: number) {
  act(() => {
    vi.advanceTimersByTime(milliseconds)
  })
}

function clickButton(name: 'Start' | 'Pause') {
  fireEvent.click(screen.getByRole('button', { name, exact: true }))
}

function expectCount(count: number) {
  expect(screen.getByRole('paragraph').textContent).toBe(String(count))
}

describe('App stopwatch', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    render(<StrictMode><App /></StrictMode>)
  })

  afterEach(() => {
    cleanup()
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it('renders the controls and remains at zero before starting', () => {
    expect(screen.getByRole('button', { name: 'Start', exact: true })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Pause', exact: true })).toBeTruthy()
    expectCount(0)

    advanceTime(1000)

    expectCount(0)
  })

  it('increments only when each 1000 millisecond interval completes', () => {
    clickButton('Start')

    advanceTime(999)
    expectCount(0)
    advanceTime(1)
    expectCount(1)
    advanceTime(99000)
    expectCount(100)
  })

  it('keeps the same rate and interval when Start is clicked while running', () => {
    clickButton('Start')
    advanceTime(1500)
    expectCount(1)

    clickButton('Start')
    clickButton('Start')
    advanceTime(500)
    expectCount(2)
    advanceTime(8000)
    expectCount(10)
  })

  it('holds the count while paused and resumes without resetting it', () => {
    clickButton('Start')
    advanceTime(3500)
    expectCount(3)

    clickButton('Pause')
    advanceTime(1000)
    expectCount(3)

    clickButton('Start')
    advanceTime(999)
    expectCount(3)
    advanceTime(1)
    expectCount(4)
    advanceTime(2000)
    expectCount(6)
  })

  it('allows repeated pauses before starting and after stopping', () => {
    clickButton('Pause')
    clickButton('Pause')
    advanceTime(100)
    expectCount(0)

    clickButton('Start')
    advanceTime(1000)
    clickButton('Pause')
    clickButton('Pause')
    advanceTime(100)
    expectCount(1)

    clickButton('Start')
    advanceTime(1000)
    expectCount(2)
  })

  it.each(['idle', 'running', 'paused'] as const)(
    'leaves no active timers when unmounted while %s',
    (state) => {
      if (state !== 'idle') {
        clickButton('Start')
        advanceTime(2000)
        expectCount(2)
        expect(vi.getTimerCount()).toBe(1)
      }
      if (state === 'paused') clickButton('Pause')

      cleanup()

      expect(vi.getTimerCount()).toBe(0)
    },
  )
})

