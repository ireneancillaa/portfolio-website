import React, { useState, useEffect, useRef } from 'react'
import { Container } from 'react-bootstrap'
import { FiAward, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi'
import * as pdfjsLib from 'pdfjs-dist/build/pdf'
import bsaCert from '../assets/e-certificate/BSA.jpeg'
import sascCert from '../assets/e-certificate/sasc-mentor.jpeg'
import fpCertPdf from '../assets/e-certificate/FP.pdf'
import flCertPdf from '../assets/e-certificate/FL.pdf'
import osCertPdf from '../assets/e-certificate/OS.pdf'
import aiCertPdf from '../assets/e-certificate/AI.pdf'

pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ''}/pdf.worker.min.js`

const CERTIFICATES = [
  {
    id: 'saylor-ai',
    title: 'CS205: Building with Artificial Intelligence',
    issuer: 'Saylor University',
    date: 'December 2, 2026',
    category: 'Coursework',
    type: 'pdf',
    src: aiCertPdf,
    pageCount: 2
  },
  {
    id: 'saylor-os',
    title: 'CS401: Operating Systems',
    issuer: 'Saylor University',
    date: 'December 1, 2026',
    category: 'Coursework',
    type: 'pdf',
    src: osCertPdf,
    pageCount: 2
  },
  {
    id: 'sasc-mentor',
    title: 'SASC Mentoring Program (Even Period 2024/2025)',
    issuer: 'BINUS University (Student Advisory & Support Center)',
    date: 'February 4, 2026',
    category: 'Mentorship',
    type: 'image',
    src: sascCert,
    pageCount: 1
  },
  {
    id: 'freshmen-partner',
    title: 'Freshmen Partner (First Year Program B28)',
    issuer: 'BINUS University',
    date: 'November 5, 2025',
    category: 'Leadership',
    type: 'pdf',
    src: fpCertPdf,
    pageCount: 1
  },
  {
    id: 'bsa-scholarship',
    title: 'BINUS Square Ambassador Scholarship (Housing Coordinator)',
    issuer: 'Student Support Office @ BINUS Square',
    date: 'Period of 2024 - 2025',
    category: 'Scholarship',
    type: 'image',
    src: bsaCert,
    pageCount: 1
  },
  {
    id: 'freshmen-leader',
    title: 'Freshmen Leader (First Year Program B28)',
    issuer: 'BINUS University',
    date: 'January 14, 2025',
    category: 'Leadership',
    type: 'pdf',
    src: flCertPdf,
    pageCount: 1
  }
]

const PdfPageCanvas = ({ src, pageNumber = 1, scale = 1.6, className = '', ariaLabel }) => {
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    let renderTask = null
    setStatus('loading')

    async function renderPage() {
      try {
        const loadingTask = pdfjsLib.getDocument(src)
        const pdf = await loadingTask.promise
        if (cancelled) return

        const page = await pdf.getPage(Math.min(pageNumber, pdf.numPages))
        if (cancelled) return

        const viewport = page.getViewport({ scale })
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        canvas.width = viewport.width
        canvas.height = viewport.height

        renderTask = page.render({ canvasContext: ctx, viewport })
        await renderTask.promise
        if (!cancelled) setStatus('ready')
      } catch (err) {
        if (!cancelled && err?.name !== 'RenderingCancelledException') {
          setStatus('error')
        }
      }
    }

    renderPage()
    return () => {
      cancelled = true
      if (renderTask) {
        try {
          renderTask.cancel()
        } catch {
          // ignore
        }
      }
    }
  }, [src, pageNumber, scale])

  return (
    <>
      <canvas
        ref={canvasRef}
        className={className}
        aria-label={ariaLabel}
        style={{ opacity: status === 'ready' ? 1 : 0, transition: 'opacity 0.25s ease' }}
      />
      {status === 'error' && (
        <div className="cert-pdf-error">Unable to render PDF preview.</div>
      )}
    </>
  )
}

export const Achievements = () => {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [pageIdx, setPageIdx] = useState(0)

  const openCert = (idx) => {
    setSelectedIdx(idx)
    setPageIdx(0)
  }

  const stepCert = (delta) => {
    setSelectedIdx((prev) => (prev + delta + CERTIFICATES.length) % CERTIFICATES.length)
    setPageIdx(0)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIdx === null) return
      if (e.key === 'Escape') {
        setSelectedIdx(null)
      } else if (e.key === 'ArrowRight') {
        stepCert(1)
      } else if (e.key === 'ArrowLeft') {
        stepCert(-1)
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
              onClick={() => openCert(idx)}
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
                {cert.type === 'pdf' ? (
                  <PdfPageCanvas
                    src={cert.src}
                    pageNumber={1}
                    scale={1.4}
                    className="achievement-img"
                    ariaLabel={`${cert.title} certificate issued by ${cert.issuer}`}
                  />
                ) : (
                  <img
                    src={cert.src}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    className="achievement-img"
                    loading="lazy"
                  />
                )}
                <span className="achievement-zoom-hint" aria-hidden="true">
                  <FiMaximize2 size={14} />
                  <span>{cert.pageCount > 1 ? `Inspect (${cert.pageCount} Pages)` : 'Inspect'}</span>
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

            {activeCert.pageCount > 1 && (
              <div className="cert-page-switcher" role="tablist" aria-label="Certificate pages">
                {Array.from({ length: activeCert.pageCount }).map((_, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    role="tab"
                    aria-selected={pageIdx === pIdx}
                    className={`cert-page-btn ${pageIdx === pIdx ? 'active' : ''}`}
                    onClick={() => setPageIdx(pIdx)}
                  >
                    Page {pIdx + 1}
                  </button>
                ))}
              </div>
            )}

            <div className="cert-lightbox-body">
              {activeCert.type === 'pdf' ? (
                <PdfPageCanvas
                  src={activeCert.src}
                  pageNumber={pageIdx + 1}
                  scale={2.0}
                  className="cert-lightbox-img"
                  ariaLabel={`${activeCert.title} certificate page ${pageIdx + 1}`}
                />
              ) : (
                <img
                  src={activeCert.src}
                  alt={`${activeCert.title} certificate`}
                  className="cert-lightbox-img"
                />
              )}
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
                  onClick={() => stepCert(-1)}
                  aria-label="Previous certificate"
                >
                  <FiChevronLeft size={16} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="cert-nav-btn"
                  onClick={() => stepCert(1)}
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
