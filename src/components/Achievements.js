import React, { useState, useEffect } from 'react'
import { Container } from 'react-bootstrap'
import { FiAward, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi'
import bsaCert from '../assets/e-certificate/BSA.jpeg'
import sascCert from '../assets/e-certificate/sasc-mentor.jpeg'
import fpCert from '../assets/e-certificate/FP.png'
import flCert from '../assets/e-certificate/FL.png'

const CERTIFICATES = [
  {
    id: 'sasc-mentor',
    title: 'SASC Mentoring Program (Even Period 2024/2025)',
    issuer: 'BINUS University (Student Advisory & Support Center)',
    date: 'February 4, 2026',
    category: 'Mentorship',
    image: sascCert
  },
  {
    id: 'freshmen-partner',
    title: 'Freshmen Partner (First Year Program B28)',
    issuer: 'BINUS University',
    date: 'November 5, 2025',
    category: 'Leadership',
    image: fpCert
  },
  {
    id: 'bsa-scholarship',
    title: 'BINUS Square Ambassador Scholarship (Housing Coordinator)',
    issuer: 'Student Support Office @ BINUS Square',
    date: 'Period of 2024 - 2025',
    category: 'Scholarship',
    image: bsaCert
  },
  {
    id: 'freshmen-leader',
    title: 'Freshmen Leader (First Year Program B28)',
    issuer: 'BINUS University',
    date: 'January 14, 2025',
    category: 'Leadership',
    image: flCert
  }
]

export const Achievements = () => {
  const [selectedIdx, setSelectedIdx] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIdx === null) return
      if (e.key === 'Escape') {
        setSelectedIdx(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev + 1) % CERTIFICATES.length)
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length)
      }
    }

    if (selectedIdx !== null) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedIdx])

  const activeCert = selectedIdx !== null ? CERTIFICATES[selectedIdx] : null

  return (
    <section className="section-container" id="achievements">
      <Container>
        <div className="section-header-block">
          <span className="section-category-tag">Verified Credentials</span>
          <h2 className="section-main-heading">Achievements &amp; Certificates</h2>
          <p className="section-description">
            Official certificates and recognitions across software engineering, mentoring, leadership, and scholarship programs.
          </p>
        </div>

        <div className="achievements-grid">
          {CERTIFICATES.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              className="achievement-card"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`View ${cert.title} certificate`}
            >
              <div className="achievement-card-head">
                <div className="achievement-card-meta">
                  <span className="achievement-category-pill">
                    <FiAward size={12} aria-hidden="true" />
                    <span>{cert.category}</span>
                  </span>
                  <span className="achievement-date-text">{cert.date}</span>
                </div>
                <h3 className="achievement-card-title">{cert.title}</h3>
                <span className="achievement-card-issuer">{cert.issuer}</span>
              </div>

              <div className="achievement-img-frame">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate issued by ${cert.issuer}`}
                  className="achievement-img"
                  loading="lazy"
                />
                <span className="achievement-zoom-hint" aria-hidden="true">
                  <FiMaximize2 size={14} />
                  <span>Inspect</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {activeCert && (
        <div
          className="modal-backdrop-overlay"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
        >
          <div
            className="modal-sheet-window cert-lightbox-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mac-modal-header">
              <div className="mac-traffic-lights">
                <span className="mac-dot red" onClick={() => setSelectedIdx(null)} title="Close"></span>
                <span className="mac-dot yellow"></span>
                <span className="mac-dot green"></span>
              </div>
              <span className="mac-modal-title" id="cert-lightbox-title">
                {activeCert.title}
              </span>
              <button
                type="button"
                className="modal-close-x"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close certificate preview"
              >
                &times;
              </button>
            </div>

            <div className="cert-lightbox-body">
              <img
                src={activeCert.image}
                alt={`${activeCert.title} certificate`}
                className="cert-lightbox-img"
              />
            </div>

            <div className="cert-lightbox-footer">
              <div className="cert-lightbox-info">
                <span className="cert-lightbox-issuer">{activeCert.issuer}</span>
                <span className="cert-lightbox-date">{activeCert.date}</span>
              </div>
              <div className="cert-lightbox-nav">
                <button
                  type="button"
                  className="cert-nav-btn"
                  onClick={() => setSelectedIdx((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length)}
                  aria-label="Previous certificate"
                >
                  <FiChevronLeft size={16} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="cert-nav-btn"
                  onClick={() => setSelectedIdx((prev) => (prev + 1) % CERTIFICATES.length)}
                  aria-label="Next certificate"
                >
                  <span>Next</span>
                  <FiChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
