import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <div className="team-page">
      <h1>Team management</h1>
      <p className="subtitle">
        Manage your team members and their account permissions here.
      </p>

      {/* Invite section */}
      <div className="invite-box">
        <h2>Invite team members</h2>

        <div className="invite-row">
          <input type="email" placeholder="team@team.com" />
          <select>
            <option>Read-only</option>
            <option>Admin</option>
          </select>
        </div>

        <div className="invite-row">
          <input type="email" placeholder="team@team.com" />
          <select>
            <option>Read-only</option>
            <option>Admin</option>
          </select>
        </div>

        <button className="send-btn">✉ Send invites</button>
      </div>

      {/* Members */}
      <div className="members">
        <h2>Team members</h2>

        <div className="member">
          <span>Olivia Rhye</span>
          <div className="actions">
            <span className="role">Admin</span>
            <button className="edit">Edit</button>
            <button className="delete">Delete</button>
          </div>
        </div>

        <div className="member">
          <span>Phoenix Baker</span>
          <div className="actions">
            <span className="role">Admin</span>
            <button className="edit">Edit</button>
            <button className="delete">Delete</button>
          </div>
        </div>

        <div className="member">
          Hover test
          <div className="actions">
            <span className="role">Admin</span>
            <button className="edit">Edit</button>
            <button className="delete">Delete</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
