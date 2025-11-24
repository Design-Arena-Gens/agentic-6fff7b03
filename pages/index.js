import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [inputA, setInputA] = useState(false)
  const [inputB, setInputB] = useState(false)
  const [enable, setEnable] = useState(true)

  const andGate = inputA && inputB
  const orGate = inputA || inputB
  const andWithEnable = enable && andGate
  const orWithEnable = enable && orGate

  return (
    <>
      <Head>
        <title>Logic Circuit Simulator - ET/OR/EN Gates</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container">
        <h1>Logic Circuit Simulator</h1>
        <p className="subtitle">Digital Gates: AND (ET), OR, and ENABLE (EN)</p>

        <div className="circuit-board">
          {/* Input Controls */}
          <div className="control-panel">
            <h2>Input Controls</h2>
            <div className="input-group">
              <label>
                <input
                  type="checkbox"
                  checked={inputA}
                  onChange={(e) => setInputA(e.target.checked)}
                />
                <span className={inputA ? 'active' : ''}>Input A</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={inputB}
                  onChange={(e) => setInputB(e.target.checked)}
                />
                <span className={inputB ? 'active' : ''}>Input B</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={enable}
                  onChange={(e) => setEnable(e.target.checked)}
                />
                <span className={enable ? 'active' : ''}>Enable (EN)</span>
              </label>
            </div>
          </div>

          {/* Circuit Display */}
          <div className="circuit-display">
            <svg width="100%" height="500" viewBox="0 0 800 500">
              {/* Input Lines */}
              <line x1="50" y1="100" x2="150" y2="100" stroke={inputA ? '#00ff00' : '#333'} strokeWidth="3" />
              <line x1="50" y1="150" x2="150" y2="150" stroke={inputB ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="40" cy="100" r="8" fill={inputA ? '#00ff00' : '#666'} />
              <circle cx="40" cy="150" r="8" fill={inputB ? '#00ff00' : '#666'} />
              <text x="10" y="105" fill="#fff" fontSize="14">A</text>
              <text x="10" y="155" fill="#fff" fontSize="14">B</text>

              {/* AND Gate (ET) */}
              <path d="M 150 80 L 150 145 L 200 145 A 32.5 32.5 0 0 0 200 80 Z"
                    fill="#1a1a2e" stroke="#00d9ff" strokeWidth="2" />
              <text x="165" y="118" fill="#00d9ff" fontSize="12" fontWeight="bold">ET</text>
              <line x1="232" y1="112.5" x2="300" y2="112.5" stroke={andGate ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="300" cy="112.5" r="6" fill={andGate ? '#00ff00' : '#666'} />

              {/* OR Gate */}
              <path d="M 150 250 Q 150 220 170 220 Q 190 220 200 235 Q 210 250 200 265 Q 190 280 170 280 Q 150 280 150 250 M 150 250 Q 170 250 185 250"
                    fill="#1a1a2e" stroke="#ff6b35" strokeWidth="2" />
              <text x="160" y="255" fill="#ff6b35" fontSize="12" fontWeight="bold">OR</text>
              <line x1="50" y1="250" x2="150" y2="235" stroke={inputA ? '#00ff00' : '#333'} strokeWidth="3" />
              <line x1="50" y1="300" x2="150" y2="265" stroke={inputB ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="40" cy="250" r="8" fill={inputA ? '#00ff00' : '#666'} />
              <circle cx="40" cy="300" r="8" fill={inputB ? '#00ff00' : '#666'} />
              <text x="10" y="255" fill="#fff" fontSize="14">A</text>
              <text x="10" y="305" fill="#fff" fontSize="14">B</text>
              <line x1="200" y1="250" x2="300" y2="250" stroke={orGate ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="300" cy="250" r="6" fill={orGate ? '#00ff00' : '#666'} />

              {/* Enable Gates */}
              <line x1="50" y1="400" x2="400" y2="90" stroke={enable ? '#00ff00' : '#333'} strokeWidth="2" strokeDasharray="5,5" />
              <line x1="50" y1="400" x2="400" y2="230" stroke={enable ? '#00ff00' : '#333'} strokeWidth="2" strokeDasharray="5,5" />
              <circle cx="40" cy="400" r="8" fill={enable ? '#00ff00' : '#666'} />
              <text x="10" y="405" fill="#fff" fontSize="14">EN</text>

              {/* AND with Enable */}
              <rect x="400" y="85" width="80" height="55" fill="#1a1a2e" stroke="#9d4edd" strokeWidth="2" rx="5" />
              <text x="415" y="108" fill="#9d4edd" fontSize="11" fontWeight="bold">AND+EN</text>
              <text x="425" y="125" fill="#9d4edd" fontSize="10">(ET·EN)</text>
              <line x1="480" y1="112.5" x2="550" y2="112.5" stroke={andWithEnable ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="560" cy="112.5" r="10" fill={andWithEnable ? '#00ff00' : '#666'} stroke="#fff" strokeWidth="2" />
              <text x="590" y="118" fill="#fff" fontSize="14">Output 1</text>

              {/* OR with Enable */}
              <rect x="400" y="222" width="80" height="55" fill="#1a1a2e" stroke="#f72585" strokeWidth="2" rx="5" />
              <text x="418" y="245" fill="#f72585" fontSize="11" fontWeight="bold">OR+EN</text>
              <text x="422" y="262" fill="#f72585" fontSize="10">(OR·EN)</text>
              <line x1="480" y1="250" x2="550" y2="250" stroke={orWithEnable ? '#00ff00' : '#333'} strokeWidth="3" />
              <circle cx="560" cy="250" r="10" fill={orWithEnable ? '#00ff00' : '#666'} stroke="#fff" strokeWidth="2" />
              <text x="590" y="255" fill="#fff" fontSize="14">Output 2</text>
            </svg>
          </div>

          {/* Truth Tables */}
          <div className="truth-tables">
            <div className="truth-table">
              <h3>AND Gate (ET)</h3>
              <table>
                <thead>
                  <tr>
                    <th>A</th>
                    <th>B</th>
                    <th>Output</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={!inputA && !inputB ? 'highlight' : ''}>
                    <td>0</td>
                    <td>0</td>
                    <td>0</td>
                  </tr>
                  <tr className={!inputA && inputB ? 'highlight' : ''}>
                    <td>0</td>
                    <td>1</td>
                    <td>0</td>
                  </tr>
                  <tr className={inputA && !inputB ? 'highlight' : ''}>
                    <td>1</td>
                    <td>0</td>
                    <td>0</td>
                  </tr>
                  <tr className={inputA && inputB ? 'highlight' : ''}>
                    <td>1</td>
                    <td>1</td>
                    <td>1</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="truth-table">
              <h3>OR Gate</h3>
              <table>
                <thead>
                  <tr>
                    <th>A</th>
                    <th>B</th>
                    <th>Output</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={!inputA && !inputB ? 'highlight' : ''}>
                    <td>0</td>
                    <td>0</td>
                    <td>0</td>
                  </tr>
                  <tr className={!inputA && inputB ? 'highlight' : ''}>
                    <td>0</td>
                    <td>1</td>
                    <td>1</td>
                  </tr>
                  <tr className={inputA && !inputB ? 'highlight' : ''}>
                    <td>1</td>
                    <td>0</td>
                    <td>1</td>
                  </tr>
                  <tr className={inputA && inputB ? 'highlight' : ''}>
                    <td>1</td>
                    <td>1</td>
                    <td>1</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Output Display */}
          <div className="output-panel">
            <h2>Current State</h2>
            <div className="output-grid">
              <div className="output-item">
                <span>AND (A·B):</span>
                <div className={`led ${andGate ? 'on' : 'off'}`}>{andGate ? '1' : '0'}</div>
              </div>
              <div className="output-item">
                <span>OR (A+B):</span>
                <div className={`led ${orGate ? 'on' : 'off'}`}>{orGate ? '1' : '0'}</div>
              </div>
              <div className="output-item">
                <span>AND·EN:</span>
                <div className={`led ${andWithEnable ? 'on' : 'off'}`}>{andWithEnable ? '1' : '0'}</div>
              </div>
              <div className="output-item">
                <span>OR·EN:</span>
                <div className={`led ${orWithEnable ? 'on' : 'off'}`}>{orWithEnable ? '1' : '0'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
