'use client'
import { useState } from 'react'
import type { Screen, FormData, AnalysisResult, BatTuResult } from '@/types'
import { calcBatTu } from '@/lib/battu'
import Header from '@/components/Header'
import LandingScreen from '@/components/LandingScreen'
import FormScreen from '@/components/FormScreen'
import LoadingScreen from '@/components/LoadingScreen'
import ResultsScreen from '@/components/ResultsScreen'

const DEFAULT_FORM: FormData = {
  day: '', month: '', year: '',
  hourChi: '',
  gender: 'nu',
  name: '', phone: '',
  interests: ['pttm'],
  photoBase64: null,
  photoMediaType: 'image/jpeg',
  photoDataUrl: null,
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [batTu, setBatTu] = useState<BatTuResult | null>(null)
  const [loading, setLoading] = useState(false)

  function updateForm(updates: Partial<FormData>) {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  async function handleSubmit() {
    setLoading(true)
    setScreen('loading')

    const day = parseInt(formData.day)
    const month = parseInt(formData.month)
    const year = parseInt(formData.year)
    const hourChi = formData.hourChi || null
    const bt = calcBatTu(day, month, year, hourChi)
    setBatTu(bt)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batTu: bt,
          name: formData.name,
          gender: formData.gender,
          day, month, year, hourChi,
          photoBase64: formData.photoBase64,
          photoMediaType: formData.photoMediaType,
        }),
      })

      const data = await res.json()

      if (!res.ok || data.error) {
        console.error('API error:', data)
        setScreen('form')
        setLoading(false)
        return
      }

      setResult(data.result)
      setScreen('results')
    } catch (err) {
      console.error('Fetch error:', err)
      setScreen('form')
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setFormData(DEFAULT_FORM)
    setResult(null)
    setBatTu(null)
    setScreen('landing')
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Header />
      {screen === 'landing' && (
        <LandingScreen onStart={() => setScreen('form')} />
      )}
      {screen === 'form' && (
        <FormScreen
          formData={formData}
          onChange={updateForm}
          onBack={() => setScreen('landing')}
          onSubmit={handleSubmit}
          loading={loading}
        />
      )}
      {screen === 'loading' && (
        <LoadingScreen hasPhoto={!!formData.photoBase64} />
      )}
      {screen === 'results' && result && batTu && (
        <ResultsScreen
          result={result}
          batTu={batTu}
          name={formData.name}
          day={parseInt(formData.day)}
          month={parseInt(formData.month)}
          year={parseInt(formData.year)}
          photoDataUrl={formData.photoDataUrl}
          onReset={handleReset}
        />
      )}
    </>
  )
}
