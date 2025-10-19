import React, { useState } from 'react'

const initialSchemas = [
  { label: 'First Name', value: 'first_name', type: 'user' },
  { label: 'Last Name', value: 'last_name', type: 'user' },
  { label: 'Gender', value: 'gender', type: 'user' },
  { label: 'Age', value: 'age', type: 'user' },
  { label: 'Account Name', value: 'account_name', type: 'group' },
  { label: 'City', value: 'city', type: 'user' },
  { label: 'State', value: 'state', type: 'user' }
]

function Modal({ open, onClose, onSave }) {
  const [segmentName, setSegmentName] = useState('')
  const [blueSchemas, setBlueSchemas] = useState([
    { id: 1, value: 'first_name' },
    { id: 2, value: 'account_name' }
  ])
  const [addSelect, setAddSelect] = useState('')

  function addNewSchemaToBlue() {
    setBlueSchemas(b => [...b, { id: Date.now(), value: addSelect || '' }])
    setAddSelect('')
  }

  function updateBlueValue(id, value) {
    setBlueSchemas(bs => bs.map(s => s.id === id ? { ...s, value } : s))
  }

  function removeBlue(id) {
    setBlueSchemas(b => b.filter(s => s.id !== id))
  }

  function handleSave() {
    const schema = blueSchemas
      .filter(s => s.value)
      .map(s => {
        const def = initialSchemas.find(x => x.value === s.value)
        return def ? { [def.value]: def.label } : null
      })
      .filter(Boolean)

    const payload = {
      segment_name: segmentName || 'unnamed_segment',
      schema
    }
    onSave(payload)
  }

  if (!open) return null

  return (
    <div className="modalOverlay">
      <aside className="modalDrawer">
        <header className="drawerHeader">
          <button className="back" onClick={onClose}></button>
          <h3>Saving Segment</h3>
        </header>

        <div className="drawerContent">
          <label className="fieldLabel">Enter the Name of the Segment</label>
          <input
            placeholder="Name of the segment"
            value={segmentName}
            onChange={e => setSegmentName(e.target.value)}
          />

          <p className="muted">To save your segment, you need to add the schemas to build the query</p>

          <div className="legend">
            <span className="dot user" /> <small>User Traits</small>
            <span style={{ width: 18 }} />
            <span className="dot group" /> <small>Group Traits</small>
          </div>

          <div className="blueBox">
            {blueSchemas.map((s) => {
              const def = initialSchemas.find(x => x.value === s.value)
              const type = def ? def.type : null
              return (
                <div key={s.id} className="blueRow">
                  <span className={`dot ${type || 'empty'}`} />
                  <select value={s.value} onChange={e => updateBlueValue(s.id, e.target.value)}>
                    <option value="">Add schema to segment</option>
                    {initialSchemas.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button className="remove" onClick={() => removeBlue(s.id)}></button>
                </div>
              )
            })}
          </div>

          <div className="addRow">
            <select value={addSelect} onChange={e => setAddSelect(e.target.value)}>
              <option value="">Add schema to segment</option>
              {initialSchemas.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            <button className="addLink" onClick={addNewSchemaToBlue}>+ Add new schema</button>
          </div>

          <div className="modalActions">
            <button onClick={handleSave} className="save">Save the Segment</button>
            <button onClick={onClose} className="cancel">Cancel</button>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(null)

  function handleSave(payload) {
    setSent(payload)
    setOpen(false)
    console.log('payload', payload)
  }

  return (
    <div className="page">
      <h1>View Audience</h1>
      <button className="primary" onClick={() => setOpen(true)}>Save segment</button>

      <Modal open={open} onClose={() => setOpen(false)} onSave={handleSave} />

      {sent && (
        <div className="output">
          <h4>Last payload sent</h4>
          <pre>{JSON.stringify(sent, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
