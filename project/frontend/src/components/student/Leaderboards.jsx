import React, { useEffect, useState } from 'react'
import { useAuth } from "../../contexts/AuthContext"
import { Trophy, Users, TrendingUp } from 'lucide-react'

const Leaderboards = () => {
  const [activeTab, setActiveTab] = useState('individual')
  const [individualLeaderboard, setIndividualLeaderboard] = useState([])
  const [classLeaderboard, setClassLeaderboard] = useState([])
  const [competitionLeaderboard, setCompetitionLeaderboard] = useState([])
  const [competitions, setCompetitions] = useState([])
  const [selectedCompetition, setSelectedCompetition] = useState('')
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const sampleIndividuals = [
      { _id: '1', name: 'Janani.C.V', class: 'II-CSD', xp: 1200 },
      { _id: '2', name: 'Jeevanantham P', class: 'II-IS', xp: 1100 },
      { _id: '3', name: 'K.C. Johishkumar', class: 'II-SS', xp: 950 },
      { _id: '4', name: 'Kalaimukilan', class: 'I-CSD', xp: 900 },
      { _id: '5', name: 'Kanishk M', class: 'I-IS', xp: 850 }
    ]

    const updatedIndividuals = sampleIndividuals.map(s =>
      s._id === user?._id ? { ...s, xp: user.xp, name: user.name, class: user.class || s.class } : s
    )

    if (user && !updatedIndividuals.find(s => s._id === user._id)) {
      updatedIndividuals.push({
        _id: user._id,
        name: user.name,
        class: user.class || 'I-CSD',
        xp: user.xp
      })
    }

    // Group students by class
    const classMap = {}
    updatedIndividuals.forEach(student => {
      if (!classMap[student.class]) classMap[student.class] = 0
      classMap[student.class] += student.xp
    })

    const classLeaderboardData = Object.keys(classMap)
      .map(cls => ({ class: cls, totalXP: classMap[cls] }))
      .sort((a, b) => b.totalXP - a.totalXP)

    // Sample Competitions
    const sampleCompetitions = [
      { _id: 'comp1', title: 'Code Marathon' },
      { _id: 'comp2', title: 'HackFest 2025' }
    ]

    const sampleCompetitionLeaderboard = [
      { _id: 'entry1', student_id: updatedIndividuals[0]._id, student: updatedIndividuals[0], points: 500, problems_solved: 10 },
      { _id: 'entry2', student_id: updatedIndividuals[1]._id, student: updatedIndividuals[1], points: 450, problems_solved: 9 },
      { _id: 'entry3', student_id: updatedIndividuals[2]._id, student: updatedIndividuals[2], points: 400, problems_solved: 8 },
      { _id: 'entry4', student_id: updatedIndividuals[3]._id, student: updatedIndividuals[3], points: 350, problems_solved: 7 },
      { _id: 'entry5', student_id: updatedIndividuals[4]._id, student: updatedIndividuals[4], points: 300, problems_solved: 6 }
    ]

    updatedIndividuals.sort((a, b) => b.xp - a.xp)

    setIndividualLeaderboard(updatedIndividuals)
    setClassLeaderboard(classLeaderboardData)
    setCompetitions(sampleCompetitions)
    setSelectedCompetition(sampleCompetitions[0]._id)
    setCompetitionLeaderboard(sampleCompetitionLeaderboard)
    setLoading(false)
  }, [user])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Leaderboards</h1>
            <p className="text-gray-300">See how you rank against others</p>
          </div>
          <TrendingUp className="w-8 h-8 text-cyan-400" />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 rounded-xl p-1 border border-gray-700">
        <div className="flex space-x-1">
          {[
            { key: 'individual', name: 'Individual', icon: Users },
            { key: 'class', name: 'Class Level', icon: Users },
            { key: 'competitions', name: 'Competitions', icon: Trophy }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-cyan-500 to-green-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Competition Selector */}
      {activeTab === 'competitions' && competitions.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <select
            value={selectedCompetition}
            onChange={e => setSelectedCompetition(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {competitions.map(comp => (
              <option key={comp._id} value={comp._id}>{comp.title}</option>
            ))}
          </select>
        </div>
      )}

      {/* Leaderboard Content */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 space-y-3">
        {/* Individual Leaderboard */}
        {activeTab === 'individual' && individualLeaderboard.map((student, i) => (
          <div key={student._id} className="flex justify-between p-4 bg-gray-900 rounded-xl">
            <div>{i + 1}. {student.name} ({student.class})</div>
            <div>{student.xp} XP</div>
          </div>
        ))}

        {/* Class Level Leaderboard */}
        {activeTab === 'class' && classLeaderboard.map((cls, i) => (
          <div key={cls.class} className="flex justify-between p-4 bg-gray-900 rounded-xl">
            <div>{i + 1}. {cls.class}</div>
            <div>{cls.totalXP} XP</div>
          </div>
        ))}

        {/* Competition Leaderboard */}
        {activeTab === 'competitions' && competitionLeaderboard.map((entry, i) => (
          <div key={entry._id} className="flex justify-between p-4 bg-gray-900 rounded-xl">
            <div>{i + 1}. {entry.student.name} ({entry.student.class})</div>
            <div>{entry.points} Points</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Leaderboards
