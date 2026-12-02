import React from 'react'
import { AboutSection } from '../components/aboutSection'
import { GitHubStats } from '../components/githubStats'

export const AboutPage = () => {
  return (
    <div className="page-route-enter" style={{ paddingTop: '90px' }}>
      <AboutSection />
      <GitHubStats />
    </div>
  )
}
