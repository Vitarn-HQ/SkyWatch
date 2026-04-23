import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Satellite, Flame, AlertTriangle, Map, Activity, Thermometer, Wind, Droplets } from 'lucide-react'

function App() {
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [detections, setDetections] = useState([
    { id: 1, location: 'California North', severity: 'high', confidence: 92, area: 450, detectedAt: '2024-01-15 14:30' },
    { id: 2, location: 'Oregon Coast', severity: 'medium', confidence: 78, area: 120, detectedAt: '2024-01-15 12:15' },
    { id: 3, location: 'Washington East', severity: 'low', confidence: 65, area: 45, detectedAt: '2024-01-15 10:00' },
  ])
  const [satelliteStatus, setSatelliteStatus] = useState({
    active: true,
    coverage: 85,
    lastScan: '2 minutes ago',
    nextScan: 'in 8 minutes'
  })

  useEffect(() => {
    let interval
    if (isMonitoring) {
      interval = setInterval(() => {
        if (Math.random() > 0.9) {
          const newDetection = {
            id: Date.now(),
            location: ['California', 'Oregon', 'Washington', 'Nevada', 'Arizona'][Math.floor(Math.random() * 5)],
            severity: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
            confidence: Math.floor(Math.random() * 30) + 70,
            area: Math.floor(Math.random() * 500) + 20,
            detectedAt: new Date().toLocaleString()
          }
          setDetections(prev => [newDetection, ...prev].slice(0, 5))
        }
        
        setSatelliteStatus(prev => ({
          ...prev,
          coverage: Math.max(70, Math.min(95, prev.coverage + (Math.random() - 0.5) * 5))
        }))
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isMonitoring])

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return 'from-red-500 to-orange-500'
      case 'medium': return 'from-yellow-500 to-amber-500'
      case 'low': return 'from-green-500 to-emerald-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const getSeverityBorder = (severity) => {
    switch(severity) {
      case 'high': return 'border-red-500/30'
      case 'medium': return 'border-yellow-500/30'
      case 'low': return 'border-green-500/30'
      default: return 'border-gray-500/30'
    }
  }

  const totalArea = detections.reduce((acc, d) => acc + d.area, 0)
  const highSeverityCount = detections.filter(d => d.severity === 'high').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4"
          >
            SkyWatch
          </motion.h1>
          <p className="text-gray-400 text-lg">Satellite Imagery Analysis for Wildfire Detection</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Satellite className="w-5 h-5 text-red-400" />
                Satellite Status
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isMonitoring ? 360 : 0 }}
                  transition={{ duration: 20, repeat: isMonitoring ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-4"
                >
                  <Satellite className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-2xl font-bold text-green-400">Active</div>
                <div className="text-gray-400 text-sm">Monitoring {satelliteStatus.coverage.toFixed(0)}% coverage</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Map className="w-4 h-4 text-red-400" />
                    <span className="text-sm">Coverage</span>
                  </div>
                  <span className="text-red-400 text-sm">{satelliteStatus.coverage.toFixed(0)}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-400" />
                    <span className="text-sm">Last Scan</span>
                  </div>
                  <span className="text-orange-400 text-sm">{satelliteStatus.lastScan}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">Next Scan</span>
                  </div>
                  <span className="text-yellow-400 text-sm">{satelliteStatus.nextScan}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Alert Summary
              </h2>
              
              <div className="space-y-3">
                <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">High Severity</span>
                    <span className="text-red-400 font-semibold">{highSeverityCount}</span>
                  </div>
                  <div className="text-xs text-gray-500">Immediate action required</div>
                </div>
                
                <div className="p-3 bg-orange-500/10 rounded-xl border border-orange-500/20">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Total Detections</span>
                    <span className="text-orange-400 font-semibold">{detections.length}</span>
                  </div>
                  <div className="text-xs text-gray-500">All severity levels</div>
                </div>

                <div className="p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Total Area</span>
                    <span className="text-yellow-400 font-semibold">{totalArea} ha</span>
                  </div>
                  <div className="text-xs text-gray-500">Affected land area</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-400" />
                Wildfire Detections
              </h2>

              <div className="space-y-4">
                <AnimatePresence>
                  {detections.map((detection) => (
                    <motion.div
                      key={detection.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 bg-white/5 rounded-xl border ${getSeverityBorder(detection.severity)}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Flame className="w-5 h-5 text-red-400" />
                          <span className="font-semibold">{detection.location}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getSeverityColor(detection.severity)}`}>
                          {detection.severity.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="text-sm text-gray-400 mb-1">Confidence</div>
                          <div className="font-semibold text-red-400">{detection.confidence}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400 mb-1">Area</div>
                          <div className="font-semibold text-orange-400">{detection.area} ha</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400 mb-1">Detected</div>
                          <div className="font-semibold text-yellow-400 text-sm">{detection.detectedAt}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-red-400">{detections.length}</div>
            <div className="text-gray-400 text-sm">Active Fires</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-orange-400">{totalArea}</div>
            <div className="text-gray-400 text-sm">Hectares Affected</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-yellow-400">AI</div>
            <div className="text-gray-400 text-sm">Satellite Analysis</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-green-400">24/7</div>
            <div className="text-gray-400 text-sm">Real-time Monitoring</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
