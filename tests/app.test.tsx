import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '../src/styles/theme-provider'
import { AppLayout } from '../src/layouts/app-layout'
import { HomePage } from '../src/pages/home-page'
import { ComponentsIndexPage } from '../src/pages/components-index'
import { ComponentDetailPage } from '../src/pages/component-detail-page'
import { NotFoundPage } from '../src/pages/not-found-page'
import App from '../src/App'
import { siteContent } from '../src/registry/content'

function renderWithRouter(initialEntry: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/components" element={<ComponentsIndexPage />} />
            <Route path="/components/:name" element={<ComponentDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  )
}

describe('App Layout and Router', () => {
  it('renders App with TopBar wordmark and Sidebar', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: siteContent.brand.name })).toHaveAttribute('href', '/')
    expect(screen.getByRole('complementary', { name: 'Sidebar navigation' })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: siteContent.nav.searchAriaLabel })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.home.title }),
    ).toBeInTheDocument()
  })

  it('renders all 14 components in the sidebar', () => {
    render(<App />)
    const items = Object.values(siteContent.sidebar.items)
    expect(items).toHaveLength(14)
    items.forEach((item) => {
      expect(screen.getByRole('link', { name: item })).toBeInTheDocument()
    })
  })

  it('renders components index page on /components', () => {
    renderWithRouter('/components')
    expect(
      screen.getByRole('heading', { level: 1, name: siteContent.componentsIndex.title }),
    ).toBeInTheDocument()
  })

  it('renders component page with playground for newly registered feedback components', () => {
    renderWithRouter('/components/alert')
    expect(screen.getByRole('heading', { level: 1, name: 'Alert' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: siteContent.componentPage.tabs.code })).toBeInTheDocument()
  })

  it('renders component page with playground for registered components', () => {
    renderWithRouter('/components/button')
    expect(screen.getByRole('heading', { level: 1, name: 'Button' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: siteContent.componentPage.tabs.code })).toBeInTheDocument()
  })

  it('renders not found page on unknown route with back home link', () => {
    renderWithRouter('/non-existent-route')
    expect(screen.getByRole('heading', { level: 1, name: siteContent.notFound.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: siteContent.notFound.backHome })).toHaveAttribute('href', '/')
  })
})
