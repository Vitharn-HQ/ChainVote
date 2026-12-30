import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Vote, CheckCircle, Clock, Users, Shield, TrendingUp, Lock, BarChart3 } from 'lucide-react'

function App() {
  const [proposals, setProposals] = useState([
    { id: 1, title: 'Community Park Renovation', description: 'Allocate funds for park upgrades', votes: 452, status: 'active', endDate: '2024-02-01' },
    { id: 2, title: 'Solar Panel Initiative', description: 'Install solar panels on public buildings', votes: 678, status: 'active', endDate: '2024-02-15' },
    { id: 3, title: 'Traffic Safety Measures', description: 'Implement new traffic calming measures', votes: 234, status: 'completed', endDate: '2024-01-20' },
    { id: 4, title: 'Library Expansion', description: 'Expand local library facilities', votes: 567, status: 'active', endDate: '2024-02-28' },
  ])
  const [hasVoted, setHasVoted] = useState({})

  useEffect(() => {
    const interval = setInterval(() => {
      setProposals(prev => prev.map(proposal => ({
        ...proposal,
        votes: proposal.status === 'active' ? proposal.votes + Math.floor(Math.random() * 5) : proposal.votes
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleVote = (proposalId) => {
    if (!hasVoted[proposalId] && proposals.some(p => p.id === proposalId && p.status === 'active')) {
      setProposals(prev => prev.map(p => 
        p.id === proposalId ? { ...p, votes: p.votes + 1 } : p
      ))
      setHasVoted(prev => ({ ...prev, [proposalId]: true }))
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'from-green-500 to-emerald-500'
      case 'completed': return 'from-blue-500 to-cyan-500'
      case 'rejected': return 'from-red-500 to-orange-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const totalVotes = proposals.reduce((acc, p) => acc + p.votes, 0)
  const activeProposals = proposals.filter(p => p.status === 'active').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-900 p-8">
      <div className="demo-notice" role="status" aria-live="polite"><strong>Local demo · synthetic data.</strong> Local fictitious voting; no identity verification, real election, or blockchain guarantees.</div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            ChainVote
          </motion.h1>
          <p className="text-gray-400 text-lg">Transparent Local Governance Voting System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-400" />
                Voting Stats
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4"
                >
                  <Vote className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{totalVotes}</div>
                <div className="text-gray-400">Total Votes Cast</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm">Active Proposals</span>
                  </div>
                  <span className="text-indigo-400 text-sm">{activeProposals}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Participation</span>
                  </div>
                  <span className="text-purple-400 text-sm">67%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">Blockchain</span>
                  </div>
                  <span className="text-pink-400 text-sm">Secured</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-400" />
                Recent Activity
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                  <div className="text-sm font-medium">New proposal submitted</div>
                  <div className="text-xs text-gray-400">2 minutes ago</div>
                </div>
                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <div className="text-sm font-medium">Solar initiative passed</div>
                  <div className="text-xs text-gray-400">1 hour ago</div>
                </div>
                <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <div className="text-sm font-medium">Voting period ended</div>
                  <div className="text-xs text-gray-400">3 hours ago</div>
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
                <CheckCircle className="w-5 h-5 text-indigo-400" />
                Active Proposals
              </h2>

              <div className="space-y-4">
                {proposals.map((proposal) => (
                  <motion.div
                    key={proposal.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold">{proposal.title}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor(proposal.status)}`}>
                        {proposal.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm mb-3">{proposal.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-indigo-400" />
                        <span className="text-sm">{proposal.votes} votes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-gray-400">{proposal.endDate}</span>
                      </div>
                    </div>

                    {proposal.status === 'active' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleVote(proposal.id)}
                        disabled={hasVoted[proposal.id] || proposal.status !== 'active'}
                        className={`mt-3 w-full py-2 rounded-xl font-semibold transition-all ${
                          hasVoted[proposal.id] 
                            ? 'bg-green-500/20 text-green-400 cursor-default' 
                            : 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600'
                        }`}
                      >
                        {hasVoted[proposal.id] ? 'Voted ✓' : 'Cast Vote'}
                      </motion.button>
                    )}
                  </motion.div>
                ))}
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
            <div className="text-2xl font-bold text-indigo-400">{proposals.length}</div>
            <div className="text-gray-400 text-sm">Total Proposals</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{totalVotes}</div>
            <div className="text-gray-400 text-sm">Votes Cast</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-pink-400">Blockchain</div>
            <div className="text-gray-400 text-sm">Immutable Ledger</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-blue-400">100%</div>
            <div className="text-gray-400 text-sm">Transparent</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
